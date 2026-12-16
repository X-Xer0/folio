// Evaluate the shipped JS scorer, including abstentions.
const fs=require('fs'),path=require('path')
const model=require('../../app/model.json'), library=require('../../app/library.json')
const {writingScore,scan}=require('../../app/screen.js')
const read=(file)=>fs.readFileSync(path.join(process.argv[2],file),'utf8')
const rows=JSON.parse(read('evaluation.json')), metrics=new Map()
function check(group,result){
 if(!metrics.has(group))metrics.set(group,[0,0,0])
 const a=metrics.get(group);a[0]++;if(result.score!==undefined)a[1]++
 if(result.status==='Review signal')a[2]++
}
for(const r of rows){
 const result=writingScore(r.text,model)
 const kind=['historical','generated','rewrite','roundtrip'][+r.kind]
 check('arXiv '+kind,result)
 if(/cs\.(AI|LG|CL|CV|RO)$/.test(r.domain))check('AI fields '+kind,result)
 if(r.kind==='1')check('generated '+r.model,result)
}
for(const file of ['human_pmc_ccby_nonanglophone','ai_generated_2026-09-29']){
 for(const line of read(file+'.jsonl').trim().split('\n')){
  const r=JSON.parse(line)
  if(r.label==='human'||r.genre==='academic')check('TextSight '+r.label,writingScore(r.text,model))
 }
}
console.log('cohort,total,scored,signals')
for(const [name,counts] of metrics)console.log([name,...counts].join(','))
let exact=0,edited=0,falseHits=0
const candidates=library.filter(r=>r[1].split(/\s+/).length>=100).slice(0,20)
for(const [name,src] of candidates){
 const words=src.split(/\s+/).slice(20,80)
 const matches=scan(words.join(' '),library).matches
 exact+=Number(matches[0]?.name===name)
 falseHits+=Number(matches.some(m=>m.name!==name))
 edited+=Number(scan(words.map((w,i)=>i%12?w:'changed').join(' '),library).matches[0]?.name===name)
}
console.error({exact,edited,falseHits,n:candidates.length})
