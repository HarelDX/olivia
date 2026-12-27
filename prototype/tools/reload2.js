const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c0=await b.newContext({...devices['iPhone 13']});const p=await c0.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const c=async s=>{await p.locator(s).first().click()};const t=async s=>{await p.getByText(s,{exact:true}).first().click()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
await t('בואי נתחיל'); await p.fill('#f1','נועה'); await p.fill('#f2','050-1234567');
await c('[data-v=date]'); await c('[data-a=day][data-v="20"]'); await c('[data-a=register]');await p.waitForSelector('#sms');await p.fill('#sms','1234');await p.click('[data-a=smsOk]'); await t('קדימה');
await p.fill('#g','דניאל'); await c('#kn'); await t('150–300'); await p.waitForTimeout(400); await t('גן אירועים'); await p.waitForTimeout(400);
await t('שמלה'); await c('[data-v=knowDone]'); await t('המשך'); await t('חברי את היומן שלי'); await c('.ios-bt [data-v=cal]');await p.waitForTimeout(800);
console.log('first: coach',await p.locator('.coach').count());await c('[data-a=tourSkip]');await p.waitForTimeout(1200);
await c('[data-a=tab][data-v=plan]');await p.waitForTimeout(500);if(await p.locator('[data-a=tourSkip]').count())await c('[data-a=tourSkip]');await c('[data-a=task][data-v=venue]');await p.waitForTimeout(600);console.log('venue first: chk',await p.locator('.chk-ov').count());await c('[data-a=chkOk]');await p.waitForTimeout(1200);
await p.reload();await p.waitForTimeout(2000);if(await p.locator('[data-a=tourSkip]').count())await c('[data-a=tourSkip]');await c('[data-a=tab][data-v=plan]');await p.waitForTimeout(500);if(await p.locator('[data-a=tourSkip]').count())await c('[data-a=tourSkip]');await c('[data-a=task][data-v=venue]');await p.waitForTimeout(600);console.log('after reload: chk',await p.locator('.chk-ov').count());
console.log(er.join('|')||'no errors');await b.close()})()
