const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
await ctx.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z',guestsEst:'150–300'}}))});
const p=await ctx.newPage();let errs=[];p.on('pageerror',e=>errs.push(e.message));
const key=()=>p.evaluate(()=>{const a=document.querySelector('#app');return a.dataset.s+(a.dataset.sh?'|'+a.dataset.sh:'')});
const routes=[['plan'],['budget'],['guests'],['vtask','venue'],['vtask','dj'],['vtask','dress'],['vtask','makeup'],['vtask','hair'],['vtask','design'],['vtask','suit'],['vtask','rings'],['vtask','invites'],['vtask','transport'],['vtask','bar'],['photoWant','photo'],['task','kallah'],['task','honeymoon'],['task','fittings'],['task','songs'],['task','finalcount'],['task','brief'],['task','kit'],['event','henna'],['event','bachelorette'],['event','challah'],['event','mikveh'],['event','ready'],['events'],['rsvp'],['rsvpGuest'],['seating'],['store'],['product','p1'],['orders'],['insp'],['cal'],['prep'],['share'],['wday'],['after'],['settings']];
const res=[];
for(const [s,id] of routes){
 await p.goto('http://localhost:4176/');await p.waitForTimeout(400);errs=[];
 await p.evaluate(([s,id])=>{go(s,id?{id}:{})},[s,id]);await p.waitForTimeout(200);
 const k0=await key();
 // every button on screen: click, then try to return
 const n=await p.evaluate(()=>document.querySelectorAll('#app [data-a]').length);let bad=[];
 for(let i=0;i<n;i++){
  await p.goto('http://localhost:4176/');await p.waitForTimeout(250);await p.evaluate(([s,id])=>{go(s,id?{id}:{})},[s,id]);await p.waitForTimeout(120);
  const info=await p.evaluate(i=>{const e=document.querySelectorAll('#app [data-a]')[i];if(!e)return null;const r=e.getBoundingClientRect();if(!r.width||e.disabled||e.closest('.tabs'))return null;const t=(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,24);e.click();return e.dataset.a+':'+t},i);
  if(!info)continue;await p.waitForTimeout(150);
  const k1=await key();if(errs.length){bad.push(info+' ERR '+errs[0]);errs=[];continue}
  if(k1===k0)continue;
  // can we get back?
  const ok=await p.evaluate(()=>{const sh=document.querySelector('.sheetbg');if(sh){return 'sheet'}const b=document.querySelector('.top [data-a=back]');const t=document.querySelector('.tabs');return b?'back':t?'tabs':'none'});
  if(ok==='none')bad.push(info+' → '+k1+' NO WAY BACK');
  if(ok==='back'){await p.click('.top [data-a=back]');await p.waitForTimeout(150);const k2=await key();if(k2.split('#')[0].split('@')[0]!==k0.split('#')[0].split('@')[0])bad.push(info+' → '+k1+' back→ '+k2)}
 }
 const hasBack=await p.evaluate(()=>!!document.querySelector('.top [data-a=back]'));
 res.push([k0,n,bad]);console.log(k0.padEnd(26),n,bad.length?'\n   '+bad.join('\n   '):'ok');
}
await b.close()})();
