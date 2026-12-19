const assert=require('node:assert/strict')
const {screenProse}=require('../app/prose')
const model=require('../app/prose-model.json')
const example=require('../app/library.json').find(r=>r[0].includes('2005.11045'))[1]
const review=s=>screenProse(s,model)
const short=review('A few ordinary words are not sufficient evidence.')
assert.equal(short.score,null)
assert.equal(short.status,'abstained')
assert.equal(review('“'+example+'”').score,null)
assert.equal(review('a very simple phrase '.repeat(30)).score,null)
const full=review(example)
assert.ok(Number.isFinite(full.score))
assert.deepEqual(review(example+'\nReferences\n'+example),full)
assert.equal(review(example.split(' ').slice(0,70).join(' ')).passages.length,1)
assert.equal(review([example,example,example].join('\n\n')).passages.length>1,true)
console.log('Prose tests passed')
const {proseWindows,proseFeatures,proseMargin}=require('../app/prose')
const ordinary='I left my blue notebook on the kitchen counter when I went to work that morning. By the time I got back the dog had dragged it into the yard, where it was now half buried in the mud. My sister saw what had happened from her window and brought me a fresh one before dinner.'
assert.equal(review(ordinary.split(' ').slice(0,44).join(' ')).score,null)
assert.ok(Number.isFinite(review(ordinary.split(' ').slice(0,45).join(' ')).score))
assert.equal(review('मुझे यहाँ आना बहुत पसंद है क्योंकि यहाँ के लोग अच्छे हैं। '.repeat(12)).score,null)
assert.equal(review('Je suis allé voir le train et il est arrivé dans la gare avec des amis. '.repeat(5)).score,null)
assert.equal(review('> '+example.replaceAll('\n',' ')).score,null)
assert.equal(review('```js\n'+example+'\n```').score,null)
assert.equal(review('**').score,null)
assert.equal(review('References\n'+example).score,null)
const prefixed='🦉 “'+example.replaceAll('”','')+'”\n'+ordinary
const passage=review(prefixed).passages[0]
assert.equal(prefixed.slice(passage.start,passage.stop),ordinary)
assert.equal(passage.score,review(ordinary).score)
assert.equal(review(ordinary+'\n## Bibliography\n'+example).score,passage.score)
assert.equal(screenProse(ordinary).score,null)
const bad=structuredClone(model.calibration)
bad[0].slope=NaN
assert.equal(screenProse(ordinary,{...model,calibration:bad}).score,null)
assert.ok(passage.score>=0 && passage.score<=1)
const long=review((example+'\n').repeat(5))
assert.equal(long.count,long.passages.reduce((n,p)=>n+p.count,0))
assert.equal(long.passages.every(p=>p.count>=45 && p.count<=240),true)
assert.equal(long.passages.at(-1).stop,example.length*5+4)
assert.equal(long.score,long.passages.reduce((n,p)=>n+p.count*p.score,0)/long.scoredWords)
const tok=proseWindows(ordinary).windows[0].tokens
const f=proseFeatures(tok,model), rev=proseFeatures([...tok].reverse(),model)
assert.ok(Math.abs(f.prediction[1]-rev.prediction[1])<1e-10)
assert.notEqual(f.prediction[2],rev.prediction[2])
const {raw}=proseMargin(f,model)
assert.equal(passage.score,1/(1+Math.exp(-raw*model.calibration[0].slope-model.calibration[0].bias)))
assert.deepEqual(review(ordinary),review(ordinary))
assert(!JSON.stringify(review(ordinary)).includes('notebook'))
console.log('Offsets, abstentions, token order, calibration and coverage passed')
// Large inputs also need a usable final window. No words crossed or dropped.
const many=proseWindows(('word '.repeat(57601)))
assert.equal(many.windows.length,241)
assert.ok(many.windows.every(p=>p.count===239||p.count===240))
const answers=require('../study/transfer.json').calibration
const alternative=screenProse(ordinary,model,answers)
assert.equal(alternative.score,passage.score)
assert.ok(Number.isFinite(alternative.passages[0].answerScore))
const stats=require('../study/prose-results.json')
for(const row of stats.counts){
  assert.equal(row.total,row.scored+row.abstained)
  assert.equal(row.scored,row.high+row.low+row.middle)
}
for(const [cohort,curves] of Object.entries(stats.curves)){
  for(const curve of curves){
    assert.equal(curve.length,193)
    assert.deepEqual(curve,curve.slice().sort((a,b)=>a-b))
  }
}
