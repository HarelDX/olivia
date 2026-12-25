const {chromium,devices}=require('playwright');
const [file,mode]=process.argv.slice(2);const d=JSON.parse(require('fs').readFileSync(file));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});await ctx.addInitScript(()=>{if(sessionStorage.reseed==='1'){sessionStorage.reseed='0';localStorage.clear();localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z',guestsEst:'150–300',place:'אולם',closedAlready:['עוד כלום, ובשביל זה אני כאן']}}))}});
const p=await ctx.newPage();
let errs=[];p.on('pageerror',e=>errs.push(e.message));
const W=()=>p.waitForTimeout(240);
const key=()=>p.evaluate(()=>{const a=document.querySelector('#app');return a.dataset.s+(a.dataset.sh?'|'+a.dataset.sh:'')});
const fill=()=>p.evaluate(()=>{document.querySelector('.cele')?.remove();for(const i of document.querySelectorAll('#app input:not([type=file]):not([type=checkbox]), #app textarea')){if(i.value)continue;const v=i.inputMode==='numeric'?'1000':(i.type==='password'?'x':'בדיקה');i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}});
const clickBy=(a,t)=>p.evaluate(({a,t})=>{for(const e of document.querySelectorAll('#app [data-a="'+a+'"]')){const r=e.getBoundingClientRect();if(!r.width||e.disabled)continue;const h=document.elementFromPoint(Math.min(Math.max(r.left+r.width/2,1),innerWidth-1),Math.min(Math.max(r.top+r.height/2,1),innerHeight-1));if(!h||!(e===h||e.contains(h)||h.contains(e)))continue;if((e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30)===t){e.click();return true}}return false},{a,t});
const start=async()=>{await p.goto('http://localhost:4176/');if(mode==='home'){await p.evaluate(()=>{sessionStorage.reseed='1'});await p.reload();await p.waitForTimeout(600)}else{await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(600);
 await p.getByText('בואי נתחיל',{exact:true}).first().click();await W();await p.fill('#f1','נועה');await p.fill('#f2','noa');await p.fill('#f3','x');await p.locator('[data-v=date]').first().click();await W();await p.locator('[data-a=day][data-v="20"]').first().click();await W();}};
const res=[];const done=new Set();
for(const [k,info] of d.seen){const base=k.split(' {')[0];if(done.has(base))continue;done.add(base);
 await start();errs=[];let ok=true;const steps=info.path?info.path.split(' > '):[];const keys=[await key()];
 for(const st of steps){const i=st.indexOf(':');await fill();if(!await clickBy(st.slice(0,i),st.slice(i+1))){ok=false;break}await W();keys.push(await key())}
 if(!ok){res.push([base,'replay-fail']);continue}
 const here=await key();
 const hasBack=await p.locator('#app .sheetbg, #app [data-a=back]').count();
 if(!hasBack){res.push([base,'no back button'+(await p.locator('#app [data-a=tab]').count()?' (has tabs)':'')]);continue}
 if(await p.locator('#app .sheetbg').count()){await p.mouse.click(195,60)}else await p.locator('#app [data-a=back]').first().click();
 await W();const after=await key();
 const prev=[...keys].reverse().find(x=>x!==here);
 res.push([base,after===here?'BACK DID NOTHING':after===prev?'ok → '+after:'→ '+after+' (expected '+prev+')',errs.join('|')]);}
for(const r of res)console.log(r.join('  '));await b.close()})();
