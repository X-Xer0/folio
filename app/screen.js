'use strict';
// All offsets refer to the pasted text. No manuscript or source crosses the network.
const tokens=s=>Array.from(s.matchAll(/[\p{L}\p{N}]+/gu),m=>({v:m[0].toLowerCase(),start:m.index,end:m.index+m[0].length}))
function prepare(text){
 const clean=text.replace(/“[^”]*”|"[^"]*"/g,' ').replace(/^\s*>.*$/gm,' ')
 const words=clean.toLowerCase().match(/[a-z]+/g)||[]
 const count=words.length
 if(count<90 || count<tokens(clean).length*.65)return {status:'Insufficient prose',count}
 if(count>350)return {status:'Outside abstract length',count}
 return {text:words.join(' '),words,count}
}
function writingScore(text,model){
 const input=prepare(text)
 if(!input.words)return input
 const {count,words}=input
 if(!model)return {status:'Model unavailable',count}
 const freq=new Map()
 function add(w){if(Object.hasOwn(model.features,w))freq.set(w,(freq.get(w)||0)+1)}
 words.forEach((w,i)=>{add(w);if(i)add(words[i-1]+' '+w)})
 let norm=0,sum=0
 for(const [w,n] of freq){
  const [idf,coef]=model.features[w],x=(1+Math.log(n))*idf
  norm+=x*x; sum+=coef*x
 }
 if(freq.size<20)return {status:'Too few known terms',count}
 const score=model.intercept+sum/Math.sqrt(norm)
 if(!Number.isFinite(score)||!Number.isFinite(model.threshold))return {status:'Invalid score',count}
 return {count,score,status:score>=model.threshold?'Review signal':'Below review threshold'}
}
function scan(text,records,model){
 const body=text.split(/^\s*(?:references|bibliography|literature cited)\s*:?\s*$/im)[0]
 const words=tokens(body),n=words.length
 const writing=writingScore(abstract(body),model)
 let incomplete=false
 const seen=new Set(),matches=[]
 function index(a,size){
  const map=new Map()
  for(let i=0;i+size<=a.length;i++){
   const key=a.slice(i,i+size).map(t=>t.v).join(' ')
   if(!map.has(key))map.set(key,[])
   map.get(key).push(i)
  }
  return map
 }
 const indices=[index(words,5),index(words,3)]
 const slice=(s,a,i,j)=>s.slice(a[i].start,a[j-1].end)
 for(const [name,src,url] of records){
  const a=tokens(src)
  const covered=new Set()
  for(const size of [5,3]){

  const anchors=indices[size===5?0:1],hits=[]
  // Extend matching anchors to maximal word runs, then merge nearby runs.
  let budget=20000
  for(let i=0;i+size<=a.length&&budget>0;i++){
   const key=a.slice(i,i+size).map(t=>t.v).join(' ')
   for(const j of anchors.get(key)||[]){
    if(--budget<0)break
    if(i&&j&&a[i-1].v===words[j-1].v)continue
    let k=size
    while(i+k<a.length&&j+k<n&&a[i+k].v===words[j+k].v&&budget-->0)k++
    hits.push({i,j,k})
   }
  }
  if(budget<=0)incomplete=true
  hits.sort((a,b)=>a.j-b.j||b.k-a.k)
  let end=-1
  for(let h=0;h<hits.length;h++){
   const {i,j,k}=hits[h]
   if(j<end)continue
   let x=i+k,y=j+k,total=k,spans=[[j,y]]
   for(let l=h+1;l<hits.length&&hits[l].j<=y+8;l++){
    const r=hits[l]
    if(r.j>=y&&r.i>=x&&r.i<=x+8){
     x=r.i+r.k;y=r.j+r.k;total+=r.k;spans.push([r.j,y])
    }
   }
   if(total<9)continue
   if(size===3){
    const unique=new Set(spans.map(([u])=>words.slice(u,u+3).map(t=>t.v).join(' ')))
    if(total<18||unique.size<4||total/Math.max(x-i,y-j)<.55)continue
   }
   end=y
   const fresh=[]
   for(const [u,v] of spans){
    let first=null
    for(let z=u;z<v;z++){
     if(!covered.has(z)){
      if(first===null)first=z
      covered.add(z);seen.add(z)
     }else if(first!==null){fresh.push([first,z]);first=null}
    }
    if(first!==null)fresh.push([first,v])
   }
   if(!fresh.length)continue
   total=fresh.reduce((n,[u,v])=>n+v-u,0)
   const ranges=fresh.map(([u,v])=>[words[u].start,words[v-1].end])
   const start=words[j].start,stop=words[y-1].end
   const context=body.slice(Math.max(0,start-65),stop+65)
   matches.push({name,url,ranges,method:size===5?"word runs":"fragment chain",start,stop,total,sourceStart:a[i].start,sourceEnd:a[x-1].end,
    sample:slice(body,words,j,y).slice(0,650),source:slice(src,a,i,x).slice(0,650),
    credited:/\[\d[\d, –-]*\]|\([^()]{0,60}(?:19|20)\d\d[a-z]?\)|[“"]/.test(context)})
  }
 }
 }
 matches.sort((a,b)=>b.total-a.total)
 return {incomplete,writing,passages:explore(body,model),words:n,coverage:n?100*seen.size/n:0,matchedWords:seen.size,matches,sourceCount:records.length}
}
if(typeof module!=='undefined')module.exports={scan,writingScore,prepare}
function abstract(body){
 const m=/^[ \t]*abstract\b[ \t:—.-]*/im.exec(body)
 if(!m)return body
 return body.slice(m.index+m[0].length).split(/^\s*(?:1\.?\s+)?(?:introduction|key\s*words|index terms)\b/im)[0].trim()
}
if(typeof module!=='undefined')module.exports.abstract=abstract

// Exploratory windows are never aggregated into a paper verdict.
function explore(body,model){
 const ends=/^\s*(?:1\.?\s+)?introduction\b[^\S\n]*/im.exec(body)
 const start=ends?ends.index+ends[0].length:0
 const clean=body.replace(/“[^”]*”|"[^"]*"|^[ \t]*>.*$/gm,x=>' '.repeat(x.length))
 const words=tokens(clean.slice(start))
 if(!model||(!ends&&words.length<=350))return []
 const windows=[]
 const size=Math.max(1,Math.ceil(words.length/Math.ceil(words.length/210)))
 for(let i=0;i<words.length;i+=size){
  const a=start+words[i].start,b=start+words[Math.min(i+size,words.length)-1].end
  const result=writingScore(clean.slice(a,b),model)
  windows.push({start:a,stop:b,count:result.count,status:result.status})
 }
 return windows
}

// Candidate discovery only. Its output never increases the overlap percentage.
function rankSources(text,records,vectors={},limit=10){
 const query=text.split(/^\s*(?:references|bibliography|literature cited)\s*:?\s*$/im)[0]
 const counts=s=>{
  const map=new Map()
  for(const w of s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[])map.set(w,1+(map.get(w)||0))
  return map
 }
 function project(freq){
  const x=new Float64Array(64)
  for(const [w,n] of freq){
   if(!Object.hasOwn(vectors,w))continue
   const [idf,row]=vectors[w]
   for(let j=0;j<64;j++)x[j]+=idf*row[j]*n
  }
  const norm=Math.hypot(...x)||1
  return x.map(v=>v/norm)
 }
 const q=counts(query),v=project(q),df=new Map()
 let length=0
 const docs=records.map(([name,src,url],index)=>{
  const t=counts(src)
  let len=0
  for(const [word,n] of t){
   len+=n
   if(q.has(word))df.set(word,1+(df.get(word)||0))
  }
  length+=len
  const cosine=project(t).reduce((s,n,i)=>s+n*v[i],0)
  return {name,index,url,cosine,t,len,rank:0}
 })
 const avg=length/docs.length||1
 for(const d of docs){
  let bm25=0
  for(const [w,n] of d.t){
   if(!q.has(w))continue
   const idf=Math.log((docs.length+1)/(df.get(w)+.5))
   bm25+=idf*n*2.2/(n+1.2*(.25+.75*d.len/avg))*(1+Math.log(q.get(w)))
  }
  d.bm25=bm25
  delete d.t
 }
 for(const key of ['bm25','cosine']){
  docs.sort((a,b)=>b[key]-a[key]||a.index-b.index)
  docs.forEach((d,i)=>{if(d[key]>(key==='cosine'?.1:0))d.rank+=1/(60+i+1)})
 }
 return docs.filter(d=>d.rank>0).sort((a,b)=>b.rank-a.rank||a.index-b.index).slice(0,limit)
}

function citationCheck(text){
 const split=text.split(/^\s*(?:references|bibliography|literature cited)\s*:?\s*$/im)
 const refs=new Set(),used=new Set()
 if(split.length<2)return {status:'unavailable',missing:[]}
 for(const m of split[1].matchAll(/^\s*(?:\[(\d{1,4})\]|(\d{1,4})[.)])\s+/gm))refs.add(Number(m[1]||m[2]))
 for(const m of split[0].matchAll(/\[(\d{1,4}(?:\s*[,;–-]\s*\d{1,4})*)\]/g)){
  for(const range of m[1].split(/[,;]/)){
   const [lo,hi=lo]=range.split(/[–-]/).map(Number)
   if(hi>=lo&&hi-lo<=100)for(let i=lo;i<=hi;i++)used.add(i)
  }
 }
 if(!refs.size||!used.size)return {status:'unavailable',missing:[]}
 return {status:'checked',used:used.size,entries:refs.size,missing:[...used].filter(n=>!refs.has(n)).sort((a,b)=>a-b)}
}
if(typeof module!=='undefined')Object.assign(module.exports,{rankSources,citationCheck})

// Supplemental localization for longer abstracts. Calibrate the maximum, never a single window.
function peak(text,model){
 const prep=prepare(text)
 if(!prep.words||prep.count<180)return null
 const clean=text.replace(/“[^”]*”|"[^"]*"|^[ \t]*>.*$/gm,m=>' '.repeat(m.length))
 const words=Array.from(clean.matchAll(/[a-z]+/gi))
 if(words.length<180)return null
 let best=null
 for(let i=0;i<words.length;i+=25){
  const j=Math.min(i,words.length-100),start=words[j].index,stop=words[j+99].index+words[j+99][0].length
  const r=writingScore(clean.slice(start,stop),model)
  if(Number.isFinite(r.score)&&(!best||r.score>best.score))best={start,stop,score:r.score,words:100}
  if(j+100===words.length)break
 }
 return best
}
if(typeof module!=='undefined')module.exports.peak=peak
