// Local-only. Redirect stdout to a CSV. Audit rows never include text.
const {scan,rankSources}=require('../app/screen.js'),fs=require('fs'),crypto=require('crypto'),path=require('path')
const root=process.argv[2],offset=Number(process.argv[3])
if(!root||!Number.isSafeInteger(offset)||offset<0)throw Error('Usage: node study/reuse.cjs DATA OFFSET')
const file='human_pmc_ccby_nonanglophone.jsonl', policy=require('./source.json').medical
const bytes=fs.readFileSync(path.join(root,file))
const sha=b=>crypto.createHash('sha256').update(b).digest('hex')
if(!policy.evaluation||policy.redistribution||sha(bytes)!==policy.sha256[file])throw Error('Invalid external control collection')
const med=bytes.toString().trim().split('\n').map(line=>JSON.parse(line)).map(r=>[r.id,r.text,'',r.pmc_id])
const ai=require('../app/library.json').filter(s=>/cs\.(AI|LG|CV|CL|RO)$/.test(s[0]))
const vectors=require('../app/vectors.json')
const ledger=[],engine=sha(fs.readFileSync(require.resolve('../app/screen.js')))
console.log('collection,library_size,offset,operation,queries,expected_links,recovered_links,complete_queries,any_overlap,top10_links')
for(const [field,lib] of [['medical',med],['AI',ai]]){
 const eligible=lib.filter(s=>s[1].split(/\s+/).length>=85)
 const sample=eligible.slice(offset,offset+40)
 if(sample.length!==40)throw Error('Insufficient examples at offset')
 for(const type of ['exact','every4','mix','mosaic','absent']){
  let links=0,found=0,complete=0,hit=0,top=0
  for(const [idx,[name,src,,family]] of sample.entries()){
   const words=src.split(/\s+/).slice(10,70),text=words.join(' ')
   const patch=words.map((w,i)=>i%4?w:'replacedword').join(' ')
   const other=sample[(idx+7)%sample.length]
   const query={exact:text,every4:patch,mix:src.split(/\s+/).slice(0,9).join(' ')+' '+patch,
    mosaic:words.slice(0,30).join(' ')+' '+other[1].split(/\s+/).slice(10,40).join(' '),absent:text}[type]
   const pool=type==='absent'?lib.filter(s=>(s[3]||s[0])!==(family||name)):lib
   const expected=type==='mosaic'?[name,other[0]]:[name]
   const result=scan(query,pool)
   const matched=new Set(result.matches.map(m=>m.name))
   const recovered=expected.filter(id=>matched.has(id)).length
   if(matched.size)hit++
   found+=recovered;links+=expected.length
   if(recovered===expected.length)complete++
   const ranked=rankSources(query,pool,vectors).map(r=>r.name)
   top+=expected.filter(id=>ranked.includes(id)).length
   ledger.push({field,offset,type,name,family,engine,expected,pool:pool.length,query:sha(query),matched:[...matched],ranked,partial:result.incomplete})
  }
  console.log([field,lib.length,offset,type,sample.length,links,found,complete,hit,top].join(','))
 }
}
fs.writeFileSync(path.join(root,'reuse02-'+offset+'.json'),JSON.stringify(ledger))
