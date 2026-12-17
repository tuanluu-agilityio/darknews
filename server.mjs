import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {feeds,languages} from './feeds.mjs'
import {parse} from './news.mjs'
const db=new DatabaseSync('news.sqlite')
db.exec('CREATE TABLE IF NOT EXISTS news(url TEXT PRIMARY KEY,source,title,intro,published INTEGER,topic INTEGER,war INTEGER);CREATE TABLE IF NOT EXISTS checks(url TEXT PRIMARY KEY,source,checked INTEGER,success INTEGER,total INTEGER)')
if(!db.prepare('PRAGMA table_info(news)').all().some(c=>c.name==='image'))db.exec('ALTER TABLE news ADD COLUMN image TEXT')
const put=db.prepare('INSERT OR REPLACE INTO news VALUES(?,?,?,?,?,?,?,?)')
const log=db.prepare('INSERT INTO checks VALUES(?,?,?,?,?) ON CONFLICT(url) DO UPDATE SET checked=excluded.checked,success=coalesce(excluded.success,success),total=excluded.total')
async function pull(feed){
 const [name,url]=feed
 let total=0
 try{
  const res=await fetch(url,{signal:AbortSignal.timeout(18000)})
  if(!res.ok)throw Error(res.status)
  const rows=parse(await res.text(),feed)
  db.exec('BEGIN')
  try{
   for(const a of rows)put.run(a.url,a.source,a.title,a.intro,a.published,a.topic,a.war,a.image)
   db.exec('COMMIT')
  }catch(e){db.exec('ROLLBACK');throw e}
  total=rows.length
 }catch(e){console.warn(url,e.cause?.code||e.message)}
 log.run(url,name,Date.now(),total?Date.now():null,total)
 console.log(name,feed[2],total)
}
let busy=false
async function refresh(){
 if(busy)return
 busy=true
 try{
  await Promise.all(feeds.map(pull))
  db.prepare('DELETE FROM news WHERE published<?').run(Date.now()-14*86400000)
 }finally{busy=false}
}
function latest(){
 return {busy,checks:db.prepare('SELECT * FROM checks').all(),items:db.prepare('SELECT * FROM news ORDER BY published DESC').all().map(a=>({...a,lang:languages.get(a.source)||'VI'}))}
}
if(process.argv.includes('--sync')){
 await refresh()
 console.log('Total',latest().items.length,'Ukraine',latest().items.filter(a=>a.war).length)
}else{
 const files={'/':['app.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css']}
 createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  if(req.url==='/api/news'){
   res.setHeader('Content-Type','application/json')
   return res.end(JSON.stringify(latest()))
  }
  if(!Object.hasOwn(files,req.url))return res.writeHead(404).end()
  const [file,type]=files[req.url]
  res.setHeader('Content-Type',type+'; charset=utf-8')
  res.end(readFileSync(file))
 }).listen(4173,'127.0.0.1',()=>{
  console.log('http://127.0.0.1:4173')
  if(!process.argv.includes('--offline')){refresh();setInterval(refresh,300000)}
 })
}


