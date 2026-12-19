// Use the browser tokenization, feature extraction and final scorer for all splits.
const {createInterface}=require('node:readline')
const {readFileSync}=require('node:fs')
const {proseWindows,proseFeatures,screenProse}=require('../app/prose')
const [mode,path]=process.argv.slice(2)
const model=path && JSON.parse(readFileSync(path))
const lines=createInterface({input:process.stdin,crlfDelay:Infinity})
lines.on('line',line=>{
  const [part,source,id,kind,generator,text]=JSON.parse(line)
  const meta=[part,source,id,kind,generator]
  const emit=data=>process.stdout.write(JSON.stringify([...meta,data])+'\n')
  if(mode==='evaluate'){
    if(part==='test'){
      const result=screenProse(text,model)
      const first=proseWindows(text).windows[0]
      const signals=first?.tokens && proseFeatures(first.tokens,model)
      emit({...result,lexical:signals?.phrases[0],sequence:signals?.prediction[0]})
    }
    return
  }
  if(mode==='base'?part!=='base':!['stack','validation'].includes(part))return
  const valid=proseWindows(text).windows.filter(w=>w.tokens)
  if(!valid.length)return
  // One full window per view. Short prefixes expose both classes to paragraph lengths.
  const w=valid[0]
  if(mode==='base')return emit(w.tokens)
  for(const limit of [60,110,240]){
    if(limit<240 && w.count<limit+25)continue
    let i=0,count=0
    while(i<w.tokens.length && count<limit){
      if(/^\p{L}/u.test(w.tokens[i]))count++
      i++
    }
    const x=limit===240?w.tokens:w.tokens.slice(0,i)
    emit({count,features:proseFeatures(x,model)})
  }
})
