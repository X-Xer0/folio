// Writing results are independent of the library, related sources and abstract profile.
const studyRow = (cohort,label)=>proseResults.counts.find(r=>r.cohort===cohort+' '+label)
function percent(value){
  if(value<.01)return '<1%'
  if(value>.99)return '>99%'
  // Do not round a middle-band result onto a decision boundary.
  const n=Math.round(value*100)
  if(value>.1 && n===10)return '>10%'
  if(value<.9 && n===90)return '<90%'
  return n+'%'
}
const scoreBand = p=>p===null?'skip':p>=.9?'high':p<=.1?'low':'middle'
const scoreName = p=>({high:'AI-like',middle:'Inconclusive',low:'Human-like',skip:'Not scored'})[scoreBand(p)]

function proseBenchmarks(){
  for(const name of ['wikipedia','wiki-talk']){
    const [h,g]=answerStudy.counts.filter(c=>c.cohort.startsWith(name+' '))
    node($('transfer'),'p',(name==='wikipedia'?'Wikipedia articles':'Discussion pages')+' · '+h.high+'/'+h.scored+
      ' originals and '+g.high+'/'+g.scored+' drafts flagged. '+h.abstained+' originals and '+g.abstained+' drafts skipped.')
  }
  const root=$('benchmark')
  node(root,'b','First passages scoring 90% or higher')
  const table=node(root,'table',''), head=node(table,'tr','')
  for(const label of ['Sample','Originals / scored','Drafts / scored','Skipped'])node(head,'th',label)
  for(const option of $('cohort').options){
    const h=studyRow(option.value,'original'),g=studyRow(option.value,'draft')
    const row=node(table,'tr','')
    for(const value of [option.text,h.high+'/'+h.scored,g.high+'/'+g.scored,h.abstained+g.abstained])node(row,'td',value)
  }
}

function comparePassage(p){
  $('sensitivity').hidden=!Number.isFinite(p.answerScore)
  if(Number.isFinite(p.answerScore)){
    $('answerScore').textContent='Using a sample of everyday answers gives '+percent(p.answerScore)+
      ' for this passage. The main comparison gives '+percent(p.score)+'.'
  }
  const source=$('cohort').value
  const [h,g]=['original','draft'].map(label=>studyRow(source,label))
  const context=$('comparison')
  context.replaceChildren()
  // Nearest point of the published CDF, in quarter-logit steps. The model has
  // already returned. Selecting a different cohort cannot rescore the text.
  const idx=Math.min(192,Math.max(0,Math.round(4*(24+Math.log(p.score/(1-p.score))))))
  const [original,draft]=proseResults.curves[source].map(c=>c[idx])
  node(context,'p','This score is above roughly '+Math.round(100*original/h.scored)+'% of originals and '+
    Math.round(100*draft/g.scored)+'% of generated drafts in this sample.')
  node(context,'p','At the 90% cutoff, Folio flagged '+h.high+' of '+h.scored+' originals and '+g.high+' of '+g.scored+' generated drafts.')
  $('caution').textContent='First passages only. '+h.abstained+' originals and '+g.abstained+' drafts went unscored. Changing the sample leaves your score unchanged.'
}

function selectPassage(prose,index){
  const p=prose.passages[index]
  for(const [i,button] of Array.from($('navigator').children).entries())
    button.setAttribute('aria-pressed',String(i===index))
  $('selection').textContent='Passage '+(index+1)+' · '+p.count+' words · '+
      (p.score===null?p.reason:percent(p.score)+' · '+scoreName(p.score))
  $('passageText').textContent=$('paper').value.slice(p.start,p.stop)
  $('passageText').scrollTop=0
  $('locate').onclick=()=>{
    const editor=$('paper')
    editor.focus()
    editor.setSelectionRange(p.start,p.stop)
    editor.scrollIntoView({block:'center'})
  }
  $('context').hidden=p.score===null
  const effects=$('effects')
  effects.replaceChildren()
  if(p.score===null)return
  const labels={phrases:'Word and phrase choices',prediction:'Next-token predictions',structure:'Repetition and sentence structure'}
  for(const [name,value] of Object.entries(p.effects).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))){
    const row=node(effects,'div','')
    row.className='row'
    node(row,'span',labels[name])
    node(row,'span',Math.abs(value)<.15?'Little effect':value>0?'Toward AI':'Toward human')
  }
  node(effects,'small','Contributions relative to average training patterns. The model combines all three before calibrating the score.')
  comparePassage(p)
  $('cohort').onchange=()=>comparePassage(p)
}

