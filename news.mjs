import {XMLParser} from 'fast-xml-parser'
import {convert} from 'html-to-text'
const parser=new XMLParser({ignoreAttributes:false,parseTagValue:false,processEntities:false})
function value(x){return String(x?.['#text']??(typeof x==='string'?x:''))}
function thumbnail(item,base){
 const candidates=[]
 for(const group of [item,...[item['media:group']].flat().filter(Boolean)]){
  for(const key of ['media:thumbnail','media:content','enclosure','image']){
   for(const node of [group[key]].flat().filter(Boolean)){
    const type=node['@_type']||node['@_medium']||''
    if(type&&!type.startsWith('image'))continue
    candidates.push(node['@_url']||node.url||value(node))
   }
  }
 }
 for(const field of [item.description,item['content:encoded']]){
  const html=value(field).replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"')
  for(const m of html.matchAll(/<img\b[^>]*?\s(?:data-)?src\s*=\s*["']([^"']+)["']/gi))candidates.push(m[1])
 }
 for(const raw of candidates){
  if(typeof raw!=='string'||!raw.trim())continue
  try{
   const u=new URL(raw.replaceAll('&amp;','&'),base)
   if(u.protocol==='http:')u.protocol='https:'
   if(u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<1800&& !/\.(mp[34]|wav|webm|pdf)$/i.test(u.pathname))return u.href
  }catch{}
 }
 return null
}
const clean=x=>convert(value(x).replace(/&lt;\/?[a-z][^&]*?&gt;/gi," "),{wordwrap:false,selectors:[{selector:'img',format:'skip'},{selector:'a',options:{ignoreHref:true}}]}).replace(/\s+/g,' ').trim()
export function classify(text,base){
 const war=/ukrain|ucraina|kyiv|kiev|zelensk|donbass|donbas|kharkiv|kherson|zaporizh|укра[їи]н|київ|киев|зеленсь?к|донбас|херсон|乌克兰|烏克蘭|基辅|基輔|俄乌|俄烏/i.test(text)
 const security=/bảo mật|an ninh mạng|an toàn thông tin|mã độc|lỗ hổng|tấn công mạng|tin tặc|hacker|rò rỉ dữ liệu|lừa đảo trực tuyến|phishing|ransomware|cybersecurity|malware|data breach|cyberattack|кибербезопас|кібербезпек|网络安全|網路安全/i.test(text)
 const ai=/\b(AI|ChatGPT|OpenAI|Gemini|Claude|DeepSeek|LLM)\b|trí tuệ nhân tạo|mô hình ngôn ngữ|[Aa]rtificial [Ii]ntelligence|[Гг]енеративн|штучн\S* інтелект|искусственн\S* интеллект|人工智能|人工智慧/.test(text)
 return {war:+war,topic:war?1:security?3:ai?4:base}
}
export function parse(xml,[source,url,base],now=Date.now()){
 if(/<!DOCTYPE/i.test(xml))throw Error('DOCTYPE')
 const raw=parser.parse(xml)?.rss?.channel?.item||[]
 const items=[]
 for(const item of [raw].flat()){
  let link
  try{link=new URL(clean(item.link))}catch{continue}
  if(!['http:','https:'].includes(link.protocol))continue
  const title=clean(item.title),intro=clean(clean(item.description)).slice(0,650)
  const stamp=value(item.pubDate).replace(/\s+/g,' ').trim()
  const published=Date.parse(stamp+(/(AM|PM)$/i.test(stamp)?' GMT+0700':''))
  if(!title||!Number.isFinite(published)||published>now+60000||published<now-14*86400000)continue
  items.push({image:thumbnail(item,link),source,url:link.href,title,intro,published,...classify(title+' '+intro,base)})
 }
 return items
}



