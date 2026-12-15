const $=id=>document.getElementById(id)
let extra=[],report,version=0,pdf
function refresh(){
 version++
 report=null
 $('output').replaceChildren()
 $('details').hidden=true
 $('count').textContent=(library.length+extra.length).toLocaleString('en')+' sources'
 $('library').textContent='1,542 arXiv abstracts from 2020–21 plus '+extra.length+' local documents. Add relevant papers for medical or specialist coverage.'
 $('reset').hidden=!extra.length
 const n=tokens($('paper').value).length
 $('words').textContent=n.toLocaleString('en')+' words'
 $('run').disabled=!n
 $('msg').textContent=''
 $('ai').textContent=$('reuse').textContent=n?'Ready to review':'Awaiting text'
 $('aid').textContent='Experimental screen for English abstracts of 90–350 words. Full papers need an Abstract heading.'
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
   }
  }finally{await doc.destroy()}
 }else if(/\.docx$/i.test(file.name)){
  const zip=await JSZip.loadAsync(await file.arrayBuffer())
  const part=zip.file('word/document.xml')
  if(!part||part._data.uncompressedSize>2e7)throw Error('Unsupported document size or structure.')
  const xml=new DOMParser().parseFromString(await part.async('string'),'application/xml')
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
$('example').onclick=()=>{clearInput(library[12][1]);$('msg').textContent='Example from '+library[12][0]+'. Its original is in the library.'}
$('clear').onclick=()=>clearInput('')
$('about').onclick=()=>$('info').showModal()
$('close').onclick=()=>$('info').close()
function download(name,text){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('licenses').onclick=()=>download('license-notices.txt',notices)
$('export').onclick=()=>download('folio-review.json',JSON.stringify(report,null,2))
$('print').onclick=()=>window.print()
function node(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
$('run').onclick=()=>{
 const v=version
 $('run').disabled=true;$('state').textContent='Checking…'
 setTimeout(()=>{
  if(version!==v)return
  try{
   const text=$('paper').value
   if(text.length>250000)throw Error('Please review a shorter document.')
   const r=scan(text,library.concat(extra),model)
   if(!r.words)throw Error('No prose before the bibliography.')
   report={edition:'Folio 0.1',date:new Date().toISOString(),limits:'Experimental writing signal. Lexical overlap only. Verify source, quotation and chronology manually. No authorship or plagiarism verdict.',library:'arXiv subset L01 + local files',added:extra.map(x=>x[0]),offsets:'UTF-16, end exclusive',...r}
   $('ai').textContent=r.writing.status
   $('aid').textContent=r.writing.count+' English word tokens examined. '+(r.writing.score===undefined?'Paste an English abstract of 90–350 words to test the classifier.':'Experimental style signal only. Edits can be missed and original writing can trigger a signal.')
   $('reuse').textContent=(r.incomplete?'Partial · ':'')+r.coverage.toFixed(1)+'% word overlap'
   $('rd').textContent=(r.incomplete?'Comparison limit reached. Matches may be missing. ':'')+r.matchedWords+' of '+r.words+' words matched. Verify attribution and prior versions. Sources outside this library may be missed.'
   $('state').textContent='Reviewed'
   $('details').hidden=false
   $('hits').textContent='Source evidence · '+r.matches.length
   $('output').replaceChildren()
   if(r.passages.length){
    const section=node($('output'),'details','')
    section.open=true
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
    const title=node(h,m.url?'a':'span',m.name)
    if(m.url){title.href=m.url;title.target='_blank';title.rel='noopener noreferrer'}
    node(a,'small',m.credited?'Nearby citation or quote marker. Verify manually.':'No nearby citation marker recognized. Check context.')
    node(a,'p','Manuscript · '+m.sample)
    node(a,'p','Source · '+m.source)
    node(a,'button','Locate passage').onclick=()=>{$('paper').focus();$('paper').setSelectionRange(m.start,m.stop)}
   }
   $('msg').textContent='Review complete. Source evidence and export options are below.'
  }catch(e){$('state').textContent='Cannot review';$('msg').textContent=e.message}
  finally{$('run').disabled=false}
 },60)
}
refresh()
