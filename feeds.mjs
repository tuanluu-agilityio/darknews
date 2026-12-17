export const feeds=[
['VnExpress','https://vnexpress.net/rss/the-gioi.rss',1],
['VnExpress','https://vnexpress.net/rss/khoa-hoc-cong-nghe.rss',2],
['Tuổi Trẻ','https://tuoitre.vn/rss/the-gioi.rss',1],
['Tuổi Trẻ','https://tuoitre.vn/rss/cong-nghe.rss',2],
['Thanh Niên','https://thanhnien.vn/rss/the-gioi.rss',1],
['Thanh Niên','https://thanhnien.vn/rss/cong-nghe.rss',2],
['Dân trí','https://dantri.com.vn/rss/the-gioi.rss',1],
['Dân trí','https://dantri.com.vn/rss/cong-nghe.rss',2],
['VietnamNet','https://vietnamnet.vn/rss/the-gioi.rss',1],
['VOV','https://vov.vn/rss/the-gioi.rss',1],
['BBC News Tiếng Việt','https://feeds.bbci.co.uk/vietnamese/rss.xml',1]]
import {international} from './international.mjs'
feeds.push(...international)
export const languages=new Map(feeds.map(([name,,,lang])=>[name,lang||'VI']))
