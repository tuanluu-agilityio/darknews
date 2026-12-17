const {chromium}=require('D:/2026 - Tuan/danang-vite/node_modules/playwright-core');
const db=new(require('node:sqlite').DatabaseSync)('news.sqlite',{readOnly:true})
const items=db.prepare("select * from news where date(published/1000,'unixepoch','+7 hours')='2026-12-15' order by published desc").all()
;(async()=>{let b=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe'});try{
let p=await b.newPage();p.on('pageerror',console.error);p.setDefaultTimeout(3000)
await p.route('**/*',r=>{let u=new URL(r.request().url());return u.pathname==='/api/news'?r.fulfill({json:{items,checks:[],busy:false}}):r.fulfill({path:'dist'+(u.pathname==='/'?'/index.html':u.pathname)})})
await p.goto('http://localhost/')
await p.waitForSelector('.brief')
for(let width of [1440,390]){await p.setViewportSize({width,height:900});console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelectorAll('.brief').length]))}
await p.click('.headline button');console.log(await p.locator('a.brief[target=_blank]').count());await p.click('.headline button');await p.click('#tab2');console.log(await p.locator('.group').count())
}finally{await b.close()}})()