function showProse(prose){
  const {score,passages,scoredWords,count}=prose
  const multiple=passages.length>1
  $('passageReview').hidden=!passages.length
  $('scale').hidden=multiple || score===null
  $('scoreLabel').textContent=multiple?'Mean AI writing score':'AI writing score'
  $('scope').textContent='Short or edited text can mislead. Many generated essays and biomedical drafts scored low. This cannot establish authorship.'
  if(score===null){
    $('score').textContent='Not enough evidence'
    const reason=passages[0]?.reason||'Too little eligible prose'
    $('meaning').textContent=(multiple?'No eligible passages':reason)+'. Try at least 45 words of varied English prose outside quotations and references.'
    $('scope').textContent='Folio withheld the score. A skipped passage gives no evidence either way.'
  }else if(multiple){
    $('score').textContent=percent(score)+' across scored passages'
    $('meaning').textContent='Word-weighted mean for '+scoredWords+' of '+count+' words. Check individual passages below. This is not a probability for the entire document.'
  }else{
    $('score').textContent=percent(score)+' · '+scoreName(score)
    $('pin').style.left=(score*100)+'%'
    $('meaning').textContent='Model confidence for '+scoredWords+' words, compared with an equal mix of original and AI-drafted passages. The score cannot tell you how many words AI wrote.'
  }
  if(!multiple && score!==null && Number.isFinite(passages[0].answerScore)){
    $('scope').textContent='Using a sample of general answers gives '+percent(passages[0].answerScore)+
      '. Both estimates can be misleading, especially for essays and biomedical prose. Neither proves authorship.'
  }
  $('passageNote').textContent=multiple?'Select a passage to inspect its score. Different writing styles can shift the result.':
      'Simple quotations, code blocks and references are excluded when recognized.'
  $('navigator').hidden=!multiple
  $('printScores').textContent=multiple?passages.map((p,i)=>
     'Passage '+(i+1)+' · '+(p.score===null?p.reason:percent(p.score)+' '+scoreName(p.score))).join(' / '):''
  for(const [index,p] of passages.entries()){
    const button=node($('navigator'),'button',(index+1)+' · '+(p.score===null?'Skipped':percent(p.score)))
    button.dataset.band=scoreBand(p.score)
    button.setAttribute('aria-label','Passage '+(index+1)+' '+button.textContent.split(' · ')[1]+' '+scoreName(p.score))
    button.onclick=()=>selectPassage(prose,index)
  }
  if(passages.length)selectPassage(prose,Math.max(0,passages.findIndex(p=>p.score!==null)))
}

function resetProse(){
  for(const id of ['scale','sourceStatus','citeStatus','passageReview','fullResults'])$(id).hidden=true
  for(const id of ['navigator','effects','comparison','passageText','selection','legacyOutput','printScores','answerScore','caution'])$(id).replaceChildren()
  $('cohort').onchange=$('locate').onclick=null
  $('legacy').open=false
  delete $('msg').dataset.ok
  $('scoreLabel').textContent='AI writing score'
  $('score').textContent=$('paper').value.trim()?'Ready to check':'Awaiting text'
  $('meaning').textContent='Check writing analyzes the text alone. It compares next-token predictions, phrase choices and repetition across passages.'
  $('scope').textContent='Use 45 or more words of English prose. Very short or repetitive passages may go unscored.'
}
