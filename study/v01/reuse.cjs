const {scan}=require('../../app/screen.js'),fs=require('fs')
const med=fs.readFileSync(process.argv[2]+'/human_pmc_ccby_nonanglophone.jsonl','utf8').trim().split('\n').map(line=>JSON.parse(line)).map(r=>[r.id,r.text,''])
const ai=require('../../app/library.json').filter(s=>/cs\.(AI|LG|CV|CL|RO)$/.test(s[0]))
console.log('collection,library_size,operation,queries,any_hit,correct_first')
for(const [field,lib] of [['medical',med],['AI',ai]]){
 const sample=lib.filter(s=>s[1].split(/\s+/).length>=80).slice(Number(process.argv[3]||0),Number(process.argv[3]||0)+40)
 for(const type of ['exact','every12','every6','every4','absent']){
  let hit=0,first=0
  for(const [name,src] of sample){
   const words=src.split(/\s+/).slice(10,70)
   const n=Number(type.slice(5))
   const query=words.map((w,i)=>n&&i%n===0?'replacedword':w).join(' ')
   const r=scan(query,type==='absent'?lib.filter(s=>s[0]!==name):lib)
   if(r.matches.length)hit++
   if(r.matches[0]?.name===name)first++
  }
  console.log([field,lib.length,type,sample.length,hit,first].join(','))
 }
}
