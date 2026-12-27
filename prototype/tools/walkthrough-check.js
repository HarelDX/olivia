const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
await ctx.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'050-1234567',groom:'דניאל',date:'2027-06-20T00:00:00.000Z',guestsEst:'150–300'}}))});
const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const c=async s=>{await p.locator(s).first().click()};
const ev=(f,a)=>p.evaluate(([src,a])=>window.__x('('+src+')('+JSON.stringify(a)+')'),[f.toString(),a]);const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:'nf_'+n+'.png'})};
const H=()=>ev(()=>(document.querySelector('h1')||{}).textContent);
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
// 1
console.log('1 before:',await ev(()=>document.querySelector('.htask')?.innerText.replace(/\n/g,' ')));
await ev(()=>{S.guests.push({id:'gx',name:'דנה',phone:'0501',partySize:2,side:'צד הכלה',priority:'must'});const v=S.vendors.find(x=>x.taskId==='venue');go('vtask',{id:'venue'});S._closeOk=v.id;A.closeV(null,{v:v.id});S.celebrate=null;stack=[{s:'home'}];render()});
console.log('1 after :',await ev(()=>document.querySelector('.htask')?.innerText.replace(/\n/g,' ')));
// 2
console.log('2 venue h1:',await ev(()=>{const m=V.venueQ(S.vendors.find(x=>x.taskId==='venue')).match(/<h1[^>]*>([^<]*)</);return m&&m[1]}));
// 3 small phone
const p2=await (await b.newContext({...devices['iPhone SE'],deviceScaleFactor:1})).newPage();await p2.addInitScript(()=>{window.__NOTOUR=1;window.__NOTIP=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'050-1234567',groom:'דניאל',date:'2027-06-20T00:00:00.000Z'}}))});
await p2.goto('http://localhost:4176/');await p2.waitForTimeout(900);console.log('3 SE home scroll:',await p2.evaluate(()=>{const s=document.querySelector('.scr');return [s.scrollHeight,s.clientHeight]}));await p2.screenshot({path:'nf_se.png'});
// 5 who pays
await ev(()=>go('closed',{id:'venue'}));await shot('closed');console.log('5 payer chips:',await p.locator('.payer .chip').count());
await c('.payer [data-v=mine]');await ev(()=>{stack=[{s:'home'}];go('budget')});await shot('budget');console.log('5 whopays:',await ev(()=>document.querySelector('.whopays')?.innerText.replace(/\n/g,' ')));
await ev(()=>{sheet='expense';render()});console.log('5 expense payer:',await p.locator('.payer .chip').count());await ev(()=>{sheet=null;render()});
// 6/7
for(const id of ['chuppah','songs']){await ev(id=>go('task',{id}),id);console.log(id,'h1:',await H(),'fields:',await p.locator('[data-fill]').count());
 await p.locator('[data-fill]').first().fill('בדיקה');await c('[data-a=fillSend]');await p.waitForTimeout(300);await shot(id)}
console.log('6 in plan:',await ev(()=>JR.some(s=>s.tasks.includes('chuppah'))));
await ev(()=>{sheet='menu';render()});console.log('menu tiles:',await p.locator('[data-a=menuTask]').count());await ev(()=>{sheet=null;render()});
// 8
await ev(()=>go('wday'));console.log('8 tip rows:',await p.locator('[data-tip]').count());await p.locator('[data-tip="מלצרים"]').fill('500');await p.locator('[data-tip="מלצרים"]').dispatchEvent('change');await shot('wday');console.log('8 total:',await ev(()=>[...document.querySelectorAll('p')].map(x=>x.textContent).find(t=>t.includes('סה״כ טיפים'))));
// 10
await ev(()=>go('settings'));console.log('10 week toggle:',await p.locator('[data-v=week]').count(),'link:',await p.locator('[data-v=weekly]').count());
await ev(()=>{sheet='weekly';render()});await shot('weekly');await ev(()=>{sheet=null;render()});
// 11
await ev(()=>{stack=[{s:'home'}];go('guests')});console.log('11 link:',await p.locator('[data-v=parentLink]').count());await shot('guests');
await ev(()=>{sheet='parentLink';render()});await c('[data-a=plSide][data-v=his]');await c('[data-a=plPreview]');await p.fill('#pan','יוסי');await p.fill('#pas','2');await c('[data-a=paAdd]');await shot('parent');
console.log('11 added side:',await ev(()=>S.guests.find(g=>g.name==='יוסי')?.side));
// 4 login: logout then phone+code
await ev(()=>{stack=[{s:'home'}];go('settings')});await c('[data-a=sheet][data-v=logout]');await c('[data-a=logout]');await p.waitForTimeout(500);
await c('[data-a=go][data-v=login]');await shot('login');await p.fill('#lph','050-1234567');await c('[data-a=login]');await shot('sms');await p.fill('#sms','1234');await c('[data-a=smsOk]');await p.waitForTimeout(800);
console.log('4 after login:',await ev(()=>document.querySelector('#app').dataset.s));
console.log(er.join('|')||'no errors');await b.close()})();
