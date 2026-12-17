const topics=['Tổng quan','Thế giới','Công nghệ','Bảo mật','AI']
const colors=['#55e2bc','#ffb568','#64b4ff','#54e3bd','#be99ff']
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20q9-10 0-20','M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3','M12 2L3 6v5q0 7 9 11q9-4 9-11V6zM8 12l3 3 5-6','M10 3Q9 11 2 12q7 1 8 9q1-8 8-9q-7-1-8-9M19 2v6m-3-3h6','M5 3h14v18l-7-5-7 5z','M4 12h16m-6-6 6 6-6 6','M2 18l7-7 4 4 9-10m-7 0h7v7']
function icon(i,s=18,fill=false){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="${fill?'currentColor':'none'}"><path d="${paths[i]}"/></svg>`}
const rep=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('')
function cover(){
let seed=13,r=()=>((seed=seed*16807%2147483647)/2147483647)
return `<svg class="cover" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="gl"><stop stop-color="#08737c"/><stop offset="1" stop-color="#081323"/></radialGradient><filter id="blur" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="640" height="300" fill="url(#gl)"/>${rep(240,()=>'<circle fill="#84faff" opacity="'+r()+'" cx="'+r()*640+'" cy="'+r()*300+'" r="'+r()*1.3+'"/>')}${rep(155,k=>{let x=245+r()*245,y=40+r()*250,c=['#65f9ff','#46adff','#5fffd2','#4a67ff'][k%4],d='M690 '+(r()*190-40)+' C490 '+(r()*50+140)+' '+(x+100)+' '+(y-90)+' '+x+' '+y;return '<path d="'+d+'" fill="none" stroke="'+c+'" opacity="'+(.16+r()*.63)+'" stroke-width="'+(r()*1.6+.3)+'"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="'+c+'" filter="url(#blur)"/><circle cx="'+x+'" cy="'+y+'" r="'+(r()*2+.6)+'" fill="white"/>'})}</svg>`}
function thumb(t){return `<svg class="thumb" viewBox="-60 -55 120 110" preserveAspectRatio="xMidYMid slice" style="color:${colors[t]};background:${['','#35241f','#112443','#08302e','#211738'][t]}"><g fill="none" stroke="currentColor">${t===4?rep(42,k=>'<ellipse rx="46" ry="19" transform="rotate('+k*4.3+') skewX('+Math.sin(k/6)*35+')" opacity=".72"/>'):t===1?rep(16,k=>'<ellipse rx="'+(45-k*2.9)+'" ry="45" transform="rotate(30)" opacity=".62"/>'):rep(18,k=>'<path opacity=".34" d="M-60 '+(k*7-55)+'h27l17 17h80"/>')+(t===3?'<path d="M0-34L-29-23V-4Q-29 21 0 35Q29 21 29-4V-23Z" fill="#0b423f" stroke-width="3"/><path d="M-13 0l9 10 17-21" stroke-width="5"/>':'<rect x="-29" y="-29" width="58" height="58" fill="#123565" stroke-width="4"/>')}</g></svg>`}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')

const el=id=>document.getElementById(id)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const time=t=>new Date(t).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})
const sides=['Tất cả','Ukraine','Nga','Mỹ','Châu Âu','NATO','Trung Quốc']
const names=[/ukrain|kiev|kyiv|zelensk|укра[їи]н|зеленсь?к|乌克兰|烏克蘭/i,/(^|\s)nga\b|moskva|putin|kremlin|russia|moscow|росс|росі|путин|путін|俄罗斯|俄羅斯/i,/\bMỹ(?!\p{L})|washington|trump|nhà trắng|united states|\bU\.?S\b|white house|сша|трамп|美国|美國/iu,/châu âu|\bEU\b|brussels|berlin|paris|europe|европ|європ|欧洲|歐洲/i,/nato|нато|北约|北約/i,/trung quốc|bắc kinh|tập cận bình|china|chinese|beijing|китай|китаю|中国|中國/i]
let mode='all'
try{mode=localStorage.darknewsMode||'all'}catch{}
for(const button of document.querySelectorAll('[data-mode]')){
 button.onclick=()=>{
  mode=button.dataset.mode
  try{localStorage.darknewsMode=mode}catch{}
  limit=20;voiceLimit=6;render()
 }
}
function accepts(a){
 return mode==='all'||(mode==='vi')===((a.lang||'VI')==='VI')
}
const badge=a=>'<span class="lang">'+esc(a.lang||'VI')+'</span>'
const routes=['','the-gioi','cong-nghe','bao-mat','ai','da-luu','nga-ukraine']
let page=0,items=[],groups=[],checks=[],saved={},limit=20,sort=0,kind=0,side=0,voiceLimit=6,busy=false
try{saved=JSON.parse(localStorage.darknewsSaved||'{}')}catch{}
function navigate(i){
 location.hash=routes[i]
 route()
}
function route(){
 page=Math.max(0,routes.indexOf(location.hash.slice(1)))
 el('query').value=''
 limit=20;side=kind=sort=0;voiceLimit=6
 render();scrollTo(0,0)
}
window.onhashchange=route
function menu(){
 el('tabs').innerHTML=[0,5,1,2,3,4,6].map(i=>`${i===1?'<hr><small>CHỦ ĐỀ</small>':i===6?'<hr><small>CHUYÊN ĐỀ</small>':i===0?'<small>KHÔNG GIAN</small>':''}<button class="${page===i?'on':''}" id="tab${i}" onclick="navigate(${i})"><span style="color:${colors[i]||'inherit'}">${i===6?'◉':icon(i)}</span>${topics[i]|| (i===5?'Đã lưu':'Nga – Ukraine')}<b>${i===5?Object.values(saved).filter(v=>accepts(v[0])).length:i===6||!i?'':items.filter(x=>accepts(x)&&x.topic===i).length}</b></button>`).join('')
 el('tabs').scrollLeft=Math.max(0,el('tab'+page).offsetLeft-14)
}
function cluster(rows){
 const list=[]
 for(const a of rows){
  const words=new Set(a.title.toLowerCase().match(/[\p{L}\d]+/gu)||[])
  const g=list.find(b=>{
   if(b.main.lang!==a.lang||b.main.topic!==a.topic||Math.abs(b.main.published-a.published)>86400000)return false
   if(a.title===b.main.title)return true
   if(words.size<7||b.words.size<7)return false
   let n=0
   for(const w of words)if(b.words.has(w))n++
   return 2*n/(words.size+b.words.size)>=.76
  })
  if(g){g.rows.push(a);g.sources.add(a.source)}
  else list.push({main:a,rows:[a],sources:new Set([a.source]),words})
 }
 return list
}
function mark(i){
 const active=!!saved[groups[i].main.url]
 return `<button class="save ${active?'on':''}" aria-label="${active?'Bỏ lưu':'Lưu tin'}" onclick="toggle(${i})">${icon(5,20,active)}</button>`
}
function toggle(i){
 const g=groups[i],d=el('reader')
 if(saved[g.main.url])delete saved[g.main.url]
 else saved[g.main.url]=g.rows
 try{localStorage.darknewsSaved=JSON.stringify(saved)}catch{alert('Trình duyệt không lưu được dữ liệu.')}
 if(d.open)d.close()
 render()
}
const sourceLink=a=>`<a target="_blank" rel="noopener noreferrer" href="${esc(a.url)}">${esc(a.source)} ↗</a>`
function meta(i){
 const g=groups[i],a=g.main
 return `${badge(a)}<button onclick="read(${i})">${esc(a.source)}${g.sources.size>1?' + '+(g.sources.size-1)+' báo':''}</button><time>${time(a.published)}</time>`
}
function show(html){
 const d=el('reader')
 d.innerHTML='<div class="bar"><b>Darknews</b><button onclick="el(\'reader\').close()">Đóng ×</button></div>'+html
 d.showModal();d.scrollTop=0
}
function read(i){
 const g=groups[i]
 show(`<div class="bar"><h2>${esc(g.main.title)}</h2>${mark(i)}</div>${g.rows.length>1?'<p>Bài có tiêu đề tương tự. Các báo có thể dẫn lại cùng một nguồn.</p>':''}${g.rows.map(a=>`<hr><div class="bar">${badge(a)} ${sourceLink(a)}<small>${time(a.published)}</small></div>${a===g.main?'':'<b>'+esc(a.title)+'</b>'}<p>${esc(a.intro||'Đọc bài đầy đủ tại nguồn.')}</p><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Mở bài gốc ↗</a>`).join('')}`)
}
function photo(i,big=false){
 const a=groups[i].main
 const image=a.image?.startsWith('https://')?`<img src="${esc(a.image)}" alt="" referrerpolicy="no-referrer" loading="${big?'eager':'lazy'}" decoding="async" onerror="this.remove()">`:''
 if(big)return cover()+(image?'<div class="cover mainPhoto">'+image+'</div>':'')
 return `<button class="picture" aria-label="Đọc bài" onclick="read(${i})">${thumb(a.topic)}${image}</button>`
}
function card(i,big=false){
 const a=groups[i].main,t=a.topic
 return `<article class="${big?'hero':'row'}">${photo(i,big)}<section><div class="tag" style="color:${colors[t]}">${big?'<span class="flag">TIÊU ĐIỂM</span>':icon(t,15)} ${topics[t]}</div><h3><button class="title" onclick="read(${i})">${esc(a.title)}</button></h3><p>${esc(a.intro)}</p><div class="meta">${big?'<button class="primary" onclick="read('+i+')">Đọc nhanh '+icon(6,16)+'</button>':''}${meta(i)}</div></section>${mark(i)}</article>`
}
function more(n){return n>limit?'<button class="more" onclick="limit+=20;render()">Xem thêm ↓</button>':''}
const expandedBriefs=new Set()
const briefDate=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'})
const briefClock=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit'})
function toggleBrief(topic,open){
 for(const t of topic?[topic]:[1,2,3,4]){
  if(open)expandedBriefs.add(t)
  else expandedBriefs.delete(t)
 }
 render()
}
function dailyBrief(){
 const previewCount=7
 const stories=groups.map(g=>g.main).filter(a=>/^https?:\/\//i.test(a.url)&&Number.isFinite(a.published)).sort((a,b)=>b.published-a.published)
 if(!stories.length)return ''
 const date=briefDate.format(stories[0].published)
 const today=stories.filter(a=>briefDate.format(a.published)===date)
 const ids=page?[page]:[1,2,3,4]
 const sections=ids.map(t=>[t,today.filter(a=>a.topic===t)]).filter(([,rows])=>rows.length)
 const long=sections.filter(([,rows])=>rows.length>previewCount)
 const full=long.every(([t])=>expandedBriefs.has(t))
 function link(a){
  return `<a class="brief" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><time>${briefClock.format(a.published)}</time><span>${esc(a.title)} <small>${esc(a.source)} ↗</small></span></a>`
 }
 function section([t,rows]){
  const open=expandedBriefs.has(t)
  return `<section class="group" style="--tone:${colors[t]}"><h2>${icon(t,21)}${topics[t]}<span>${rows.length} tin</span></h2>
   ${rows.slice(0,open?rows.length:previewCount).map(link).join('')}
   ${rows.length>previewCount?`<button aria-expanded="${open}" onclick="toggleBrief(${t},${!open})">${open?'Thu gọn ↑':'Xem thêm '+(rows.length-previewCount)+' tin ↓'}</button>`:''}</section>`
 }
 return `<div class="board"><div class="headline"><div><div class="eyebrow">TIÊU ĐIỂM · ${date}</div><h2>Tin vắn trong ngày</h2></div>
 ${long.length&&!page?`<button aria-expanded="${full}" onclick="toggleBrief(0,${!full})">${full?'Thu gọn':'Xem hết '+today.length+' tin'}</button>`:''}</div>
 <div class="grid${sections.length===1?' single':''}">${sections.map(section).join('')}</div><div class="note">Giờ Việt Nam · Chọn tin để mở bài gốc ↗</div></div>`
}
function home(){
 const top=page<5&&!el('query').value&&!sort&&groups.length
 const start=0
 const counts={}
 for(const g of groups)for(const s of g.sources)counts[s]=(counts[s]||0)+1
 const picks=top?[]:[1,2,3,4].map(t=>groups.findIndex((g,i)=>i>=start&&g.main.topic===t)).filter(i=>i>=0)
 return `<div class="bar"><h1>${topics[page]||'Đã lưu'}</h1><button class="tag" onclick="navigate(6)">Nga – Ukraine ↗</button></div>
 ${top?dailyBrief():'<br>'}<div class="columns"><section><div class="bar"><h2>Dòng tin</h2><select id="sort" aria-label="Sắp xếp" onchange="sort=this.selectedIndex;render()"><option>Mới nhất</option><option ${sort?'selected':''}>Nhiều báo nhất</option></select></div>
 ${groups.slice(start,limit).map((_,i)=>card(i+start)).join('')||(!groups.length?empty():'')}${more(groups.length)}</section>
 <div class="rail">${picks.length?`<div class="panel"><h2>Điểm tin theo chủ đề</h2>${picks.map(i=>`<div class="trend">${photo(i)}<button class="title" onclick="read(${i})">${esc(groups[i].main.title)}</button></div>`).join('')}</div>`:''}
 <div class="panel"><h2>Nguồn trong dòng tin</h2>${Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<div class="source">${esc(s)}<b>${n}</b></div>`).join('')}<button class="more" onclick="health()">Trạng thái RSS ↗</button></div></div></div>`
}
function filters(labels,n,key){
 return '<div class="filters">'+labels.map((s,i)=>`<button class="${n===i?'on':''}" onclick="${key}=${i};voiceLimit=6;render()">${s}</button>`).join('')+'</div>'
}
function war(){
 const ids=groups.map((g,i)=>i)
 const timeline=ids.filter(i=>{
  const a=groups[i].main,s=a.title+' '+a.intro
  return !kind||(kind===1?/dân thường|dân sự|sơ tán|nhân đạo|bệnh viện|tù binh|tị nạn|civilian|refugee|humanitarian|prisoner|цивільн|гражданск|平民|难民|難民/i.test(s):kind===2?/đàm phán|đối thoại|ngoại giao|hòa bình|hoà bình|thỏa thuận|hội đàm|diploma|talks|peace|negotiat|переговор|мирн|外交|和平|谈判|談判/i.test(s):groups[i].sources.size>1)
 })
 const excerpts=new Map()
 const voices=ids.filter(i=>{
  const a=groups[i].main,s=a.title+' '+a.intro
  const cue=/cho biết|tuyên bố|phát biểu|lên tiếng|kêu gọi|nhấn mạnh|khẳng định|phát ngôn|thông báo|cảnh báo|cho rằng|bác bỏ|nói|đề nghị|\b(said|says|warned|urged|announced|told|denied|called for)\b|заяв|сказа|повідом|сообщ|表示|指出|呼吁|呼籲|宣布|称|稱/i
  const line=[a.intro,a.title].flatMap(v=>v.split(/(?<=[.!?])\s+/)).find(v=>cue.test(v)&&(!side||names[side-1].test(v)))
  if(line)excerpts.set(i,line)
  return !!line
 })
 return `<div class="bar"><h1>Nga – Ukraine</h1><button class="primary" onclick="el('voices').scrollIntoView()">Phát biểu ↓</button></div>
 <div class="notice">Theo giờ đăng của báo (GMT+7) · Tự động lọc từ RSS. Nhiều báo đăng không đồng nghĩa với xác nhận độc lập.</div>
 <div class="columns"><div class="panel"><h2>Diễn biến mới nhất</h2>${filters(['Tất cả','Dân sự','Ngoại giao','Nhiều báo'],kind,'kind')}
 ${timeline.slice(0,limit).map(i=>{const a=groups[i].main;return `<article class="event">${photo(i)}<div class="meta">${meta(i)}${mark(i)}</div><h3><button class="title" onclick="read(${i})">${esc(a.title)}</button></h3><p>${esc(a.intro)}</p><button class="read" style="color:#79b6ff" onclick="read(${i})">${groups[i].sources.size>1?'So sánh bài liên quan':'Xem nguồn'} ↗</button></article>`}).join('')||empty()}${more(timeline.length)}</div>
 <div class="rail"><section class="panel" id="voices"><h2>Phát biểu qua báo chí</h2><span class="muted">Lọc bài có dấu hiệu dẫn lời và nhắc đến bên đã chọn. Bên được nhắc đến có thể khác người phát biểu.</span>${filters(sides,side,'side')}
 ${voices.slice(0,voiceLimit).map(i=>`<article class="voice">${photo(i)}<div class="meta">${meta(i)}</div><button class="title" onclick="read(${i})"><b>${esc(groups[i].main.title)}</b></button><p>${esc(excerpts.get(i))}</p></article>`).join('')||empty()}${voices.length>voiceLimit?'<button class="more" onclick="voiceLimit+=6;render()">Thêm phát biểu ↓</button>':''}</section></div></div>`
}
function empty(){return '<p>'+(busy&&!items.length?'Đang đồng bộ RSS…':!items.length?'Chưa tải được RSS. Kiểm tra trạng thái nguồn.':page===5?'Chưa có tin đã lưu phù hợp.':'Không có bài phù hợp.')+'</p>'}
function health(){
 show('<h2>Trạng thái RSS</h2><p>Máy chủ kiểm tra mỗi 5 phút khi chạy trực tuyến. Hiển thị lần đọc thành công gần nhất theo giờ Việt Nam. Tin được giữ 14 ngày.</p>'+checks.map(c=>`<details><summary>${esc(c.source)} · ${c.total?c.total+' bài':'Không tải được tin mới'} · ${c.success?time(c.success):'Chưa có'}</summary><p>${esc(c.url)}</p></details>`).join(''))
}
function render(){
 if(el('reader').open)return
 menu()
 const q=fold(el('query').value.trim())
 const rows=page===5?Object.values(saved).map(a=>a[0]).sort((a,b)=>b.published-a.published):items
 document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===mode))
 const filtered=rows.filter(a=>accepts(a)&&(!page||page===5||(page===6?a.war:a.topic===page))&&(!q||fold(a.title+' '+a.intro+' '+a.source).includes(q)))
 groups=page===5?filtered.map(a=>({main:a,rows:saved[a.url],sources:new Set(saved[a.url].map(x=>x.source))})):cluster(filtered)
 if(sort)groups.sort((a,b)=>b.sources.size-a.sources.size)
 el('view').className=page===6?'wrap war':'wrap'
 el('view').innerHTML=page===6?war():home()
}
el('date').outerHTML='<button id="date" onclick="health()">Đang tải</button>'
el('query').oninput=()=>{limit=20;render()}
document.onkeydown=e=>{if(e.key==='/'&&document.activeElement!==el('query')&&!el('reader').open){e.preventDefault();el('query').focus()}}
async function update(){
 try{
  const res=await fetch('/api/news',{signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw Error()
  const payload=await res.json()
  const changed=JSON.stringify(payload.checks)!==JSON.stringify(checks)||busy!==payload.busy||!items.length
  ;({items,checks,busy}=payload)
  const last=Math.max(0,...checks.map(c=>c.success))
  el('date').textContent=busy?'Đang cập nhật…':last?(Date.now()-last>600000?'Bản lưu ':'RSS · ')+time(last):'RSS lỗi'
  if(changed)render()
 }catch(e){console.error(e);el('date').textContent='Mất kết nối';if(!items.length)el('view').textContent='Không kết nối được máy chủ. Đang thử lại…'}
 setTimeout(update,busy?4000:60000)
}
route()
update()



