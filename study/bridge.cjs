const {prepare,writingScore}=require('../app/screen')
const [rows,model]=JSON.parse(require('node:fs').readFileSync(0,'utf8'))
console.log(JSON.stringify(rows.map(t=>process.argv[2]==='prepare'?prepare(t).text:process.argv[2]==='evaluate'?writingScore(t,model).status:writingScore(t,model).score)))
