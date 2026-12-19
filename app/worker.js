self.onmessage=({data:{text,records,model,vectors,peakThreshold,writingOnly}})=>{
 try{
  const prose=screenProse(text,proseModel,answerBands)
  if(writingOnly){
   self.postMessage({report:{prose}})
   return
  }
  const r=scan(text,records,model)
  r.prose=prose
  r.citations=citationCheck(text)
  r.related=rankSources(text,records,vectors).map(d=>({...d,excerpt:records[d.index][1].slice(0,420)}))
  const body=text.split(/^\s*(?:references|bibliography|literature cited)\s*:?\s*$/im)[0]
  const input=abstract(body),span=peak(input,model)
  if(span){
   const offset=body.indexOf(input)
   r.peak={...span,start:offset+span.start,stop:offset+span.stop,threshold:peakThreshold,signal:span.score>=peakThreshold}
  }
  self.postMessage({report:r})
 }catch(e){self.postMessage({error:e.message})}
}
