const c = await import('/home/user/olivia/src/content/checklists.ts');
const m = await import('/home/user/olivia/src/store/mockData.ts');
const t = await import('/home/user/olivia/src/content/texts.ts');
const k = await import('/home/user/olivia/src/content/tasks.ts');
const data={venue:c.venueChecklist,photo:c.photoChecklist,shared:c.photoSharedChecklist,types:c.photoTypeLabels,vendors:m.sampleVendors,guests:m.sampleGuests,answers:m.sampleAnswers,
 findings:{venue:m.sampleContractFindings.venue(''),photo:m.sampleContractFindings.photo('')},stages:k.stages.slice(1).map(s=>({title:s.title,n:s.tasks.length}))};
const fs=await import('fs');
let h=fs.readFileSync('app/tpl.html','utf8').replace('__DATA__',()=>JSON.stringify(data)).replace('__TEXTS__',()=>JSON.stringify(t.texts)).replace('\nrender();\n}\n</script>',()=>'\n'+fs.readFileSync('ext.js','utf8')+'\nrender();\n}\n</script>').replace('</style>',()=>fs.readFileSync('ext.css','utf8')+'</style>');
fs.writeFileSync('app/index.html',h);
console.log('written',h.length);
