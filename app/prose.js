'use strict'
// Source-free English prose analysis. Offsets are UTF-16 positions in the original input.
const proseMin = 45, proseMax = 240
const functionWords = new Set(('a an the and or but nor for of to in on from as by with without that which who it its his her she he i they their we our us my you your this there here these those at so if while when where how than then is are was were be been being do have has had did does will can could would may might should not no only all some into through about such between over under each one other').split(' '))

function proseWindows(text) {
  const body = text.split(/^[ \t]*(?:#{1,6}\s*)?(?:references|bibliography|literature cited)[ \t]*:?[ \t]*\r?$/im)[0]
  const blank = s => s.replace(/[^\r\n]/g,' ')
  const clean = body.replace(/^```[^]*?^(?:```[^\n]*)$/gm,blank)
    .replace(/^[ \t]*>.*$/gm,blank).replace(/“[^”]*”|"[^"]*"|`[^`\n]+`/g,blank)
    .replace(/https?:\/\/\S+|\[[\d, ;–-]+\]/g,blank)
  const units = []
  let count = 0
  for (const m of clean.matchAll(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*|\d+(?:[.,]\d+)*|[.,!?:;()—–]/gu)) {
    const token = m[0].toLowerCase().replaceAll('’',"'").replaceAll('–','—')
    const word = /^\p{L}/u.test(token)
    if (word) count++
    units.push({token:/^\d/.test(token)?'#':token, word, start:m.index, stop:m.index+m[0].length})
  }
  // Balance the last passage with its neighbours so no short tail is discarded.
  const parts = Math.max(1,Math.ceil(count/proseMax))
  let boundary = Math.ceil(count/parts)
  const windows = []
  let start = 0, seen = 0
  for (let i=0; i<units.length; i++) {
    if (units[i].word && seen === boundary) {
      windows.push(proseWindow(units.slice(start,i)))
      boundary = Math.ceil((windows.length+1)*count/parts)
      start = i
    }
    if (units[i].word) seen++
  }
  if (start < units.length) windows.push(proseWindow(units.slice(start)))
  return {count,windows}
}

function proseWindow(units) {
  const words = units.filter(u=>u.word).map(u=>u.token)
  const n = words.length
  const info = {start:units[0].start, stop:units.at(-1).stop, count:n}
  const common = words.filter(w=>functionWords.has(w))
  let reason
  if (n < proseMin) reason = 'Too short'
  else if (n < .61*units.length) reason = 'Too little continuous prose'
  else if (words.filter(w=>/^[a-z']+$/.test(w)).length < .85*n ||
           common.length < .1*n || new Set(common).size < 4) reason = 'English prose not recognized'
  else if (new Set(words).size < Math.max(18,n*.24) ||
           new Set(words.slice(2).map((w,i)=>words[i]+' '+words[i+1]+' '+w)).size < .68*n) reason = 'Too repetitive'
  return reason ? {...info,reason} : {...info,tokens:units.map(u=>u.token)}
}
if (typeof module !== 'undefined') module.exports={proseWindows,proseWindow}

// P(next token | prefix, class). Discount short histories toward the backoff
// distribution. Missing outcomes participate through that distribution too.
function proseFeatures(tokens, model) {
  const {size,vocab,suffixes,phrases,unigram,total,bigram,trigram} = model
  const ids = tokens.map(t=>{
    if (Object.hasOwn(vocab,t)) return vocab[t]
    return vocab['~'+(suffixes.find(s=>t.endsWith(s)) || '')]
  })
  let norm=0, dot=0, repeated=0, near=0, repeatedPairs=0
  const freq=new Map(), last=new Map(), pairs=new Set()
  const add = t=>{if(Object.hasOwn(phrases,t))freq.set(t,(freq.get(t)||0)+1)}
  const llr=[], base=[], conditional=[], surprise=[], gain=[], widths=[], lengths=[]
  let width=0
  for(let i=0; i<tokens.length; i++){
    const t=tokens[i], id=ids[i]
    add(t)
    if(i){
      const pair = tokens[i-1]+' '+t
      add(pair)
      if(pairs.has(pair)) repeatedPairs++
      pairs.add(pair)
    }
    if(/^\p{L}/u.test(t)){
      width++
      lengths.push(t.length)
      if(last.has(t)){
        repeated++
        if(i-last.get(t)<=12)near++
      }
      last.set(t,i)
    }else if(/[.!?]/.test(t) && width){widths.push(width);width=0}

    let h=unigram[id][0]/total[0], g=unigram[id][1]/total[1]
    const prior=Math.log(g/h)
    base.push(prior)
    const before=h+g
    for(let order=1;order<=2 && order<=i;order++){
      const context=order===1?ids[i-1]:ids[i-2]*size+ids[i-1]
      const table=order===1?bigram:trigram
      const den=table.totals[context]
      if(!den)continue
      const hits=table.transitions[context*size+id] || [0,0]
      const alpha=order===1?80:30
      h=(hits[0]+alpha*h)/(den[0]+alpha)
      g=(hits[1]+alpha*g)/(den[1]+alpha)
    }
    llr.push(Math.log(g/h))
    conditional.push(llr[i]-prior)
    surprise.push(-Math.log((h+g)/2))
    gain.push(Math.log((h+g)/before))
  }
  if(width)widths.push(width)
  for(const [term,n] of freq){
    const [idf,coef]=phrases[term], x=(1+Math.log(n))*idf
    norm+=x*x
    dot+=x*coef
  }
  const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
  const sd=a=>{
    const m=mean(a)
    return Math.sqrt(mean(a.map(x=>(x-m)**2)))
  }
  // Compare local evidence across consecutive runs, ignoring tiny end fragments.
  const blocks=[]
  for(let j=0;j+12<=llr.length;j+=12)blocks.push(mean(llr.slice(j,j+12)))
  const n=lengths.length
  return {
    phrases:[model.intercept+dot/Math.sqrt(norm),freq.size/tokens.length],
    prediction:[mean(llr),mean(base),mean(conditional),sd(llr),sd(conditional),
      mean(surprise),sd(surprise),mean(gain),sd(gain),sd(blocks),
      mean(blocks.map(x=>Number(x>0))),mean(llr.map(x=>Number(x>0)))],
    structure:[near/n,repeated/n,repeatedPairs/tokens.length,widths.length/n,
      sd(widths)/(mean(widths)||1),mean(lengths),sd(lengths),n/tokens.length]
  }
}

function proseMargin(features,model){
  const effects={}
  for(const [group,values] of Object.entries(features)){
    const {means,scales,weights}=model.stack[group]
    effects[group]=values.reduce((s,x,i)=>{
      const z=(x-means[i])/scales[i]
      return s+Math.min(4,Math.max(-4,z))*weights[i]
    },0)
  }
  return {effects,raw:Object.values(effects).reduce((s,x)=>s+x,model.stack.bias)}
}

function screenProse(text,model,alternative){
  const {count,windows}=proseWindows(text)
  let scoredWords=0, sum=0
  const passages=windows.map(({tokens,reason,...p})=>{
    if(reason)return {...p,reason,score:null}
    if(!model)return {...p,reason:'Model unavailable',score:null}
    const {raw,effects}=proseMargin(proseFeatures(tokens,model),model)
    const band=model.calibration.find(b=>p.count<=b.max)
    const z=raw*band?.slope+band?.bias
    if(!Number.isFinite(z))return {...p,reason:'Invalid model result',score:null}
    const score=1/(1+Math.exp(-z))
    scoredWords+=p.count
    sum+=score*p.count
    const passage={...p,score,effects}
    if(alternative){
      const alt=alternative.find(b=>p.count<=b.max)
      const value=raw*alt?.slope+alt?.bias
      passage.answerScore=Number.isFinite(value)?1/(1+Math.exp(-value)):null
    }
    return passage
  })
  const score=passages.length===1?passages[0].score:scoredWords?sum/scoredWords:null
  const status=score===null?'abstained':passages.length>1?'passages':
      score>=.9?'AI-like':score<=.1?'Human-like':'Inconclusive'
  return {status,count,scoredWords,score,passages}
}
if(typeof module!=='undefined')Object.assign(module.exports,{proseFeatures,screenProse,proseMargin})
