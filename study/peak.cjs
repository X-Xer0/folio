const {peak}=require('../app/screen')
const fs=require('node:fs')
const model=require('../app/model.json')
process.stdout.write(JSON.stringify(JSON.parse(fs.readFileSync(0,'utf8')).map(t=>peak(t,model)?.score??null)))
