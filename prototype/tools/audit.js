const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
await ctx.addInitScript(()=>{window.__NOTOUR=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z'}}))});
const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const routes=[['home'],['plan'],['budget'],['guests'],['vtask','venue'],['vtask','dj'],['vtask','dress'],['photoWant','photo'],['task','kit'],['event','henna'],['events'],['rsvp'],['rsvpGuest'],['seating'],['store'],['product','p1'],['insp'],['cal'],['prep'],['share'],['wday'],['after'],['settings'],['startHere']];
const sheets=['menu','olivia','expense','forgot','whatif','budgetSet','contacts','guest','theme','appt','more','stips'];
const agg={};const add=(k,v)=>{(agg[k]??=new Set()).add(v)};
const check=async(name)=>{const r=await p.evaluate(()=>{const out={small:[],nolabel:[],contrast:[],overflow:false};
 const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const [r,g,b,a=1]=m.map(Number);if(a<.5)return null;const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const bgOf=el=>{for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e);if(cs.backgroundImage!=='none'&&!cs.backgroundImage.includes('gradient'))return null;const L=lum(cs.backgroundColor);if(L!=null)return L}return 1};
 const desc=e=>(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/)[0]:e.tagName.toLowerCase())+(e.dataset.a?'['+e.dataset.a+']':'')+' "'+(e.innerText||e.getAttribute('aria-label')||e.placeholder||'').trim().slice(0,20)+'"';
 for(const e of document.querySelectorAll('#app button,#app a,#app input,#app label.btn,#app [data-a]')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(e.closest('.coach'))continue;
  if((r.height<43.5||r.width<43.5)&&e.type!=='file'&&!(e.tagName==='INPUT'&&e.closest('label')&&e.closest('label').getBoundingClientRect().height>=44))out.small.push(desc(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
  if(!(e.innerText||'').trim()&&!e.getAttribute('aria-label')&&!e.placeholder&&e.tagName!=='INPUT'&&!e.querySelector('input'))out.nolabel.push(desc(e));
  if(e.tagName==='INPUT'&&!e.getAttribute('aria-label')&&!e.labels?.length&&e.type!=='file')out.nolabel.push(desc(e)+' input');}
 for(const e of document.querySelectorAll('#app *')){if(e.children.length&&![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(!t)continue;const r=e.getBoundingClientRect();if(!r.width)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.5)continue;
  const L1=lum(cs.color),L2=bgOf(e);if(L1==null||L2==null)continue;const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.6&&+cs.fontWeight>=700);if(cr<(big?3:4.5))out.contrast.push(desc(e)+' '+cs.color+' '+cr.toFixed(2)+' '+cs.fontSize);}
 const f=document.querySelector('.scr');out.overflow=!!f&&f.scrollHeight>f.clientHeight+2;return out});
 r.small.forEach(x=>add('small',x.replace(/ \d+x\d+$/,'')+' @'+name+' '+x.match(/\d+x\d+$/)));r.nolabel.forEach(x=>add('nolabel',x+' @'+name));r.contrast.forEach(x=>add('contrast',x+' @'+name));if(r.overflow)add('overflow',name)};
for(const [s,id] of routes){await p.goto('http://localhost:4176/');await p.waitForTimeout(350);await p.evaluate(([s,id])=>{if(['home','plan','budget','guests'].includes(s))reset(s);else go(s,id?{id}:{})},[s,id]);await p.waitForTimeout(200);await check(s+(id?':'+id:''))}
for(const sh of sheets){await p.goto('http://localhost:4176/');await p.waitForTimeout(350);await p.evaluate(sh=>{reset(sh==='more'||sh==='stips'?'plan':sh==='contacts'||sh==='guest'?'guests':sh==='expense'||sh==='forgot'||sh==='whatif'||sh==='budgetSet'?'budget':'home');sheet=sh;render()},sh);await p.waitForTimeout(250);await check('sheet:'+sh)}
for(const [k,v] of Object.entries(agg)){console.log('\n=== '+k+' ('+v.size+')');[...v].slice(0,80).forEach(x=>console.log(' ',x))}
console.log('\nerrors:',er.join('|')||'none');await b.close()})();
