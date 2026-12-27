const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c0=await b.newContext({...devices['iPhone 13']});const p=await c0.newPage();await p.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1});const er=[];p.on('pageerror',e=>er.push(e.message));
const c=async s=>{await p.locator(s).first().click()};const t=async s=>{await p.getByText(s,{exact:true}).first().click()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
await t('בואי נתחיל'); await p.fill('#f1','נועה'); await p.fill('#f2','050-1234567');
await c('[data-v=date]'); await c('[data-a=day][data-v="20"]'); await c('[data-a=register]');await p.waitForSelector('#sms');await p.fill('#sms','1234');await p.click('[data-a=smsOk]'); await t('קדימה');
await p.fill('#g','דניאל'); await c('#kn'); await t('150–300'); await p.waitForTimeout(400); await t('גן אירועים'); await p.waitForTimeout(400);
await t('שמלה'); await c('[data-v=knowDone]'); await t('המשך'); await t('חברי את היומן שלי'); await c('.ios-bt [data-v=cal]');await p.waitForTimeout(800);
const sh=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'nf-'+n+'.png'})};
// 4 hebrew date in settings
await c('[data-a=sheet][data-v=menu]');await c('[data-a=menuGo][data-v=settings]');await sh('settings');
console.log('heb in settings:',await p.locator('text=/ב(סיוון|תמוז|אב|אייר|ניסן|אדר|שבט|טבת|כסלו|חשוון|תשרי|אלול)/').count());
// 5 offline
await c('[data-a=fakeOff]');await sh('offbar');
// 6 export (download)
await c('[data-a=fakeOff]');const dl=p.waitForEvent('download',{timeout:5000}).catch(()=>null);await c('[data-a=exportAll]');const D=await dl;console.log('download:',D?D.suggestedFilename():'none');
// 1 logout -> login
await c('[data-a=sheet][data-v=logout]');await c('[data-a=logout]');await p.waitForTimeout(800);await sh('opening');
await c('[data-a=go][data-v=login]');await sh('login');await p.fill('#lph','052-9999999');await c('[data-a=login]');await p.fill('#sms','1111');await c('[data-a=smsOk]');await p.waitForTimeout(300);
// (no password any more: login is phone + SMS code)
await p.fill('#lph','0501234567');await c('[data-a=login]');await p.fill('#sms','1111');await c('[data-a=smsOk]');await p.waitForTimeout(2000);
console.log('after login:',await p.evaluate(()=>document.querySelector('#app').dataset.s));
// 3 gifts with guests
await c('.starthere').catch(()=>{});await c('[data-a=go][data-v=guests]').catch(()=>{});
for(const n of ['סבתא רחל','דוד משה']){await c('[data-v=guest]');await p.fill('#gn',n);await p.fill('#gp','052-99988'+(n.length%10)+'7');await c('[data-a=addGuest]');await p.waitForTimeout(300)}
await c('[data-a=back]');await c('[data-a=back]').catch(()=>{});
await c('[data-a=sheet][data-v=menu]');await c('[data-a=menuGo][data-v=gifts]');await sh('gifts');
await c('[data-a=gift] >> nth=0');await p.fill('#gam','1000');await c('[data-a=giftType][data-v="צ׳ק"]');await sh('gift-sheet');await c('[data-a=giftSave]');
await c('[data-a=giftNew]');await p.fill('#gnm','השכנים');await p.fill('#gam','500');await c('[data-a=giftSave]');await sh('gifts2');
await c('[data-a=sheet][data-v=thanks]');await sh('thanks');await c('[data-a=sendThanks]');await sh('gifts3');
console.log(er.join('|')||'no errors');await b.close()})()