function read(i){
 const a=groups[i].main
 show(`<div class="bar"><h2>${esc(a.title)}</h2>${mark(i)}</div><p>${esc(a.intro)}</p><div class="meta">${badge(a)} ${a.source} · ${time(a.published)}</div><p>Đây là nội dung minh họa để duyệt giao diện.</p>`)
}
function health(){show('<h2>Điểm Tin · HUD 01</h2><p>Bản thử nghiệm ngoại tuyến. Dữ liệu giả lập, không kết nối RSS.</p>')}
function stats(){
 const n=groups.length
 return `<div class="panel stats"><h2>Phân bố tin</h2><div class="statbody"><div class="donut"><b>${n}</b><small>BÀI VIẾT</small></div><div class="legend">${[1,2,3,4].map(t=>`<button onclick="navigate(${t})"><i style="background:${colors[t]}"></i>${topics[t]}<b>${groups.filter(g=>g.main.topic===t).length}</b></button>`).join('')}</div></div></div>`
}
const demo=[
[2,'Mạng vệ tinh thế hệ mới mở rộng kết nối toàn cầu','Các trạm mặt đất bắt đầu thử nghiệm đường truyền tốc độ cao, đưa Internet tới vùng núi và các đảo xa.'],
[4,'Trợ lý AI có thể phiên dịch trực tiếp trên điện thoại','Mô hình nhỏ hoạt động ngay trên thiết bị, hỗ trợ hội thoại hai chiều khi không có kết nối mạng.'],
[3,'Khóa truy cập dần thay thế mật khẩu truyền thống','Các nền tảng lớn đang đưa tính năng đăng nhập bằng sinh trắc học đến nhiều người dùng hơn.'],
[1,'Nga và Ukraine tiếp tục đối thoại về viện trợ nhân đạo','Ukraine cho biết cuộc họp tập trung vào việc hỗ trợ người dân và khôi phục dịch vụ thiết yếu.'],
[2,'Thử nghiệm pin thể rắn trên xe buýt đô thị','Các nhà nghiên cứu theo dõi độ bền của pin qua nhiều chu kỳ sạc nhanh.'],
[1,'Các thành phố ven biển cùng lập quỹ chống ngập','Nguồn vốn ưu tiên hệ thống thoát nước và phục hồi rừng ngập mặn.'],
[1,'Châu Âu đề xuất hỗ trợ các bệnh viện Ukraine','EU cho biết kế hoạch tập trung vào thiết bị y tế và nguồn điện dự phòng.'],
[4,'Thư viện mở kho dữ liệu tiếng Việt','Các văn bản được phân loại theo thể loại và vùng miền.'],
[3,'New privacy controls arrive in mobile browsers','A single dashboard shows which sites have recently accessed the microphone.','EN'],
[1,'UN calls for expanded aid to Ukraine','The UN said humanitarian teams need better access to local communities.','EN'],
[2,'First coastal stations test satellite broadband','Engineers measure coverage on the island network.','EN'],
[4,'Smaller AI models learn regional accents','Researchers evaluate speech recognition across several languages.','EN']]
items=demo.map(([topic,title,intro,lang='VI'],i)=>({topic,title,intro,lang,war:/Ukraine/.test(title),published:Date.now()-(i*13+3)*60000,source:['Khoa học','Tạp chí AI','An toàn số','Quốc tế'][i%4],url:'demo-'+i}))
mode='all'
el('date').textContent='●   PROTOTYPE  /  TIN MẪU'
const tick=()=>el('clock').textContent=new Date().toLocaleTimeString('vi-VN',{hour12:false,timeZone:'Asia/Ho_Chi_Minh'})
tick();setInterval(tick,1000)
route()
