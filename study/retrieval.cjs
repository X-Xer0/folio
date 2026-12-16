// Open, matched arXiv rewrites against the corresponding earlier abstract pool.
// A known input authorizes a source-recovery test, not a plagiarism label.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {scan,rankSources}=require('../app/screen.js')
const library=require('../app/library.json'),vectors=require('../app/vectors.json')
const root=process.argv[2]
if(!root)throw Error('Usage: node study/retrieval.cjs DATA')
const rows=JSON.parse(fs.readFileSync(path.join(root,'folio02-test.json'),'utf8'))
const ledger=[]
console.log('task,selection,pool,queries,overlap_recovery,top1,top10,top100')
for(const kind of ['paraphrase','roundtrip']){
 const queries=rows.filter(r=>/^arxiv.org\/cs\.(AI|CV|CL|RO|LG)$/.test(r.domain)&&(kind==='paraphrase'?r.kind==='2'&&r.style===kind:r.kind==='3'))
 const sample=[...new Map(queries.map(r=>[r.doc_id,r])).values()].slice(0,40)
 if(!sample.length)throw Error('No eligible queries')
 let hit=0,first=0,ten=0,hundred=0
 for(const r of sample){
  const source=library.find(x=>x[0].startsWith(r.doc_id+' ·'))
  if(!source)throw Error('Missing indexed source')
  const rank=rankSources(r.text,library,vectors,100).findIndex(x=>x.name===source[0])+1
  const overlap=scan(r.text,[source]).matchedWords
  if(overlap)hit++
  if(rank===1)first++
  if(rank&&rank<=10)ten++
  if(rank)hundred++
  ledger.push({kind,id:r.sample_id,doc:r.doc_id,rank,overlap,engine:crypto.createHash('sha256').update(fs.readFileSync(require.resolve('../app/screen'))).digest('hex')})
 }
 console.log([kind,'first40uniqueLastSample',library.length,sample.length,hit,first,ten,hundred].join(','))
}
fs.writeFileSync(path.join(root,'retrieval02.json'),JSON.stringify(ledger))
