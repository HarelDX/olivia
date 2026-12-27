const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
await ctx.addInitScript(()=>{if(!sessionStorage.s){sessionStorage.s=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z'}}))}});
const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));const W=()=>p.waitForTimeout(350);let k=0;
const shot=async n=>{const o=await p.evaluate(()=>{const f=document.querySelector('.scr');return f&&f.scrollHeight>f.clientHeight+2});await p.screenshot({path:`vt/${++k}-${n}.png`});if(o)console.log('OVERFLOW',n)};
const c=async s=>{await p.locator(s).first().click({timeout:4000});await W()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(600);
await c('.tabs [data-v=plan]');
for(const t of ['venue','photo','dj']){await c(`[data-a=task][data-v=${t}]`);await shot(t);await c('.top [data-a=back]')}
await c('[data-a=stage][data-v="1"]');await c('[data-a=task][data-v=dress]');await shot('dress-empty');await c('.vtip');await shot('dress-sheet');await c('[data-a=closeSheet]');await c('.top [data-a=back]');
await c('[data-a=stage][data-v="0"]');await c('[data-a=task][data-v=dj]');await c('[data-v=compare]');await c('[data-v=close]');await c('[data-a=closeV]');if(await p.locator('[data-a=closeAnyway]').count())await c('[data-a=closeAnyway]');await p.evaluate(()=>document.querySelector('.cele')?.remove());await shot('dj-closed');await c('.vtip');await shot('dj-closed-sheet');
console.log(er.join(' | ')||'no errors');await b.close()})();
