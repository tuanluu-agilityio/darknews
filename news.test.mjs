import test from 'node:test'
import assert from 'node:assert/strict'
import {parse,classify} from './news.mjs'
const feed=['Báo','https://example.org',1]
const now=Date.parse('2026-12-15T16:00:00Z')
function xml(link,date='12/15/2026 5:16:00 PM'){
 return `<rss><channel><item><title>Ukraine</title><description><![CDATA[<img src="x"><b>Tin mới</b>]]></description><pubDate>${date}</pubDate><link>${link}</link></item></channel></rss>`
}
test('RSS tiếng Việt và giờ Việt Nam',()=>{
 const [item]=parse(xml('https://example.org'),feed,now)
 assert.equal(item.published,Date.parse('2026-12-15T10:16:00Z'))
 assert.equal(item.intro,'Tin mới')
 assert.equal(item.war,1)
})
test('Từ chối liên kết và ngày không hợp lệ',()=>{
 assert.deepEqual(parse(xml('javascript:alert(1)'),feed,now),[])
 for(const date of ['no date','2025-10-01','2027-01-01'])assert.deepEqual(parse(xml('https://example.org',date),feed,now),[])
})
test('Chủ đề',()=>{
 assert.equal(classify('Trợ lý AI',2).topic,4)
 assert.equal(classify('Mã độc',2).topic,3)
 assert.equal(classify('Ai đang xem?',2).topic,2)
})
test('Phân loại tin quốc tế',()=>{
 for(const s of ['Ukraine','Україна','Украина','乌克兰','烏克蘭'])assert.equal(classify(s,1).war,1)
 assert.equal(classify('Artificial intelligence',2).topic,4)
 assert.equal(classify('Cybersecurity',2).topic,3)
})
test('Thumbnail RSS và ảnh dự phòng',()=>{
 const link='https://example.org/a'
 const get=s=>parse(s,feed,now)[0].image
 assert.equal(get(xml(link)),'https://example.org/x')
 assert.equal(get(xml(link).replace('<item>','<item><media:thumbnail url="https://cdn.example.org/a.jpg?a=1&amp;b=2"/>')),'https://cdn.example.org/a.jpg?a=1&b=2')
 assert.equal(get(xml(link).replace('src="x"','src="javascript:bad"')),null)
})
