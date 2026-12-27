const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c0=await b.newContext({...devices['iPhone 13']});const p=await c0.newPage();await p.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1});const er=[];p.on('pageerror',e=>er.push(e.message));
const c=async s=>{await p.locator(s).first().click()};const t=async s=>{await p.getByText(s,{exact:true}).first().click()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
await t('בואי נתחיל'); await p.fill('#f1','נועה'); await p.fill('#f2','noa'); await p.fill('#f3','x');
await c('[data-v=date]'); await c('[data-a=day][data-v="20"]'); await c('[data-a=register]'); await t('קדימה');
await p.fill('#g','דניאל'); await c('#kn'); await t('150–300'); await p.waitForTimeout(400); await t('גן אירועים'); await p.waitForTimeout(400);
await t('שמלה'); await c('[data-v=knowDone]'); await t('המשך'); await t('חברי את היומן שלי'); await c('.ios-bt [data-v=cal]');await p.waitForTimeout(800);
await p.waitForTimeout(500);const of=await p.evaluate(()=>{const s=document.querySelector('.scr');return [s.scrollHeight,s.clientHeight]});console.log('iPhone 13',of);await p.screenshot({path:'hs13.png'});
await c('.hstore');await p.waitForTimeout(400);console.log('went to:',await p.evaluate(()=>(document.querySelector('h1')||{}).textContent));console.log(er.join('|')||'no errors');await b.close()})()