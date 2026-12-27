const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c0=await b.newContext({...devices['iPhone 13']});const p=await c0.newPage();await p.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1});const er=[];p.on('pageerror',e=>er.push(e.message));
const c=async s=>{await p.locator(s).first().click()};const t=async s=>{await p.getByText(s,{exact:true}).first().click()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
await t('בואי נתחיל'); await p.fill('#f1','נועה'); await p.fill('#f2','050-1234567');
await c('[data-v=date]'); await c('[data-a=day][data-v="20"]'); await c('[data-a=register]');await p.waitForSelector('#sms');await p.fill('#sms','1234');await p.click('[data-a=smsOk]'); await t('קדימה');
await p.fill('#g','דניאל'); await c('#kn'); await t('150–300'); await p.waitForTimeout(400); await t('גן אירועים'); await p.waitForTimeout(400);
await t('שמלה'); await c('[data-v=knowDone]'); await t('המשך'); await t('חברי את היומן שלי'); await c('.ios-bt [data-v=cal]');await p.waitForTimeout(800);
const sh=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'ev-'+n+'.png'})};
await c('[data-a=sheet][data-v=menu]');await c('[data-a=menuGo][data-v=events]');await c('[data-a=go][data-v=event][data-id=henna]');await sh('henna');
await c('[data-a=evItem][data-v="0"]');await sh('sheet');await p.fill('#eit','גן ורדים, רחוב הדקל 4');await p.fill('#eia','3500');await c('[data-a=evItemSave]');await sh('henna2');
await c('[data-a=evchk][data-v="2"]');await p.waitForTimeout(200);
await c('[data-a=evItem][data-v="0"]');await p.fill('#eia','4000');await c('[data-a=evItemSave]');await p.waitForTimeout(300);
console.log('budget:',await p.locator('.trio button b').textContent());
await c('[data-a=back]');await c('[data-a=go][data-v=event][data-id=ready]');await sh('ready');
const of=await p.evaluate(()=>{const s=document.querySelector('.fill.scrl');return [s.scrollHeight,s.clientHeight]});console.log('ready list',of);
await c('[data-a=tlAdd]');await sh('tladd');await c('[data-a=closeSheet]').catch(()=>p.mouse.click(195,60));await p.waitForTimeout(300);console.log('rows',await p.locator('.tl2 li').count());
await c('.tl2 li >> nth=1');await p.fill('#tlo','רחוב הדקל 4, תל אביב');await c('[data-a=tlSave]');await sh('ready2');
await c('[data-a=back]');await c('[data-a=back]');await c('[data-a=sheet][data-v=menu]');await c('[data-a=menuGo][data-v=wday]');await sh('wday');
console.log(er.join('|')||'no errors');await b.close()})()