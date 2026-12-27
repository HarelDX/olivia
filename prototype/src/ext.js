// ===================== EXT: the full app =====================
const sv=(p,w=24)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
Object.assign(I,{
 menu:sv('<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'),
 spark:sv('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'),
 dress:sv('<path d="M9 3h6l-1.2 5 4.2 12H6l4.2-12z"/><path d="M10.2 8h3.6"/>'),
 brush:sv('<path d="M14.5 4.5l5 5-8 8-5-5z"/><path d="M6.5 12.5L4 20l7.5-2.5"/>'),
 comb:sv('<path d="M4 8h16v3H4z"/><path d="M6 11v7M9 11v7M12 11v7M15 11v7M18 11v7"/>'),
 flower:sv('<circle cx="12" cy="9" r="2.5"/><path d="M12 6.5a2.5 2.5 0 1 1 2.4 1.8M12 6.5a2.5 2.5 0 1 0-2.4 1.8M14.4 8.3a2.5 2.5 0 1 1-1 3.9M9.6 8.3a2.5 2.5 0 1 0 1 3.9"/><path d="M12 11.5V21M12 17c-2 0-3.5-1-4-3M12 17c2 0 3.5-1 4-3"/>'),
 tie:sv('<path d="M10 3h4l-1 3 2 9-3 5-3-5 2-9z"/>'),
 ring:sv('<circle cx="12" cy="14" r="6"/><path d="M10 5l2-2 2 2-2 2z"/>'),
 mail:sv('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
 bus:sv('<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 20v-3M16 20v-3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>'),
 glass:sv('<path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 14v6M8 21h8"/>'),
 star:sv('<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z"/>'),
 book:sv('<path d="M4 5.5c3-1 5.5-.5 8 1.5 2.5-2 5-2.5 8-1.5V19c-3-1-5.5-.5-8 1.5-2.5-2-5-2.5-8-1.5z"/><path d="M12 7v13"/>'),
 gift:sv('<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M3.5 12.5h17M12 9v11"/><path d="M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zm0 0c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>'),
 image:sv('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/>'),
 share:sv('<circle cx="17" cy="6" r="2.5"/><circle cx="7" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M9.2 10.9l5.6-3.3M9.2 13.1l5.6 3.3"/>'),
 clock:sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
 sun:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
 drop:sv('<path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>'),
 plane:sv('<path d="M21 4L3 11l6.5 2.5L12 20l3-6 6-10z"/><path d="M9.5 13.5L21 4"/>'),
 seat:sv('<circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="3.8" r="1.4"/><circle cx="12" cy="20.2" r="1.4"/><circle cx="3.8" cy="12" r="1.4"/><circle cx="20.2" cy="12" r="1.4"/>'),
 send:sv('<path d="M20.5 3.5L3.5 10.5l6.5 3 3 6.5z"/><path d="M10 13.5l4-4"/>'),
 bag:sv('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
 gear:sv('<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.4 2.8-.6.6 2.8 2.4 1.6-1.4 2.5 1.4 2.5-2.4 1.6-.6 2.8-2.8-.6L12 21.2l-1.6-2.4-2.8.6-.6-2.8-2.4-1.6L6 12.5 4.6 10l2.4-1.6.6-2.8 2.8.6z"/>'),
 phone:sv('<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',20),
 pin:sv('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
 plus:sv('<path d="M12 5v14M5 12h14"/>',20),
 copy:sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',20),
 party:sv('<path d="M4 20l4.5-12L16 15.5z"/><path d="M13 4c0 1.5 1 2 2 2M19 9c-1.5 0-2 1-2 2M15 3l.5 1M20 5l-1 .5M21 11l-1-.2"/>'),
 list:sv('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>')
});
const OLB=`<button class="olb" data-a="sheet" data-v="olivia" aria-label="לשאול את אוליביה">${I.spark}</button>`;
const FAB='';const hdr=(t,st='')=>`<div class="hdr" style="${st}"><h1>${t}</h1>${OLB}</div>`;
const ds2=d=>d?`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}`:'';
const isoD=d=>d?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`:'';
const num=x=>+String(x||'').replace(/\D/g,'')||0;

// ---------- more vendor categories (same 5-question pattern as the DJ) ----------
const Qn=(lbl)=>['name',lbl,'text','שם','',a=>'','שם'];
const Q1=(k,q,o,tip,bad,re,cl)=>[k,q,'one',o,tip,a=>a===bad?re:'',cl];
const Qt=(k,q,ph,tip,cl)=>[k,q,'texts',ph,tip,a=>'',cl];
const CATS={
 dress:{name:'שמלת כלה',icon:I.dress,add:'+ הוספת סלון',close:'סגרנו שמלה! ♡',q:[Qn('שם הסלון או המעצבת'),Qt('fit','כמה מדידות כלולות?','כמה?','בדרך כלל צריך 3–4 מדידות','מדידות'),Q1('buy','קנייה, השכרה או תפירה?',['קנייה','השכרה','תפירה'],'בהשכרה כדאי לדעת מתי מחזירים','השכרה','כדאי לרשום מתי ואיפה מחזירים את השמלה','סוג'),Qt('ready','מתי השמלה מוכנה?','תאריך','כדאי שתהיה מוכנה שבועיים לפני','מוכנה'),QDEP,QCAN]},
 makeup:{name:'איפור',icon:I.brush,add:'+ הוספת מאפרת',close:'סגרנו איפור! ♡',q:[Qn('שם המאפרת'),Q1('travel','מגיעה אלייך בלי תוספת?',['כן','לא'],'נסיעות לפעמים עולות בנפרד','לא','כדאי לשאול כמה עולה הנסיעה','נסיעה'),Q1('stay','נשארת לתיקונים בערב?',['כן','לא'],'ליווי חוסך דאגה בזמן הריקודים','','','ליווי'),QDEP,QCAN]},
 hair:{name:'שיער',icon:I.comb,add:'+ הוספת מעצבת שיער',close:'סגרנו שיער! ♡',q:[Qn('שם מעצבת השיער'),Q1('ext','תוספות שיער כלולות?',['כן','לא','לא צריך'],'תוספות לפעמים עולות בנפרד','לא','כדאי לשאול כמה עולות תוספות','תוספות'),Q1('second','תסרוקת שנייה לריקודים?',['כן','לא'],'יש כלות שאוהבות להחליף בערב','','','תסרוקת שנייה'),QDEP,QCAN]},
 design:{name:'עיצוב ופרחים',icon:I.flower,add:'+ הוספת מעצב/ת',close:'סגרנו עיצוב! ♡',q:[Qn('שם המעצב/ת'),Qt('what','מה כלול? (חופה, שולחנות, כניסה)','למשל: חופה','כדאי לבקש רשימה מסודרת','כלול'),Q1('venueok','מתואם עם האולם?',['כן','לא'],'לאולמות יש לפעמים עיצוב משלהם','לא','כדאי לבדוק עם האולם מה מותר','מתואם'),QDEP,QCAN]},
 suit:{name:'חליפה לחתן',icon:I.tie,add:'+ הוספת חנות',close:'סגרנו חליפה! ♡',q:[Qn('שם החנות'),Q1('fix','תיקונים כלולים?',['כן','לא'],'כמעט תמיד צריך תיקון קטן','לא','כדאי לשאול כמה עולים תיקונים','תיקונים'),Qt('ready','מתי החליפה מוכנה?','תאריך','כדאי שתהיה מוכנה שבועיים לפני','מוכנה'),QDEP,QCAN]},
 rings:{name:'טבעות',icon:I.ring,add:'+ הוספת תכשיטן',close:'סגרנו טבעות! ♡',q:[Qn('שם התכשיטן'),Q1('size','התאמת מידה כלולה?',['כן','לא'],'האצבעות משתנות קצת בקיץ','לא','כדאי לשאול כמה עולה התאמת מידה','מידה'),Qt('ready','מתי הטבעות מוכנות?','תאריך','חריטה לוקחת זמן','מוכנות'),QDEP,QCAN]},
 invites:{name:'הזמנות',icon:I.mail,add:'+ הוספת סטודיו',close:'סגרנו הזמנות! ♡',q:[Qn('שם הסטודיו'),Q1('kind','מודפסות או דיגיטליות?',['מודפסות','דיגיטליות','שתיהן'],'הזמנה דיגיטלית חוסכת זמן וכסף','','','סוג'),['qty','כמה הזמנות?','num','כמות','סופרים הזמנות, לא אורחים',a=>'','כמות'],QDEP,QCAN]},
 transport:{name:'הסעות',icon:I.bus,add:'+ הוספת חברת הסעות',close:'סגרנו הסעות! ♡',q:[Qn('שם החברה'),['seats','כמה מקומות?','num','מקומות','כדאי לשאול מי מהאורחים צריך',a=>'','מקומות'],Qt('hours','שעות יציאה וחזרה','למשל: 18:00','סבב חזרה מאוחר חוסך דאגה','שעות'),QDEP,QCAN]},
 bar:{name:'בר ואלכוהול',icon:I.glass,add:'+ הוספת בר',close:'סגרנו בר! ♡',q:[Qn('שם הבר'),Qt('incl','מה כלול? (ברמנים, כוסות, קרח)','מה כלול','כדאי לבקש רשימה מסודרת','כלול'),Q1('venueok','האולם מאשר בר חיצוני?',['כן','לא'],'לא כל אולם מאפשר','לא','כדאי לבדוק עם האולם לפני שסוגרים','האולם מאשר'),QDEP,QCAN]},
 producer:{name:'הפקה',icon:I.star,add:'+ הוספת מפיקה',close:'סגרנו הפקה! ♡',q:[Qn('שם המפיקה'),Q1('day','מלווה ביום החתונה?',['כן','לא'],'ליווי ביום משחרר אותך מכל הלו״ז','','','ליווי'),Qt('scope','מה בדיוק כלול?','מה כלול','כדאי לבקש רשימה מסודרת','כלול'),QDEP,QCAN]},
 readyplace:{name:'מקום התארגנות',icon:I.sun,add:'+ הוספת מקום',close:'סגרנו מקום התארגנות! ♡',q:[Qn('שם המקום'),Qt('hours','מאיזו שעה אפשר להגיע?','שעה','כדאי זמן רגוע לאיפור ולצילומים','שעה'),Q1('light','יש אור טבעי לצילומים?',['כן','לא'],'אור טבעי עושה פלאים בתמונות','','','אור'),QDEP,QCAN]},
 rabbi:{name:'רב לחופה',icon:I.book,add:'+ הוספת רב',close:'סגרנו רב! ♡',q:[Qn('שם הרב'),Q1('reg','מורשה לערוך חופה ברבנות?',['כן','לא','לא יודעת'],'כדאי לוודא לפני שסוגרים','לא','כדאי לבחור רב שמורשה לערוך חופה','מורשה'),Q1('meet','נפגש איתכם לפני החתונה?',['כן','לא'],'פגישה קצרה עושה את החופה אישית','','','פגישה'),QDEP]}
};
const EXTRA=['bar','producer','readyplace','rabbi'];
function catVT(id){const c=CATS[id];return {t:{title:c.name,subtitle:`${c.q.length-1} שאלות שכדאי לשאול`,closeCta:c.close},icon:c.icon,add:c.add,close:c.close}}
function QL(id){return id.startsWith('ph-')?PQ(id.slice(3)):CATS[id]?CATS[id].q:null}

// ---------- the journey ----------
const JR=[
 {title:'רגע אחרי האירוסין',range:'12–9 חודשים לפני',tasks:['guests','venue','photo','dj']},
 {title:'9–6 חודשים לפני',range:'הפרטים האישיים',tasks:['dress','makeup','hair','design','suit','rings']},
 {title:'6–3 חודשים לפני',range:'הזמנות, רבנות וחגיגות',tasks:['invites','rabbinate','kallah','bachelorette','henna','honeymoon']},
 {title:'3–1 חודשים לפני',range:'אישורים ומדידות',tasks:['rsvp','challah','fittings','songs','transport']},
 {title:'החודש האחרון',range:'הכנות אחרונות',tasks:['seating','finalcount','brief','mikveh','ready','kit']},
 {title:'יום החתונה',range:'',tasks:['day']},
 {title:'אחרי החתונה',range:'30 הימים שאחרי',tasks:['after']}];
const TK={
 guests:{t:'רשימת מוזמנים',icon:I.users},venue:{t:'סגירת אולם',icon:I.venue},photo:{t:'צלם וצלם וידאו',icon:I.cam},dj:{t:'די-ג׳יי',icon:I.music},
 rabbinate:{t:'רבנות ונישואין',icon:I.book,screen:'prep'},
 kallah:{t:'הדרכת כלות',icon:I.heart,why:'מפגשים על זוגיות ועל הטבילה, אצל מדריכה שמתאימה לך.',items:['למצוא מדריכה שמתאימה לי','לקבוע מפגש ראשון','לשאול כמה מפגשים צריך']},
 honeymoon:{t:'ירח דבש',icon:I.plane,why:'כדאי להזמין מוקדם, אז המחירים נוחים יותר.',items:['לבחור יעד','לבדוק שהדרכונים בתוקף','להזמין טיסות','להזמין מלון']},
 fittings:{t:'מדידות אחרונות',icon:I.dress,why:'המדידה האחרונה כשבועיים לפני, עם הנעליים.',items:['לקבוע מדידה אחרונה','להביא את הנעליים למדידה','לתאם מי אוספת את השמלה']},
 songs:{t:'שירים לחופה',icon:I.music,why:'השירים של הרגעים הכי מרגשים. שווה לבחור בנחת.',items:['שיר לכניסה לחופה','שיר לשבירת הכוס','שיר לכניסה לאולם','לשלוח את הרשימה לדי-ג׳יי']},
 finalcount:{t:'מספר מנות סופי',icon:I.users,why:'מעדכנים את האולם לפי מי שאישר הגעה, בתאריך שכתוב בחוזה.',items:['לבדוק כמה אישרו הגעה','לבדוק את המינימום בחוזה','לעדכן את האולם']},
 brief:{t:'תדריך לספקים',icon:I.clock,why:'לו״ז אחד לכל הספקים, כדי שאף אחד לא יתקשר אלייך ביום.',items:['לו״ז מסודר לכל ספק','איש קשר ליום עצמו','כתובות ושעות הגעה'],go:'wday',goL:'ללו״ז של היום'},
 kit:{t:'תיק חירום',icon:I.bag,why:'כל הדברים הקטנים שמצילים את הערב.',items:['סיכות ומספריים קטנות','מחט וחוט בצבע השמלה','פלסטרים','כדור לכאב ראש','שפתון ופודרה','מטען לטלפון','נעליים נוחות להחלפה','מים ומשהו לנשנש'],shop:'kit'},
 rsvp:{t:'אישורי הגעה',icon:I.send,screen:'rsvp'},seating:{t:'סידורי הושבה',icon:I.seat,screen:'seating'},day:{t:'לו״ז היום',icon:I.heart,screen:'wday'},after:{t:'אחרי החתונה',icon:I.star,screen:'after'}
};
const EV={
 henna:{name:'חינה',icon:I.party,items:['מקום','תלבושות לחינה','צלם','מוזיקה','עיצוב','מתוקים וכיבוד'],shop:'henna'},
 bachelorette:{name:'מסיבת רווקות',icon:I.party,items:['תאריך שמתאים לחברות','מקום וקונספט','פעילות','אוכל','חלוקת עלויות'],note:'אפשר לתת לשושבינה לנהל את זה ♡',shop:'bach'},
 challah:{name:'הפרשת חלה',icon:I.heart,items:['מקום','רבנית או מנחה','כיבוד','עיצוב','מתנות לאורחות'],shop:'challah'},
 mikveh:{name:'מקווה',icon:I.drop,items:['לבחור מקווה','לקבוע תור','להכין תיק','לתאם עם הדרכת הכלות'],noGuests:1},
 ready:{name:'יום ההתארגנות',icon:I.sun,items:['מקום התארגנות','שושבינות','איפור ושיער','צלם','ארוחת בוקר','הסעה לאולם'],shop:'ready'}
};
Object.entries(CATS).forEach(([k,c])=>{if(!TK[k])TK[k]={t:c.name,icon:c.icon,cat:1}});
Object.entries(EV).forEach(([k,e])=>{TK[k]={t:e.name,icon:e.icon,ev:1}});
Object.assign(S,{hidden:{},extra:[],stage:null,chk:{},ev:{},exp:[],est:[],budget:0,appts:[],insp:[],cart:[],orders:[],rsvp:{active:false,step:1,pkg:'',when:'',remind:true,msg:''},tables:[{id:'t1',name:'שולחן 1',cap:12,g:[]},{id:'t2',name:'שולחן 2',cap:12,g:[]},{id:'t3',name:'שולחן 3',cap:10,g:[]}],team:[],timeline:null,ceremony:'',notif:{pay:true,task:true,meet:true},chat:[],gq:'',gf:'all',bf:'all',sel:null,ictx:'הכל',sctx:null,recv:{}});
const stageTasks=i=>JR[i].tasks.concat(i===1?S.extra.filter(x=>!JR.some(s=>s.tasks.includes(x))):[]);
const allTasks=()=>JR.flatMap((s,i)=>stageTasks(i));
const relevant=()=>allTasks().filter(t=>!S.hidden[t]);
const isDoneT=t=>!!S.done[t];
const curStage=()=>{if(S.stage!=null)return S.stage;const i=JR.findIndex((s,k)=>stageTasks(k).some(t=>!S.hidden[t]&&!isDoneT(t)));return i<0?0:i};
const nextTask=()=>{for(let i=0;i<JR.length;i++){const t=stageTasks(i).find(t=>!S.hidden[t]&&!isDoneT(t));if(t)return t}return null};
const tt=t=>TK[t]?TK[t].t:t;
const evS=id=>(S.ev[id]??={date:'',guests:'',done:{}});
const chkS=id=>(S.chk[id]??={});
const allPays=()=>Object.entries(S.payments).flatMap(([id,P])=>(P||[]).map((p,k)=>({...p,k,id,name:catName(id)})));
const catName=id=>id==='venue'?'אולם':id==='dj'?'די-ג׳יי':id.startsWith('ph-')?PT[id.slice(3)]:CATS[id]?CATS[id].name:tt(id);
const guestTot=()=>S.guests.reduce((a,g)=>a+g.partySize,0);
const noPhone=()=>S.guests.filter(g=>!String(g.phone||'').replace(/\D/g,'').match(/^0\d{8,9}$/));
const st=t=>{const vs=S.vendors.filter(v=>v.taskId===t),cv=S.vendors.find(v=>v.id===S.closed[t]);
 if(CATS[t])return cv?'נסגר ♡ '+cv.name:vs.length?`${vs.length} ברשימה`:'עוד לא התחלנו';
 if(EV[t]){const e=evS(t),n=Object.values(e.done).filter(Boolean).length;return S.done[t]?'בוצע ♡':e.date?fdate(new Date(e.date)):n?`${n}/${EV[t].items.length}`:'עוד לא התחלנו'}
 if(TK[t]&&TK[t].items){const n=Object.values(chkS(t)).filter(Boolean).length;return S.done[t]?'בוצע ♡':n?`${n}/${TK[t].items.length}`:'עוד לא התחלנו'}
 if(t==='rsvp')return S.rsvp.active?`פעיל · ${rsvpCount().yes} אישרו`:'מתחילים כחודשיים לפני';
 if(t==='seating'){const a=S.tables.reduce((x,tb)=>x+tb.g.length,0);return a?`${a} הוזמנו לשולחנות`:'אחרי אישורי ההגעה'}
 if(t==='rabbinate')return S.ceremony||'מה מתאים לכם?';
 if(t==='day')return S.date?fdate(S.date):'עוד נקבע ♡';if(t==='after')return 'סוגרים בנחת';return ''};

// ---------- journey screen ----------
V.plan=()=>{const i=curStage(),ts=stageTasks(i).filter(t=>!S.hidden[t]),n=ts.length;
 const rel=relevant(),dn=rel.filter(isDoneT).length;
 const P=[[50,95]];for(let k=0;k<n;k++)P.push([k%2?30:70,95-(k+1)*(89/(n+1))]);P.push([50,9]);
 const d=P.map(([x,y],k)=>(k?'C':'M')+(k?`${P[k-1][0]} ${(P[k-1][1]+y)/2} ${x} ${(P[k-1][1]+y)/2} `:'')+`${x} ${y}`).join(' ');
 const node=(t,k)=>{const [x,y]=P[k+1],done=isDoneT(t),s=st(t),live=s&&s!=='עוד לא התחלנו';
  return `<button class="pn ${done?'done':live?'live':''} ${S.celebrate===t?'pop':''} ${x>50?'r':'l'}" style="left:${x}%;top:${y}%" data-a="task" data-v="${t}" aria-label="${esc(tt(t))}: ${esc(s)}"><span class="pb">${done?I.check:TK[t]?.icon||I.list}</span><span class="pl"><b>${esc(tt(t))}</b><small>${esc(s)}</small></span></button>`};
 const cele=S.celebrate?`<div class="cele" data-a="celeOk">${Array.from({length:26},(_,k)=>`<i style="left:${(k*37)%100}%;animation-delay:${(k%7)*.12}s;background:${['#E7B3C1','#F6E3A8','#CFE0C8','#F4C9B8','#fff'][k%5]}"></i>`).join('')}<div class="cele-c"><b>כל הכבוד ♡</b><span>עוד צעד קטן בדרך לחתונה</span></div></div>`:'';
 const goal=i<4?['השלב הבא',JR[i+1].title]:i===4?['היום הגדול',S.date?ds2(S.date)+'.'+S.date.getFullYear():'עוד נקבע ♡']:i===5?['מזל טוב ♡','']:['סיימנו ♡',''];
 return `<div class="scr" style="padding-bottom:0">${hdr('המסע שלי')}
<div class="stg"><button class="ib" data-a="stage" data-v="${i-1}" ${i?'':'disabled'} aria-label="השלב הקודם">${I.back}</button><div><b>${esc(JR[i].title)}</b><small>${esc(JR[i].range)}${JR[i].range?' · ':''}שלב ${i+1} מתוך ${JR.length}</small></div><button class="ib" data-a="stage" data-v="${i+1}" ${i<JR.length-1?'':'disabled'} aria-label="השלב הבא" style="transform:scaleX(-1)">${I.back}</button></div>
<div class="dots" aria-hidden="true">${JR.map((s,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
<div class="path fill ${n>4?'many':''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#E6CFC7" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 11" vector-effect="non-scaling-stroke"/></svg>
<div class="pn start" style="left:50%;top:95%"><span class="pb sm">${i?I.check:I.rings}</span><span class="pl"><small>${i?'השלב הקודם':'האירוסין'}</small></span></div>
${ts.map(node).join('')}
${i<4?`<button class="pn goal nextst" style="left:50%;top:9%" data-a="stage" data-v="${i+1}" aria-label="לשלב הבא: ${esc(JR[i+1].title)}"><span class="pb">${I.back.replace('<svg','<svg style="transform:rotate(-90deg)"')}</span><span class="pl"><b>${goal[0]}</b><small>${esc(goal[1])}</small></span></button>`:`<div class="pn goal" style="left:50%;top:9%"><span class="pb">${I.heart}</span><span class="pl"><b>${goal[0]}</b><small>${goal[1]}</small></span></div>`}</div>
<div style="display:flex;justify-content:center;align-items:center;gap:4px;margin:0 0 6px"><span class="xs mut">${dn} מתוך ${rel.length} משימות ♡ אין סדר נכון</span><button class="lnk" data-a="sheet" data-v="more" style="margin:0;font-size:14px;min-height:44px;min-width:56px;color:var(--acc)">+ עוד</button></div>${cele}${FAB}</div>${tabs('plan')}`};
A.stage=(e,d)=>{S.stage=Math.max(0,Math.min(JR.length-1,+d.v));render()};
SH.more=()=>{const hid=Object.keys(S.hidden).filter(k=>S.hidden[k]);return `<h2>להוסיף למסע</h2><p class="sm mut" style="margin:-4px 0 8px">ספקים שלא כולן צריכות. מה שתוסיפי יופיע בשלב 2.</p><div class="scrl" style="max-height:52vh">${EXTRA.map(k=>`<button class="ck ${S.extra.includes(k)?'on':''}" data-a="extra" data-v="${k}"><span class="box">${S.extra.includes(k)?I.check:''}</span><span class="t">${CATS[k].name}</span></button>`).join('')}
<button class="ck" data-a="sheet" data-v="custom"><span class="box" style="color:var(--acc);border-style:dashed">${I.plus}</span><span class="t">ספק או משימה משלי</span></button>
${hid.length?`<p class="xs mut" style="margin:12px 0 2px">הסתרת (לחיצה מחזירה):</p>${hid.map(k=>`<button class="ck" data-a="unhide" data-v="${k}"><span class="box" style="color:var(--acc)">${I.plus}</span><span class="t">${esc(tt(k))}</span></button>`).join('')}`:''}</div>`};
A.extra=(e,d)=>{S.extra=S.extra.includes(d.v)?S.extra.filter(x=>x!==d.v):[...S.extra,d.v];render()};
A.unhide=(e,d)=>{delete S.hidden[d.v];sheet=null;render();toast('חזר למסע ✓')};
A.hide=(e,d)=>{S.hidden[d.v]=true;stack.pop();render();toast('הוסתר. אפשר להחזיר מ"+ עוד"')};
SH.custom=()=>`<h2>ספק או משימה משלי</h2><div class="field"><input class="inp" id="cun" placeholder="למשל: צלמת בוק" aria-label="שם" autocomplete="off"></div><button class="btn" data-a="addCustom">הוספה למסע</button>`;
A.addCustom=()=>{const n=$('#cun').value.trim();if(!n){toast('צריך שם');return}const id='c'+Date.now();CATS[id]={name:n,icon:I.star,add:'+ הוספת ספק',close:'סגרנו! ♡',q:[Qn('שם הספק'),['note','מה חשוב לבדוק?','textrow','הערות','כתבי לעצמך מה חשוב לך',a=>'','הערות'],QDEP,QCAN]};TK[id]={t:n,icon:I.star,cat:1};S.extra.push(id);S.stage=1;sheet=null;render();toast('נוסף לשלב 2 ✓')};
const hideLnk=id=>`<button class="lnk" data-a="hide" data-v="${id}" style="margin:0 auto;font-size:14px">לא רלוונטי לי</button>`;
A.task=(e,d)=>{const t=d.v;if(t==='guests')go('guests');else if(t==='venue')go('vtask',{id:'venue'});else if(t==='photo')go(S.photoWant.length?'vtask':'photoWant',{id:'photo'});else if(t==='dj'||CATS[t])go('vtask',{id:t});else if(EV[t])go('event',{id:t});else if(TK[t]&&TK[t].screen)go(TK[t].screen);else go('task',{id:t})};

// generic vtask additions (empty state + hide)
const _vtask=V.vtask;V.vtask=()=>{const id=cur().id;let h=_vtask();if(!CATS[id]||S.closed[id])return h;
 if(!vfor(id).length)h=h.replace('<div class="list" style="padding-top:4px">',`<div class="list" style="padding-top:4px"><div class="card center" style="padding:20px 16px;margin-bottom:8px"><div style="color:var(--acc);display:flex;justify-content:center;margin-bottom:6px">${CATS[id].icon}</div><b>עוד אין כאן ספקים</b><p class="sm mut" style="margin:4px 0 0">מצאת ${esc(CATS[id].name.includes(' ')?'ספק':CATS[id].name)} שמעניין אותך? מוסיפים אותו, ואוליביה תעזור לבדוק ולהשוות ♡</p></div>`);
 return h.replace(/<\/div>$/,`${vfor(id).length>1?'':'<div class="fill"></div>'}${hideLnk(id)}</div>`)};
const _addV=A.addVendor;A.addVendor=(e,d)=>{const id=cur().id;if(CATS[id]){const n=$('#vn').value.trim(),p=num($('#vp').value);if(!n){toast('צריך שם');return}S.vendors.push({id:'x'+Date.now(),taskId:id,type:id,name:n,price:p});sheet=null;render();return}_addV(e,d)};
const _shAdd=SH.addVendor;SH.addVendor=()=>_shAdd().replace(/<\/button>$/,`</button><label class="lnk" style="display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer">${I.camS} או צילום הצעה / צילום מסך<input type="file" accept="image/*,application/pdf" data-f="offer" style="display:none"></label>`);
SH.offer=()=>`<h2>בדקי שהפרטים נכונים</h2><div style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><div class="miniph" style="background-image:url('${S.offerImg||''}')"></div><p class="sm mut" style="margin:0">בגרסה האמיתית אוליביה תקרא את ההצעה ותמלא את השם והמחיר. את מאשרת לפני שזה נכנס.</p></div><div class="field"><input class="inp" id="vn" placeholder="שם הספק" aria-label="שם הספק" autocomplete="off"></div><div class="field"><input class="inp" id="vp" inputmode="numeric" placeholder="מחיר (₪)" aria-label="מחיר"></div><button class="btn" data-a="addVendor">אישור והוספה</button>`;

// ---------- simple task ----------
V.task=()=>{const id=cur().id,k=TK[id],c=chkS(id),n=Object.values(c).filter(Boolean).length;
 const extra=id==='finalcount'?`<div class="beige sm" style="margin-bottom:10px">${S.rsvp.active?`אישרו עד עכשיו: <b>${rsvpCount().yes}</b>`:`ברשימה: <b>${guestTot()}</b> אורחים`}${vq(S.vendors.find(v=>v.id===S.closed.venue)||{id:'_'}).min?` · מינימום באולם: <b>${vq(S.vendors.find(v=>v.id===S.closed.venue)).min}</b>`:''}</div>`:'';
 return `<div class="scr">${top(JR[JR.findIndex(s=>s.tasks.includes(id))]?.title||'המסע שלי',OLB)}<h1 style="margin-bottom:4px">${esc(k.t)}</h1><p class="sm mut" style="margin:0 0 10px">${esc(k.why||'')}</p>${extra}
<div class="card fill scrl" style="padding:4px 14px">${k.items.map((it,j)=>`<button class="ck ${c[j]?'on':''}" data-a="chk" data-v="${j}" aria-pressed="${!!c[j]}"><span class="box">${c[j]?I.check:''}</span><span class="t">${esc(it)}</span></button>`).join('')}</div>
${k.shop?`<button class="lnk" data-a="shopFor" data-v="${k.shop}" style="color:var(--acc)">${I.bag.replace('width="24" height="24"','width="18" height="18" style="vertical-align:-3px"')} יש ערכה מוכנה בחנות של אוליביה</button>`:''}${k.go?`<button class="lnk" data-a="go" data-v="${k.go}" style="color:var(--acc)">${k.goL} ←</button>`:''}
<button class="btn ${S.done[id]?'sec':''}" data-a="toggle" data-v="${id}" style="margin-top:8px">${S.done[id]?'בוצע ✓':n===k.items.length?'סיימתי ♡':'סימנתי כבוצע'}</button>${hideLnk(id)}</div>`};
A.chk=(e,d)=>{const c=chkS(cur().id);c[d.v]=!c[d.v];render()};

// ---------- celebrations ----------
V.events=()=>`<div class="scr">${top('',OLB)}<h1>החגיגות שלנו</h1><p class="sm mut">לכל חגיגה רשימה, אורחות ותקציב משלה. הכל נכנס לתקציב הכללי.</p>
<div class="fill scrl">${Object.entries(EV).map(([k,e])=>`<button class="card vend" data-a="go" data-v="event" data-id="${k}" style="margin-bottom:8px"><div class="thumb">${e.icon}</div><div style="flex:1"><b>${e.name}</b><div class="sm mut">${esc(st(k))}${evCost(k)?' · '+fmt(evCost(k)):''}</div></div>${I.chev}</button>`).join('')}</div>
<button class="btn sec" data-a="sheet" data-v="newEvent">+ חגיגה משלי</button></div>`;
SH.newEvent=()=>`<h2>חגיגה משלי</h2><div class="field"><input class="inp" id="nen" placeholder="למשל: ארוחה משפחתית" aria-label="שם החגיגה" autocomplete="off"></div><button class="btn" data-a="newEvent">הוספה</button>`;
A.newEvent=()=>{const n=$('#nen').value.trim();if(!n){toast('צריך שם');return}const id='e'+Date.now();EV[id]={name:n,icon:I.party,items:['תאריך ומקום','מי מוזמן','אוכל','מה עוד צריך']};TK[id]={t:n,icon:I.party,ev:1};sheet=null;go('event',{id})};
const evCost=k=>S.exp.filter(x=>x.ev===k&&!x.est).reduce((a,x)=>a+x.amount,0)+S.orders.filter(o=>o.ev===k&&o.status!=='בוטלה').reduce((a,o)=>a+o.total,0);
V.event=()=>{const id=cur().id,E=EV[id],e=evS(id),n=Object.values(e.done).filter(Boolean).length,cost=evCost(id),ex=S.exp.filter(x=>x.ev===id);
 return `<div class="scr">${top('החגיגות',OLB)}<h1 style="margin-bottom:2px">${esc(E.name)}</h1>${E.note?`<p class="xs mut" style="margin:0">${E.note}</p>`:''}
<div class="trio"><label><span>${id==='mikveh'?'תור':'תאריך'}</span><input type="date" data-ev="date" value="${e.date}" aria-label="תאריך"></label>${E.noGuests?'':`<label><span>כמה אורחות?</span><input inputmode="numeric" data-ev="guests" value="${e.guests}" placeholder="–" aria-label="כמה אורחות"></label>`}<button data-a="sheet" data-v="expense" data-id="${id}"><span>תקציב</span><b>${cost?fmt(cost):'+ הוצאה'}</b></button></div>
<div class="card fill scrl" style="padding:4px 14px">${E.items.map((it,j)=>`<button class="ck ${e.done[j]?'on':''}" data-a="evchk" data-v="${j}" aria-pressed="${!!e.done[j]}"><span class="box">${e.done[j]?I.check:''}</span><span class="t">${esc(it)}</span></button>`).join('')}
${ex.map(x=>`<button class="ck" data-a="sheet" data-v="expEdit" data-id="${x.id}"><span class="box" style="border-color:transparent;color:var(--acc)">₪</span><span class="t">${esc(x.name)}<small>${fmt(x.amount)}${x.est?' · הערכה':''}</small></span></button>`).join('')}</div>
${E.shop?`<button class="lnk" data-a="shopFor" data-v="${E.shop}" data-id="${id}" style="color:var(--acc)">מתנות${e.guests?` ל-${e.guests} אורחות`:''} בחנות של אוליביה ←</button>`:''}
<div style="display:flex;gap:8px;margin-top:6px">${id==='bachelorette'?`<button class="btn sec" data-a="go" data-v="share" style="flex:1">לשתף עם השושבינה</button>`:''}<button class="btn ${S.done[id]?'sec':''}" data-a="toggle" data-v="${id}" style="flex:1">${S.done[id]?'בוצע ✓':'סימנתי כבוצע'}</button></div></div>`};
A.evchk=(e,d)=>{const x=evS(cur().id);x.done[d.v]=!x.done[d.v];render()};

// ---------- expenses (manual, estimates) ----------
let XP={ev:'wedding',kind:'paid'};
const EVN=()=>[['wedding','חתונה'],...Object.entries(EV).map(([k,e])=>[k,e.name])];
SH.expense=()=>{const pre=cur().s==='event'?cur().id:XP.ev;XP.ev=pre;return `<h2>הוצאה חדשה</h2><div class="field"><input class="inp" id="xn" placeholder="על מה? (למשל: נעליים)" aria-label="על מה" autocomplete="off"></div><div class="field"><input class="inp" id="xa" inputmode="numeric" placeholder="כמה? (₪)" aria-label="סכום"></div>
<div class="field"><label>מה המצב?</label><div class="chips">${[['paid','שולם'],['owed','סגור, עוד לא שולם'],['est','רק הערכה']].map(([k,l])=>`<button class="chip ${XP.kind===k?'on':''}" data-a="xk" data-v="${k}">${l}</button>`).join('')}</div></div>
<div class="field"><label>לאיזו חגיגה?</label><div class="seg">${EVN().map(([k,l])=>`<button class="chip ${XP.ev===k?'on':''}" data-a="xe" data-v="${k}">${esc(l)}</button>`).join('')}</div></div><button class="btn" data-a="addExp">הוספה לתקציב</button>`};
A.xk=(e,d)=>{XP.kind=d.v;const a=$('#xn').value,b=$('#xa').value;render();$('#xn').value=a;$('#xa').value=b};
A.xe=(e,d)=>{XP.ev=d.v;const a=$('#xn').value,b=$('#xa').value;render();$('#xn').value=a;$('#xa').value=b};
A.addExp=()=>{const n=$('#xn').value.trim(),a=num($('#xa').value);if(!n||!a){toast('צריך שם וסכום');return}S.exp.push({id:'x'+Date.now(),name:n,amount:a,ev:XP.ev,est:XP.kind==='est',paid:XP.kind==='paid'});XP={ev:'wedding',kind:'paid'};sheet=null;render();toast('נכנס לתקציב ✓')};
SH.expEdit=()=>{const x=S.exp.find(y=>y.id===cur().xid);if(!x)return '<h2>לא נמצא</h2>';return `<h2>${esc(x.name)}</h2><p class="mut" style="margin:-4px 0 10px">${fmt(x.amount)} · ${x.est?'הערכה':x.paid?'שולם':'עוד לא שולם'} · ${esc(EVN().find(z=>z[0]===x.ev)?.[1]||'')}</p>
${x.est?`<button class="btn" data-a="expSet" data-v="owed">סגרתי את זה</button>`:!x.paid?`<button class="btn" data-a="expSet" data-v="paid">סימון כשולם</button>`:`<button class="btn sec" data-a="expSet" data-v="owed">בעצם עוד לא שולם</button>`}<button class="lnk danger" data-a="expDel">מחיקה</button>`};
A.expSet=(e,d)=>{const x=S.exp.find(y=>y.id===cur().xid);x.est=false;x.paid=d.v==='paid';sheet=null;render()};
A.expDel=()=>{S.exp=S.exp.filter(y=>y.id!==cur().xid);sheet=null;render();toast('נמחק')};
const _sheetA=A.sheet;A.sheet=(e,d)=>{if(d.v==='expEdit'||d.v==='payEdit'||d.v==='guestEdit'||d.v==='inspItem'||d.v==='apptEdit'||d.v==='tlEdit')cur().xid=d.id;if(d.v==='expense'&&cur().s!=='event')XP={ev:S.bf!=='all'?S.bf:'wedding',kind:'paid'};if(d.v==='olivia')S.chat=[];_sheetA(e,d)};

// ---------- budget (approved screen + forecast, budget, extras) ----------
const forgot=[['שינויים בשמלה','dress'],['נעליים',''],['תכשיטים',''],['טיפים לצוות',''],['הסעות','transport'],['לינה לאורחים',''],['שעה נוספת לספקים',''],['אלכוהול','bar'],['דמי משלוח',''],['מתנות',''],['מע״מ שלא כלול בהצעה','']];
const commit=()=>{const rows=Object.entries(S.closed).filter(([,v])=>v).map(([id,vid])=>{const v=S.vendors.find(x=>x.id===vid),P=S.payments[id]||[];return v?{id,v,P,tot:v.price||0,paid:P.filter(p=>p.paid).reduce((a,p)=>a+p.amount,0),ev:'wedding'}:null}).filter(Boolean);
 const xs=S.exp.filter(x=>!x.est).map(x=>({id:x.id,x,tot:x.amount,paid:x.paid?x.amount:0,ev:x.ev}));
 const os=S.orders.filter(o=>o.status!=='בוטלה').map(o=>({id:o.id,o,tot:o.total,paid:o.total,ev:o.ev||'wedding'}));
 return [...rows,...xs,...os]};
V.budget=()=>{const f=S.bf,all=commit(),rows=all.filter(r=>f==='all'||r.ev===f);
 const tot=rows.reduce((a,r)=>a+r.tot,0),paid=rows.reduce((a,r)=>a+r.paid,0),left=tot-paid;
 const est=S.exp.filter(x=>x.est&&(f==='all'||x.ev===f)).reduce((a,x)=>a+x.amount,0),forecast=tot+est,free=S.budget?S.budget-forecast:0;
 const open=[...(!S.closed.venue?['אולם']:[]),...S.photoWant.filter(t=>!S.closed['ph-'+t]).map(t=>PT[t]),...(!S.closed.dj?['די-ג׳יי']:[]),...Object.keys(CATS).filter(k=>JR[1].tasks.includes(k)&&!S.hidden[k]&&!S.closed[k]).map(k=>CATS[k].name)];
 const up=allPays().filter(p=>!p.paid).sort((a,b)=>(a.date?+new Date(a.date):9e15)-(b.date?+new Date(b.date):9e15));
 const nx=f==='all'||f==='wedding'?up[0]:null,late=nx&&nx.date&&new Date(nx.date)<today;
 const byM={};up.forEach(p=>{const key=p.date?new Date(p.date).toLocaleDateString('he-IL',{month:'long'}):'ביום החתונה';byM[key]=(byM[key]||0)+p.amount});
 const evs=[...new Set(all.map(r=>r.ev).concat(S.exp.map(x=>x.ev)))];
 const head=`${hdr('התקציב שלי','margin-top:10px')}<p class="sm mut" style="margin:0 0 4px">אוליביה מעדכנת כאן לבד כל ספק שנסגר וכל תשלום.</p>${evs.length>1||evs.some(x=>x!=='wedding')?`<div class="seg">${[['all','הכל'],...EVN().filter(([k])=>evs.includes(k))].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-a="bf" data-v="${k}">${esc(l)}</button>`).join('')}</div>`:''}`;
 const acts=`<div class="bact"><button class="lnk" data-a="sheet" data-v="expense">+ הוצאה</button><button class="lnk" data-a="sheet" data-v="forgot">מה כלות שוכחות?</button><button class="lnk" data-a="sheet" data-v="whatif">מה אם…?</button></div>`;
 if(!rows.length&&!est)return `<div class="scr">${head}<div class="fill" style="display:flex;flex-direction:column;justify-content:center"><div class="card center" style="padding:26px 20px"><div class="circle" style="width:84px;height:84px;margin:0 auto 12px;color:var(--acc)">${I.wallet}</div><h2 style="margin:0 0 6px">עוד לא סגרתן אף ספק</h2><p class="mut" style="margin:0">ברגע שתסגרי ספק, אוליביה תכניס לכאן את המחיר והתשלומים, בלי להקליד שוב ♡</p></div></div><button class="btn" data-a="tab" data-v="plan">למסע שלי</button>${acts}${FAB}</div>${tabs('budget')}`;
 return `<div class="scr">${head}
<div class="bg-cards"><div class="bc main"><span>סגרתי עד עכשיו</span><b>${fmt(tot)}</b><div class="bar"><i style="width:${tot?paid/tot*100:0}%"></i></div><div class="bsum"><span>עלות סופית צפויה: <b class="${S.budget&&free<0?'over':''}">${fmt(forecast)}</b></span>${S.budget?`<button data-a="sheet" data-v="budgetSet">${free<0?`<span class="over">חריגה של ${fmt(-free)}</span>`:`תקציב פנוי: ${fmt(free)}`}</button>`:`<button data-a="sheet" data-v="budgetSet">הגדרת תקציב (לא חובה)</button>`}</div></div><div class="bc"><span>שילמתי</span><b>${fmt(paid)}</b></div><div class="bc"><span>נשאר לשלם</span><b>${fmt(left)}</b></div></div>
${nx?`<div class="bnext"><button class="chk" data-a="bpay" data-id="${nx.id}" data-v="${nx.k}" aria-label="סימון ${nx.label} ל${nx.name} כשולם"></button><div class="grow"><span class="xs mut">התשלום הבא ${late?'<span class="pill warnp">באיחור</span>':''}</span><b class="sm">${nx.label} ל${esc(nx.name)} · ${fmt(nx.amount)}</b><span class="xs mut">${nx.date?fdate(new Date(nx.date)):'ביום החתונה'}</span></div></div>`:''}
<div class="fill" style="overflow:auto">${rows.map(r=>r.v?`<button class="bv" data-a="go" data-v="vtask" data-id="${r.id}"><div class="grow"><b class="sm">${esc(catName(r.id))} · ${esc(r.v.name)}</b><div class="bar"><i style="width:${r.tot?r.paid/r.tot*100:0}%"></i></div></div><div class="amt"><b>${fmt(r.tot)}</b>נשאר ${fmt(r.tot-r.paid)}</div>${I.chev}</button>`:r.x?`<button class="bv" data-a="sheet" data-v="expEdit" data-id="${r.id}"><div class="grow"><b class="sm">${esc(r.x.name)}</b><span class="xs mut">${r.x.paid?'שולם':'עוד לא שולם'}${r.ev!=='wedding'?' · '+esc(EVN().find(z=>z[0]===r.ev)?.[1]||''):''}</span></div><div class="amt"><b>${fmt(r.tot)}</b></div>${I.chev}</button>`:`<button class="bv" data-a="go" data-v="orders"><div class="grow"><b class="sm">${esc(r.o.title)}</b><span class="xs mut">מהחנות · ${esc(r.o.status)}</span></div><div class="amt"><b>${fmt(r.tot)}</b></div>${I.chev}</button>`).join('')}
${est?`<p class="xs mut" style="margin:8px 2px 4px">הערכות (לא נספרות כ״סגרתי״):</p><div class="bopen">${S.exp.filter(x=>x.est&&(f==='all'||x.ev===f)).map(x=>`<span data-a="sheet" data-v="expEdit" data-id="${x.id}" style="cursor:pointer">${esc(x.name)} · ${fmt(x.amount)}</span>`).join('')}</div>`:''}
${Object.keys(byM).length?`<p class="xs mut" style="margin:8px 2px 4px">מה צריך להכין:</p><div class="bopen">${Object.entries(byM).map(([m,a])=>`<span>${m} · ${fmt(a)}</span>`).join('')}</div>`:''}
${open.length&&f!=='all'?'':open.length?`<p class="xs mut" style="margin:10px 2px 4px">עוד לא נסגר${S.budget?' (התקציב הפנוי צריך להספיק גם לזה)':''}:</p><div class="bopen">${open.map(o=>`<span>${o}</span>`).join('')}</div>`:''}</div>${acts}${FAB}</div>${tabs('budget')}`};
A.bf=(e,d)=>{S.bf=d.v;render()};
A.bpay=(e,d)=>{const p=S.payments[d.id][+d.v];p.paid=true;p.paidOn=new Date();render();toast('סומן כשולם ♡')};
SH.budgetSet=()=>`<h2>התקציב שלי</h2><p class="sm mut" style="margin:-4px 0 10px">לא חובה. אם תכתבי סכום, אוליביה תגיד לך כמה נשאר פנוי ותתריע לפני חריגה.</p><div class="field"><input class="inp" id="bud" inputmode="numeric" value="${S.budget||''}" placeholder="למשל: 150,000 ₪" aria-label="התקציב שלי"></div><button class="btn" data-a="budgetSet">שמירה</button>${S.budget?'<button class="lnk" data-a="budgetClear">בלי תקציב</button>':''}`;
A.budgetSet=()=>{S.budget=num($('#bud').value);sheet=null;render()};A.budgetClear=()=>{S.budget=0;sheet=null;render()};
SH.forgot=()=>`<h2>מה כלות שוכחות?</h2><p class="sm mut" style="margin:-4px 0 8px">רלוונטי לך? כתבי הערכה, והיא תיכנס לעלות הצפויה (לא ל״סגרתי״).</p><div class="scrl" style="max-height:56vh">${forgot.filter(([,c])=>!c||!S.closed[c]).map(([n],j)=>{const x=S.exp.find(y=>y.name===n);return `<div class="row" style="cursor:default;min-height:54px"><b class="grow sm">${n}</b>${x?`<span class="pill okp">${fmt(x.amount)}</span>`:`<input class="inp" data-fg="${j}" inputmode="numeric" placeholder="₪ הערכה" aria-label="הערכה ל${n}" style="width:110px;min-height:42px">`}</div>`}).join('')}</div><button class="btn" data-a="forgotSave" style="margin-top:10px">שמירה</button>`;
A.forgotSave=()=>{document.querySelectorAll('[data-fg]').forEach(i=>{const a=num(i.value);if(a)S.exp.push({id:'x'+Date.now()+i.dataset.fg,name:forgot.filter(([,c])=>!c||!S.closed[c])[+i.dataset.fg][0],amount:a,ev:'wedding',est:true})});sheet=null;render()};
let WI={g:0,ph:0};
SH.whatif=()=>{const vv=S.vendors.find(v=>v.id===S.closed.venue),pp=vv?.pricePerPlate||0,g0=vv?.guests||guestTot(),mn=+vq(vv||{id:'_'}).min||0;const dg=pp?(Math.max(g0+WI.g,mn)-Math.max(g0,mn))*pp:0;const base=commit().reduce((a,r)=>a+r.tot,0)+S.exp.filter(x=>x.est).reduce((a,x)=>a+x.amount,0);const nw=base+dg+WI.ph;
 return `<h2>מה אם…?</h2><p class="sm mut" style="margin:-4px 0 10px">רק משחק עם מספרים. שום דבר לא משתנה באמת.</p>
<div class="field"><label>עוד אורחים${pp?` (${pp} ₪ למנה)`:''}</label><div class="chips">${[0,25,50,100].map(n=>`<button class="chip ${WI.g===n?'on':''}" data-a="wi" data-k="g" data-v="${n}">${n?'+'+n:'כמו עכשיו'}</button>`).join('')}</div>${!pp&&WI.g?'<p class="xs mut">כשתסגרי אולם עם מחיר למנה, אוליביה תחשב את זה.</p>':''}${mn&&WI.g&&g0+WI.g<=mn?`<p class="xs mut">עדיין מתחת למינימום של האולם (${mn}), אז המחיר לא משתנה.</p>`:''}</div>
<div class="field"><label>צלם יקר יותר ב…</label><div class="chips">${[0,2000,4000].map(n=>`<button class="chip ${WI.ph===n?'on':''}" data-a="wi" data-k="ph" data-v="${n}">${n?fmt(n):'כמו עכשיו'}</button>`).join('')}</div></div>
<div class="beige center"><span class="sm mut">העלות הצפויה תהיה</span><div style="font-size:28px;font-weight:800;color:var(--acc)">${fmt(nw)}</div><span class="sm ${S.budget&&nw>S.budget?'over':'mut'}">${nw-base?`${nw>base?'+':''}${fmt(nw-base)} מהיום`:'כמו היום'}${S.budget?` · ${nw>S.budget?'חריגה של '+fmt(nw-S.budget):'נשאר פנוי '+fmt(S.budget-nw)}`:''}</span></div>`};
A.wi=(e,d)=>{WI[d.k]=+d.v;render()};

// payment edit (method, date, receipt, split)
SH.payEdit=()=>{const id=cur().id,k=+cur().xid,p=S.payments[id][k],last=k===S.payments[id].length-1;return `<h2>${p.label} · ${fmt(p.amount)}</h2>
${last?'':`<div class="field"><label>סכום</label><input class="inp" id="pa" inputmode="numeric" value="${p.amount}" aria-label="סכום"></div>`}<div class="field"><label>מתי צריך לשלם?</label><input class="inp" id="pd" type="date" value="${p.date?isoD(new Date(p.date)):''}" aria-label="תאריך"></div>
<div class="field"><label>איך שילמתי?</label><div class="chips">${['העברה','אשראי','מזומן','צ׳ק','ביט'].map(m=>`<button class="chip ${p.method===m?'on':''}" data-a="pm" data-v="${m}">${m}</button>`).join('')}</div></div>
<label class="lnk" style="display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;margin-top:0">${I.camS} ${p.receipt?'קבלה צורפה ✓':'צירוף קבלה או צילום מסך'}<input type="file" accept="image/*,application/pdf" data-f="receipt" style="display:none"></label>
<button class="btn" data-a="paySave">שמירה</button>${last?`<button class="lnk" data-a="paySplit">פיצול היתרה לעוד תשלום</button>`:k>0?`<button class="lnk danger" data-a="payDel">מחיקת התשלום</button>`:''}`};
A.pm=(e,d)=>{const p=S.payments[cur().id][+cur().xid];p.method=p.method===d.v?'':d.v;const a=$('#pa')?.value,dd=$('#pd').value;render();if($('#pa'))$('#pa').value=a;$('#pd').value=dd};
A.paySave=()=>{const id=cur().id,P=S.payments[id],p=P[+cur().xid],v=S.vendors.find(x=>x.id===S.closed[id]);if($('#pa'))p.amount=Math.min(num($('#pa').value),v.price);const dd=$('#pd').value;p.date=dd?new Date(dd):(p.label==='יתרה'?null:p.date);rebuildPay(id,v);sheet=null;render()};
A.paySplit=()=>{const id=cur().id,P=S.payments[id],v=S.vendors.find(x=>x.id===S.closed[id]),bal=P[P.length-1];if(bal.amount<200){toast('היתרה קטנה מדי לפיצול');return}const half=Math.round(bal.amount/2/100)*100;P.splice(P.length-1,0,{label:'תשלום '+(P.length),amount:half,paid:false,date:new Date(today.getFullYear(),today.getMonth()+2,1)});rebuildPay(id,v);sheet=null;render();toast('נוסף תשלום ✓')};
A.payDel=()=>{const id=cur().id,P=S.payments[id],v=S.vendors.find(x=>x.id===S.closed[id]);P.splice(+cur().xid,1);rebuildPay(id,v);sheet=null;render()};

// ---------- guests (search, filters, edit, duplicates, file import) ----------
const dupOf=(n,p)=>S.guests.find(g=>(p&&String(g.phone).replace(/\D/g,'')===String(p).replace(/\D/g,''))||g.name.trim()===n.trim());
V.guests=()=>{const g=S.guests,tot=guestTot(),br=g.filter(x=>x.side==='צד הכלה').reduce((a,x)=>a+x.partySize,0),gr=g.filter(x=>x.side==='צד החתן').reduce((a,x)=>a+x.partySize,0),np=noPhone(),q=S.gq.trim(),f=S.gf;
 const list=g.filter(x=>(f==='all'||(f==='nophone'?np.includes(x):x.side===f))&&(!q||x.name.includes(q)||String(x.phone).includes(q)));
 const R=S.rsvp.active?rsvpCount():null;
 return `<div class="scr" style="position:relative">${stack.length>1?top('',OLB):''}${stack.length===1?hdr(T.guests.title,'margin-top:10px;margin-bottom:4px'):`<h1>${T.guests.title}</h1>`}
<div class="stats">${R?`<div><b>${R.yes}</b><span class="xs mut">אישרו</span></div><div><b>${R.no}</b><span class="xs mut">לא מגיעים</span></div><div><b>${R.wait}</b><span class="xs mut">מחכים</span></div>`:`<div><b>${tot}</b><span class="xs mut">${T.guests.total}</span></div><div><b>${br}</b><span class="xs mut">${T.guests.brideSide}</span></div><div><b>${gr}</b><span class="xs mut">${T.guests.groomSide}</span></div>`}</div>
<div class="seg" style="margin-top:6px">${[['all',`הכל · ${g.length} הזמנות`],['צד הכלה','צד הכלה'],['צד החתן','צד החתן'],['חברים','חברים'],...(np.length?[['nophone',`בלי טלפון · ${np.length}`]]:[])].map(([k,l])=>`<button class="chip ${f===k?'on':''} ${k==='nophone'&&f!==k?'warnp':''}" data-a="gf" data-v="${k}">${l}</button>`).join('')}</div>
${g.length>6?`<input class="inp srch" id="gq" value="${esc(S.gq)}" placeholder="חיפוש שם או טלפון" aria-label="חיפוש מוזמנים" autocomplete="off">`:''}
<div class="list card fill scrl" style="padding:2px 12px">${list.length?list.map(x=>`<button class="gst" data-a="sheet" data-v="guestEdit" data-id="${x.id}"><div class="grow"><b>${esc(x.name)}</b><span>${esc(x.partyLabel)} · ${esc(x.side)} · ${x.phone?esc(x.phone):'<span class="over">אין טלפון</span>'}</span></div>${x.rsvp?`<span class="pill ${x.rsvp==='yes'?'okp':x.rsvp==='no'?'warnp':''}">${x.rsvp==='yes'?`מגיעים · ${x.coming}`:x.rsvp==='no'?'לא מגיעים':'אולי'}</span>`:`<span class="pill">${x.priority==='must'?T.guests.mustInvite:T.guests.ifRoom}</span>`}</button>`).join(''):`<p class="sm mut center" style="padding:18px 0">${q?'לא נמצא':'אין כאן עדיין מוזמנים'}</p>`}</div>
<button class="btn" data-a="sheet" data-v="contacts" style="margin-top:10px">${I.users.replace('width="24" height="24"','width="20" height="20"')}ייבוא מאנשי הקשר בטלפון</button>
<p class="xs mut center" style="margin:5px 4px 0">כדאי לייבא עם מספר הטלפון: ככה בהמשך אוליביה תשלח את אישורי ההגעה לבד, בלי להקליד כלום ♡</p>
${!S.done.guests&&S.guests.length?`<button class="gready" data-a="guestsReady">${I.check||"✓"} יש לנו רשימה ראשונה. אפשר להמשיך לאולם ←</button>`:""}<div style="display:flex;justify-content:center;gap:2px;flex-wrap:wrap"><button class="lnk" data-a="sheet" data-v="guest" style="margin:0;font-size:14.5px">הוספה ידנית</button><button class="lnk" data-a="sheet" data-v="gfile" style="margin:0;font-size:14.5px">מקובץ אקסל</button><button class="lnk" data-a="go" data-v="rsvp" style="margin:0;font-size:14.5px;color:var(--acc)">אישורי הגעה</button></div>${stack.length===1?FAB:''}</div>${stack.length===1?tabs('guests'):''}`};
A.gf=(e,d)=>{S.gf=d.v;render()};
SH.guestEdit=()=>{const x=S.guests.find(g=>g.id===cur().xid);if(!x)return '<h2>לא נמצא</h2>';return `<h2>${esc(x.name)}</h2><div class="field"><input class="inp" id="en" value="${esc(x.name)}" aria-label="שם"></div><div class="field"><input class="inp" id="ep" value="${esc(x.phone||'')}" inputmode="tel" placeholder="טלפון" aria-label="טלפון"></div>
<div class="field"><label>כמה אנשים בהזמנה?</label><div class="stepper" style="justify-content:flex-start"><button data-a="gsz" data-v="-1" aria-label="פחות">−</button><b id="esz">${x.partySize}</b><button data-a="gsz" data-v="1" aria-label="יותר">+</button></div></div>
<div class="field"><label>צד</label><div class="chips">${['צד הכלה','צד החתן','חברים'].map(s=>`<button class="chip ${x.side===s?'on':''}" data-a="gside" data-v="${s}">${s}</button>`).join('')}</div></div>
<button class="btn" data-a="gsave">שמירה</button><button class="lnk danger" data-a="gdel">הסרה מהרשימה</button>`};
const keepG=f=>{const a=$('#en').value,b=$('#ep').value;f();render();$('#en').value=a;$('#ep').value=b};
A.gsz=(e,d)=>{const x=S.guests.find(g=>g.id===cur().xid);keepG(()=>{x.partySize=Math.max(1,x.partySize+ +d.v);x.partyLabel=x.partySize===1?'יחיד':x.partySize===2?'זוג':x.partySize+' אנשים'})};
A.gside=(e,d)=>{const x=S.guests.find(g=>g.id===cur().xid);keepG(()=>{x.side=d.v})};
A.gsave=()=>{const x=S.guests.find(g=>g.id===cur().xid);x.name=$('#en').value.trim()||x.name;x.phone=$('#ep').value.trim();sheet=null;render()};
A.gdel=()=>{const x=S.guests.find(g=>g.id===cur().xid);S.guests=S.guests.filter(g=>g!==x);S.tables.forEach(t=>t.g=t.g.filter(i=>i!==x.id));sheet=null;render();toast('הוסר מהרשימה')};
const _addG=A.addGuest;A.addGuest=(e,d)=>{const n=$('#gn').value.trim(),p=$('#gp').value.trim(),du=n&&dupOf(n,p);if(du&&!S.dupOk){S.dupOk=1;toast(`נראה ש${du.name} כבר ברשימה. לחיצה נוספת תוסיף בכל זאת`);return}S.dupOk=0;_addG(e,d)};
SH.gfile=()=>`<h2>ייבוא מקובץ</h2><p class="sm mut" style="margin:-4px 0 10px">קובץ CSV עם עמודות: שם, טלפון, כמה אנשים (לא חובה). מאקסל: ״שמירה בשם״ ← CSV.</p><label class="btn" style="cursor:pointer">בחירת קובץ<input type="file" accept=".csv,text/csv" data-f="gcsv" style="display:none"></label><p class="xs mut center" style="margin:8px 0 0">כפילויות ומספרים חסרים יסומנו לך ♡</p>`;

// ---------- RSVP ----------
const rsvpCount=()=>{const r={yes:0,no:0,maybe:0,wait:0,groups:S.guests.length};S.guests.forEach(g=>{if(g.rsvp==='yes')r.yes+=g.coming||0;else if(g.rsvp==='no')r.no+=g.partySize;else if(g.rsvp==='maybe')r.maybe+=g.partySize;else r.wait+=g.partySize});return r};
const PKGS=[['basic','חבילה בסיסית','הזמנה בוואטסאפ + תזכורת אחת למי שלא ענה'],['full','חבילה מלאה','הזמנה + 2 סבבי תזכורות + תזכורת יום לפני + הודעת תודה']];
const defMsg=()=>`היי {שם} ♡\n${S.name} ו${S.groom||'…'} מתחתנים!\nנשמח לראות אותך ${S.date?'ב-'+fdate(S.date):''} ב${venueName()}.\nמאשרים הגעה כאן:`;
V.rsvp=()=>{const R=S.rsvp,np=noPhone();
 if(R.active){const c=rsvpCount();return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">אישורי הגעה</h1><p class="sm mut" style="margin:0 0 4px">פעיל ♡ כל תשובה נכנסת לבד לרשימת המוזמנים.</p>
<div class="rs"><div><b>${c.yes}</b><span>אישרו</span></div><div><b>${c.no}</b><span>לא מגיעים</span></div><div><b>${c.maybe}</b><span>אולי</span></div><div><b>${c.wait}</b><span>מחכים לתשובה</span></div><div><b>${c.groups}</b><span>הזמנות</span></div><div><b class="${np.length?'over':''}">${np.length}</b><span>בלי טלפון</span></div></div>
<div class="card fill scrl" style="padding:4px 14px"><div class="row" style="cursor:default"><div class="grow"><b class="sm">הסבב הבא</b><span class="xs mut">${R.remind&&c.wait?'תזכורת רק למי שעוד לא ענה':'אין סבבים נוספים'}</span></div><span class="pill">${R.remind&&c.wait?ds2(new Date(Date.now()+5*864e5)):'–'}</span></div>
<div class="row" style="cursor:default"><div class="grow"><b class="sm">נשלחו בהצלחה</b><span class="xs mut">${S.guests.length-np.length} מתוך ${S.guests.length}${np.length?` · ${np.length} לא נשלחו (אין טלפון)`:''}</span></div>${np.length?`<button class="lnk" data-a="gofix" style="margin:0;color:var(--acc)">להשלים</button>`:''}</div>
<button class="row" data-a="go" data-v="rsvpGuest"><div class="grow"><b class="sm">איך האורחים רואים את ההזמנה</b></div>${I.chev}</button>
<button class="row" data-a="go" data-v="seating"><div class="grow"><b class="sm">סידורי הושבה</b><span class="xs mut">לפי מי שאישר</span></div>${I.chev}</button></div>
<button class="btn sec" data-a="simRsvp" style="margin-top:10px">הדגמה: אורחים עונים</button><button class="lnk" data-a="rsvpPause">${R.paused?'המשך שליחה':'עצירת השליחה'}</button></div>`}
 const n=R.step,stp=`<div class="stp">${[1,2,3,4,5].map(k=>`<i class="${k<=n?'on':''}"></i>`).join('')}</div>`;
 const B=(l,a='rsvpNext',dis=false)=>`<button class="btn" data-a="${a}" ${dis?'disabled':''}>${l}</button>`;
 let body='';
 if(n===1)body=`<h1 style="margin-bottom:4px">בודקים את הרשימה</h1><p class="sm mut">אוליביה שולחת לכל הזמנה הודעה עם קישור אישי. האורחים לא צריכים להוריד כלום.</p><div class="rs"><div><b>${S.guests.length}</b><span>הזמנות</span></div><div><b>${guestTot()}</b><span>אורחים</span></div><div><b class="${np.length?'over':''}">${np.length}</b><span>בלי טלפון</span></div></div>
<div class="card fill scrl" style="padding:4px 14px">${np.length?np.map(g=>`<div class="row" style="cursor:default"><b class="grow sm">${esc(g.name)}</b><input class="inp" data-gph="${g.id}" inputmode="tel" placeholder="טלפון" aria-label="טלפון של ${esc(g.name)}" style="width:140px;min-height:42px"></div>`).join(''):`<p class="center mut" style="padding:20px 0">לכולם יש טלפון ♡ אפשר להמשיך.</p>`}</div>${B('ממשיכים')}`;
 if(n===2)body=`<h1 style="margin-bottom:4px">בוחרים חבילה</h1><p class="sm mut">שירות של אוליביה. בלי חברה חיצונית ובלי להעביר רשימות.</p><div class="fill">${PKGS.map(([k,t,dsc])=>`<button class="pk ${R.pkg===k?'on':''}" data-a="rpkg" data-v="${k}"><b>${t}</b><span>${dsc}</span><span style="display:block;margin-top:4px;color:var(--acc)">המחיר ייקבע בקרוב</span></button>`).join('')}</div>${B('ממשיכים','rsvpNext',!R.pkg)}`;
 if(n===3)body=`<h1 style="margin-bottom:4px">ההודעה לאורחים</h1><p class="sm mut">{שם} מתחלף לבד בשם של כל אורח.</p><textarea class="inp fill" id="rmsg" aria-label="נוסח ההודעה">${esc(R.msg||defMsg())}</textarea><button class="lnk" data-a="go" data-v="rsvpGuest" style="color:var(--acc)">איך האורחים יראו את זה ←</button>${B('ממשיכים')}`;
 if(n===4)body=`<h1 style="margin-bottom:4px">מתי לשלוח?</h1><div class="fill"><div class="chips" style="margin-bottom:14px">${['חודש לפני','3 שבועות לפני','שבועיים לפני'].map(w=>`<button class="chip ${R.when===w?'on':''}" data-a="rwhen" data-v="${w}">${w}</button>`).join('')}</div><div class="card" style="padding:2px 14px"><button class="tog ${R.remind?'on':''}" data-a="rrem"><span>תזכורת אוטומטית<small>רק למי שעוד לא ענה. מי שענה לא יקבל שוב.</small></span><i></i></button></div></div>${B('ממשיכים','rsvpNext',!R.when)}`;
 if(n===5)body=`<h1 style="margin-bottom:4px">מאשרים ויוצאים לדרך</h1><div class="card fill" style="padding:4px 14px"><div class="row" style="cursor:default"><span class="grow sm mut">חבילה</span><b class="sm">${PKGS.find(p=>p[0]===R.pkg)[1]}</b></div><div class="row" style="cursor:default"><span class="grow sm mut">נשלח ל</span><b class="sm">${S.guests.length-np.length} הזמנות</b></div><div class="row" style="cursor:default"><span class="grow sm mut">מתי</span><b class="sm">${R.when}</b></div><div class="row" style="cursor:default"><span class="grow sm mut">תזכורות</span><b class="sm">${R.remind?'כן, רק למי שלא ענה':'לא'}</b></div><p class="xs mut" style="margin:10px 0">שום הודעה לא יוצאת לפני האישור שלך. התשלום נכנס לבד לתקציב.</p></div>${B('לתשלום ולאישור','rsvpGo')}`;
 return `<div class="scr">${top('',OLB)}${stp}${body}</div>`};
A.rsvpNext=()=>{const R=S.rsvp;if(R.step===1)document.querySelectorAll('[data-gph]').forEach(i=>{if(i.value.trim())S.guests.find(g=>g.id===i.dataset.gph).phone=i.value.trim()});if(R.step===3)R.msg=$('#rmsg').value;R.step++;cur().rstep=R.step;render()};
const _back=A.back;A.back=(e,d)=>{if(cur().s==='rsvp'&&!S.rsvp.active&&S.rsvp.step>1&&!sheet){if(S.rsvp.step===3)S.rsvp.msg=$('#rmsg').value;S.rsvp.step--;render();return}_back(e,d)};
A.rpkg=(e,d)=>{S.rsvp.pkg=d.v;render()};A.rwhen=(e,d)=>{S.rsvp.when=d.v;render()};A.rrem=()=>{S.rsvp.remind=!S.rsvp.remind;render()};
A.rsvpGo=()=>{S.rsvp.active=true;S.done.rsvp=true;toast('בגרסה האמיתית: מעבר לתשלום מאובטח');render()};
A.rsvpPause=()=>{S.rsvp.paused=!S.rsvp.paused;render();toast(S.rsvp.paused?'השליחה נעצרה':'השליחה ממשיכה')};
A.gofix=()=>{S.gf='nophone';reset('guests')};
A.simRsvp=()=>{const w=S.guests.filter(g=>!g.rsvp);if(!w.length){toast('כולם כבר ענו ♡');return}w.slice(0,3).forEach((g,j)=>{g.rsvp=['yes','yes','no','maybe'][(S.guests.indexOf(g)+j)%4];g.coming=g.rsvp==='yes'?g.partySize:0});render();toast('3 תשובות חדשות ♡')};
let GR={a:'',n:1};
V.rsvpGuest=()=>{const max=2;return `<div class="scr" style="background:#FFF8F6">${top('תצוגה של האורח')}<div class="fill" style="display:flex;flex-direction:column;justify-content:center"><div class="inv"><div class="ph" style="${S.photo?`background-image:url('${S.photo}')`:''}">${S.photo?'':I.rings.replace('width="120" height="90"','width="70" height="52"')}</div><div class="eyebrow">אנחנו מתחתנים ♡</div><div class="mono">${esc(S.name)} <span>&</span> ${esc(S.groom||'…')}</div><p class="sm mut" style="margin:4px 0">${S.date?fdate(S.date)+' · ':''}קבלת פנים 19:30<br>${esc(venueName())}</p>
<div class="chips" style="justify-content:center;margin:10px 0 4px">${[['yes','מגיעים'],['no','לא נוכל'],['maybe','עוד לא יודעים']].map(([k,l])=>`<button class="chip ${GR.a===k?'on':''}" data-a="gra" data-v="${k}">${l}</button>`).join('')}</div>
${GR.a==='yes'?`<div class="stepper"><button data-a="grn" data-v="-1" aria-label="פחות">−</button><b>${GR.n}</b><button data-a="grn" data-v="1" aria-label="יותר">+</button></div><p class="xs mut" style="margin:0">עד ${max} לפי ההזמנה</p>`:''}
<button class="btn" data-a="grs" style="margin-top:10px" ${GR.a?'':'disabled'}>שליחה</button><a class="lnk" href="https://waze.com" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none">${I.pin.replace('width="24" height="24"','width="18" height="18"')} ניווט לאולם</a></div></div><p class="xs mut center" style="margin:6px 0 0">כך ייראה הקישור שהאורח מקבל. בלי להוריד אפליקציה.</p></div>`};
A.gra=(e,d)=>{GR.a=d.v;render()};A.grn=(e,d)=>{GR.n=Math.max(1,Math.min(2,GR.n+ +d.v));render()};A.grs=()=>{toast('תודה! התשובה נשמרה ♡');GR={a:'',n:1};A.back()};

// ---------- seating ----------
V.seating=()=>{const pool=S.guests.filter(g=>S.rsvp.active?g.rsvp==='yes':g.rsvp!=='no'),seated=new Set(S.tables.flatMap(t=>t.g)),un=pool.filter(g=>!seated.has(g.id)),sz=g=>S.rsvp.active?(g.coming||g.partySize):g.partySize,used=t=>t.g.reduce((a,id)=>a+sz(S.guests.find(x=>x.id===id)||{partySize:0}),0);
 return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">סידורי הושבה</h1><p class="sm mut" style="margin:0 0 6px">${S.sel?'עכשיו לחצי על שולחן ♡':'לחצי על אורח, ואז על השולחן שלו.'} ${S.rsvp.active?'מופיעים רק מי שאישרו.':''}</p>
<div class="ua">${un.length?un.map(g=>`<button class="chip ${S.sel===g.id?'on':''}" data-a="ssel" data-v="${g.id}">${esc(g.name)} · ${sz(g)}</button>`).join(''):`<span class="pill okp">כולם הושבו ♡</span>`}</div>
<div class="tbls fill">${S.tables.map(t=>{const u=used(t);return `<button class="tb ${u>t.cap?'full':''}" data-a="stab" data-v="${t.id}"><b>${esc(t.name)}</b><span class="${u>t.cap?'over':''}">${u}/${t.cap} מקומות${u>t.cap?' · יותר מדי':''}</span><span>${t.g.map(id=>esc(S.guests.find(x=>x.id===id)?.name||'')).join(', ')||'ריק'}</span></button>`}).join('')}
<button class="tb" data-a="addTable" style="align-items:center;justify-content:center;border-style:dashed;color:var(--acc)">${I.plus}<span>שולחן</span></button></div>
<button class="btn sec" data-a="shareSeat" style="margin-top:10px">שליחה לאולם</button></div>`};
A.ssel=(e,d)=>{S.sel=S.sel===d.v?null:d.v;render()};
A.stab=(e,d)=>{const t=S.tables.find(x=>x.id===d.v);if(S.sel){S.tables.forEach(x=>x.g=x.g.filter(i=>i!==S.sel));t.g.push(S.sel);S.sel=null;render();return}cur().xid=d.v;sheet='table';render()};
SH.table=()=>{const t=S.tables.find(x=>x.id===cur().xid);return `<h2>${esc(t.name)}</h2><div class="field"><label>כמה מקומות?</label><div class="stepper" style="justify-content:flex-start"><button data-a="tcap" data-v="-1">−</button><b>${t.cap}</b><button data-a="tcap" data-v="1">+</button></div></div>${t.g.length?`<p class="xs mut">לחיצה על אורח מחזירה אותו לרשימה:</p><div class="chips" style="margin-bottom:10px">${t.g.map(id=>`<button class="chip" data-a="tunseat" data-v="${id}">${esc(S.guests.find(x=>x.id===id)?.name||'')} ✕</button>`).join('')}</div>`:''}<button class="btn" data-a="closeSheet">סיום</button>${t.g.length?'':'<button class="lnk danger" data-a="tdel">מחיקת השולחן</button>'}`};
A.tcap=(e,d)=>{const t=S.tables.find(x=>x.id===cur().xid);t.cap=Math.max(2,t.cap+ +d.v);render()};A.tunseat=(e,d)=>{const t=S.tables.find(x=>x.id===cur().xid);t.g=t.g.filter(i=>i!==d.v);render()};
A.tdel=()=>{S.tables=S.tables.filter(x=>x.id!==cur().xid);sheet=null;render()};
A.addTable=()=>{S.tables.push({id:'t'+Date.now(),name:'שולחן '+(S.tables.length+1),cap:12,g:[]});render()};
A.shareSeat=()=>{const txt=S.tables.map(t=>`${t.name}: ${t.g.map(id=>S.guests.find(x=>x.id===id)?.name).join(', ')}`).join('\n');navigator.clipboard?.writeText(txt).catch(()=>{});toast('הסידור הועתק, אפשר להדביק בוואטסאפ לאולם ✓')};

// ---------- store (Olivia gifts) ----------
const PR=[{id:'p1',cat:'שושבינות',title:'מארז לשושבינות',sub:'מתנה אישית עם שם',price:149,ctx:['bach','ready'],icon:I.gift},{id:'p2',cat:'שושבינות',title:'קופסת "תהיי השושבינה שלי?"',sub:'לשאול בדרך מרגשת',price:119,ctx:['bach'],icon:I.heart},
 {id:'p3',cat:'הפרשת חלה',title:'מתנות לאורחות בהפרשת חלה',sub:'לפי מספר האורחות',price:24,ctx:['challah'],icon:I.gift,per:1},{id:'p4',cat:'רווקות',title:'מארז למסיבת רווקות',sub:'כל מה שצריך לערב',price:189,ctx:['bach'],icon:I.party},
 {id:'p5',cat:'יום החתונה',title:'ערכת חירום לכלה',sub:'כל הדברים הקטנים במקום אחד',price:129,ctx:['kit','ready'],icon:I.bag},{id:'p6',cat:'יום החתונה',title:'מארז התארגנות',sub:'לבוקר רגוע עם החברות',price:219,ctx:['ready'],icon:I.sun},{id:'p7',cat:'חינה',title:'מתנות לחינה',sub:'לפי מספר האורחות',price:22,ctx:['henna'],icon:I.party,per:1}];
const PBG=['#FBE3D3','#F6E3A8','#E4ECDD','#ECE3F3','#FCE8E1','#F3E7D6','#F6D5CF'];
A.shopFor=(e,d)=>{S.sctx={tag:d.v,ev:d.id||(d.v==='kit'?'wedding':d.v==='bach'?'bachelorette':d.v)};go('store')};
V.store=()=>{const c=S.sctx,cats=['הכל',...new Set(PR.map(p=>p.cat))],f=c?.cat||'הכל',list=PR.filter(p=>c&&c.tag?p.ctx.includes(c.tag):f==='הכל'||p.cat===f);
 return `<div class="scr">${top('',`<button class="ib cartb" data-a="sheet" data-v="cart" aria-label="הסל">${I.bag}${S.cart.length?`<em>${S.cart.length}</em>`:''}</button>`)}<h1 style="margin-bottom:2px">החנות של אוליביה</h1><p class="sm mut" style="margin:0 0 6px">מארזים ומתנות שאנחנו מכינות בעצמנו ♡ ${S.orders.length?`<button class="lnk inl sm" data-a="go" data-v="orders" style="display:inline;margin:0;min-height:0;color:var(--acc)">ההזמנות שלי</button>`:''}</p>
${c&&c.tag?`<div class="seg"><button class="chip on" data-a="sclear">${esc(EV[c.ev]?.name||'בשבילך')} ✕</button></div>`:`<div class="seg">${cats.map(k=>`<button class="chip ${f===k?'on':''}" data-a="scat" data-v="${k}">${k}</button>`).join('')}</div>`}
<div class="prods fill">${list.map((p,j)=>`<button class="prod" data-a="go" data-v="product" data-id="${p.id}"><div class="im" style="background:${PBG[PR.indexOf(p)%7]}">${p.icon}</div><b>${esc(p.title)}</b><span>${fmt(p.price)}${p.per?' ליחידה':''} · מחיר לדוגמה</span></button>`).join('')}</div></div>`};
A.scat=(e,d)=>{S.sctx={cat:d.v};render()};A.sclear=()=>{S.sctx=null;render()};
let PO={};
V.product=()=>{const p=PR.find(x=>x.id===cur().id),c=S.sctx,ev=c?.ev,g=ev&&S.ev[ev]?.guests;if(PO.id!==p.id)PO={id:p.id,qty:p.per?(+g||10):1,color:'שמנת',name:''};
 return `<div class="scr">${top('החנות')}<div class="pim" style="background:${PBG[PR.indexOf(p)%7]}">${p.icon}</div><h1 style="margin-bottom:2px">${esc(p.title)}</h1><p class="sm mut" style="margin:0 0 8px">${esc(p.sub)} · ${fmt(p.price)}${p.per?' ליחידה':''} (מחיר לדוגמה)</p>
<div class="fill scrl"><div class="field"><label>כמה?${p.per&&g?` (לפי ${g} אורחות)`:''}</label><div class="stepper" style="justify-content:flex-start"><button data-a="pq" data-v="-1">−</button><b>${PO.qty}</b><button data-a="pq" data-v="1">+</button></div></div>
<div class="field"><label>צבע</label><div class="chips">${['שמנת','ורוד עתיק','זית'].map(x=>`<button class="chip ${PO.color===x?'on':''}" data-a="pc" data-v="${x}">${x}</button>`).join('')}</div></div>
<div class="field"><label>שם או הקדשה (לא חובה)</label><input class="inp" id="pnm" value="${esc(PO.name)}" placeholder="למשל: לנועה באהבה" aria-label="שם או הקדשה"></div></div>
<button class="btn" data-a="addCart">הוספה לסל · ${fmt(p.price*PO.qty)}</button></div>`};
A.pq=(e,d)=>{PO.name=$('#pnm').value;PO.qty=Math.max(1,PO.qty+ +d.v*(PO.qty>=20&&Math.abs(+d.v)===1?5:1));render()};A.pc=(e,d)=>{PO.name=$('#pnm').value;PO.color=d.v;render()};
A.addCart=()=>{const p=PR.find(x=>x.id===cur().id);PO.name=$('#pnm').value;S.cart.push({pid:p.id,title:p.title,qty:PO.qty,color:PO.color,name:PO.name,total:p.price*PO.qty,ev:S.sctx?.ev||'wedding'});PO={};stack.pop();sheet='cart';render()};
SH.cart=()=>{const t=S.cart.reduce((a,x)=>a+x.total,0);return `<h2>הסל שלי</h2>${S.cart.length?`<div class="scrl" style="max-height:40vh">${S.cart.map((x,j)=>`<div class="row" style="cursor:default"><div class="grow"><b class="sm">${esc(x.title)}</b><span class="xs mut">${x.qty} · ${x.color}${x.name?' · '+esc(x.name):''} · ${esc(EVN().find(z=>z[0]===x.ev)?.[1]||'')}</span></div><b class="sm">${fmt(x.total)}</b><button class="ib sm" data-a="crm" data-v="${j}" aria-label="הסרה">✕</button></div>`).join('')}</div>
<div class="field" style="margin-top:10px"><label>איך לקבל?</label><div class="chips">${['משלוח עד הבית','איסוף עצמי'].map(x=>`<button class="chip ${(S.ship||'משלוח עד הבית')===x?'on':''}" data-a="ship" data-v="${x}">${x}</button>`).join('')}</div></div>
<button class="btn" data-a="checkout">לתשלום מאובטח · ${fmt(t)}</button><p class="xs mut center" style="margin:6px 0 0">ההזמנה תיכנס לבד לתקציב של החגיגה המתאימה.</p>`:`<p class="mut">הסל ריק</p><button class="btn" data-a="closeSheet">לחנות</button>`}`};
A.crm=(e,d)=>{S.cart.splice(+d.v,1);render()};A.ship=(e,d)=>{S.ship=d.v;render()};
A.checkout=()=>{const oid='o'+Date.now();S.cart.forEach((x,j)=>S.orders.push({...x,id:oid+j,status:'בהכנה',ship:S.ship||'משלוח עד הבית',at:new Date()}));S.cart=[];sheet=null;toast('בגרסה האמיתית: תשלום מאובטח. ההזמנה התקבלה ♡');go('orders')};
V.orders=()=>`<div class="scr">${top('',OLB)}<h1>ההזמנות שלי</h1><div class="card fill scrl" style="padding:4px 14px">${S.orders.length?S.orders.map(o=>`<div class="row" style="cursor:default"><div class="grow"><b class="sm">${esc(o.title)} · ${o.qty}</b><span class="xs mut">${esc(o.ship)} · ${fmt(o.total)}</span></div><span class="pill ${o.status==='בוטלה'?'warnp':'okp'}">${o.status}</span>${o.status==='בהכנה'?`<button class="lnk" data-a="ocancel" data-v="${o.id}" style="margin:0;font-size:13px">ביטול</button>`:''}</div>`).join(''):'<p class="mut center" style="padding:20px 0">עוד אין הזמנות</p>'}</div><button class="btn sec" data-a="go" data-v="store" style="margin-top:10px">לחנות</button></div>`;
A.ocancel=(e,d)=>{const o=S.orders.find(x=>x.id===d.v);o.status='בוטלה';render();toast('ההזמנה בוטלה, והכסף יוחזר. התקציב עודכן ✓')};

// ---------- inspiration ----------
const ICATS=['הכל','שמלה','שיער','איפור','עיצוב','פרחים','חופה','הזמנות','צילום'];
V.insp=()=>{const f=S.ictx,list=S.insp.filter(x=>f==='הכל'||x.cat===f);
 return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">ההשראה שלי</h1><p class="sm mut" style="margin:0 0 6px">תמונות, צילומי מסך וקישורים. רק את רואה אותם, אלא אם תשתפי.</p>
<div class="seg">${ICATS.map(k=>`<button class="chip ${f===k?'on':''}" data-a="icat" data-v="${k}">${k}${k!=='הכל'&&S.insp.some(x=>x.cat===k)?' · '+S.insp.filter(x=>x.cat===k).length:''}</button>`).join('')}</div>
<div class="ig fill"><label>${I.camS}<span>תמונה</span><input type="file" accept="image/*" multiple data-f="insp"></label><button class="lk" data-a="sheet" data-v="inspLink" style="border:1.5px dashed var(--line);color:var(--acc);font-size:12px;align-items:center;justify-content:center">🔗 קישור</button>
${list.map(x=>x.img?`<button data-a="sheet" data-v="inspItem" data-id="${x.id}" style="background-image:url('${x.img}')"><span class="cap">${x.cat}</span></button>`:`<button class="lk" data-a="sheet" data-v="inspItem" data-id="${x.id}">${esc(x.url.replace(/^https?:\/\/(www\.)?/,'').slice(0,40))}<br><span class="cap">${x.cat}</span></button>`).join('')}</div>
${list.length?'':`<p class="sm mut center" style="margin:6px 0 0">${f==='הכל'?'עוד אין כאן השראה. מוסיפים תמונה או קישור ♡':'אין עדיין בקטגוריה הזו'}</p>`}</div>`};
A.icat=(e,d)=>{S.ictx=d.v;render()};
SH.inspLink=()=>`<h2>קישור להשראה</h2><div class="field"><input class="inp" id="il" dir="ltr" placeholder="https://" aria-label="קישור"></div><button class="btn" data-a="inspLink">שמירה</button>`;
A.inspLink=()=>{const u=$('#il').value.trim();if(!u){toast('צריך קישור');return}S.insp.unshift({id:'i'+Date.now(),url:u,cat:S.ictx==='הכל'?'עיצוב':S.ictx});sheet=null;render()};
SH.inspItem=()=>{const x=S.insp.find(y=>y.id===cur().xid);if(!x)return '';return `<h2>השראה</h2>${x.img?`<div style="height:180px;border-radius:16px;background:url('${x.img}') center/cover;margin-bottom:10px"></div>`:`<p class="sm" dir="ltr" style="word-break:break-all">${esc(x.url)}</p>`}<div class="field"><label>קטגוריה</label><div class="chips">${ICATS.slice(1).map(k=>`<button class="chip ${x.cat===k?'on':''}" data-a="imove" data-v="${k}">${k}</button>`).join('')}</div></div><button class="btn" data-a="ishare">שיתוף עם ספק</button><button class="lnk danger" data-a="idel">מחיקה</button>`};
A.imove=(e,d)=>{S.insp.find(y=>y.id===cur().xid).cat=d.v;render()};A.idel=()=>{S.insp=S.insp.filter(y=>y.id!==cur().xid);sheet=null;render()};
A.ishare=async()=>{const x=S.insp.find(y=>y.id===cur().xid);try{if(navigator.share)await navigator.share({title:'השראה',url:x.url||undefined,text:'השראה מהחתונה שלנו ♡'});else toast('בגרסה האמיתית: שיתוף בוואטסאפ')}catch(e){}};

// ---------- calendar ----------
let calItems=()=>{const L=[];if(S.date)L.push({d:S.date,t:'החתונה ♡',s:'היום הגדול',c:'#C9A227'});
 allPays().forEach(p=>{if(p.date&&!p.paid)L.push({d:new Date(p.date),t:`${p.label} ל${p.name} · ${fmt(p.amount)}`,s:'מהתשלומים',c:'#B5532F',go:['vtask',p.id]})});
 Object.entries(S.ev).forEach(([k,e])=>{if(e.date&&EV[k])L.push({d:new Date(e.date),t:EV[k].name,s:'מהחגיגות',c:'#6E8A5E',go:['event',k]})});
 if(S.rsvp.active&&S.date)L.push({d:new Date(S.date-30*864e5),t:'אישורי הגעה יוצאים',s:'מאישורי ההגעה',c:'#A8446A',go:['rsvp']});
 if(S.events)L.push({d:new Date(today.getTime()+2*864e5),t:'פגישה באולם',s:'נוסף מהיומן · 18:00',c:'#A8446A'});
 S.appts.forEach(a=>L.push({d:new Date(a.date),t:a.title,s:(a.time?a.time+' · ':'')+'פגישה',c:'#7A6252',id:a.id}));
 return L.filter(x=>!isNaN(x.d)).sort((a,b)=>a.d-b.d)};
V.cal=()=>{const L=calItems().filter(x=>x.d>=today||x.t.includes('תשלום')),g={};L.forEach(x=>{const k=x.d.toLocaleDateString('he-IL',{month:'long',year:'numeric'});(g[k]??=[]).push(x)});
 return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">לוח השנה</h1><p class="sm mut" style="margin:0 0 4px">פגישות, תשלומים וחגיגות נכנסים לכאן לבד. תזכורת יום לפני.</p>
<div class="cl fill">${L.length?Object.entries(g).map(([m,xs])=>`<h3>${m}</h3>${xs.map(x=>`<button class="ce" ${x.go?`data-a="calgo" data-v="${x.go[0]}" data-id="${x.go[1]||''}"`:x.id?`data-a="sheet" data-v="apptEdit" data-id="${x.id}"`:''}><span class="bar2" style="background:${x.c}"></span><span class="d"><b>${x.d.getDate()}</b><span>${x.d.toLocaleDateString('he-IL',{weekday:'short'})}</span></span><span class="grow"><b>${esc(x.t)}</b><span>${esc(x.s)}${x.d<today?' · <span class="over">באיחור</span>':''}</span></span></button>`).join('')}`).join(''):`<div class="card center" style="padding:24px 16px;margin-top:20px"><p class="mut" style="margin:0">עוד אין כאן כלום. כשתסגרי ספק או תקבעי פגישה, זה יופיע כאן ♡</p></div>`}</div>
<button class="btn" data-a="sheet" data-v="appt">+ פגישה</button></div>`};
A.calgo=(e,d)=>go(d.v,{id:d.id||undefined});
SH.appt=()=>`<h2>פגישה חדשה</h2><div class="field"><input class="inp" id="an" placeholder="למשל: מדידה בסלון" aria-label="מה הפגישה" autocomplete="off"></div><div style="display:flex;gap:8px"><div class="field" style="flex:1.4"><input class="inp" id="ad" type="date" aria-label="תאריך"></div><div class="field" style="flex:1"><input class="inp" id="at" type="time" aria-label="שעה"></div></div><button class="btn" data-a="addAppt">הוספה ליומן</button>`;
A.addAppt=()=>{const n=$('#an').value.trim(),d=$('#ad').value;if(!n||!d){toast('צריך שם ותאריך');return}S.appts.push({id:'a'+Date.now(),title:n,date:d,time:$('#at').value});sheet=null;render();toast('נוסף ליומן ✓ תזכורת יום לפני')};
SH.apptEdit=()=>{const a=S.appts.find(x=>x.id===cur().xid);return a?`<h2>${esc(a.title)}</h2><p class="mut">${fdate(new Date(a.date))}${a.time?' · '+a.time:''}</p><button class="btn sec" data-a="closeSheet">סגירה</button><button class="lnk danger" data-a="apptDel">מחיקה</button>`:''};
A.apptDel=()=>{S.appts=S.appts.filter(x=>x.id!==cur().xid);sheet=null;render()};

// ---------- marriage & Israeli preparations ----------
const PREP={'חתונה ברבנות':['לפתוח תיק נישואין ברבנות (חובה לפחות 45 יום לפני)','תעודות זהות של שניכם','אישור רווקות (לפי מה שהרבנות מבקשת)','שני עדים כשרים לחופה','לבחור רב לחופה','כתובה','הדרכת כלות','טבילה במקווה'],
 'נישואין אזרחיים בחו״ל':['לבחור מדינה ולבדוק את הדרישות שלה','מסמכים ותרגומים מאושרים','להזמין טיסות ולינה','רישום במשרד הפנים כשחוזרים'],
 'טקס אחר':['לבחור מי עורך את הטקס','לכתוב יחד את הטקס','לבדוק איך נרשמים במשרד הפנים, אם רוצים'],'עוד לא יודעים':[]};
V.prep=()=>{const c=S.ceremony,L=PREP[c]||[],k=chkS('prep');return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">רבנות ונישואין</h1><p class="sm mut" style="margin:0 0 8px">איך אתם מתחתנים? לכל דרך רשימה אחרת.</p>
<div class="chips" style="margin-bottom:10px">${Object.keys(PREP).map(x=>`<button class="chip ${c===x?'on':''}" data-a="cer" data-v="${x}">${x}</button>`).join('')}</div>
<div class="card fill scrl" style="padding:4px 14px">${c?L.length?L.map((it,j)=>`<button class="ck ${k[c+j]?'on':''}" data-a="pchk" data-v="${c+j}"><span class="box">${k[c+j]?I.check:''}</span><span class="t">${esc(it)}</span></button>`).join(''):'<p class="mut center" style="padding:20px 0">אין לחץ ♡ אפשר לחזור לזה כשתחליטו.</p>':'<p class="mut center" style="padding:20px 0">בחרי למעלה, ואוליביה תכין לך רשימה.</p>'}</div>
<p class="xs mut" style="margin:8px 0">זו רשימה כללית לעזרה. הדרישות יכולות להשתנות, אז כדאי לבדוק באתר הרבנות או משרד הפנים.</p><button class="btn ${S.done.rabbinate?'sec':''}" data-a="toggle" data-v="rabbinate">${S.done.rabbinate?'בוצע ✓':'סימנתי כבוצע'}</button></div>`};
A.cer=(e,d)=>{S.ceremony=S.ceremony===d.v?'':d.v;render()};A.pchk=(e,d)=>{const k=chkS('prep');k[d.v]=!k[d.v];render()};

// ---------- sharing ----------
const ROLES={'בן הזוג':['ספקים','תקציב','מוזמנים','לו״ז היום'],'אמא':['מוזמנים'],'אבא':['מוזמנים'],'שושבינה':['מסיבת רווקות','לו״ז היום'],'מישהו אחר':['לו״ז היום']};
const PERMS=['ספקים','תקציב','מוזמנים','מסיבת רווקות','השראה','לו״ז היום'];
V.share=()=>`<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">מתכננים ביחד</h1><p class="sm mut" style="margin:0 0 8px">כל אחד רואה רק מה שתבחרי. כולם עובדים על אותו מידע.</p>
<div class="card fill scrl" style="padding:2px 14px">${S.team.length?S.team.map((p,j)=>`<div class="pp"><span class="av">${esc(p.name[0]||'?')}</span><div class="grow"><b class="sm">${esc(p.name)} · ${esc(p.role)}</b><span>${p.perms.join(' · ')||'בלי גישה'} · ${p.on?'הצטרף/ה':'הזמנה נשלחה'}</span></div><button class="lnk danger" data-a="unteam" data-v="${j}" style="margin:0;font-size:13px">הסרה</button></div>`).join(''):`<p class="mut center" style="padding:22px 6px">עוד אין שותפים. אפשר להזמין את ${esc(S.groom||'בן הזוג')}, את אמא או את השושבינה ♡</p>`}</div>
<p class="xs mut" style="margin:8px 0">השראה, מסמכים ותקציב לא משותפים אלא אם תסמני.</p><div class="seg" style="justify-content:center">${Object.keys(ROLES).map(r=>`<button class="chip" data-a="invite" data-v="${r}">+ ${r}</button>`).join('')}</div></div>`;
let INV={};
A.invite=(e,d)=>{INV={role:d.v,perms:[...ROLES[d.v]]};sheet='invite';render()};
SH.invite=()=>`<h2>הזמנה: ${INV.role}</h2><div class="field"><input class="inp" id="iname" value="${INV.role==='בן הזוג'?esc(S.groom):''}" placeholder="שם" aria-label="שם"></div><div class="field"><input class="inp" id="iph" inputmode="tel" placeholder="טלפון" aria-label="טלפון"></div><p class="sm" style="margin:4px 0">מה יוכל/תוכל לראות?</p><div class="card" style="padding:0 12px;margin-bottom:10px">${PERMS.map(p=>`<button class="tog ${INV.perms.includes(p)?'on':''}" data-a="iperm" data-v="${p}"><span>${p}</span><i></i></button>`).join('')}</div><button class="btn" data-a="sendInv">שליחת הזמנה בוואטסאפ</button>`;
A.iperm=(e,d)=>{const a=$('#iname').value,b=$('#iph').value;INV.perms=INV.perms.includes(d.v)?INV.perms.filter(x=>x!==d.v):[...INV.perms,d.v];render();$('#iname').value=a;$('#iph').value=b};
A.sendInv=()=>{const n=$('#iname').value.trim();if(!n){toast('צריך שם');return}S.team.push({name:n,role:INV.role,perms:INV.perms,on:false});sheet=null;render();toast('בגרסה האמיתית: נשלח קישור אישי ✓')};
A.unteam=(e,d)=>{S.team.splice(+d.v,1);render()};

// ---------- wedding day ----------
const defTL=()=>[['10:00','התארגנות','איפור ושיער'],['15:30','צילומי זוג','הצלם מגיע'],['18:30','ספקים מגיעים לאולם','די-ג׳יי ועיצוב'],['19:30','קבלת פנים',''],['20:30','חופה',''],['21:00','ארוחה וריקודים','']].map(([t,a,b],j)=>({id:'l'+j,time:t,title:a,note:b}));
V.wday=()=>{S.timeline??=defTL();const cv=Object.entries(S.closed).filter(([,v])=>v).map(([id,vid])=>({id,v:S.vendors.find(x=>x.id===vid)})).filter(x=>x.v),due=allPays().filter(p=>!p.paid&&!p.date);
 return `<div class="scr daybg">${top('',OLB)}<div class="center"><div class="eyebrow">${S.date&&days()===0?'היום':'תצוגה מקדימה'}</div><h1 style="margin:2px 0">היום מתחתנים ♡</h1><p class="sm mut" style="margin:0 0 8px">${esc(S.name)}, אוליביה מחזיקה הכל. את רק תיהני.</p></div>
<div class="fill scrl"><div class="card" style="padding:2px 14px;margin-bottom:8px">${S.timeline.map(x=>`<button class="tlr" data-a="sheet" data-v="tlEdit" data-id="${x.id}"><span class="tm">${x.time}</span><span class="grow"><b class="sm">${esc(x.title)}</b>${x.note?`<span style="display:block">${esc(x.note)}</span>`:''}</span></button>`).join('')}</div>
${cv.length?`<div class="card" style="padding:2px 14px;margin-bottom:8px">${cv.map(x=>`<div class="pp"><span class="av">${catName(x.id)[0]}</span><div class="grow"><b class="sm">${esc(x.v.name)}</b><span>${esc(catName(x.id))}</span></div><a class="callb" href="tel:0500000000" aria-label="חיוג ל${esc(x.v.name)}">${I.phone}</a></div>`).join('')}</div>`:''}
${due.length?`<div class="card" style="padding:2px 14px;margin-bottom:8px"><p class="xs mut" style="margin:8px 0 0">לשלם היום:</p>${due.map(p=>`<div class="row" style="cursor:default;min-height:48px"><button class="chk" data-a="bpay" data-id="${p.id}" data-v="${p.k}" aria-label="סימון כשולם"></button><span class="grow sm">${p.label} ל${esc(p.name)}</span><b class="sm">${fmt(p.amount)}</b></div>`).join('')}</div>`:''}
<button class="card ce" data-a="go" data-v="task" data-id="kit" style="width:100%"><span class="d" style="color:var(--acc)">${I.bag}</span><span class="grow"><b>תיק חירום</b><span>${Object.values(chkS('kit')).filter(Boolean).length}/${TK.kit.items.length} מוכן</span></span>${I.chev}</button></div>
<div style="display:flex;gap:8px;margin-top:8px"><a class="btn sec" href="https://waze.com" target="_blank" rel="noopener" style="flex:1;text-decoration:none">${I.pin.replace('width="24" height="24"','width="20" height="20"')} ניווט לאולם</a><button class="btn" data-a="shareTL" style="flex:1">שיתוף הלו״ז</button></div></div>`};
SH.tlEdit=()=>{const x=S.timeline.find(y=>y.id===cur().xid);return `<h2>עריכה</h2><div style="display:flex;gap:8px"><div class="field" style="flex:1"><input class="inp" id="tlt" type="time" value="${x.time}" aria-label="שעה"></div><div class="field" style="flex:2"><input class="inp" id="tln" value="${esc(x.title)}" aria-label="מה"></div></div><div class="field"><input class="inp" id="tlo" value="${esc(x.note)}" placeholder="הערה (לא חובה)" aria-label="הערה"></div><button class="btn" data-a="tlSave">שמירה</button><button class="lnk danger" data-a="tlDel">מחיקה</button>`};
A.tlSave=()=>{const x=S.timeline.find(y=>y.id===cur().xid);x.time=$('#tlt').value;x.title=$('#tln').value;x.note=$('#tlo').value;S.timeline.sort((a,b)=>a.time.localeCompare(b.time));sheet=null;render()};
A.tlDel=()=>{S.timeline=S.timeline.filter(y=>y.id!==cur().xid);sheet=null;render()};
A.shareTL=()=>{const t=S.timeline.map(x=>`${x.time} ${x.title}`).join('\n');navigator.clipboard?.writeText(t).catch(()=>{});toast('הלו״ז הועתק, אפשר להדביק לקבוצה ✓')};

// ---------- after the wedding ----------
V.after=()=>{const all=commit(),tot=all.reduce((a,r)=>a+r.tot,0),left=all.reduce((a,r)=>a+r.tot-r.paid,0),phs=S.photoWant.filter(t=>S.closed['ph-'+t]);
 const rets=[...(S.closed.dress&&vq(S.vendors.find(v=>v.id===S.closed.dress)).buy==='השכרה'?['להחזיר את השמלה']:[]),...(S.closed.suit?['להחזיר את החליפה (אם מושכרת)']:[]),'ציוד שהושאל מהאולם או מהמשפחה'];const k=chkS('after');
 return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">אחרי החתונה ♡</h1><p class="sm mut" style="margin:0 0 8px">סוגרים בנחת. אוליביה זוכרת הכל.</p>
<div class="fill scrl"><div class="trio"><button data-a="tab" data-v="budget"><span>עלה בסוף</span><b>${fmt(tot)}</b></button><button data-a="tab" data-v="budget"><span>${S.budget?'מול התקציב':'נשאר לשלם'}</span><b class="${S.budget&&tot>S.budget?'over':''}">${S.budget?(tot>S.budget?'+':'−')+fmt(Math.abs(tot-S.budget)):fmt(left)}</b></button></div>
<div class="card" style="padding:2px 14px;margin-bottom:8px"><p class="xs mut" style="margin:8px 0 0">תמונות וסרט</p>${phs.length?phs.map(t=>`<button class="ck ${S.recv[t]?'on':''}" data-a="recv" data-v="${t}"><span class="box">${S.recv[t]?I.check:''}</span><span class="t">${PT[t]}<small>${vq(S.vendors.find(v=>v.id===S.closed['ph-'+t])).when?'אמרו: '+esc(vq(S.vendors.find(v=>v.id===S.closed['ph-'+t])).when):'עוד לא התקבל'}</small></span></button>`).join(''):'<p class="sm mut">כשתסגרי צלם, זה יופיע כאן.</p>'}</div>
<div class="card" style="padding:2px 14px;margin-bottom:8px"><p class="xs mut" style="margin:8px 0 0">להחזיר</p>${rets.map((r,j)=>`<button class="ck ${k['r'+j]?'on':''}" data-a="achk" data-v="r${j}"><span class="box">${k['r'+j]?I.check:''}</span><span class="t">${esc(r)}</span></button>`).join('')}</div>
<div class="card" style="padding:2px 14px"><button class="ck ${k.thx?'on':''}" data-a="achk" data-v="thx"><span class="box">${k.thx?I.check:''}</span><span class="t">הודעת תודה לאורחים${S.rsvp.active?'<small>אוליביה יכולה לשלוח לכל מי שהגיע</small>':''}</span></button>${S.orders.length?`<button class="ck" data-a="go" data-v="orders"><span class="box" style="border-color:transparent;color:var(--acc)">${I.bag.replace('width="24" height="24"','width="18" height="18"')}</span><span class="t">ההזמנות מהחנות</span></button>`:''}</div></div>
<button class="btn" data-a="exportAll" style="margin-top:10px">שמירת כל המידע שלי</button></div>`};
A.recv=(e,d)=>{S.recv[d.v]=!S.recv[d.v];render()};A.achk=(e,d)=>{const k=chkS('after');k[d.v]=!k[d.v];render()};
A.exportAll=()=>toast('בגרסה האמיתית: קובץ עם כל המידע שלך נשלח אלייך ✓');

// ---------- settings ----------
V.settings=()=>`<div class="scr">${top('',OLB)}<h1>הגדרות</h1><div class="fill scrl">
<div class="card" style="padding:2px 14px;margin-bottom:10px"><button class="row" data-a="sheet" data-v="names"><div class="grow"><b class="sm">שמות</b><span class="xs mut">${esc(S.name)} & ${esc(S.groom||'…')}</span></div>${I.chev}</button><button class="row" data-a="sheet" data-v="date"><div class="grow"><b class="sm">תאריך החתונה</b><span class="xs mut">${S.date?fdate(S.date):'עוד לא נקבע'}</span></div>${I.chev}</button><button class="row" data-a="sheet" data-v="theme" style="border-bottom:0"><div class="grow"><b class="sm">צבעים</b><span class="xs mut">${(THEMES.find(t=>t[0]===(S.theme||'pearls'))||[])[1]}</span></div>${I.chev}</button></div>
<div class="card" style="padding:0 14px;margin-bottom:10px">${[['pay','תזכורות לתשלומים'],['meet','תזכורות לפגישות'],['task','רעיון ליום (פעם ביום, לא יותר)']].map(([k,l])=>`<button class="tog ${S.notif[k]?'on':''}" data-a="notif" data-v="${k}"><span>${l}</span><i></i></button>`).join('')}</div>
<div class="card" style="padding:2px 14px"><button class="row" data-a="go" data-v="share"><b class="grow sm">מתכננים ביחד</b>${I.chev}</button><button class="row" data-a="exportAll"><b class="grow sm">שמירת כל המידע שלי</b>${I.chev}</button><button class="row" data-a="sheet" data-v="delAcc" style="border-bottom:0"><b class="grow sm danger">מחיקת החשבון</b></button></div>
<p class="xs mut center" style="margin:10px 0 0">המידע שלך פרטי. אנחנו לא משתמשים בטלפונים של האורחים לשום דבר אחר.</p></div></div>`;
A.notif=(e,d)=>{S.notif[d.v]=!S.notif[d.v];render()};
SH.names=()=>`<h2>שמות</h2><div class="field"><input class="inp" id="nm1" value="${esc(S.name)}" aria-label="השם שלך"></div><div class="field"><input class="inp" id="nm2" value="${esc(S.groom)}" aria-label="שם בן הזוג"></div><button class="btn" data-a="saveNames">שמירה</button>`;
A.saveNames=()=>{S.name=$('#nm1').value.trim()||S.name;S.groom=$('#nm2').value.trim();sheet=null;persist();render()};
SH.delAcc=()=>`<h2>למחוק את החשבון?</h2><p class="mut">כל המידע יימחק: מוזמנים, ספקים, תשלומים ומסמכים. אי אפשר לשחזר.</p><button class="btn sec" data-a="closeSheet">לא, להשאיר</button><button class="lnk danger" data-a="delAcc">כן, למחוק הכל</button>`;
A.delAcc=()=>{try{localStorage.removeItem(LS)}catch(e){}if(DOC)DOC.set({state:'{}',at:Date.now()}).catch(()=>{});location.reload()};

// ---------- the "everything" menu ----------
SH.menu=()=>{const T2=[['cal','לוח שנה',I.cal],['insp','השראה',I.image],['events','החגיגות',I.party],['rsvp','אישורי הגעה',I.send],['seating','הושבה',I.seat],['store','החנות',I.bag],['prep','רבנות ונישואין',I.book],['share','מתכננים ביחד',I.share],['wday','יום החתונה',I.heart],['after','אחרי החתונה',I.star],['theme','צבעים',I.palette],['settings','הגדרות',I.gear]];
 return `<h2>הכל באוליביה</h2><div class="tiles">${T2.map(([k,l,ic])=>`<button class="tile" data-a="menuGo" data-v="${k}"><span>${ic.replace(/width="\d+" height="\d+"/,'width="26" height="26"')}</span>${l}</button>`).join('')}</div>`};
A.menuGo=(e,d)=>{if(d.v==='theme'){sheet='theme';render();return}sheet=null;if(d.v==='store')S.sctx=null;go(d.v)};

// ---------- home (approved design + quick summary) ----------
V.home=()=>{const nx=nextTask();const d=S.date;const ds=d?`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`:'';
 const pic=S.photo?`<image href="${S.photo}" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid slice"/>`:`<rect width="200" height="200" fill="#FBE3D3"/><rect y="104" width="200" height="96" fill="#F6D5CF"/><g fill="none" stroke="#fff" stroke-width="3"><circle cx="82" cy="104" r="28"/><circle cx="118" cy="104" r="28"/><path d="M118 68l6-8 6 8-6 6z"/></g>`;
 const up=allPays().filter(p=>!p.paid).sort((a,b)=>(a.date?+new Date(a.date):9e15)-(b.date?+new Date(b.date):9e15))[0];
 const ap=calItems().find(x=>x.d>=new Date(today.toDateString())&&(x.id||x.t==='פגישה באולם')),np=noPhone().length;
 const tip=nx&&CATS[nx]?`כשמוצאים ${CATS[nx].name.split(' ')[0]} שמעניין, מוסיפים אותו ל״המסע שלי״ ואני עוזרת לבדוק ולהשוות.`:T.home.dailyLines[0];
 return `<div class="scr hm">${BG}<button class="menub" data-a="sheet" data-v="menu" aria-label="הכל באוליביה">${I.menu}</button><div class="gr">${greet()}, ${esc(S.name)} ♡</div>
<div class="frame"><svg viewBox="0 0 200 200"><defs><clipPath id="hc"><path d="${SC1}"/></clipPath></defs><path d="${SC2}" fill="#fff"/><g clip-path="url(#hc)"><g transform="translate(8 8) scale(.92)">${pic}</g></g></svg><label class="cam" aria-label="העלאת תמונה שלכם"><input type="file" accept="image/*" data-k="photo">${I.camS}</label></div>
<div class="mono">${esc(S.name)}${S.groom?` <span>&</span> ${esc(S.groom)}`:''}</div>${ds?`<div class="datep">${ds}<span class="hebd2"> · ${hebDate(S.date)}</span></div>`:`<button class="datep nd" data-a="sheet" data-v="date">התאריך עוד לא נקבע</button>`}
<div class="hrow"><div class="stamp">${S.date?`<div><b>${days()}</b><span>${T.home.daysToWedding}</span></div>`:`<div><span class="stamp-r">${I.rings}</span><span>מאורסים ♡</span></div>`}</div>
${nx?`<button class="htask" data-a="task" data-v="${nx}"><small>המשימה הבאה</small><b>${esc(tt(nx))}</b><span class="go">בואי נתחיל ←</span></button>`:`<div class="htask"><b>כל המשימות בוצעו ♡</b></div>`}</div>
<div class="hmini"><button data-a="go" data-v="cal"><small>הפגישה הבאה</small><b>${ap?esc(ap.t):'אין עדיין'}</b>${ap?`<small>${ds2(ap.d)}</small>`:''}</button><button data-a="tab" data-v="budget"><small>התשלום הבא</small><b>${up?fmt(up.amount):'אין עדיין'}</b>${up?`<small>${up.date?ds2(new Date(up.date)):'ביום החתונה'}</small>`:''}</button><button data-a="tab" data-v="guests"><small>מוזמנים</small><b>${guestTot()}</b>${np?`<i>${np} בלי טלפון</i>`:''}</button></div>
<button class="hsay" data-a="sheet" data-v="olivia" aria-label="לשאול את אוליביה"><span class="olb">${I.spark}</span><span><b>${T.home.oliviaSays}:</b> ${tip}</span></button>${FAB}</div>${tabs('home')}`};

// ---------- Olivia, the assistant (on every screen, uses only real data) ----------
const ctxOf=()=>{const c=cur(),id=c.id||'';if(c.s==='budget')return 'budget';if(c.s==='guests'||c.s==='rsvp')return 'guests';if(['vtask','compare','closed','contract'].includes(c.s)&&id&&id!=='photo')return 'vendor';if(c.s==='vendor')return 'vendor1';if(c.s==='event')return 'event';return 'home'};
const SUG={home:['מה הצעד הבא?','מה קורה השבוע?','כמה נשאר לשלם?'],budget:['איך מחושב "סגרתי"?','כמה צריך להכין החודש?','מה אם נוסיף 50 אורחים?'],guests:['למי חסר טלפון?','יש כפילויות ברשימה?','נסחי הודעה לבקשת טלפון'],vendor:['מה ההבדל בין ההצעות?','מה עוד לא בדקתי?','נסחי לי הודעה לספק'],vendor1:['מה עוד לא בדקתי?','נסחי לי הודעה לספק','מה חשוב בספק כזה?'],event:['מה נשאר לעשות?','כמה זה עולה עד עכשיו?','רעיון למתנה לאורחות']};
function answer(q){const c=cur(),id=c.s==='vendor'?S.vendors.find(v=>v.id===c.v)?.taskId:c.id;const vs=id?vfor(id):[],QS=id?(QL(id)||(id==='dj'?DQ():null)):null;
 if(/צעד הבא/.test(q)){const t=nextTask();return t?`הצעד הבא: ${tt(t)}.\n${t==='venue'?'האולם קובע את התאריך, ואחריו סוגרים את כל השאר.':t==='guests'?'בלי לדעת כמה מוזמנים יש, אי אפשר לקבל מחיר אמיתי מאולם.':'אין סדר נכון. אם משהו אחר דחוף יותר, מתחילים ממנו ♡'}`:'סיימת את כל המשימות ♡'}
 if(/השבוע/.test(q)){const L=calItems().filter(x=>x.d>=today&&x.d<=new Date(today.getTime()+7*864e5));return L.length?'השבוע:\n'+L.map(x=>`• ${ds2(x.d)} ${x.t}`).join('\n'):'השבוע אין פגישות או תשלומים ביומן ♡'}
 if(/נשאר לשלם/.test(q)){const a=commit(),l=a.reduce((s,r)=>s+r.tot-r.paid,0);return a.length?`נשאר לשלם ${fmt(l)} מתוך ${fmt(a.reduce((s,r)=>s+r.tot,0))} שסגרת.`:'עוד לא סגרת ספקים, אז אין תשלומים.'}
 if(/מחושב/.test(q))return '״סגרתי״ = רק ספקים שסגרת והוצאות שסימנת. הצעות שעוד משווים והערכות לא נספרות. מקדמה ששילמת לא מוסיפה לסכום, היא רק מורידה מ״נשאר לשלם״.';
 if(/החודש/.test(q)){const m=today.getMonth(),L=allPays().filter(p=>!p.paid&&p.date&&new Date(p.date).getMonth()===m);return L.length?`החודש: ${fmt(L.reduce((s,p)=>s+p.amount,0))}\n`+L.map(p=>`• ${p.label} ל${p.name} · ${fmt(p.amount)}`).join('\n'):'החודש אין תשלומים ♡'}
 if(/50 אורחים/.test(q)){const v=S.vendors.find(x=>x.id===S.closed.venue);if(!v?.pricePerPlate)return 'כשתסגרי אולם עם מחיר למנה, אחשב לך בדיוק.';const mn=+vq(v).min||0,dg=(Math.max(v.guests+50,mn)-Math.max(v.guests,mn))*v.pricePerPlate;return `50 אורחים נוספים באולם: בערך +${fmt(dg)} (${v.pricePerPlate} ₪ למנה${mn?`, מינימום ${mn}`:''}). רק חישוב, שום דבר לא השתנה.`}
 if(/חסר טלפון/.test(q)){const L=noPhone();return L.length?`חסר טלפון אצל:\n${L.map(g=>'• '+g.name).join('\n')}\nבלי טלפון הם לא יקבלו אישור הגעה.`:'לכולם יש טלפון ♡'}
 if(/כפילויות/.test(q)){const seen={},d=[];S.guests.forEach(g=>{const k=String(g.phone).replace(/\D/g,'');if(k&&seen[k])d.push(`${seen[k]} / ${g.name}`);else seen[k]=g.name});return d.length?'נראה שיש כפילות:\n'+d.map(x=>'• '+x).join('\n'):'לא מצאתי כפילויות ♡'}
 if(/בקשת טלפון/.test(q))return {msg:`היי ♡ אנחנו מסדרים את רשימת המוזמנים לחתונה. אפשר לשלוח לי את מספר הטלפון שלך? ככה תקבלו אישור הגעה ישר לוואטסאפ. תודה! ${S.name}`};
 if(/ההבדל/.test(q)){if(vs.length<2)return 'צריך לפחות שתי הצעות כדי להשוות. אפשר להוסיף עוד ספק ברשימה.';const L=vs.map(v=>{const miss=QS?QS.filter(x=>x[0]!=='name'&&!vqFilled(v,x[0])).length:0;return `• ${v.name}: ${v.price?fmt(v.price):'מחיר לא ידוע'}${miss?` · ${miss} שאלות בלי תשובה`:''}`});const pr=vs.filter(v=>v.price).sort((a,b)=>a.price-b.price);return `לפי מה שרשמת:\n${L.join('\n')}${pr.length>1?`\nההפרש במחיר: ${fmt(pr[pr.length-1].price-pr[0].price)}. מחיר זה לא הכל, כדאי לבדוק גם מה כלול.`:''}\nמה שלא רשמת אני לא מנחשת.`}
 if(/לא בדקתי/.test(q)){if(!QS)return 'בספק הזה אין לי רשימת שאלות.';const L=(c.s==='vendor'?[S.vendors.find(v=>v.id===c.v)]:vs).map(v=>{const m=QS.filter(x=>x[0]!=='name'&&!vqFilled(v,x[0])).map(x=>x[1]);return m.length?`${v.name}:\n${m.map(x=>'• '+x).join('\n')}`:`${v.name}: בדקת הכל ♡`});return L.join('\n\n')||'עוד אין ספקים ברשימה.'}
 if(/הודעה לספק/.test(q)){const v=c.s==='vendor'?S.vendors.find(x=>x.id===c.v):vs[0];if(!v)return 'קודם מוסיפים ספק לרשימה.';const m=QS?QS.filter(x=>x[0]!=='name'&&!vqFilled(v,x[0])).map(x=>x[1]):[];return {msg:`היי ${v.name}, כאן ${S.name} ♡\nאנחנו מתחתנים${S.date?' ב-'+fdate(S.date):''} ונשמח לכמה פרטים:\n${(m.length?m:['מה כלול במחיר?','מה תנאי הביטול?']).map(x=>'• '+x).join('\n')}\nתודה רבה!`}}
 if(/חשוב בספק/.test(q)){return QS?'מה שכדאי לבדוק:\n'+QS.filter(x=>x[0]!=='name').map(x=>`• ${x[1]}${x[4]?` (${x[4]})`:''}`).join('\n'):'שאלי אותי על ספק מסוים ♡'}
 if(/נשאר לעשות/.test(q)){const E=EV[c.id],e=evS(c.id),L=E.items.filter((x,j)=>!e.done[j]);return L.length?'נשאר:\n'+L.map(x=>'• '+x).join('\n'):'הכל מוכן ♡'}
 if(/עולה עד עכשיו/.test(q)){const x=evCost(c.id);return x?`עד עכשיו: ${fmt(x)}`:'עוד לא נרשמו הוצאות לחגיגה הזו.'}
 if(/מתנה לאורחות/.test(q))return 'בחנות של אוליביה יש מארזים לפי מספר האורחות. לא חובה בכלל ♡';
 return 'בגרסה האמיתית אוליביה תענה כאן על כל שאלה, לפי המידע שלך בלבד. בינתיים אפשר לבחור אחת מהשאלות למעלה ♡'}
SH.olivia=()=>{const k=ctxOf();return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span class="olb" style="background:var(--acc);color:#fff">${I.spark}</span><div><h2 style="margin:0">אוליביה ♡</h2><span class="xs mut">עונה רק לפי המידע שלך</span></div></div>
<div class="chat" id="chat">${S.chat.length?S.chat.map(m=>`<div class="bub ${m.me?'me':'ol'}">${esc(m.t)}${m.msg?`<button class="lnk" data-a="copyMsg" data-v="${S.chat.indexOf(m)}" style="margin:6px 0 0;padding:0;min-height:30px;color:var(--acc);display:flex;align-items:center;gap:4px">${I.copy} העתקה לוואטסאפ</button>`:''}</div>`).join(''):`<div class="bub ol">היי ${esc(S.name)} ♡ במה אפשר לעזור?</div>`}</div>
<div class="sugg">${SUG[k].map(s=>`<button class="chip" data-a="ask" data-v="${s}">${s}</button>`).join('')}</div>
<div class="sendrow"><input class="inp" id="oq" placeholder="לשאול את אוליביה…" aria-label="שאלה לאוליביה" autocomplete="off"><button class="olb" data-a="askTxt" aria-label="שליחה" style="background:var(--acc);color:#fff">${I.send}</button></div><p class="xs mut" style="margin:6px 0 0">אוליביה לא קובעת, לא משלמת ולא שולחת בלי אישור שלך. לא ייעוץ משפטי.</p>`};
const pushQ=q=>{const a=answer(q);S.chat.push({me:1,t:q});S.chat.push(typeof a==='string'?{t:a}:{t:a.msg,msg:a.msg});render();const ch=$('#chat');if(ch)ch.scrollTop=ch.scrollHeight};
A.ask=(e,d)=>pushQ(d.v);A.askTxt=()=>{const q=$('#oq').value.trim();if(q)pushQ(q)};
A.copyMsg=(e,d)=>{navigator.clipboard?.writeText(S.chat[+d.v].msg).catch(()=>{});toast('הועתק ✓')};

// ---------- contract: ready message for missing items ----------
const _contract=V.contract;V.contract=()=>{let h=_contract();const id=cur().id;if(S.scanned[id]&&S.scanned[id]!=='busy')h=h.replace('<p class="xs mut" style="margin:10px 0">',`<button class="lnk" data-a="sheet" data-v="cmsg" style="color:var(--acc);margin:6px auto 0">הודעה מוכנה לספק על מה שחסר ←</button><p class="xs mut" style="margin:6px 0">`);return h};
SH.cmsg=()=>{const id=cur().id,v=S.vendors.find(x=>x.id===S.closed[id]),txt=`היי ${v.name}, כאן ${S.name} ♡\nעברנו על החוזה, ונשמח שתוסיפו:\n• מי בדיוק מגיע ביום החתונה (שם)\n• מה קורה אם הוא לא יכול להגיע\n• מתי מקבלים את כל מה שסוכם\nתודה רבה!`;S._cm=txt;return `<h2>הודעה לספק</h2><div class="msgbox">${esc(txt)}</div><button class="btn" data-a="copyCm">העתקה לוואטסאפ</button>`};
A.copyCm=()=>{navigator.clipboard?.writeText(S._cm).catch(()=>{});sheet=null;render();toast('הועתק ✓')};

// ---------- file inputs & live inputs ----------
document.addEventListener('change',e=>{const k=e.target.dataset.f,f=e.target.files;if(!k)return;
 if(k==='offer'&&f[0]){S.offerImg=URL.createObjectURL(f[0]);sheet='offer';render()}
 if(k==='receipt'&&f[0]){const p=S.payments[cur().id][+cur().xid];p.receipt=true;render();toast('הקבלה נשמרה ✓')}
 if(k==='insp'&&f.length){[...f].forEach((x,j)=>S.insp.unshift({id:'i'+Date.now()+j,img:URL.createObjectURL(x),cat:S.ictx==='הכל'?'עיצוב':S.ictx}));render();toast('נשמר בהשראה ✓')}
 if(k==='gcsv'&&f[0]){const r=new FileReader();r.onload=()=>{let add=0,dup=0,nop=0;String(r.result).split(/\r?\n/).forEach((l,j)=>{const c=l.split(/[,;\t]/).map(s=>s.trim().replace(/^"|"$/g,''));if(!c[0]||(j===0&&/שם|name/i.test(c[0])))return;if(dupOf(c[0],c[1])){dup++;return}const n=+c[2]||1;if(!c[1])nop++;S.guests.push({id:'g'+Date.now()+j,name:c[0],phone:c[1]||'',partySize:n,partyLabel:n===1?'יחיד':n===2?'זוג':n+' אנשים',side:'צד הכלה',priority:'must'});add++});sheet=null;render();toast(`נוספו ${add}${dup?` · ${dup} כפולים דולגו`:''}${nop?` · ${nop} בלי טלפון`:''}`)};r.readAsText(f[0])}
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='gq'){S.gq=t.value;const pos=t.selectionStart;render();const n=$('#gq');if(n){n.focus();n.setSelectionRange(pos,pos)}}
 if(t.dataset.ev){const x=evS(cur().id);x[t.dataset.ev]=t.dataset.ev==='guests'?t.value.replace(/\D/g,''):t.value}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='oq')A.askTxt()});

// ---------- Olivia's tips per stage ----------
const STIPS=[
 ['קודם כמה אורחים, אחר כך אולם: בלי מספר אי אפשר לקבל מחיר אמיתי.','צלמים ודי-ג׳ייז מבוקשים נסגרים הרבה זמן מראש, במיוחד בקיץ. כדאי להתחיל לבדוק עכשיו.','חמישי בקיץ הכי מבוקש. תאריך בחורף או באמצע השבוע יכול לחסוך הרבה.','לפני שסוגרים: כדאי לבקש הכל בכתב, גם מה שסוכם בטלפון.'],
 ['שמלה בתפירה לוקחת כמה חודשים. כדאי להתחיל לחפש בתחילת השלב הזה.','לפני שסוגרים מעצב/ת, כדאי לבדוק מה האולם כבר כולל.','טבעות עם חריטה לוקחות זמן. כדאי להזמין לפחות חודשיים לפני.'],
 ['תיק נישואין ברבנות פותחים לפחות 45 יום לפני החתונה.','הזמנות שולחים בערך חודשיים לפני.','ירח דבש: ככל שמזמינים מוקדם יותר, המחיר נוח יותר.','חינה ורווקות: כדאי לקבוע תאריך מוקדם, כדי שהחברות יוכלו לפנות את הזמן.'],
 ['אישורי הגעה מתחילים כחודש לפני, עם תזכורת למי שלא ענה.','מדידה אחרונה כשבועיים לפני, עם הנעליים של החתונה.','שירים לחופה כדאי לשלוח לדי-ג׳יי מראש, לא ביום עצמו.','הסעות: כדאי לשאול את האורחים מי צריך, לפני שסוגרים כמות.'],
 ['מספר מנות סופי מעבירים לאולם בתאריך שכתוב בחוזה.','את התשלומים של יום החתונה כדאי להכין מראש ולתת לאדם אחד שאת סומכת עליו.','לו״ז אחד לכל הספקים חוסך טלפונים ביום עצמו.','תיק חירום קטן מציל את הערב. כדאי להכין אותו שבוע לפני.'],
 ['תאכלי משהו בבוקר ♡','תני למישהו אחר להחזיק את הטלפון.','תעצרי רגע אחד בערב ותסתכלי סביבך.'],
 ['צלמים מתחייבים לזמן מסירה. כדאי לבדוק מה כתוב בחוזה.','שמלה או חליפה בהשכרה מחזירים בתאריך שסוכם.','הודעת תודה לאורחים כדאי לשלוח בשבועיים הראשונים.']];
SH.stips=()=>{const i=curStage();return `<h2>${I.spark.replace('width="24" height="24"','width="20" height="20" style="vertical-align:-3px;color:var(--acc)"')} טיפים של אוליביה</h2><p class="sm mut" style="margin:-4px 0 8px">${esc(JR[i].title)}</p><div class="scrl" style="max-height:56vh">${STIPS[i].map(t=>`<div class="beige sm" style="margin-bottom:8px;text-align:right">🌿 ${esc(t)}</div>`).join('')}</div><button class="btn" data-a="closeSheet">תודה ♡</button>`};
const _plan=V.plan;V.plan=()=>{const i=curStage();return _plan().replace('<div class="dots" aria-hidden="true">',`<button class="stipb" data-a="sheet" data-v="stips">🌿 ${esc(STIPS[i][0].length>44?STIPS[i][0].slice(0,42)+'…':STIPS[i][0])} <b>עוד טיפים</b></button><div class="dots" aria-hidden="true">`)};

// ---------- 5. when do brides usually close (calm, by wedding date) ----------
const TYP={venue:12,photo:10,dj:9,dress:8,makeup:6,hair:6,design:5,producer:6,suit:4,rings:3,invites:3,bar:4,rabbi:4,transport:2,readyplace:3};
const whenLine=id=>{const n=TYP[id.startsWith('ph-')?'photo':id];if(!n||S.closed[id])return '';const nm=id==='photo'?'צלם':catName(id);
 if(!S.date)return `בדרך כלל סוגרים ${nm} כ-${n} חודשים לפני החתונה.`;const ml=(S.date-today)/(30.4*864e5);
 return ml>n+1?`בדרך כלל סוגרים ${nm} כ-${n} חודשים לפני. יש לך זמן ♡`:ml>=n-1?`זה בדיוק הזמן לסגור ${nm} ♡`:`כדאי להתחיל לבדוק כבר השבוע ♡`};
const whenHtml=id=>{const t=whenLine(id);return t?`<p class="whenl">${I.clock.replace('width="24" height="24"','width="15" height="15"')} ${esc(t)}</p>`:''};
const _vt2=V.vtask;V.vtask=()=>{const id=cur().id,h=_vt2();if(S.closed[id])return h;const i=h.indexOf('</h1>');return i<0?h:h.slice(0,i+5)+whenHtml(id)+h.slice(i+5)};

// ---------- 1. "I'm in the meeting": one question at a time ----------
const meetQs=v=>[['price','מה המחיר?','num','₪','אפשר לעדכן אחרי מיקוח',a=>''],...Qfor(v).filter(q=>q[0]!=='name')];
const missingQ=v=>meetQs(v).filter(q=>q[0]==='price'?!v.price:!vqFilled(v,q[0]));
const _qs=V.qScreen;V.qScreen=(v,QS,h1,tt)=>{const h=_qs(v,QS,h1,tt);if(cur().s==='meet')return h;const m=missingQ(v).length,ap=S.appts.find(a=>a.vid===v.id&&new Date(a.date)>=new Date(today.toDateString()));
 const bar=`<div class="meetbar"><button data-a="meetGo" data-v="${v.id}">${I.clock.replace('width="24" height="24"','width="18" height="18"')}<span><b>אני בפגישה</b><small>${m?`רק מה שעוד לא שאלת · ${m}`:'ענית על הכל ♡'}</small></span></button><button data-a="apptFor" data-v="${v.id}">${I.cal.replace(/width="\d+" height="\d+"/,'width="18" height="18"')}<span><b>${ap?'הפגישה':'קבעתי פגישה'}</b><small>${ap?fdate(new Date(ap.date))+(ap.time?' · '+ap.time:''):'אזכיר מה לשאול'}</small></span></button></div>`;
 const i=h.indexOf('</h1>');return h.slice(0,i+5)+bar+h.slice(i+5)};
A.meetGo=(e,d)=>{sheet=null;const v=S.vendors.find(x=>x.id===d.v);go('meet',{v:d.v,id:v.taskId,mq:missingQ(v).map(q=>q[0])})};
V.meet=()=>{const v=S.vendors.find(x=>x.id===cur().v),mq=cur().mq||[],QS=meetQs(v).filter(q=>mq.includes(q[0]));
 if(!QS.length)return `<div class="scr">${top(v.name)}<div class="fill" style="display:flex;flex-direction:column;justify-content:center"><div class="card center" style="padding:24px 18px"><div class="circle" style="width:84px;height:84px;margin:0 auto 12px;color:var(--acc)">${I.check}</div><h2 style="margin:0 0 6px">כבר שאלת הכל ♡</h2><p class="mut" style="margin:0">רק תיהני מהפגישה.</p></div></div><button class="btn" data-a="back">חזרה</button></div>`;
 const left=missingQ(v).filter(q=>mq.includes(q[0])).length;
 return _qs(v,QS,left?`נשאר לשאול ${left===1?'דבר אחד':left+' דברים'}`:'שאלת הכל ♡',v.name)};
// ---------- 2. a meeting with a vendor → reminder of what's left to ask ----------
A.apptFor=(e,d)=>{const ap=S.appts.find(a=>a.vid===d.v&&new Date(a.date)>=new Date(today.toDateString()));if(ap){cur().xid=ap.id;sheet='apptEdit';render();return}S._apv=d.v;sheet='appt';render();const v=S.vendors.find(x=>x.id===d.v);$('#an').value='פגישה עם '+v.name};
const _shAppt=SH.appt;SH.appt=()=>{const h=_shAppt();return S._apv?h.replace('<button class="btn" data-a="addAppt">','<p class="xs mut" style="margin:-4px 0 10px">יום לפני אזכיר לך מה עוד לא שאלת ♡</p><button class="btn" data-a="addAppt">'):h};
const _addAppt=A.addAppt;A.addAppt=(e,d)=>{const n0=S.appts.length;_addAppt(e,d);if(S.appts.length>n0&&S._apv)S.appts[S.appts.length-1].vid=S._apv;S._apv=null;render()};
const _sheetB=A.sheet;A.sheet=(e,d)=>{if(d.v==='appt'&&!e?.__keep)S._apv=null;_sheetB(e,d)};
const _apptEdit=SH.apptEdit;SH.apptEdit=()=>{const a=S.appts.find(x=>x.id===cur().xid);let h=_apptEdit();if(a&&a.vid){const v=S.vendors.find(x=>x.id===a.vid),m=v?missingQ(v):[];if(v)h=h.replace('<button class="btn sec" data-a="closeSheet">סגירה</button>',`${m.length?`<div class="beige sm" style="margin-bottom:10px">עוד לא שאלת:<br>${m.map(q=>'• '+esc(q[1])).join('<br>')}</div>`:''}<button class="btn" data-a="meetGo" data-v="${v.id}">אני בפגישה</button>`)}return h};
const meetRem=()=>{const t0=new Date(today.toDateString());for(const a of S.appts.filter(a=>a.vid).sort((x,y)=>new Date(x.date)-new Date(y.date))){const d=new Date(a.date),dd=Math.round((d-t0)/864e5);if(dd<0||dd>2)continue;const v=S.vendors.find(x=>x.id===a.vid);if(!v)continue;const m=missingQ(v).length;return {v,dd,m,a}}return null};
const _home=V.home;V.home=()=>{const h=_home(),r=meetRem();if(!r)return h;const when=r.dd===0?'היום':r.dd===1?'מחר':'בעוד יומיים';
 const card=`<button class="hsay remc" data-a="meetGo" data-v="${r.v.id}"><span class="olb">${I.cal.replace(/width="\d+" height="\d+"/,'width="20" height="20"')}</span><span><b>${when} נפגשת עם ${esc(r.v.name)}.</b> ${r.m?`עוד ${r.m} שאלות. לחצי כשתגיעי ♡`:'כבר שאלת הכל ♡'}</span></button>`;
 return h.replace(/<button class="hsay"[\s\S]*?<\/button>/,card)};


// ---------- 4. "worth a look" before closing ----------
const closeWarn=v=>{const a=vq(v),w=[];if(!Qfor(v))return w;
 if(+a.deposit&&v.price&&+a.deposit>v.price/2)w.push('המקדמה היא יותר מחצי מהמחיר. אפשר לשאול אם אפשר לפרוס.');
 if(a.who==='מישהו מהצוות')w.push('מי שיגיע ביום הוא מישהו מהצוות. כדאי שהשם שלו ייכתב בחוזה.');
 if(a.backup==='לא')w.push('אין מחליף אם הוא לא יכול להגיע. כדאי לבקש שיכתבו בחוזה מה קורה במקרה כזה.');
 if(/אי אפשר|אין ביטול/.test(a.cancel||''))w.push('אי אפשר לבטל. כדאי לבקש לפחות אפשרות לדחות תאריך.');
 const m=missingQ(v).length;if(m)w.push(`עוד ${m} ${m===1?'שאלה':'שאלות'} בלי תשובה.`);return w};
const _closeV=A.closeV;A.closeV=(e,d)=>{const v=S.vendors.find(x=>x.id===d.v),w=closeWarn(v);if(w.length&&S._closeOk!==d.v){S._cw={vid:d.v,w};sheet='beforeClose';render();return}S._closeOk=null;_closeV(e,d)};
SH.beforeClose=()=>{const {vid,w}=S._cw,v=S.vendors.find(x=>x.id===vid);return `<h2>רגע לפני שסוגרים ♡</h2><p class="sm mut" style="margin:-4px 0 8px">${esc(v.name)} · כמה דברים ששווה לבדוק:</p>${w.map(x=>`<div class="beige sm" style="margin-bottom:8px">🌿 ${esc(x)}</div>`).join('')}<button class="btn" data-a="closeAnyway">הכל בסדר, סוגרים ♡</button><button class="lnk" data-a="closeCheck">לחזור לבדוק</button>`};
A.closeAnyway=(e)=>{const vid=S._cw.vid;S._closeOk=vid;sheet=null;A.closeV(e,{v:vid})};
A.closeCheck=()=>{const vid=S._cw.vid;sheet=null;go('vendor',{v:vid,id:cur().id})};

// ---------- 6. after closing, Olivia prepares the next step by herself ----------
S.fuDate=S.fuDate||{};S.fuDone=S.fuDone||{};
const schedMsg=(nm)=>`היי ${nm}, כאן ${S.name} ♡\nמצרפת את הלו״ז של יום החתונה${S.date?' ('+fdate(S.date)+')':''}:\n${(S.timeline||defTL()).map(x=>`${x.time} ${x.title}`).join('\n')}\nאם משהו לא מסתדר לך, נדבר. תודה!`;
const FU=id=>{const P=id.startsWith('ph-')?'ph':id,nm=catName(id);return ({
 dress:[['f1','מדידה ראשונה של השמלה',60],['f2','מדידה אחרונה, עם הנעליים',14]],
 dj:[['f1','לבחור שירים לחופה ולשלוח לדי-ג׳יי',30,'songs']],
 ph:[['f1',`לשלוח ל${nm} את הלו״ז של היום`,7,'msg']],
 venue:[['f1','לבדוק בחוזה עד מתי מעדכנים את מספר המנות',30,'finalcount']],
 suit:[['f1','מדידה אחרונה לחליפה',14]],rings:[['f1','לאסוף את הטבעות',14]],
 design:[['f1','לשלוח למעצב/ת תמונות השראה',60,'insp']],
 transport:[['f1','לשלוח לחברת ההסעות שעות וכמות נוסעים',7,'msg']],
 producer:[['f1','לשלוח למפיקה את הלו״ז של היום',7,'msg']],readyplace:[['f1','לאשר שעת הגעה למקום ההתארגנות',7,'msg']]
}[P]||[]).map(([k,t,off,go])=>({key:id+':'+k,cat:id,title:t,off,go}))};
const fuDateOf=f=>S.fuDate[f.key]?new Date(S.fuDate[f.key]):S.date?(()=>{const d=new Date(S.date-f.off*864e5);return d<today?new Date(today.getTime()+3*864e5):d})():null;
const allFU=()=>Object.keys(S.closed).filter(id=>S.closed[id]).flatMap(FU).filter(f=>!S.fuDone[f.key]);
const fuGo=f=>f.go==='songs'?['task','songs']:f.go==='finalcount'?['task','finalcount']:f.go==='insp'?['insp']:['vtask',f.cat];
const _ci=calItems;calItems=()=>{const L=_ci();allFU().forEach(f=>{const d=fuDateOf(f);if(d)L.push({d,t:f.title,s:'אוליביה הוסיפה אחרי שסגרת',c:'#C9A227',go:fuGo(f)})});return L.sort((a,b)=>a.d-b.d)};
// small line on the "closed" screen
const _cl=V.closed;V.closed=()=>{const id=cur().id,h=_cl(),L=FU(id).filter(f=>!S.fuDone[f.key]);if(!L.length)return h;
 const line=`<button class="fuline" data-a="sheet" data-v="fuList">${I.spark.replace('width="24" height="24"','width="18" height="18"')}<span><b>אוליביה הוסיפה ליומן:</b> ${L.map(f=>`${esc(f.title)} · ${fuDateOf(f)?ds2(fuDateOf(f)):'כשייקבע התאריך'}`).join(' · ')}</span></button>`;
 const i=h.lastIndexOf('<div style="margin-top:12px">');return h.slice(0,i)+line+h.slice(i)};
SH.fuList=()=>{const L=FU(cur().id).filter(f=>!S.fuDone[f.key]);return `<h2>מה הלאה ♡</h2><p class="sm mut" style="margin:-4px 0 8px">אוליביה הכינה לך את הצעד הבא. אפשר לשנות תאריך.</p>${L.map(f=>`<div class="card" style="padding:10px 12px;margin-bottom:8px"><b class="sm">${esc(f.title)}</b><div style="display:flex;gap:8px;align-items:center;margin-top:6px"><input class="inp" type="date" data-fu="${f.key}" value="${fuDateOf(f)?isoD(fuDateOf(f)):''}" aria-label="תאריך" style="flex:1;min-height:42px">${f.go==='msg'?`<button class="btn sec" data-a="fuMsg" data-v="${f.key}" style="width:auto;padding:0 14px;min-height:42px">הודעה מוכנה</button>`:''}</div></div>`).join('')}<button class="btn" data-a="closeSheet">מעולה ♡</button>`};
document.addEventListener('change',e=>{const k=e.target.dataset.fu;if(k){S.fuDate[k]=e.target.value||'';if(!e.target.value)delete S.fuDate[k];toast('התאריך עודכן ביומן ✓')}});
A.fuMsg=(e,d)=>{const f=allFU().find(x=>x.key===d.v),v=S.vendors.find(x=>x.id===S.closed[f.cat]);S._fum={key:f.key,txt:f.cat==='transport'?`היי ${v.name}, כאן ${S.name} ♡\nלגבי ההסעות לחתונה${S.date?' ב-'+fdate(S.date):''}:\nיציאה: …\nחזרה: …\nכמות נוסעים: …\nתודה!`:schedMsg(v.name)};sheet='fuMsg';render()};
SH.fuMsg=()=>`<h2>הודעה מוכנה</h2><div class="msgbox">${esc(S._fum.txt)}</div><button class="btn" data-a="fuCopy">העתקה לוואטסאפ</button><button class="lnk" data-a="fuDoneA">כבר שלחתי ✓</button>`;
A.fuCopy=()=>{navigator.clipboard?.writeText(S._fum.txt).catch(()=>{});toast('הועתק ✓');sheet=null;render()};
A.fuDoneA=()=>{S.fuDone[S._fum.key]=true;sheet=null;render();toast('מעולה ♡')};
// home: a follow-up that is close comes before the daily tip (a meeting reminder still comes first)
const _home2=V.home;V.home=()=>{const h=_home2();if(h.includes('class="hsay remc"'))return h;const t14=new Date(today.getTime()+10*864e5);const f=allFU().map(f=>({f,d:fuDateOf(f)})).filter(x=>x.d&&x.d<=t14).sort((a,b)=>a.d-b.d)[0];if(!f)return h;
 const g=fuGo(f.f),act=f.f.go==='msg'?`data-a="fuMsg" data-v="${f.f.key}"`:`data-a="calgo" data-v="${g[0]}" data-id="${g[1]||''}"`;
 return h.replace(/<button class="hsay"[\s\S]*?<\/button>/,`<button class="hsay remc" ${act}><span class="olb">${I.spark}</span><span><b>${ds2(f.d)}: ${esc(f.f.title)}</b> ${f.f.go==='msg'?'הכנתי לך הודעה ♡':'אוליביה מזכירה ♡'}</span></button>`)};

// ---------- Olivia's secret inside every vendor (changes with where the bride is) ----------
const VTIPS={
 venue:{pre:['בקרי באולם באותה שעה שבה תהיה החתונה, כדי לראות את האור ואת הדרך.','שאלי מה המינימום של מנות. זה מה שתשלמי גם אם יגיעו פחות.','בדקי אם יש מספיק חניה ונגישות למבוגרים.'],cmp:['מנה זולה לא אומרת אולם זול. אם המינימום גבוה, תשלמי גם על מנות של מי שלא הגיע. בדקי כמה יוצא הסכום הכולל.','בדקי מה כלול: עיצוב בסיסי, בר, שעות. מחיר נמוך יכול להיות בלי הרבה דברים.'],after:['בדקי בחוזה עד איזה תאריך אפשר לעדכן כמה אורחים יגיעו.','קבעי טעימות לפני החתונה, ובואו רעבים ♡']},
 photographer:{pre:['בקשי לראות חתונה מלאה, לא רק את התמונות הכי יפות.','שימי לב אם התמונות נראות טבעיות ואם אהבת את האור.'],cmp:['בדקי מתי מקבלים את התמונות ואת האלבום, וכמה תמונות בערך.','בדקי כמה שעות הצלם נשאר ומה עולה שעה נוספת.'],after:['שלחי לצלם רשימה של אנשים שחשוב לך שיצטלמו.','שבוע לפני, שלחי לו את הלו״ז ואת הכתובות.']},
 video:{pre:['בקשי לראות סרט שלם, לא רק קליפ קצר.','שאלי אם יש גם קליפ קצר לשיתוף, ומתי מקבלים אותו.'],cmp:['השווי כמה זמן יהיה הסרט ומתי מקבלים אותו.','אם הצלם וצלם הווידאו מצוותים שונים, כדאי שיכירו לפני.'],after:['אמרי לצלם הווידאו אילו רגעים הכי חשובים לך.','שבוע לפני, שלחי לו את הלו״ז ואת הכתובות.']},
 social:{pre:['בקשי לראות סרטונים שהוא העלה מחתונות אחרות.','שאלי כמה זמן אחרי החתונה מקבלים את הסרטונים.'],cmp:['השווי כמה סרטונים מקבלים ובאיזה אורך.','בדקי אם הוא מגיע גם להתארגנות.'],after:['ספרי לו איזה סגנון את אוהבת, עם דוגמה.','אמרי לו מי האנשים שחשוב לך שיופיעו.']},
 attraction:{pre:['בדקי כמה מקום האטרקציה צריכה ואם האולם מאשר.','שאלי כמה זמן היא פועלת בערב.'],cmp:['השווי מה האורחים מקבלים בפועל: תמונה, מגנט או סרטון.','בדקי אם צריך חשמל או שולחן מהאולם.'],after:['תאמי עם האולם איפה היא תעמוד.','שלחי לספק שעת הגעה ואיש קשר ליום.']},
 dj:{pre:['בקשי לראות סרטון מחתונה אמיתית שלו, לא קליפ פרסומי.','שאלי מה הוא עושה כשהרחבה ריקה.'],cmp:['אותו מחיר לא אומר אותו דבר. בדקי כמה שעות כלולות ומה עולה שעה נוספת.','בדקי מי מגיע בפועל: הוא בעצמו או מישהו מהצוות.'],after:['חודש לפני, שבי איתו על השירים ועל מה שלא רוצים לשמוע.','תני לו את שמות האנשים שיעלו לברך.']},
 dress:{pre:['קבעי מדידות ביום חול בבוקר. פחות עומס, יותר תשומת לב.','בואי עם מעט אנשים. יותר מדי דעות מבלבלות.'],cmp:['שאלי כמה מדידות כלולות ומה עולה תיקון נוסף.','בהשכרה: מתי מקבלים ומתי מחזירים.'],after:['הביאי למדידה האחרונה את הנעליים והתחתונית של החתונה.','תחליטי מי אוספת את השמלה ומתי.']},
 makeup:{pre:['בקשי לראות תמונות של כלות בלי פילטר.'],cmp:['בדקי אם היא מגיעה אלייך ומה עולה הנסיעה.','שאלי כמה זמן לוקח האיפור, כדי לבנות לו״ז נכון.'],after:['יום לפני, בלי טיפולי פנים חדשים.','בקשי ערכת תיקונים קטנה לערב.']},
 hair:{pre:['הביאי תמונה של מה שאהבת, וגם של מה שלא.'],cmp:['בדקי אם תוספות או הינומה כלולות.','שאלי כמה זמן זה לוקח, ואם היא יכולה לעשות גם לאמא או לחברות.'],after:['שאלי אותה איך להגיע עם השיער ביום החתונה.','קבעי שעה כך שיישאר זמן לצילומים.']},
 design:{pre:['אספי תמונות השראה לפני הפגישה. כך קל יותר להסביר.','בדקי קודם מה האולם כבר נותן.'],cmp:['השווי מה בדיוק כלול: חופה, שולחנות, כניסה, תאורה.','שאלי מה קורה עם הפרחים אחרי החתונה.'],after:['שלחי למעצב/ת את מספר השולחנות הסופי.','תאמי שעת הקמה עם האולם.']},
 suit:{pre:['כדאי לסגור לפחות חודשיים לפני, כדי שיהיה זמן לתיקונים.','שהחתן יבוא למדידה עם הנעליים.'],cmp:['בדקו אם התיקונים כלולים.','בהשכרה: מתי מחזירים ומה קורה אם יש כתם.'],after:['מדידה אחרונה כשבועיים לפני.','להכין את החליפה מגוהצת ותלויה יום לפני.']},
 rings:{pre:['מדדו מידה אחר הצהריים, אז האצבעות קצת יותר גדולות.','חשבו אם הטבעת נוחה לכל יום, לא רק יפה.'],cmp:['השוו אם התאמת מידה בעתיד כלולה.','בדקו כמה זמן לוקחת חריטה.'],after:['בדקו שהחריטה נכונה כשאוספים.','ביום החתונה, הטבעות אצל אדם אחד אחראי.']},
 invites:{pre:['קודם רשימת מוזמנים, אחר כך כמות הזמנות.','עם אישורי הגעה בוואטסאפ, אפשר להדפיס פחות.'],cmp:['השווי מתי ההזמנות מוכנות, לא רק את המחיר.','בקשי לראות טיוטה ולבדוק אותה לפני שמדפיסים.'],after:['בדקי שמות, תאריך ושעה פעמיים לפני הדפסה.','שולחים בערך חודשיים לפני.']},
 transport:{pre:['שאלי את האורחים מי צריך הסעה לפני שסוגרים כמות.','חשבי על סבב חזרה מאוחר.'],cmp:['השווי כמה מקומות בכל אוטובוס ומה עולה סבב נוסף.','בדקי שיש איש קשר זמין בערב החתונה.'],after:['שלחי לאורחים שעה ומקום איסוף מדויקים.','תני את מספר הנהג לאדם אחד שאחראי.']},
 bar:{pre:['בדקי קודם אם האולם מאשר בר חיצוני.','חשבי כמה מהאורחים באמת שותים.'],cmp:['השווי מה כלול: ברמנים, קרח, כוסות.','שאלי מה קורה עם בקבוקים שלא נפתחו.'],after:['תאמי עם האולם שעת הגעה ומקום.','בקשי רשימה של מה מגיע, ובדקי ביום.']},
 producer:{pre:['שאלי מה בדיוק היא עושה ביום עצמו ומה לפני.','בקשי לדבר עם זוג שעבד איתה.'],cmp:['השווי כמה פגישות כלולות ומתי היא מגיעה ביום.','בדקי אם יש לה עוזרת ביום.'],after:['תני לה את אנשי הקשר של כל הספקים.','סמכי עליה, ותני לעצמך ליהנות ♡']},
 readyplace:{pre:['חפשי אור טבעי. זה עושה הבדל בתמונות.','בדקי שיש מקום לכל מי שתרצי לידך.'],cmp:['השווי מאיזו שעה אפשר להגיע ועד מתי.','בדקי כמה זמן נסיעה משם לאולם.'],after:['תאמי שעת הגעה עם המאפרת והצלם.','הביאי משהו לאכול ♡']},
 rabbi:{pre:['בדקו שהוא מורשה לערוך חופה ברבנות.','אם חשוב לכם, שאלו אם הוא מוכן להתאים את הטקס אליכם.'],cmp:['השוו אם הוא נפגש איתכם לפני החתונה.','שאלו כמה זמן לוקח הטקס.'],after:['שלחו לו את שמות העדים מראש.','ספרו לו מה חשוב לכם שייאמר.']},
 _:{pre:['כתבי לעצמך מה הכי חשוב לך לפני שמתחילים לחפש.'],cmp:['השווי לא רק מחיר: מה כלול, ומה קורה אם משהו משתנה.'],after:['בקשי שכל מה שסוכם יהיה כתוב.']}};
const PHN={pre:'לפני שבוחרים',cmp:'כשמשווים',after:'אחרי שסגרנו'};
const tipKey=id=>id==='photo'?'photographer':id.startsWith('ph-')?id.slice(3):VTIPS[id]?id:'_';
const tipPhase=id=>(S.closedAlready||[]).includes(({venue:'אולם',photo:'צלם',dress:'שמלה'})[id])?'after':id==='photo'?(S.photoWant.length&&S.photoWant.every(t=>S.closed['ph-'+t])?'after':'pre'):S.closed[id]?'after':vfor(id).length>=2?'cmp':'pre';
const tipLine=id=>{const L=VTIPS[tipKey(id)][tipPhase(id)];return `<button class="vtip" data-a="vtips" data-v="${id}"><span>🌿 <b>הסוד של אוליביה:</b> ${esc(L[0])}</span>${L.length>1?'<em>עוד</em>':''}</button>`};
A.vtips=(e,d)=>{S._vt=d.v;sheet='vtips';render()};
SH.vtips=()=>{const id=S._vt,ph=tipPhase(id),L=VTIPS[tipKey(id)][ph];return `<h2>${I.spark.replace('width="24" height="24"','width="20" height="20" style="vertical-align:-3px;color:var(--acc)"')} הסוד של אוליביה</h2><p class="sm mut" style="margin:-4px 0 8px">${esc(id==='photo'?'צילום':catName(id))} · ${PHN[ph]}</p>${L.map(t=>`<div class="beige sm" style="margin-bottom:8px;text-align:right">🌿 ${esc(t)}</div>`).join('')}<button class="btn" data-a="closeSheet">תודה ♡</button>`};
const _vt3=V.vtask;V.vtask=()=>{const id=cur().id,h=_vt3();if(S.closed[id]){const i=h.lastIndexOf('<div style="margin-top:12px">');return i<0?h:h.slice(0,i)+tipLine(id)+h.slice(i)}const w=h.indexOf('class="whenl"'),i=w>0?h.indexOf('</p>',w)+4:h.indexOf('</h1>')+5;return h.slice(0,i)+tipLine(id)+h.slice(i)};

// ---------- "start here": guests first ----------
const startFirst=()=>!S.done.guests;
const _home3=V.home;V.home=()=>{let h=_home3();if(!startFirst())return h;
 h=h.replace(/<button class="htask" data-a="task" data-v="guests">/,'<button class="htask starthere" data-a="go" data-v="startHere"><span class="sh-pin">מתחילים מפה ↓</span>');return h.replace(/(<button class="hsay"[^>]*>[\s\S]*?<\/b>)[\s\S]*?(<\/span><\/button>)/,'$1 קודם רשימת מוזמנים. אחריה כל השאר מסתדר ♡$2')};
const WHY=[['venue','אולם מתמחר לפי מנה','בלי מספר אורחים אי אפשר לקבל מחיר אמיתי, רק "תלוי כמה תהיו".'],
 ['users','הכמות קובעת איזה אולם מתאים','אולם ל-200 ואולם ל-500 זה עולם אחר. בלי מספר, אפשר להתאהב במקום שלא מתאים.'],
 ['wallet','כל התקציב נגזר ממנה','מנות, הזמנות, מקומות ישיבה ואפילו כמה ממתקים לבר.']];
const whyPage=(gate)=>{const nm=gate?(TK[gate]&&TK[gate].title||({venue:'האולם',photo:'הצלם',dj:'הדי-ג׳יי'})[gate]||''):'';
 return `<div class="scr">${top('')}<div class="fill why">
<div class="eyebrow">${gate?'רגע לפני ♡':'מתחילים מפה ♡'}</div>
<h1>${gate?'קודם רשימת מוזמנים, ואז '+esc(nm.replace(/^סגירת /,''))+'':'לא מתחילים כלום לפני שיש לכם רשימת מוזמנים!'}</h1>
<div class="whyl">${WHY.map(([ic,t,d])=>`<div class="whyi"><span class="circle">${I[ic]||I.users}</span><div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>
<div class="beige sm">🌿 לא צריך רשימה מושלמת. רשימה ראשונה של מי שבטוח מגיע מספיקה כדי להתחיל ♡</div></div>
<button class="btn" data-a="go" data-v="guests">בואי נתחיל ברשימה</button>
${gate?`<button class="lnk" data-a="gateGo" data-v="${gate}" style="margin:2px auto 0">כבר יש לנו מספר בערך, להמשיך</button>`:''}</div>`};
V.startHere=()=>whyPage();V.guestsFirst=()=>whyPage(cur().id);
const VENDORT=t=>t==='venue'||t==='photo'||t==='dj'||!!CATS[t];
const ALREADY={venue:'אולם',photo:'צלם',dress:'שמלה'};
const _task3=A.task;A.task=(e,d)=>{const t=d.v;
 if(startFirst()&&t==='guests'&&!S.seenWhy){S.seenWhy=true;S.tappedNode=true;return go('startHere')}
 _task3(e,d)};
A.gateGo=(e,d)=>{S.gateOk=true;stack.pop();_task3(e,{v:d.v})};
const _plan2=V.plan;V.plan=()=>{let h=_plan2();const i=curStage();
 if(startFirst()&&i===0)return h.replace(/(data-a="task" data-v="guests"[^>]*>)/,'$1<span class="sh-pin path">מתחילים מפה · לחצי עליי</span>');
 if(S.tappedNode)return h;const t=stageTasks(i).find(t=>!S.hidden[t]&&!isDoneT(t));if(!t)return h;
 return h.replace(new RegExp('(data-a="task" data-v="'+t+'"[^>]*>)'),'$1<span class="sh-pin path">לחצי עליי</span>')};
const _task2=A.task;A.task=(e,d)=>{S.tappedNode=true;_task2(e,d)};

// ---------- first-time guidance: "tap here" ----------
// prototype: the guidance tour and 'tap me' pins show again on every visit (not saved)
const TOURS={home:{flag:'tourHome',steps:[['.htask','מתחילים מרשימת המוזמנים. לחצי כאן ונסביר למה ♡'],['.tabs','כאן עוברים בין המסכים: הבית, המסע שלי, התקציב והמוזמנים'],['.hm .menub','כאן נמצא כל השאר: לוח שנה, השראה, אישורי הגעה ועוד'],['.hsay','כאן אוליביה מדברת איתך. לחצי כדי לשאול אותה כל דבר']]},
 plan:{flag:'tourPlan',steps:[['.pn[data-a=task]','כל עיגול הוא משימה. לחצי עליו כדי לפתוח'],['.stg','כאן עוברים בין השלבים, לפי הזמן שנשאר לחתונה'],['.hdr .olb','יש שאלה? לחצי כאן ואוליביה תעזור']]}};
let tourStep=0;
const _render=render;render=function(){_render();const old=document.querySelector('.coach');if(old)old.remove();const c=cur(),T0=TOURS[c.s];if(!T0||S[T0.flag]||sheet||S.celebrate||window.__NOTOUR)return;if(c.s==='plan'&&curStage()!==0)return;
 requestAnimationFrame(()=>{const app=$('#app'),st=T0.steps[tourStep];if(!st){S[T0.flag]=true;tourStep=0;persist();return}const el=document.querySelector(st[0]);if(!el){tourStep++;render();return}
  const ar=app.getBoundingClientRect(),r=el.getBoundingClientRect(),pad=6,x=Math.max(4,r.left-ar.left-pad),y=Math.max(4,r.top-ar.top-pad),w=Math.min(ar.width-4,r.right-ar.left+pad)-x,hh=Math.min(ar.height-4,r.bottom-ar.top+pad)-y,below=r.top-ar.top<ar.height/2;
  const d=document.createElement('div');d.className='coach';d.innerHTML=`<div class="coach-hole" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px"></div><div class="coach-tip" role="dialog" aria-live="polite" style="${below?`top:${y+hh+12}px`:`bottom:${ar.height-y+12}px`}"><b>${tourStep+1}/${T0.steps.length}</b><p>${st[1]}</p><div><button class="btn" data-a="tourNext">${tourStep===T0.steps.length-1?'הבנתי ♡':'הבא'}</button><button class="lnk" data-a="tourSkip">דלגי</button></div></div>`;app.appendChild(d)})};
A.tourNext=()=>{tourStep++;render()};A.tourSkip=()=>{const T0=TOURS[cur().s];if(T0){S[T0.flag]=true;persist()}tourStep=0;render()};

A.guestsReady=()=>{S.done.guests=true;S.celebrate='guests';reset('plan');toast('רשימה ראשונה מוכנה ♡ עכשיו אפשר לאולם')};

// ---------- tip 1: Olivia's secret pops up on entering a vendor (once per phase) ----------
S.tipSeen={};KEEP.push('tipSeen');
const TPHN={pre:'לפני שמתחילים',cmp:'עכשיו כשמשווים',after:'אחרי שסגרתם'};
SH.tipPop=()=>{const id=S._vt,ph=tipPhase(id),L=VTIPS[tipKey(id)][ph];
 const gNote=startFirst()&&ph==='pre'&&VENDORT(id)?`<div class="tp-g">${I.users}<div><b>עוד אין רשימת מוזמנים</b><small>כדאי להתחיל בה: בלי מספר אורחים קשה לקבל מחיר אמיתי.</small><button class="lnk" data-a="tipToGuests" style="margin:2px 0 0;padding:0;min-height:44px">לרשימת המוזמנים ←</button></div></div>`:'';
 return `<div class="tp"><div class="tp-ic">🌿</div><div class="eyebrow">${TPHN[ph]} · הסוד של אוליביה</div><p class="tp-t">${esc(L[0])}</p>${gNote}
<button class="btn" data-a="closeSheet">תודה ♡</button>${L.length>1?`<button class="lnk" data-a="vtips" data-v="${id}" style="margin:0 auto">עוד טיפים</button>`:''}</div>`};
A.tipToGuests=()=>{sheet=null;go('guests')};


// ---------- "what to check" see-through screen on first entry to a vendor ----------
const CHK={
 venue:['כמה עולה מנה, ומה המינימום של מנות','מה כלול במחיר: עיצוב בסיסי, בר, הגברה, חופה','חניה ונגישות למבוגרים','עד מתי אפשר לעדכן את מספר האורחים','מה קורה אם צריך לבטל או לדחות'],
 photographer:['לראות חתונה מלאה שלו, לא רק את התמונות הכי יפות','מי מגיע בפועל: הוא או מישהו מהצוות','כמה שעות הוא נשאר ומה עולה שעה נוספת','מתי מקבלים את התמונות ואת האלבום'],
 video:['מה אורך הסרט','האם מקבלים קליפים קצרים שמותאמים לאינסטגרם','מתי מקבלים את הסרט'],
 social:['לראות סרטונים מחתונות אחרות','כמה סרטונים מקבלים, ואם מגיעים גם להתארגנות','תוך כמה זמן מקבלים'],
 attraction:['האולם מאשר אותה, ויש לה מקום','מה האורחים מקבלים בפועל','כמה שעות היא פועלת, ואם צריך חשמל או שולחן'],
 dj:['לראות סרטון מחתונה אמיתית שלו','מי מגיע בפועל: הוא או מישהו מהצוות','יש מחליף אם הוא חולה?','כמה שעות כלולות ומה עולה שעה נוספת'],
 dress:['קנייה, השכרה או תפירה','כמה מדידות כלולות ומה עולה תיקון נוסף','מתי השמלה מוכנה','בהשכרה: מתי מקבלים ומתי מחזירים'],
 makeup:['מי מאפר/ת אותך בפועל: מי שסגרת או אסיסטנטית?','כמה עולה האיפור, וכמה עולה ליווי בערב','כמה זמן לוקח האיפור','אפשר לאפר גם את המלוות שלך?'],
 hair:['מי מסרק/ת אותך בפועל: מי שסגרת או אסיסטנטית?','מחיר לתסרוקת בבוקר, ומחיר לליווי בערב','אפשר לסרק גם את המלוות שלך?','אם לוקחים ליווי: מי מגיע/ה, מי שסגרת או מישהו מטעמו/ה?'],
 design:['לבדוק מול האולם אם חייבים את המעצב שלהם, או שאפשר מישהו חיצוני','מה בדיוק כלול: חופה, שולחנות, כניסה, תאורה','מה קורה עם הפרחים אחרי החתונה'],
 suit:['תיקונים כלולים?','מתי החליפה מוכנה (כדאי חודשיים לפני)','בהשכרה: מתי מחזירים, ומה קורה אם יש כתם'],
 rings:['כמה זמן לוקח להכין','האם יש משלוח'],
 invites:['כמה צריך? עם אישורי הגעה בוואטסאפ אפשר להדפיס פחות','מודפסות או דיגיטליות','לראות טיוטה ולבדוק לפני שמדפיסים','מתי הן מוכנות'],
 transport:['לשאול את האורחים מי צריך הסעה','כמה מקומות בכל אוטובוס, ושעות יציאה וחזרה','יש איש קשר זמין בערב?'],
 bar:['האולם מאשר בר חיצוני?','מה כלול: ברמנים, כוסות, קרח','מה קורה עם בקבוקים שלא נפתחו'],
 producer:['מה בדיוק היא עושה לפני ומה ביום עצמו','כמה פגישות כלולות','יש לה עוזרת ביום?'],
 readyplace:['יש אור טבעי לצילומים?','מאיזו שעה אפשר להגיע ועד מתי','כמה זמן נסיעה משם לאולם'],
 rabbi:['מורשה לערוך חופה ברבנות?','נפגש איתכם לפני החתונה?','מוכן להתאים את הטקס אליכם?']};
S.chkSeen={}; // prototype: the see-through checklist shows again on every visit (not saved)
const chkName=id=>id==='photo'?'הצלם':id==='venue'?'האולם':id==='dj'?'הדי-ג׳יי':catName(id);
const _render3=render;render=function(){_render3();const o=document.querySelector('.chk-ov');if(o)o.remove();const c=cur();if(c.s!=='vtask'||sheet||window.__NOTIP||S.celebrate)return;
 const id=c.id,L=CHK[tipKey(id)];if(!L||S.chkSeen[id])return;
 const d=document.createElement('div');d.className='chk-ov';d.setAttribute('role','dialog');d.setAttribute('aria-label','מה חשוב לבדוק');
 d.innerHTML=`<div class="chk-in"><div class="eyebrow">${esc(id==='photo'?'צילום':catName(id))} · לפני שמתחילים ♡</div><h2>מה חשוב לבדוק</h2><ul>${L.map(t=>`<li>${I.check||'✓'}<span>${esc(t)}</span></li>`).join('')}</ul></div><button class="btn" data-a="chkOk">יאללה, מתחילות ♡</button>`;
 $('#app').appendChild(d)};
A.chkOk=()=>{S.chkSeen[cur().id]=true;persist();render()};

// ---------- venue: "what venues don't always tell" (approved 27.12.2026) ----------
const VTRAP=[['suppl','חייבים את הספקים של האולם (די-ג׳יי, עיצוב, הגברה)?','אפשר להביא ספקים משלנו? ואם לא, אפשר לכתוב בחוזה כמה הם עולים?'],
 ['ot','יש תשלום על שעות נוספות?','עד איזו שעה האירוע כלול במחיר, וכמה עולה כל שעה נוספת?'],
 ['kosher','משגיח כשרות ואבטחה בתשלום נפרד?','המשגיח והאבטחה כלולים במחיר המנה? אם לא, כמה הם עולים?']];
const _venueQ=V.venueQ;V.venueQ=v=>{const h=_venueQ(v),a=vq(v);
 const rows=VTRAP.map(([k,q,say])=>{const bad=a[k]==='כן';return `<div class="vq vtrap ${bad?'warn':''}"><div class="vq-q">${q}</div><div class="chips">${['כן','לא'].map(x=>`<button class="chip ${a[k]===x?'on':''}" data-a="vqset" data-k="${k}" data-r="1" data-v="${x}" aria-pressed="${a[k]===x}">${x}</button>`).join('')}</div>${bad?`<div class="vsay"><b>שווה לבדוק</b> · אפשר לשאול: "${say}"</div>`:''}</div>`}).join('');
 const sec=`<div class="vtrap-h">מה אולמות לא תמיד מספרים</div>${rows}`;
 const at=h.lastIndexOf('</div><button class="btn" data-a="back">');return at<0?h:h.slice(0,at)+sec+h.slice(at)};
// contract check marks the same things
if(DATA.findings&&DATA.findings.venue){const F=DATA.findings.venue;F.splice(2,0,{ok:true,title:'מינימום אורחים',detail:'250 מנות'},{ok:false,title:'ספקים של האולם',detail:'לא כתוב אם אפשר להביא ספקים משלכם. בקשי שיוסיפו'},{ok:true,title:'משגיח ואבטחה',detail:'כלולים במחיר המנה'});F.sort((x,y)=>x.ok-y.ok)}

const _contractA=V.contract;V.contract=()=>_contractA().replace(/<span class="dot" style="background:var\(--ok\)">✓<\/span>/g,'<span class="dot" style="background:var(--ok)" role="img" aria-label="תקין">✓</span>').replace(/<span class="dot" style="background:var\(--warn\)">!<\/span>/g,'<span class="dot" style="background:var(--warn)" role="img" aria-label="לבדיקה">!</span>');

// ---------- celebrations: every item has room for details (27.12.2026) ----------
const EVPH={'מקום':'שם המקום והכתובת','מקום וקונספט':'איפה, ומה הרעיון','צלם':'שם וטלפון','רבנית או מנחה':'שם וטלפון','לבחור מקווה':'שם המקווה והכתובת','לקבוע תור':'יום ושעה','תאריך שמתאים לחברות':'למשל: חמישי בערב','מקום התארגנות':'כתובת'};
const evInfo=id=>{const e=evS(id);return e.info??={}};
const itemExp=(id,j)=>S.exp.find(x=>x.item===id+':'+j);
const _eventV=V.event;V.event=()=>{const id=cur().id;if(id==='ready')return V.readyDay();let h=_eventV();const E=EV[id],e=evS(id),inf=evInfo(id);
 E.items.forEach((it,j)=>{const old=`<button class="ck ${e.done[j]?'on':''}" data-a="evchk" data-v="${j}" aria-pressed="${!!e.done[j]}"><span class="box">${e.done[j]?I.check:''}</span><span class="t">${esc(it)}</span></button>`;
  const i=inf[j]||{},x=itemExp(id,j),det=[i.t,x?fmt(x.amount):''].filter(Boolean).join(' · ');
  const row=`<div class="ck evr ${e.done[j]?'on':''}"><button class="box" data-a="evchk" data-v="${j}" aria-pressed="${!!e.done[j]}" aria-label="סימון ${esc(it)}">${e.done[j]?I.check:''}</button><button class="t" data-a="evItem" data-v="${j}">${esc(it)}<small class="${det?'':'add'}">${det?esc(det):'+ פרטים'}</small></button></div>`;
  h=h.replace(old,row)});
 // expenses that came from an item are shown on the item itself, not twice
 S.exp.filter(x=>x.ev===id&&x.item).forEach(x=>{h=h.replace(new RegExp(`<button class="ck" data-a="sheet" data-v="expEdit" data-id="${x.id}">.*?</button>`),'')});
 return h};
A.evItem=(e,d)=>{cur().xj=+d.v;sheet='evItem';render()};
SH.evItem=()=>{const id=cur().id,j=cur().xj,it=EV[id].items[j],i=evInfo(id)[j]||{},x=itemExp(id,j);
 return `<h2>${esc(it)}</h2><div class="field"><input class="inp" id="eit" value="${esc(i.t||'')}" placeholder="${esc(EVPH[it]||'מה סגרתן? שם, טלפון, פרטים')}" aria-label="פרטים" autocomplete="off"></div>
<div class="field"><input class="inp" id="eia" inputmode="numeric" value="${x?x.amount:''}" placeholder="כמה עולה? (לא חובה)" aria-label="כמה עולה"></div><p class="xs mut" style="margin:-4px 2px 10px">הסכום נכנס לבד לתקציב של ${esc(EV[id].name)}.</p><button class="btn" data-a="evItemSave">שמירה</button>`};
A.evItemSave=()=>{const id=cur().id,j=cur().xj,t=$('#eit').value.trim(),a=num($('#eia').value),inf=evInfo(id),e=evS(id);
 inf[j]={t};let x=itemExp(id,j);
 if(a){if(x)x.amount=a;else S.exp.push({id:'xi'+Date.now(),item:id+':'+j,name:EV[id].items[j],amount:a,ev:id,est:false,paid:false})}else if(x)S.exp=S.exp.filter(y=>y!==x);
 if(t||a)e.done[j]=true;sheet=null;render();if(a)toast('נשמר ונכנס לתקציב ✓')};

// ---------- the wedding day: one festive timeline, morning to dancing ----------
const defTL2=()=>[['08:30','ארוחת בוקר','עם השושבינות'],['09:30','מגיעים למקום ההתארגנות',''],['10:00','איפור ושיער',''],['13:00','הצלם מגיע','צילומי התארגנות'],['15:30','צילומי זוג',''],['17:30','הסעה לאולם',''],['18:30','ספקים מגיעים לאולם','די-ג׳יי ועיצוב'],['19:30','קבלת פנים',''],['20:30','חופה',''],['21:00','ארוחה וריקודים','']].map(([t,a,b],j)=>({id:'l'+j,time:t,title:a,note:b}));
const vname=k=>{const v=S.closed[k]&&S.vendors.find(x=>x.id===S.closed[k]);return v?v.name:''};
const autoNote=x=>x.note||(x.title==='איפור ושיער'?[vname('makeup'),vname('hair')].filter(Boolean).join(' ו'):x.title==='הצלם מגיע'||x.title==='צילומי זוג'?vname('ph-photographer'):'');
V.readyDay=()=>{S.timeline??=defTL2();const big=t=>t==='חופה';
 return `<div class="scr daybg">${top('החגיגות',OLB)}<div class="center"><div class="eyebrow">${S.date?S.date.toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long'}):'היום הגדול'}</div><h1 style="margin:2px 0">הלו״ז של היום הגדול ♡</h1><p class="sm mut" style="margin:0 0 10px">מהבוקר ועד הריקודים. לחצי על שורה כדי לשנות.</p></div>
<div class="fill scrl"><ol class="tl2">${S.timeline.map(x=>{const n=autoNote(x);return `<li class="${big(x.title)?'big':''}"><button data-a="sheet" data-v="tlEdit" data-id="${x.id}"><span class="tm2">${x.time}</span><span class="pearl" aria-hidden="true">${big(x.title)?I.heart:''}</span><span class="grow"><b>${esc(x.title)}</b><small class="${n?'':'add'}">${n?esc(n):'+ פרטים'}</small></span></button></li>`}).join('')}</ol>
<button class="lnk" data-a="tlAdd" style="color:var(--acc)">+ להוסיף ללו״ז</button></div>
<button class="btn" data-a="shareTL" style="margin-top:8px">לשתף עם השושבינות והספקים</button></div>`};
A.tlAdd=()=>{S.timeline??=defTL2();const x={id:'l'+Date.now(),time:'12:00',title:'',note:''};S.timeline.push(x);cur().xid=x.id;sheet='tlEdit';render()};
// the edit sheet: say what each field is for; an empty new row is removed if left without a name
const _tlEditSH=SH.tlEdit;SH.tlEdit=()=>_tlEditSH().replace('<h2>עריכה</h2>','<h2>שורה בלו״ז</h2>').replace('id="tln" value','id="tln" placeholder="מה קורה? (למשל: מגיעה לאולם)" value').replace('placeholder="הערה (לא חובה)"','placeholder="פרטים: כתובת, שם, טלפון (לא חובה)"');
const _tlSaveA=A.tlSave;A.tlSave=()=>{if(!$('#tln').value.trim()){toast('צריך לכתוב מה קורה');return}_tlSaveA()};
const _closeSheetT=A.closeSheet;A.closeSheet=(e,d)=>{if(sheet==='tlEdit'&&S.timeline)S.timeline=S.timeline.filter(y=>y.title);_closeSheetT(e,d)};
// the "wedding day" screen in the menu shows the same festive timeline
const tl2List=()=>{S.timeline??=defTL2();return `<ol class="tl2" style="margin-bottom:8px">${S.timeline.map(x=>{const n=autoNote(x),big=x.title==='חופה';return `<li class="${big?'big':''}"><button data-a="sheet" data-v="tlEdit" data-id="${x.id}"><span class="tm2">${x.time}</span><span class="pearl" aria-hidden="true">${big?I.heart:''}</span><span class="grow"><b>${esc(x.title)}</b><small class="${n?'':'add'}">${n?esc(n):'+ פרטים'}</small></span></button></li>`}).join('')}</ol>`};
const _wdayV=V.wday;V.wday=()=>{S.timeline??=defTL2();return _wdayV().replace(/<div class="card" style="padding:2px 14px;margin-bottom:8px">(<button class="tlr"[\s\S]*?)<\/div>(?=\s*(<div class="card"|<button class="card ce"))/,tl2List())};

// ================= additions approved 27.12.2026 =================
// ---------- 4. Hebrew date next to the wedding date ----------
const hebNum=n=>{if(n===15)return 'ט״ו';if(n===16)return 'ט״ז';const t=['','י','כ','ל'][Math.floor(n/10)],o=['','א','ב','ג','ד','ה','ו','ז','ח','ט'][n%10],s=t+o;return s.length===1?s+'׳':s.slice(0,-1)+'״'+s.slice(-1)};
const hebDate=d=>{try{const p=new Intl.DateTimeFormat('he-IL-u-ca-hebrew',{day:'numeric',month:'long'}).formatToParts(d);const day=+p.find(x=>x.type==='day').value,mon=p.find(x=>x.type==='month').value;return `${hebNum(day)} ${mon.startsWith('ב')?mon:'ב'+mon}`}catch(e){return ''}};
const withHeb=h=>{if(!S.date)return h;const g=fdate(S.date),hd=hebDate(S.date);return hd&&h.includes(g)&&!h.includes(hd)?h.replace(g,`${g} · ${hd}`):h};
['register','settings','plan','home'].forEach(k=>{const f=V[k];V[k]=(...a)=>withHeb(f(...a))});
const _readyHeb=V.readyDay;V.readyDay=()=>{const h=_readyHeb();if(!S.date)return h;const g=S.date.toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long'});return h.replace(g,`${g} · ${hebDate(S.date)}`)};

// ---------- 1. coming back: log in, forgot password ----------
const ACCT='olivia-proto-acct';
const _openingV=V.opening;V.opening=()=>_openingV().replace(/<\/button><\/div>$/,`</button><button class="lnk" data-a="go" data-v="login">כבר רשומה? להתחבר</button></div>`);
V.login=()=>`<div class="scr">${top()}<h1>שמחה שחזרת ♡</h1><p class="mut sm">נכנסים עם אותם פרטים מההרשמה.</p>
<div class="fill"><div class="field"><label for="lu">שם משתמש</label><input class="inp" id="lu" autocomplete="username" dir="ltr" style="text-align:right"></div>
<div class="field"><label for="lp">סיסמה</label><input class="inp" id="lp" type="password" autocomplete="current-password"></div>
<button class="lnk" data-a="sheet" data-v="forgotPw" style="padding-inline:0">שכחתי סיסמה</button></div>
<button class="btn" data-a="login">כניסה</button></div>`;
A.login=()=>{const u=$('#lu').value.trim(),p=$('#lp').value;if(!u||!p){toast('צריך שם משתמש וסיסמה');return}
 let a=null;try{a=JSON.parse(localStorage.getItem(ACCT)||'null')}catch(e){}
 if(!a||a.user!==u||(a.pass&&a.pass!==p)){toast('לא מצאנו חשבון עם הפרטים האלה. בדקי ונסי שוב');return}
 applyState(a.state);try{localStorage.setItem(LS,a.state)}catch(e){}if(DOC)DOC.set({state:a.state,at:Date.now()}).catch(()=>{});render();toast('שמחה שחזרת ♡')};
SH.forgotPw=()=>`<h2>שכחתי סיסמה</h2><p class="mut sm" style="margin:-4px 0 10px">נשלח קוד לטלפון שאיתו נרשמת, ואיתו בוחרים סיסמה חדשה.</p><div class="field"><input class="inp" id="fpu" placeholder="שם משתמש" aria-label="שם משתמש" dir="ltr" style="text-align:right"></div><button class="btn" data-a="forgotPw">שליחת קוד</button>`;
A.forgotPw=()=>{if(!$('#fpu').value.trim()){toast('צריך שם משתמש');return}sheet=null;render();toast('שלחנו קוד לטלפון ✓ (בגרסה האמיתית)')};
A.logout=()=>{try{localStorage.setItem(ACCT,JSON.stringify({user:S.user,pass:S.pass||'',state:snapState()}))}catch(e){}S.name='';S.user='';S.pass='';S.groom='';S.date=null;S.noDate=false;S.photoId=null;S.photo=null;sheet=null;stack=[{s:'opening'}];try{localStorage.removeItem(LS)}catch(e){}if(DOC)DOC.set({state:'{}',at:Date.now()}).catch(()=>{});render()};
SH.logout=()=>`<h2>להתנתק?</h2><p class="mut">הכל נשמר. נכנסים שוב עם שם המשתמש והסיסמה.</p><button class="btn" data-a="logout">כן, להתנתק</button><button class="lnk" data-a="closeSheet">להישאר</button>`;

// ---------- 2. cancelling a vendor after paying ----------
const paidTo=id=>(S.payments[id]||[]).filter(p=>p.paid).reduce((a,p)=>a+p.amount,0);
let UC={back:'all',amt:''};
const _uncloseSH=SH.unclose;SH.unclose=()=>{const id=cur().id,paid=paidTo(id);if(!paid)return _uncloseSH();const v=S.vendors.find(x=>x.id===S.closed[id]);
 return `<h2>לבטל את הסגירה עם ${esc(v.name)}?</h2><p class="mut sm" style="margin:-4px 0 10px">כבר שילמת ${fmt(paid)}. מה קורה עם הכסף?</p>
<div class="chips" style="flex-direction:column;align-items:stretch">${[['all','מקבלת הכל בחזרה'],['part','מקבלת חלק בחזרה'],['none','לא מקבלת בחזרה']].map(([k,l])=>`<button class="chip ${UC.back===k?'on':''}" data-a="ucBack" data-v="${k}" aria-pressed="${UC.back===k}" style="justify-content:flex-start">${l}</button>`).join('')}</div>
${UC.back==='part'?`<div class="field" style="margin-top:10px"><input class="inp" id="ucamt" inputmode="numeric" value="${UC.amt}" placeholder="כמה מקבלת בחזרה? (₪)" aria-label="כמה מקבלת בחזרה"></div>`:''}
<p class="xs mut" style="margin:10px 2px">${UC.back==='all'?'הסכום יוצא מהתקציב.':'מה שלא חוזר נשאר בתקציב כ"דמי ביטול", כדי שהחשבון יהיה נכון.'}</p>
<button class="btn" data-a="unclose">לבטל את הסגירה</button><button class="lnk" data-a="closeSheet">להשאיר כמו שזה</button>`};
A.ucBack=(e,d)=>{const i=$('#ucamt');if(i)UC.amt=i.value;UC.back=d.v;render()};
const _uncloseA=A.unclose;A.unclose=(e,d)=>{const id=cur().id,paid=paidTo(id),v=S.vendors.find(x=>x.id===S.closed[id]);
 if(paid){const i=$('#ucamt');if(i)UC.amt=i.value;const back=UC.back==='all'?paid:UC.back==='none'?0:Math.min(paid,num(UC.amt));
  if(UC.back==='part'&&!num(UC.amt)){toast('כמה את מקבלת בחזרה?');return}
  const kept=paid-back;if(kept>0)S.exp.push({id:'xc'+Date.now(),name:'דמי ביטול – '+v.name,amount:kept,ev:'wedding',est:false,paid:true})}
 UC={back:'all',amt:''};_uncloseA(e,d);if(paid)toast('הסגירה בוטלה. התקציב עודכן ✓')};

// ---------- 3. gifts from guests (after the wedding) ----------
S.gifts??={};let GQ='';
const GT=['צ׳ק','ביט / פייבוקס','מזומן','מתנה'];
const giftTot=()=>Object.values(S.gifts).reduce((a,g)=>a+(g.amt||0),0);
V.gifts=()=>{const L=[...S.guests,...(S.giftExtra||[])],q=GQ.trim(),rows=L.filter(g=>!q||g.name.includes(q)),got=L.filter(g=>S.gifts[g.id]),thx=got.filter(g=>S.gifts[g.id].thx).length,cost=commit().reduce((a,r)=>a+r.tot,0),todo=got.length-thx;
 return `<div class="scr">${top('',OLB)}<h1 style="margin-bottom:2px">המתנות שקיבלנו ♡</h1><p class="sm mut" style="margin:0 0 8px">רושמות מה כל אחד נתן, ולא שוכחות להגיד תודה.</p>
<div class="trio"><div><span>התקבל</span><b>${fmt(giftTot())}</b></div><div><span>החתונה עלתה</span><b>${cost?fmt(cost):'–'}</b></div><div><span>תודה נשלחה</span><b>${thx}/${got.length}</b></div></div>
${L.length>8?`<input class="inp" id="gq" value="${esc(GQ)}" placeholder="חיפוש שם" aria-label="חיפוש שם" style="margin-bottom:8px">`:''}
<div class="card fill scrl" style="padding:2px 14px">${L.length?rows.map(g=>{const x=S.gifts[g.id];return `<button class="row" data-a="gift" data-v="${g.id}"><div class="grow"><b class="sm">${esc(g.name)}</b><span class="xs ${x?'mut':'add'}" style="display:block">${x?[x.amt?fmt(x.amt):'',x.type,x.note].filter(Boolean).map(esc).join(' · '):'+ מה נתנו'}</span></div>${x&&x.thx?`<span class="pill ok">תודה ✓</span>`:''}</button>`}).join('')||'<p class="sm mut center" style="margin:16px 0">לא מצאנו את השם</p>':`<p class="sm mut center" style="margin:20px 0">כשיש רשימת מוזמנים, כל אורח מופיע כאן.</p>`}
<button class="lnk" data-a="giftNew" style="color:var(--acc)">+ מתנה ממישהו שלא ברשימה</button></div>
${todo?`<button class="btn" data-a="sheet" data-v="thanks" style="margin-top:8px">לשלוח תודה למי שעוד לא קיבל (${todo})</button>`:''}</div>`};
document.addEventListener('input',e=>{if(e.target.id==='gq'){GQ=e.target.value;const pos=e.target.selectionStart;render();const i=$('#gq');if(i){i.focus();i.setSelectionRange(pos,pos)}}});
A.gift=(e,d)=>{cur().gid=d.v;const x=S.gifts[d.v]||{};S._gt=x.type||'';sheet='gift';render()};
A.giftNew=()=>{const id='gx'+Date.now();(S.giftExtra??=[]).push({id,name:''});cur().gid=id;S._gt='';sheet='gift';render()};
SH.gift=()=>{const id=cur().gid,g=[...S.guests,...(S.giftExtra||[])].find(x=>x.id===id)||{name:''},x=S.gifts[id]||{};
 return `<h2>${g.name?esc(g.name):'מתנה'}</h2>${g.name?'':`<div class="field"><input class="inp" id="gnm" placeholder="ממי?" aria-label="ממי"></div>`}
<div class="field"><input class="inp" id="gam" inputmode="numeric" value="${x.amt||''}" placeholder="כמה? (₪)" aria-label="סכום"></div>
<div class="chips" style="margin-bottom:10px">${GT.map(t=>`<button class="chip ${S._gt===t?'on':''}" data-a="giftType" data-v="${t}" aria-pressed="${S._gt===t}">${t}</button>`).join('')}</div>
<div class="field"><input class="inp" id="gno" value="${esc(x.note||'')}" placeholder="הערה (למשל: מכונת קפה)" aria-label="הערה"></div>
<button class="tog ${x.thx?'on':''}" data-a="giftThx" style="width:100%;margin-bottom:10px"><span>שלחנו תודה</span><i></i></button>
<button class="btn" data-a="giftSave">שמירה</button>`};
const keepGift=()=>({amt:$('#gam')?.value,no:$('#gno')?.value,nm:$('#gnm')?.value});
const putGift=k=>{if($('#gam'))$('#gam').value=k.amt;if($('#gno'))$('#gno').value=k.no;if($('#gnm'))$('#gnm').value=k.nm||''};
A.giftType=(e,d)=>{const k=keepGift();S._gt=S._gt===d.v?'':d.v;render();putGift(k)};
A.giftThx=()=>{const k=keepGift(),id=cur().gid;S.gifts[id]={...(S.gifts[id]||{}),thx:!(S.gifts[id]||{}).thx};render();putGift(k)};
A.giftSave=()=>{const id=cur().gid,a=num($('#gam').value),no=$('#gno').value.trim(),nm=$('#gnm');
 if(nm){const n=nm.value.trim();if(!n){toast('ממי המתנה?');return}S.giftExtra.find(x=>x.id===id).name=n}
 const old=S.gifts[id]||{};if(!a&&!S._gt&&!no&&!old.thx){delete S.gifts[id]}else S.gifts[id]={amt:a,type:S._gt,note:no,thx:!!old.thx};
 sheet=null;render()};
const _closeSheetG=A.closeSheet;A.closeSheet=(e,d)=>{if(S.giftExtra)S.giftExtra=S.giftExtra.filter(x=>x.name);_closeSheetG(e,d)};
SH.thanks=()=>{const n=Object.values(S.gifts).filter(g=>!g.thx).length;return `<h2>תודה לאורחים ♡</h2><p class="mut sm" style="margin:-4px 0 8px">נשלח בוואטסאפ ל-${n} אורחים. אפשר לשנות את הנוסח.</p>
<textarea class="inp" id="thxm" rows="4" aria-label="נוסח התודה" style="height:auto;padding:12px">תודה שבאתם לשמוח איתנו, ועל המתנה המרגשת ♡\n${esc(S.name)} ו${esc(S.groom||'…')}</textarea><button class="btn" data-a="sendThanks" style="margin-top:10px">שליחה</button>`};
A.sendThanks=()=>{Object.values(S.gifts).forEach(g=>g.thx=true);sheet=null;render();toast('בגרסה האמיתית: נשלח בוואטסאפ ✓')};

// ---------- 5. no internet / something failed ----------
const isOff=()=>!navigator.onLine||window.__fakeOff;
window.addEventListener('online',()=>render());window.addEventListener('offline',()=>render());
const NET=['scan','ask','askTxt','rsvpGo','checkout','sendThanks','forgotPw','sendInv'];
NET.forEach(k=>{const f=A[k];if(!f)return;A[k]=(e,d)=>{if(isOff()){S._netFail=k;sheet='netErr';render();return}f(e,d)}});
SH.netErr=()=>`<div class="center"><div class="circle" style="width:72px;height:72px;margin:0 auto 8px;color:var(--acc)"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/><path d="M3 3l18 18"/></svg></div><h2>אין חיבור כרגע</h2><p class="mut sm">לא נורא, שום דבר לא נמחק. ננסה שוב כשיחזור החיבור ♡</p></div><button class="btn" data-a="netRetry">לנסות שוב</button><button class="lnk" data-a="closeSheet">אחר כך</button>`;
A.netRetry=()=>{if(isOff()){toast('עדיין אין חיבור');return}const k=S._netFail;sheet=null;render();if(k&&A[k])A[k]({},{})};
const _renderNet=render;render=function(){_renderNet();const app=$('#app');if(!app)return;let b=app.querySelector('.offbar');if(isOff()){if(!b){b=document.createElement('div');b.className='offbar';b.setAttribute('role','status');b.textContent='אין חיבור לאינטרנט. מה שתכתבי נשמר, ויישלח כשיחזור החיבור ♡';app.prepend(b)}}else if(b)b.remove()};
A.fakeOff=()=>{window.__fakeOff=!window.__fakeOff;render();toast(window.__fakeOff?'מצב בלי אינטרנט (רק באב הטיפוס)':'החיבור חזר')};

// ---------- 6. download all my data (Excel) ----------
A.exportAll=()=>{const q=v=>`"${String(v??'').replace(/"/g,'""')}"`,L=[];
 L.push(['אוליביה – כל המידע שלי'],[`${S.name} ו${S.groom||''}`,S.date?fdate(S.date)+' · '+hebDate(S.date):'']);
 L.push([],['מוזמנים'],['שם','טלפון','כמה','צד','מתנה']);S.guests.forEach(g=>{const x=S.gifts[g.id];L.push([g.name,g.phone,g.partySize,g.side,x&&x.amt?x.amt:''])});
 L.push([],['ספקים שסגרנו'],['קטגוריה','שם','מחיר','שולם']);commit().filter(r=>r.v).forEach(r=>L.push([catName(r.id),r.v.name,r.tot,r.paid]));
 L.push([],['הוצאות'],['על מה','סכום','שולם']);S.exp.filter(x=>!x.est).forEach(x=>L.push([x.name,x.amount,x.paid?'כן':'לא']));
 if(S.timeline){L.push([],['לו״ז היום הגדול'],['שעה','מה','פרטים']);S.timeline.forEach(x=>L.push([x.time,x.title,x.note]))}
 const csv='\ufeff'+L.map(r=>r.map(q).join(',')).join('\r\n');
 const name='olivia-my-data.csv',ok=()=>toast('הקובץ ירד ✓ אפשר לפתוח באקסל'),fail=()=>toast('לא הצלחנו להוריד. נסי שוב');
 const viaLink=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();a.remove();ok()}catch(e){fail()}};
 if(window.claude&&window.claude.use){window.claude.use('downloads').then(d=>{if(!d){viaLink();return}d.save({filename:name,data:csv}).then(ok,e=>{if(!(e&&/cancel|declin|abort/i.test(String(e.code||e.message))))fail()})},viaLink)}else viaLink()};

// settings: log out + offline preview; menu + after-wedding: gifts
const _settingsV2=V.settings;V.settings=()=>_settingsV2().replace('<button class="row" data-a="sheet" data-v="delAcc"','<button class="row" data-a="sheet" data-v="logout"><b class="grow sm">התנתקות</b>'+I.chev+'</button><button class="row" data-a="sheet" data-v="delAcc"').replace('שמירת כל המידע שלי</b>','להוריד את כל המידע שלי (אקסל)</b>').replace(/(<p class="xs mut center"[^>]*>[^<]*<\/p>)/,'$1<button class="lnk xs" data-a="fakeOff" style="margin:4px auto 0;display:block">לראות איך זה נראה בלי אינטרנט (רק באב הטיפוס)</button>');
const _menuSH=SH.menu;SH.menu=()=>_menuSH().replace(/(<button class="tile" data-a="menuGo" data-v="after">)/,`<button class="tile" data-a="menuGo" data-v="gifts"><span>${I.heart.replace(/width="\d+" height="\d+"/,'width="26" height="26"')}</span>המתנות שקיבלנו</button>$1`);
const _afterV=V.after;V.after=()=>_afterV().replace(/(הודעת תודה לאורחים[\s\S]*?<\/span><\/button>)/,m=>m+`<button class="ck" data-a="go" data-v="gifts"><span class="box" style="border-color:transparent;color:var(--acc)">♡</span><span class="t">המתנות שקיבלנו<small>${Object.keys(S.gifts).length?fmt(giftTot())+' · '+Object.keys(S.gifts).length+' אורחים':'לרשום מי נתן מה'}</small></span></button>`).replace('>שמירת כל המידע שלי</button>','>להוריד את כל המידע שלי (אקסל)</button>');
// gifts are not saved between visits (prototype saves only registration)

// ---------- the gift store on the home screen: visible, never pushy (27.12.2026) ----------
const storeCue=()=>{const now=today.getTime(),soon=Object.entries(EV).filter(([k,e])=>e.shop&&S.ev[k]&&S.ev[k].date).map(([k,e])=>({k,e,d:new Date(S.ev[k].date).getTime()})).filter(x=>x.d>=now&&x.d-now<90*864e5).sort((a,b)=>a.d-b.d)[0];
 if(soon){const g=S.ev[soon.k].guests;return {t:`ל${soon.e.name}: מתנות${g?` ל-${g} אורחות`:' לאורחות'}`,a:`data-a="shopFor" data-v="${soon.e.shop}" data-id="${soon.k}"`}}
 if(S.date&&days()<=60)return {t:'ליום החתונה: מתנות לשושבינות ולמשפחה',a:'data-a="shopFor" data-v="ready" data-id="ready"'};
 return {t:'מארזים לחינה, להפרשת חלה ולשושבינות',a:'data-a="menuGo" data-v="store"'}};
const _homeStore=V.home;V.home=()=>{const h=_homeStore(),c=storeCue();
 const card=`<button class="hstore" ${c.a}><span class="hs-i">${I.bag.replace(/width="\d+" height="\d+"/,'width="22" height="22"')}</span><span class="grow"><b>החנות של אוליביה</b><small>${esc(c.t)}</small></span><span class="hs-go" aria-hidden="true">←</span></button>`;
 return h.replace('<button class="hsay"',card+'<button class="hsay"')};

// ================= bride walkthrough fixes (approved 27.12.2026) =================
// ---------- 1. the next task moves on once there are guests and a venue ----------
const _renderG=render;render=function(){if(!S.done.guests&&S.guests.length&&(S.closed.venue||(S.closedAlready||[]).includes('אולם')))S.done.guests=true;_renderG()};
// ---------- 2. venue title ----------
const _venueQ2=V.venueQ;V.venueQ=v=>_venueQ2(v).replace('>5 דברים לשאול באולם<','>מה לשאול באולם<');

// ---------- 4. sign up and log in with a phone number and an SMS code ----------
const phOk=p=>(p||'').replace(/\D/g,'').length>=9;
const _registerV=V.register;V.register=()=>_registerV().replace(/<div style="display:flex;gap:10px"><div class="field" style="flex:1"><label for="f2">[\s\S]*?autocomplete="new-password"><\/div><\/div>/,
 `<div class="field"><label for="f2">מספר טלפון</label><input class="inp" id="f2" data-k="user" value="${esc(S.user)}" inputmode="tel" autocomplete="tel" placeholder="050-0000000" dir="ltr" style="text-align:right"><small class="xs mut" style="display:block;margin-top:4px">נשלח קוד ב-SMS. בלי סיסמה לזכור ♡</small></div>`);
let SMSFOR='';
const _registerA=A.register;A.register=(e,d)=>{if(!phOk(S.user)){toast('צריך מספר טלפון');return}SMSFOR='register';sheet='sms';render()};
SH.sms=()=>`<h2>קוד אימות</h2><p class="mut sm" style="margin:-4px 0 10px">שלחנו קוד ב-SMS ל-<span dir="ltr">${esc(SMSFOR==='login'?S._lph:S.user)}</span>. באב הטיפוס כל 4 ספרות עובדות.</p><div class="field"><input class="inp" id="sms" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="••••" aria-label="קוד אימות" style="text-align:center;letter-spacing:10px;font-size:22px"></div><button class="btn" data-a="smsOk">אישור</button><button class="lnk" data-a="smsAgain">לא קיבלתי קוד</button>`;
A.smsAgain=()=>toast('שלחנו שוב ✓');
A.smsOk=()=>{if(($('#sms').value||'').replace(/\D/g,'').length!==4){toast('הקוד הוא 4 ספרות');return}sheet=null;
 if(SMSFOR==='register'){_registerA()}else{let a=null;try{a=JSON.parse(localStorage.getItem(ACCT)||'null')}catch(e){}
  if(!a||a.user.replace(/\D/g,'')!==S._lph.replace(/\D/g,'')){render();toast('לא מצאנו חשבון עם המספר הזה');return}
  applyState(a.state);try{localStorage.setItem(LS,a.state)}catch(e){}if(DOC)DOC.set({state:a.state,at:Date.now()}).catch(()=>{});render();toast('שמחה שחזרת ♡')}};
V.login=()=>`<div class="scr">${top()}<h1>שמחה שחזרת ♡</h1><p class="mut sm">נכנסים עם מספר הטלפון שאיתו נרשמת.</p>
<div class="fill"><div class="field"><label for="lph">מספר טלפון</label><input class="inp" id="lph" inputmode="tel" autocomplete="tel" placeholder="050-0000000" dir="ltr" style="text-align:right"></div></div>
<button class="btn" data-a="login">שליחת קוד</button></div>`;
A.login=()=>{const p=$('#lph').value;if(!phOk(p)){toast('צריך מספר טלפון');return}S._lph=p;SMSFOR='login';sheet='sms';render()};
SH.logout=()=>`<h2>להתנתק?</h2><p class="mut">הכל נשמר. נכנסים שוב עם מספר הטלפון וקוד ב-SMS.</p><button class="btn" data-a="logout">כן, להתנתק</button><button class="lnk" data-a="closeSheet">להישאר</button>`;

// ---------- 5. who pays? ----------
S.payer??={};
const PAY=()=>[['us','אנחנו'],['mine','ההורים שלי'],['his',`ההורים של ${S.groom||'החתן'}`]];
const payerChips=(cur0,act,id)=>`<div class="payer"><span class="xs mut">מי משלם?</span>${PAY().map(([k,l])=>`<button class="chip ${cur0===k?'on':''}" data-a="${act}" data-v="${k}"${id?` data-id="${id}"`:''} aria-pressed="${cur0===k}">${esc(l)}</button>`).join('')}</div>`;
const _closedPay=V.closed;V.closed=()=>{const h=_closedPay().replace(/<div class="circle" style="width:\d+px;height:\d+px;margin-bottom:6px;color:var\(--acc\)">[\s\S]*?<\/div>(?=<h1)/,''),id=cur().id;return h.replace(/(data-v="unclose">שינוי<\/button><\/p><\/div>)/,m=>m+payerChips(S.payer[id]||'us','payer',id))};
A.payer=(e,d)=>{S.payer[d.id]=d.v;render()};
const _expenseSH=SH.expense;SH.expense=()=>_expenseSH().replace('<button class="btn" data-a="addExp">',payerChips(XP.payer||'us','xpay')+'<button class="btn" data-a="addExp">');
A.xpay=(e,d)=>{const a=$('#xn').value,b=$('#xa').value;XP.payer=d.v;render();$('#xn').value=a;$('#xa').value=b};
const _addExpP=A.addExp;A.addExp=()=>{const p=XP.payer||'us',n=S.exp.length;_addExpP();if(S.exp.length>n)S.exp[S.exp.length-1].payer=p;XP.payer='us'};
const whoPays=()=>{const t={us:0,mine:0,his:0};commit().forEach(r=>{const k=r.v?(S.payer[r.id]||'us'):r.x?(r.x.payer||'us'):'us';t[k]+=r.tot});return t};
const _budgetPay=V.budget;V.budget=()=>{const h=_budgetPay(),t=whoPays();if(!t.mine&&!t.his)return h;
 const line=`<div class="whopays"><span class="xs mut">מי משלם</span>${PAY().filter(([k])=>t[k]).map(([k,l])=>`<span><small>${esc(l)}</small><b>${fmt(t[k])}</b></span>`).join('')}</div>`;
 return h.replace(/(נשאר לשלם<\/span><b>[^<]*<\/b><\/div><\/div>)/,m=>m+line)};

// ---------- 6 + 7. "our chuppah" and "our songs": fill in, send in one tap ----------
S.fill??={};
TK.songs={...TK.songs,t:'השירים שלנו',why:'השירים של הרגעים הכי מרגשים. ממלאים ושולחים לדי-ג׳יי.',fields:[['in','כניסה לחופה','שם השיר'],['glass','שבירת הכוס','שם השיר'],['hall','כניסה לאולם','שם השיר'],['slow','ריקוד ראשון','שם השיר'],['no','לא להשמיע','שירים או סגנונות','wide']],send:{to:'dj',l:'לשלוח לדי-ג׳יי',head:'השירים שלנו'}};
TK.chuppah={t:'החופה שלנו',icon:I.heart,why:'מי מכובד בחופה. ממלאים ושולחים לרב.',fields:[['w1','עד ראשון','שם'],['w2','עד שני','שם'],['ket','קריאת הכתובה','שם'],['poles','מחזיקי המוטות','4 שמות','wide'],['sheva','שבע ברכות','שמות','wide'],['walk','מי מלווה אותך לחופה','למשל: ההורים']],send:{to:'rabbi',l:'לשלוח לרב',head:'הכיבודים בחופה'}};
{const st=JR.find(s=>s.tasks.includes('songs'));if(st&&!st.tasks.includes('chuppah'))st.tasks.splice(st.tasks.indexOf('songs')+1,0,'chuppah')}
const fillS=id=>(S.fill[id]??={});
const _taskF=V.task;V.task=()=>{const id=cur().id,k=TK[id];if(!k||!k.fields)return _taskF();const f=fillS(id),n=k.fields.filter(x=>(f[x[0]]||'').trim()).length;
 return `<div class="scr">${top(JR[JR.findIndex(s=>s.tasks.includes(id))]?.title||'המסע שלי',OLB)}<h1 style="margin-bottom:4px">${esc(k.t)}</h1><p class="sm mut" style="margin:0 0 10px">${esc(k.why||'')}</p>
<div class="card fill scrl" style="padding:6px 14px">${k.fields.map(([key,l,ph,w])=>`<div class="frow ${w?'wide':''}"><label for="fl-${key}">${esc(l)}</label><input class="inp" id="fl-${key}" data-fill="${id}" data-key="${key}" value="${esc(f[key]||'')}" placeholder="${esc(ph)}" autocomplete="off"></div>`).join('')}</div>
<div style="display:flex;gap:8px;margin-top:8px"><button class="btn sec" data-a="fillSend" data-v="${id}" style="flex:1">${k.send.l}</button><button class="btn ${S.done[id]?'sec':''}" data-a="toggle" data-v="${id}" style="flex:1">${S.done[id]?'בוצע ✓':n===k.fields.length?'סיימתי ♡':'סימנתי כבוצע'}</button></div>${hideLnk(id)}</div>`};
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.fill){fillS(t.dataset.fill)[t.dataset.key]=t.value}});
A.fillSend=(e,d)=>{const k=TK[d.v],f=fillS(d.v),rows=k.fields.filter(x=>(f[x[0]]||'').trim());if(!rows.length){toast('קודם ממלאים לפחות שורה אחת');return}
 const who=vname(k.send.to),txt=`היי${who?' '+who:''}, כאן ${S.name} ♡\n${k.send.head}:\n${rows.map(x=>`${x[1]}: ${f[x[0]]}`).join('\n')}`;
 navigator.clipboard?.writeText(txt).catch(()=>{});toast(`בגרסה האמיתית: נשלח בוואטסאפ${who?' ל'+who:''} ✓`)};
// shortcuts from the wedding-day screen and the menu
const _menuSH2=SH.menu;SH.menu=()=>_menuSH2().replace(/(<button class="tile" data-a="menuGo" data-v="wday">)/,`<button class="tile" data-a="menuTask" data-v="chuppah"><span>${I.heart.replace(/width="\d+" height="\d+"/,'width="26" height="26"')}</span>החופה שלנו</button><button class="tile" data-a="menuTask" data-v="songs"><span>${I.music.replace(/width="\d+" height="\d+"/,'width="26" height="26"')}</span>השירים שלנו</button>$1`);
A.menuTask=(e,d)=>{sheet=null;go('task',{id:d.v})};

// ---------- 8. envelopes for the wedding day ----------
S.tips??={};
const TIPS=['מלצרים','ברמנים','די-ג׳יי','צלמים','נהג ההסעה'];
const _wdayEnv=V.wday;V.wday=()=>{const h=_wdayEnv(),tot=TIPS.reduce((a,t)=>a+num(S.tips[t]||''),0);
 const card=`<div class="card" style="padding:8px 14px;margin-bottom:8px"><b class="sm">מעטפות ליום</b><p class="xs mut" style="margin:2px 0 6px">טיפים מכינים מראש, ומישהו אחר מחלק. את רק תיהני ♡</p>
${TIPS.map(t=>`<div class="tiprow"><span class="sm">${t}</span><input class="inp" data-tip="${t}" inputmode="numeric" value="${esc(S.tips[t]||'')}" placeholder="₪" aria-label="טיפ ל${t}"></div>`).join('')}
<div class="tiprow"><span class="sm">מי מחזיק את המעטפות?</span><input class="inp" data-tip="_holder" value="${esc(S.tips._holder||'')}" placeholder="למשל: אבא" aria-label="מי מחזיק את המעטפות"></div>
${tot?`<p class="xs" style="margin:6px 0 0">סה״כ טיפים: <b>${fmt(tot)}</b></p>`:''}</div>`;
 return h.replace('<button class="card ce" data-a="go" data-v="task" data-id="kit"',card+'<button class="card ce" data-a="go" data-v="task" data-id="kit"')};
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.tip){S.tips[t.dataset.tip]=t.value;setTimeout(()=>{const L=$('.fill.scrl'),y=L?L.scrollTop:0;render();const L2=$('.fill.scrl');if(L2)L2.scrollTop=y},0)}});

// ---------- 10. a weekly summary from Olivia ----------
if(S.notif&&S.notif.week===undefined)S.notif.week=true;
const weekMsg=()=>{const now=new Date(today.toDateString()),wk=new Date(+now+7*864e5);
 const ap=calItems().filter(x=>x.d>=now&&x.d<wk&&!/מקדמה|יתרה|תשלום/.test(x.t)).slice(0,3).map(x=>`${x.t} (${ds2(x.d)})`);
 const py=allPays().filter(p=>!p.paid&&p.date&&new Date(p.date)<wk).slice(0,2).map(p=>`${p.label} ל${p.name}: ${fmt(p.amount)}`);
 const nx=nextTask();return `בוקר טוב ${S.name} ♡ השבוע שלך:\n${ap.length?'📅 '+ap.join(', '):'📅 אין פגישות השבוע'}\n${py.length?'💳 '+py.join(', '):'💳 אין תשלומים השבוע'}\n${nx?'✨ משימה אחת קטנה: '+tt(nx):'✨ הכל מסודר ♡'}`};
const _settingsW=V.settings;V.settings=()=>_settingsW().replace(/(<button class="tog [^"]*" data-a="notif" data-v="task">)/,`<button class="tog ${S.notif.week?'on':''}" data-a="notif" data-v="week"><span>סיכום שבועי ביום ראשון</span><i></i></button>$1`).replace(/(<div class="card" style="padding:0 14px;margin-bottom:10px">[\s\S]*?<\/button><\/div>)/,m=>m.replace(/<\/div>$/,'')+`<button class="lnk xs" data-a="sheet" data-v="weekly" style="margin:0 0 6px">איך נראה הסיכום השבועי?</button></div>`);
SH.weekly=()=>`<h2>הסיכום השבועי</h2><p class="mut sm" style="margin:-4px 0 8px">כל יום ראשון בבוקר, הודעה אחת. לא יותר.</p><div class="card sm" style="white-space:pre-line;line-height:1.7;padding:12px 14px">${esc(weekMsg())}</div><button class="btn" data-a="closeSheet" style="margin-top:10px">הבנתי ♡</button>`;

// ---------- 11. a link for the parents to add their guests ----------
let PL={side:'mine'};
const _guestsPL=V.guests;V.guests=()=>{const h=_guestsPL();return h.replace(/(<\/div>)(\s*<\/div>\s*)$/,`<button class="lnk xs" data-a="sheet" data-v="parentLink" style="color:var(--acc);display:block;margin:2px auto 0">קישור להורים להוסיף מוזמנים ←</button>$1$2`)};
SH.parentLink=()=>`<h2>קישור להורים</h2><p class="mut sm" style="margin:-4px 0 8px">ההורים מוסיפים את המוזמנים שלהם, והם נכנסים לרשימה בצד הנכון. את התקציב ושאר הדברים הם לא רואים.</p>
<div class="chips" style="margin-bottom:10px">${[['mine','ההורים שלי'],['his',`ההורים של ${S.groom||'החתן'}`]].map(([k,l])=>`<button class="chip ${PL.side===k?'on':''}" data-a="plSide" data-v="${k}" aria-pressed="${PL.side===k}">${esc(l)}</button>`).join('')}</div>
<button class="btn" data-a="plSend">שליחה בוואטסאפ</button><button class="lnk" data-a="plPreview">לראות מה ההורים רואים</button>`;
A.plSide=(e,d)=>{PL.side=d.v;render()};
A.plSend=()=>{sheet=null;render();toast('בגרסה האמיתית: נשלח קישור אישי בוואטסאפ ✓')};
A.plPreview=()=>{sheet=null;go('parentAdd',{side:PL.side})};
V.parentAdd=()=>{const side=cur().side==='his'?'צד החתן':'צד הכלה',mine=S.guests.filter(g=>g.addedBy===cur().side);
 return `<div class="scr" style="background:#FFF8F6">${top('תצוגה של ההורים')}<h1 style="margin-bottom:2px">${esc(S.name)} ו${esc(S.groom||'…')} מתחתנים ♡</h1><p class="sm mut" style="margin:0 0 10px">הוסיפו את המוזמנים שלכם. הם נכנסים ישר לרשימה של הזוג.</p>
<div class="field"><input class="inp" id="pan" placeholder="שם" aria-label="שם" autocomplete="off"></div><div style="display:flex;gap:8px"><div class="field" style="flex:2"><input class="inp" id="pap" inputmode="tel" placeholder="טלפון" aria-label="טלפון" dir="ltr" style="text-align:right"></div><div class="field" style="flex:1"><input class="inp" id="pas" inputmode="numeric" placeholder="כמה?" aria-label="כמה אנשים"></div></div>
<button class="btn sec" data-a="paAdd">+ הוספה</button>
<div class="card fill scrl" style="padding:2px 14px;margin-top:10px">${mine.length?mine.map(g=>`<div class="row" style="cursor:default"><b class="sm grow">${esc(g.name)}</b><span class="xs mut">${g.partySize}</span></div>`).join(''):`<p class="sm mut center" style="margin:16px 0">עוד לא הוספתם אף אחד</p>`}</div>
<p class="xs mut center" style="margin:8px 0 0">${side} · נשמר אוטומטית</p></div>`};
A.paAdd=()=>{const n=$('#pan').value.trim();if(!n){toast('צריך שם');return}const k=Math.max(1,num($('#pas').value)||1);
 S.guests.push({id:'g'+Date.now(),name:n,phone:$('#pap').value.trim(),partySize:k,partyLabel:k===1?'יחיד':k===2?'זוג':k+' אנשים',side:cur().side==='his'?'צד החתן':'צד הכלה',priority:'must',addedBy:cur().side});render();toast('נוסף לרשימה ✓')};
// test hook (only when the automated tests turn it on)
if(window.__NOTOUR)window.__x=c=>eval(c);
