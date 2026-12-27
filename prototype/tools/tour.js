const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
await ctx.addInitScript(()=>{if(!sessionStorage.seeded){sessionStorage.seeded=1;localStorage.setItem('olivia-proto-v1',JSON.stringify({S:{name:'נועה',user:'noa',groom:'דניאל',date:'2027-06-20T00:00:00.000Z',guestsEst:'150–300'}}))}});
const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const W=()=>p.waitForTimeout(350);let k=0;const shot=async n=>{const o=await p.evaluate(()=>{const f=document.querySelector('.scr');return f&&f.scrollHeight>f.clientHeight+2});await p.screenshot({path:`tour/${String(++k).padStart(2,'0')}-${n}.png`});if(o)console.log('OVERFLOW',n)};
const c=async s=>{await p.evaluate(()=>document.querySelector('.cele')?.remove());try{await p.locator(s).first().click({timeout:4000})}catch(e){throw new Error('click '+s)}await W()};
const tab=async v=>{await p.evaluate(()=>{document.querySelector('.sheetbg')?.click();document.querySelector('.cele')?.remove()});for(let i=0;i<8;i++){const t=p.locator(`.tabs [data-v=${v}]`);if(await t.count()){await t.click();await W();return}await p.locator('.top [data-a=back]').first().click();await W()}throw new Error('tab '+v)};const close=async()=>{await p.evaluate(()=>{document.querySelector('.sheetbg')?.click()});await W()};
await p.goto('http://localhost:4176/');await p.waitForTimeout(800);
try{
await shot('home');await c('[data-v=menu]');await shot('menu');await close();
await tab('plan');await shot('plan1');await c('[data-a=stage][data-v="1"]');await shot('plan2');await c('[data-a=task][data-v=dress]');await shot('dress-empty');await c('[data-v=addVendor]');await p.fill('#vn','סלון לבן');await p.fill('#vp','12000');await c('[data-a=addVendor]');await c('[data-a=vendor]');await shot('dress-q');await c('[data-a=back]');await c('[data-v=sheet]').catch(()=>{});
await tab('plan');await c('[data-a=stage][data-v="2"]');await shot('plan3');await c('[data-a=task][data-v=henna]');await shot('henna');await c('[data-v=expense]');await p.fill('#xn','מקום לחינה');await p.fill('#xa','4000');await c('[data-a=xk][data-v=owed]');await c('[data-a=addExp]');await shot('henna2');
await tab('plan');await c('[data-a=task][data-v=rabbinate]');await c('[data-a=cer]');await shot('prep');
await tab('plan');await c('[data-a=stage][data-v="3"]');await shot('plan4');await c('[data-a=task][data-v=rsvp]');await shot('rsvp1');await c('[data-a=rsvpNext]');await c('[data-a=rpkg][data-v=full]');await shot('rsvp2');await c('[data-a=rsvpNext]');await shot('rsvp3');await c('[data-a=go][data-v=rsvpGuest]');await c('[data-a=gra][data-v=yes]');await shot('guestpage');await c('[data-a=back]');await c('[data-a=rsvpNext]');await c('[data-a=rwhen]');await shot('rsvp4');await c('[data-a=rsvpNext]');await shot('rsvp5');await c('[data-a=rsvpGo]');await c('[data-a=simRsvp]');await shot('rsvp-dash');
await c('[data-a=go][data-v=seating]');await c('[data-a=ssel]');await c('[data-a=stab]');await shot('seating');
await tab('plan');await c('[data-a=stage][data-v="4"]');await shot('plan5');await c('[data-a=task][data-v=kit]');await c('[data-a=chk]');await shot('kit');await c('[data-a=shopFor]');await shot('store-ctx');await c('[data-a=go][data-v=product]');await shot('product');await c('[data-a=addCart]');await shot('cart');await c('[data-a=checkout]');await shot('orders');
await tab('plan');await c('[data-a=stage][data-v="5"]');await shot('plan6');await c('[data-a=task][data-v=day]');await shot('wday');
await tab('plan');await c('[data-a=stage][data-v="6"]');await c('[data-a=task][data-v=after]');await shot('after');
await tab('budget');await shot('budget');await c('[data-v=whatif]');await c('[data-a=wi][data-k=g][data-v="50"]');await shot('whatif');await close();await c('[data-v=forgot]');await shot('forgot');await close();await c('[data-v=budgetSet]');await p.fill('#bud','150000');await c('[data-a=budgetSet]');await shot('budget-set');
await c('.hdr .olb');await c('[data-a=ask]');await shot('olivia');await close();
await tab('guests');await shot('guests');await c('[data-a=sheet][data-v=guestEdit]');await shot('gedit');await close();
await tab('home');await shot('home2');await c('[data-v=menu]');await c('[data-a=menuGo][data-v=cal]');await shot('cal');await c('[data-v=appt]');await shot('appt');await close();
await c('[data-a=back]');await c('[data-v=menu]');await c('[data-a=menuGo][data-v=insp]');await shot('insp');await c('[data-a=back]');
await c('[data-v=menu]');await c('[data-a=menuGo][data-v=events]');await shot('events');await c('[data-a=back]');
await c('[data-v=menu]');await c('[data-a=menuGo][data-v=share]');await c('[data-a=invite]');await shot('invite');await c('[data-a=sendInv]');await shot('share');await c('[data-a=back]');
await c('[data-v=menu]');await c('[data-a=menuGo][data-v=settings]');await shot('settings');
}catch(e){console.log('FAIL',e.message.split('\n')[0],'at shot',k)}
console.log(er.join(' | ')||'no errors');await b.close()})()
