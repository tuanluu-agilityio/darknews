import {mkdirSync,copyFileSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const file of ['app.js','style.css','app.html'])copyFileSync(file,'dist/'+(file==='app.html'?'index.html':file))
