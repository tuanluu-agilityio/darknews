import {international} from './international.mjs'
import {parse} from './news.mjs'
await Promise.all(international.map(async f=>{
 try{const r=await fetch(f[1],{signal:AbortSignal.timeout(12000)}),xml=await r.text(),rows=parse(xml,f)
 console.log(f[0],r.status,rows.length,xml.match(/<language>(.*?)<\/language>/)?.[1],xml.match(/<pubDate>(.*?)<\/pubDate>/)?.[1],rows.filter(a=>a.intro.includes('<')).length)
 }catch(e){console.log(f[0],e.cause?.code||e.message)}
}))
