import {getStore} from '@netlify/blobs'
import {feeds} from './feeds.mjs'
import {parse} from './news.mjs'

export const store=()=>getStore({name:'darknews-rss',consistency:'strong'})
export async function sync(db,previous,timeout){
 const cutoff=Date.now()-14*86400000
 const news=new Map((previous?.items||[]).filter(a=>a.published>cutoff).map(a=>[a.url,a]))
 const checks=await Promise.all(feeds.map(async feed=>{
  const [source,url,,lang='VI']=feed
  let total=0
  try{
   const r=await fetch(url,{signal:AbortSignal.timeout(timeout)})
   if(!r.ok)throw Error(r.status)
   const rows=parse(await r.text(),feed)
   for(const a of rows)news.set(a.url,{...a,lang})
   total=rows.length
  }catch(e){console.warn(source,e.message)}
  const checked=Date.now()
  const success=total?checked:previous?.checks.find(c=>c.url===url)?.success||null
  return {source,url,total,checked,success}
 }))
 const items=Array.from(news.values()).sort((a,b)=>b.published-a.published).slice(0,3500)
 const snapshot={items,checks,busy:false}
 if(items.length)await db.setJSON('latest',snapshot)
 return snapshot
}
