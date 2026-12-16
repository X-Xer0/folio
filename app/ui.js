const $=id=>document.getElementById(id)
function threshold(){return $('profile').value==='strict'?model.threshold:model.sensitive}
function performanceTable(){
 const names=['arXiv historical','arXiv generated','GPT holdout','arXiv rewrite','arXiv roundtrip','medical historical','medical synthetic']
 return names.map(name=>studyMetrics[$('profile').value].find(r=>r.cohort===name))
}
function showMetrics(){
 const [h,g,,,t,m,a]=performanceTable()
 $('tradeoff').textContent='Whole-abstract signals in development tests · '+g.signals+'/'+g.total+' generated abstracts, '+h.signals+'/'+h.total+' historical originals and '+a.signals+'/'+a.total+' synthetic medical passages. '+(a.signals<10?'Weak medical detection.':'Small medical sample.')
 const el=$('metrics')
 el.replaceChildren()
 node(el,'b',$('profile').selectedOptions[0].text+' · retrospective benchmark')
 const table=node(el,'table',''),head=node(table,'tr','')
 for(const title of ['Cohort','Signals / all','Signals / scored','Abstained'])node(head,'th',title)
 for(const row of performanceTable()){
  const tr=node(table,'tr','')
  for(const val of [row.cohort,row.signals+'/'+row.total,row.signals+'/'+row.scored,row.abstained])node(tr,'td',val)
 }
 const metrics=peakResults.filter(r=>r.profile===$('profile').value)
 const cell=k=>metrics.find(r=>r.task===k)
 const mixed=Number(cell('mixed GPT').signals)+Number(cell('mixed other').signals)
 const either=cell('either historical')
 node(el,'p','Experimental window check · '+mixed+'/'+(Number(cell('mixed GPT').total)+Number(cell('mixed other').total))+' artificial mixtures flagged. One hundred central words were replaced with generated text. This is a post-hoc test. In historical controls, either check signaled on '+either.signals+'/'+either.total+' inputs ('+either.scored+' scored).')
 node(el,'p','Scored historical arXiv controls · one-sided 95% upper flag bound '+(100*h.family_any_upper95).toFixed(2)+'%. The proposed 0.1% ceiling is unverified. Medical results use short passages. A low score cannot rule out AI use.')
}
$('profile').onchange=refresh
let extra=[],report,version=0,pdf,active
function refresh(){
 version++
 if(active){active.terminate();active=null}
 $('cancel').hidden=true
 showMetrics()
 $('peak').textContent='Separate 100-word scan for abstracts with 180–350 English tokens.'
 $('citations').textContent='Bracketed citations and numbered references'
 $('progress').hidden=true
 report=null
 $('output').replaceChildren()
 $('details').hidden=true
 $('count').textContent=(library.length+extra.length).toLocaleString('en')+' sources'
 $('library').textContent=library.length.toLocaleString('en')+' arXiv abstracts from 2020–21 plus '+extra.length+' local documents. Add relevant papers for medical or specialist coverage.'
 $('reset').hidden=!extra.length
 const n=tokens($('paper').value).length
 $('words').textContent=n.toLocaleString('en')+' words'
 $('run').disabled=!n
 $('msg').textContent=''
 $('ai').textContent=$('reuse').textContent=n?'Ready to review':'Awaiting text'
 $('aid').textContent='Experimental screen for English abstracts of 90–350 words. Style only. No manuscript-level authorship conclusion.'
 $('rd').textContent='Looks for matching word sequences. A match alone cannot establish plagiarism.'
 $('state').textContent='Ready'
}
function clearInput(text){$('paper').value=text;refresh()}
function jsURL(data){return URL.createObjectURL(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'text/javascript'}))}
async function extract(file){
 if(file.size>1e7)throw Error('File exceeds 10 MB.')
 let text=''
 if(/\.pdf$/i.test(file.name)){
  if(!pdf){pdf=await import(jsURL(pdfModule));pdf.GlobalWorkerOptions.workerSrc=jsURL(pdfWorker)}
  const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,useWorkerFetch:false,disableFontFace:true}).promise
  try{
   if(doc.numPages>120)throw Error('Use a PDF with at most 120 pages.')
   for(let i=1;i<=doc.numPages;i++){
    const page=await doc.getPage(i)
    text+=(await page.getTextContent()).items.map(t=>(t.str||'')+(t.hasEOL?'\n':' ')).join('')+'\n'
    page.cleanup()
    if(text.length>250000)throw Error('PDF text exceeds the limit.')
   }
  }finally{await doc.destroy()}
 }else if(/\.docx$/i.test(file.name)){
  const zip=await JSZip.loadAsync(await file.arrayBuffer())
  const part=zip.file('word/document.xml')
  if(!part||part._data.uncompressedSize>2e7)throw Error('Unsupported document size or structure.')
  const contents=await new Promise((resolve,reject)=>{
   let text=''
   const stream=part.internalStream('string')
   stream.on('data',chunk=>{
    text+=chunk
    if(text.length>4000000){stream.pause();reject(Error('DOCX text exceeds the limit.'))}
   }).on('error',reject).on('end',()=>resolve(text)).resume()
  })
  if(/<!DOCTYPE/i.test(contents))throw Error('Unsupported XML.')
  const xml=new DOMParser().parseFromString(contents,'application/xml')
  if(xml.querySelector('parsererror'))throw Error('Invalid Word XML.')
  text=Array.from(xml.getElementsByTagNameNS('*','p'),p=>Array.from(p.getElementsByTagNameNS('*','t'),t=>t.textContent).join('')).join('\n')
 }else if(/\.(txt|md)$/i.test(file.name))text=await file.text()
 else throw Error('Choose TXT, MD, PDF or DOCX.')
 if(!text.trim())throw Error('No readable text. For scans, run OCR locally and paste the text.')
 if(text.length>250000)throw Error('Select a shorter section (maximum 250,000 characters).')
 return text.trim()
}
async function upload(event,source){
 const files=Array.from(event.target.files),v=version
 event.target.value=''
 if(!files.length)return
 $('msg').textContent='Reading locally…'
 try{
  const list=[]
  if(source&&extra.length+files.length>50)throw Error('Limit of 50 additional sources.')
  for(const f of files)list.push([f.name,await extract(f),''])
  if(version!==v)return
  if(source&&extra.concat(list).reduce((sum,x)=>sum+x[1].length,0)>2500000)throw Error('Combined sources exceed 2.5 million characters.')
  if(source)extra.push(...list)
  else $('paper').value=list[0][1]
  refresh()
  $('msg').textContent=source?'Added '+list.length+' source(s).':'Check the extracted text before reviewing.'
 }catch(e){if(version===v)$('msg').textContent='Import failed. '+e.message}
}
$('paper').oninput=refresh
$('file').onchange=e=>upload(e,false)
$('source').onchange=e=>upload(e,true)
$('add').onclick=()=>$('source').click()
$('upload').onclick=()=>$('file').click()
$('reset').onclick=()=>{extra=[];refresh()}
$('example').onclick=()=>{
 const entry=library.find(r=>r[0].includes('2005.11045'))||library[0]
 clearInput(entry[1]);$('msg').textContent='Example from '+entry[0]+'. Its original is in the library.'
}
$('clear').onclick=()=>clearInput('')
$('about').onclick=()=>$('info').showModal()
$('close').onclick=()=>$('info').close()
function download(name,text){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('licenses').onclick=()=>download('license-notices.txt',notices)
$('export').onclick=()=>{
 if(report&&confirm('This file includes text excerpts and local filenames. Save a private copy?'))download('folio-review.json',JSON.stringify(report,null,2))
}
$('print').onclick=()=>window.print()
function node(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
$('cancel').onclick=()=>{refresh();$('msg').textContent='Review cancelled.'}
function titleLink(parent,item){
 const valid=/^https:\/\/arxiv\.org\/abs\/[0-9]{4}\.[0-9]{4,5}$/.test(item.url)
 const el=node(parent,valid?'a':'span',item.name)
 if(valid){el.href=item.url;el.target='_blank';el.rel='noopener noreferrer'}
}
function analyze(text){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(new Blob([workerCode],{type:'text/javascript'}))
  try{active=new Worker(url)}finally{URL.revokeObjectURL(url)}
  active.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.report)
  active.onerror=()=>reject(Error('Local worker unavailable. Open this file in a recent browser.'))
  active.postMessage({text,records:library.concat(extra),model:{...model,threshold:threshold()},vectors,peakThreshold:peakLimits[$('profile').value]})
 })
}
$('run').onclick=()=>{
 refresh()
 $('progress').hidden=false
 $('cancel').hidden=false
 const v=version
 $('run').disabled=true;$('state').textContent='Checking…'
 setTimeout(async()=>{
  if(version!==v)return
  try{
   const text=$('paper').value
   if(text.length>250000)throw Error('Please review a shorter document.')
   const r=await analyze(text)
   if(v!==version)return
   if(!r.words)throw Error('No prose before the bibliography.')
   report={edition:'Folio 0.2',datasetRevision:model.revision,modelHash,profile:$('profile').value,metrics:performanceTable(),threshold:threshold(),date:new Date().toISOString(),limits:'Experimental historical vs model-drafted abstract style. Related sources are leads only. Scores are margins, not probabilities. Verify source, quotation and chronology manually. No authorship or plagiarism verdict.',library:'arXiv subset L01 + local files',added:extra.map(x=>x[0]),offsets:'UTF-16, end exclusive',...r}
   $('ai').textContent=r.writing.score===undefined?'Abstained · '+r.writing.status:r.writing.status
   $('aid').textContent=$('profile').selectedOptions[0].text+' · '+r.writing.count+' English word tokens examined. '+(r.writing.score===undefined?'Paste an English abstract of 90–350 words to test the classifier.':'Experimental style signal only. Edits can be missed and original writing can trigger a signal.')
   $('peak').textContent=r.peak?(r.peak.signal?'100-word review signal · inspect passage below.':'No 100-word window above its separate cutoff.'):'100-word scan unavailable. Requires 180–350 eligible tokens.'
   if(r.peak?.signal){
    const block=node($('output'),'article','')
    node(block,'h3','Experimental abstract window · 100 words')
    node(block,'p',text.slice(r.peak.start,r.peak.stop))
    node(block,'small','Highest-scoring window. This does not locate verified AI-authored words.')
    node(block,'button','Locate window').onclick=()=>{$('paper').focus();$('paper').setSelectionRange(r.peak.start,r.peak.stop)}
   }
   $('reuse').textContent=(r.incomplete?'Partial · ':'')+r.coverage.toFixed(1)+'% word overlap'
   $('rd').textContent=(r.incomplete?'Comparison limit reached. Matches may be missing. ':'')+r.matchedWords+' of '+r.words+' words matched. Verify attribution and prior versions. Sources outside this library may be missed.'
   $('citations').textContent=r.citations.status==='unavailable'?'Not assessed · numbered list or bracketed citations missing':r.citations.missing.length?'Check missing entries · '+r.citations.missing.join(', '):r.citations.used+' distinct bracketed numbers found in the list. Content unverified.'
   $('state').textContent=r.incomplete?'Partial':'Reviewed'
   $('details').hidden=false
   $('hits').textContent='Source evidence · '+r.matches.length
   if(r.passages.length){
    const section=node($('output'),'details','')
    section.open=false
    node(section,'summary','Explore manuscript writing · '+r.passages.length+' passages')
    node(section,'p','Exploratory only. This abstract model is unvalidated on body prose. More passages increase false alarms. No paper-level AI verdict.')
    for(const [i,w] of r.passages.entries()){
     const el=node(section,'button',(i+1)+' · '+w.status)
     el.onclick=()=>{$('paper').focus();$('paper').setSelectionRange(w.start,w.stop)}
    }
   }
   if(!r.matches.length&&!r.incomplete)node($('output'),'p','No qualifying word runs in this library. Paraphrases and translations can escape detection.')
   if(r.matches.length>50)node($('output'),'p','Showing 50 longest matches. Save JSON for the complete list.')
   for(const m of r.matches.slice(0,50)){
    const a=node($('output'),'article','')
    const h=node(a,'h3',m.total+' matched words · '+m.method+' · ')
    titleLink(h,m)
    node(a,'small',m.credited?'Nearby citation or quote marker. Verify manually.':'No nearby citation marker recognized. Check context.')
    const sample=node(a,'p','Manuscript · ')
    let at=m.start
    for(const [lo,hi] of m.ranges){
     if(lo>=m.start+m.sample.length)break
     sample.append(text.slice(at,lo))
     node(sample,'mark',text.slice(lo,Math.min(hi,m.start+m.sample.length)))
     at=hi
    }
    sample.append(text.slice(at,m.start+m.sample.length))
    node(a,'p','Source · '+m.source)
    node(a,'button','Locate passage').onclick=()=>{$('paper').focus();$('paper').setSelectionRange(m.start,m.stop)}
   }
   const panel=node($('output'),'details','')
   node(panel,'summary','Related sources · '+r.related.length+' search leads')
   node(panel,'p','Word relevance and topic similarity. These results may simply concern the same subject. They do not count toward overlap.')
   for(const [i,d] of r.related.entries()){
    const a=node(panel,'article',''),h=node(a,'h3',(i+1)+'. ')
    titleLink(h,d)
    node(a,'small','BM25 '+d.bm25.toFixed(2)+' · Topic cosine '+d.cosine.toFixed(2))
    node(a,'p',d.excerpt)
   }
   $('msg').textContent='Review complete. Evidence and export options are below.'
  }catch(e){$('state').textContent='Cannot review';$('msg').textContent=e.message}
  finally{if(v===version){active?.terminate();active=null;$('run').disabled=false;$('progress').hidden=true;$('cancel').hidden=true}}
 },60)
}
refresh()
