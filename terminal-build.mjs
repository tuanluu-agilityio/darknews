import fs from 'node:fs'
const get=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const js=get('app.js'),demo=get('demo.js'),slice=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b))
const code=slice('const topics','function cover')+slice('function thumb','function menu')+slice('function cluster','function read')+demo.slice(0,demo.indexOf('function health'))+get('terminal.body')+demo.slice(demo.indexOf('const demo'),demo.indexOf("el('date')")).replace('[2,\'Mạng vệ tinh','[2,\'Mạng vệ tinh').replace('items=demo.map',`demo.splice(2,1)
demo.unshift([3,'Mật khẩu sắp biến mất?','Vân tay và khuôn mặt đang thay thế những chuỗi ký tự khó nhớ. Điều gì xảy ra khi chiếc điện thoại trở thành chìa khóa của mọi tài khoản?'])
;[demo[1],demo[2]]=[demo[2],demo[1]]
items=demo.map`).replace("['Khoa học','Tạp chí AI','An toàn số','Quốc tế'][i%4]","['','Quốc tế','Khoa học','An toàn số','Tạp chí AI'][topic]")+demo.slice(demo.indexOf('const tick'))
fs.writeFileSync('diemtin-terminal.html',get('terminal.head')+code.replaceAll('darknewsSaved','terminalSaved').replaceAll('darknewsMode','terminalMode').replaceAll('Darknews','Điểm Tin').replace("topics=['Tổng quan'","topics=['Trang chủ'")+'</script></html>')
