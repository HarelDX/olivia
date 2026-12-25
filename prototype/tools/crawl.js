const {chromium,devices}=require('playwright');
const MAXD=+process.env.MAXD||7;
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});await ctx.addInitScript(()=>{if(sessionStorage.reseed==='1'){sessionStorage.reseed='0';localStorage.clear();localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z',guestsEst:'150–300',place:'אולם',closedAlready:['עוד כלום, ובשביל זה אני כאן']}}))}});
const p=await ctx.newPage();
let errs=[];p.on('pageerror',e=>errs.push(e.message));
const key=()=>p.evaluate(()=>{const a=document.querySelector('#app');return a.dataset.s+(a.dataset.sh?'|'+a.dataset.sh:'')});
const W=()=>p.waitForTimeout(260);
const els=()=>p.evaluate(()=>{const out=[],cnt={};for(const e of document.querySelectorAll('#app [data-a]')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(e.disabled)continue;const cx=Math.min(Math.max(r.left+r.width/2,1),innerWidth-1),cy=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1);const h=document.elementFromPoint(cx,cy);if(!h||!(e===h||e.contains(h)||h.contains(e)))continue;
  if(e.dataset.a==='day'&&e.dataset.v!=='20')continue;if(e.dataset.a==='mon')continue;const sig=[e.dataset.a,e.dataset.v||'',e.dataset.id||'',e.dataset.n||'',(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30)].join('¦');cnt[sig]=(cnt[sig]||0);out.push({sig,i:cnt[sig]++});}return out});
const clickSig=async(s)=>p.evaluate(({sig,i})=>{let n=0;for(const e of document.querySelectorAll('#app [data-a]')){const r=e.getBoundingClientRect();if(!r.width||!r.height||e.disabled)continue;const cx=Math.min(Math.max(r.left+r.width/2,1),innerWidth-1),cy=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1);const h=document.elementFromPoint(cx,cy);if(!h||!(e===h||e.contains(h)||h.contains(e)))continue;
  const g=[e.dataset.a,e.dataset.v||'',e.dataset.id||'',e.dataset.n||'',(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30)].join('¦');if(g===sig){if(n===i){e.click();return true}n++}}return false},s);
const fill=()=>p.evaluate(()=>{document.querySelector('.cele')?.remove();for(const i of document.querySelectorAll('#app input:not([type=file]):not([type=checkbox]), #app textarea')){if(i.value)continue;const v=i.inputMode==='numeric'||i.type==='number'||i.type==='tel'?'1000':(i.type==='password'?'x':'בדיקה');i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}});
const start=async()=>{await p.goto('http://localhost:4176/');await p.evaluate(()=>{sessionStorage.reseed='1'});await p.reload();await p.waitForTimeout(600);};
const replay=async(path)=>{await start();for(const s of path){await fill();if(!await clickSig(s))return false;await W();}return true};
const seen=new Map(),edges=[],noBack=[],stuck=[];
const BACK=['back','closeSheet'];
async function explore(path){await fill();const list=await els();const k=(await key())+' {'+list.map(x=>x.sig.split('¦')[0]).sort().join(',')+'}';if(seen.has(k))return;seen.set(k,{path:path.map(x=>x.sig.split('¦')[0]+':'+x.sig.split('¦')[4]).join(' > '),n:list.length});
  const hasExit=list.some(e=>BACK.includes(e.sig.split('¦')[0])||e.sig.startsWith('tab¦'))||(await p.locator('#app .sheetbg').count());
  if(!hasExit)noBack.push(k);
  if(path.length>=MAXD)return;
  for(const e of list){if(e.sig.startsWith('back¦')||e.sig.startsWith('closeSheet¦'))continue;
    errs=[];const ok=await replay(path);if(!ok){stuck.push(k+' replay fail');continue}
    await fill();const before=await key();await p.evaluate(()=>document.querySelector('.cele')?.remove());if(!await clickSig(e)){continue}await W();const after=await key();
    edges.push({from:before,el:e.sig.split('¦')[0]+'['+e.sig.split('¦')[4]+']',to:after,err:errs.join('|')});
    await explore([...path,e]);
  }
}
await replay([]);await explore([]);
require('fs').writeFileSync(process.env.OUT||'crawl.json',JSON.stringify({seen:[...seen],edges,noBack,stuck},null,1));
console.log('states',seen.size,'edges',edges.length,'errors',edges.filter(e=>e.err).length,'noBack',noBack.join(', '));
await b.close()})();
