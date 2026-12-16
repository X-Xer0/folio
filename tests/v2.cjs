const assert=require('node:assert/strict'),{scan,writingScore}=require('../app/screen.js')
const exact='one two three four five six seven eight nine'
const src=Array.from({length:60},(_,i)=>'word'+i)
const patch=src.map((s,i)=>i%4?s:'swap').join(' ')
for(const rev of [true,false]){
 const fmt=x=>rev?x+' '+exact:exact+' '+x
 const input=fmt(patch),a=['a',fmt(src.join(' ')),'']
 const r=scan(input,[a])
 assert.equal(r.matchedWords,54)
 assert.equal(r.matches.length,2)
 assert.equal(scan(input,[a,a]).matchedWords,54)
 assert.equal(scan(a[1],[a]).matches.length,1)
}
const terms=Array.from({length:25},(_,i)=>'token'+String.fromCharCode(97+i))
const model={features:Object.fromEntries(terms.map(w=>[w,[1,1]])),threshold:0,intercept:0}
const text=n=>Array.from({length:n},(_,i)=>terms[i%25]).join(' ')
for(const n of [89,90,350,351])assert.equal(writingScore(text(n),model).score!==undefined,n===90||n===350)
assert.equal(writingScore(text(100),model).status,'Review signal')
assert.equal(writingScore(text(100)+' 3'.repeat(100),model).score,undefined)
assert.equal(writingScore('hello '.repeat(100),model).score,undefined)
assert.equal(writingScore(text(100),{...model,intercept:NaN}).score,undefined)
console.log('Regression cases passed')
const {rankSources,citationCheck}=require('../app/screen')
const ref='neural networks in computational epidemiology predict epidemic outbreak timing'
const pool=[['a','botanical growth and plant ecology',''],['b',ref,'']]
assert.equal(rankSources('epidemic outbreak timing and neural networks',pool,{} )[0].name,'b')
assert.deepEqual(citationCheck('Result [1, 3].\nReferences\n[1] author title\n[2] other title').missing,[3])
assert.equal(citationCheck('No reference list [12]').status,'unavailable')
const {peak}=require('../app/screen.js')
assert.equal(peak(text(150),model),null)
const span=peak(text(280),model)
assert.equal(span.words,100)
assert.equal(text(280).slice(span.start,span.stop).split(' ').length,100)
assert.equal(peak('“'+text(280)+'”',model),null)
const loop='one two three four five six seven eight one'
assert.equal(scan(loop+loop.slice(3),[['loop',loop,'']]).matchedWords,17)
const quoted='> “quoted\n'+text(200)+'”\n'
assert(peak(quoted+text(210),model).start>=quoted.length)
