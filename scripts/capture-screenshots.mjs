import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
const root=process.cwd(),output=path.join(root,"screenshots"),port=4173;
const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".json":"application/json",".svg":"image/svg+xml",".png":"image/png"};
await fs.mkdir(output,{recursive:true});
for(const entry of await fs.readdir(output)){if(entry.toLowerCase().endsWith(".png"))await fs.unlink(path.join(output,entry))}
const server=http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname),target=path.resolve(root,"."+pathname);if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403).end("Forbidden");return}const stat=await fs.stat(target),file=stat.isDirectory()?path.join(target,"index.html"):target,body=await fs.readFile(file);res.writeHead(200,{"content-type":mime[path.extname(file)]||"application/octet-stream","cache-control":"no-store"});res.end(body)}catch{res.writeHead(404).end("Not found")}});
await new Promise(resolve=>server.listen(port,"127.0.0.1",resolve));
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]}),page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1});
page.setDefaultTimeout(15000);
const captures=[],failures=[];
async function snap(name,title){await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(450);const file=name+".png";await page.screenshot({path:path.join(output,file),fullPage:true,animations:"disabled"});captures.push({file,title});console.log("Captured "+file)}
async function openView(view){await page.locator('[data-view="'+view+'"]').first().click();await page.waitForTimeout(600)}
try{
 await page.goto("http://127.0.0.1:"+port+"/index.html",{waitUntil:"domcontentloaded"});await page.waitForSelector(".sidebar");await page.waitForTimeout(1600);
 await openView("learn");await snap("01-learning-path","Öğrenme yolu");
 await openView("dashboard");await snap("02-project-dashboard","Projelerim");
 await openView("playground");await snap("03-code-laboratory","Kod laboratuvarı");
 const runtimeToggle=page.locator("#runtime-console-toggle");if(await runtimeToggle.count()){await runtimeToggle.click();await page.waitForTimeout(300);await snap("06-runtime-console-empty","Runtime Console");const jsTab=page.locator('[data-editor-tab="js"]');if(await jsTab.count())await jsTab.click();await page.waitForFunction(()=>{const el=document.querySelector("#js-editor");return !!el&&!el.classList.contains("hidden")},{timeout:10000}).catch(()=>{});const jsEditor=page.locator("#js-editor");if(await jsEditor.count()){await jsEditor.fill('console.log("Merhaba HTML Notes");\nconsole.warn("Örnek uyarı");\nconsole.error("Örnek hata");\nlet score = 10;\nscore = 15;\nconst playerName = "HTML Notes";\nlet completed = false;\ncompleted = true;');const runButton=page.locator("#run-code").first();if(await runButton.count())await runButton.click();await page.waitForTimeout(1200);await snap("07-runtime-console-output","Runtime Console — gerçek çıktı");const inspector=page.locator("#variable-inspector-toggle");if(await inspector.count()){await inspector.click();await page.waitForTimeout(1200);await snap("08-javascript-variable-inspector","JavaScript Variable Inspector — canlı değerler")}}}
 const debuggerToggle=page.locator("#debugger-toggle");if(await debuggerToggle.count()){await debuggerToggle.click();await page.waitForTimeout(350);await snap("04-javascript-line-debugger","JavaScript satır izleyici");const start=page.locator("#debugger-start");if(await start.count())await start.click();const step=page.locator("#debugger-step");if(await step.count()){await step.click();await step.click();await snap("05-javascript-debugger-stepping","JavaScript adım adım izleme")}}
 const run=page.locator("#run-code").first();if(await run.count())await run.click();
 const browserTest=page.locator("#browser-test").first();if(await browserTest.count()){await browserTest.click();await page.waitForTimeout(800);await snap("09-browser-test-report","Tarayıcı test raporu")}
 const analyze=page.locator("#studio-analyze").first();if(await analyze.count()){await analyze.click();await page.waitForTimeout(450);await snap("10-code-quality-analysis","Kod kalite analizi")}
 const test=page.locator("#studio-test").first();if(await test.count()){await test.click();await page.waitForTimeout(600);await snap("11-testing-center","Testing Center")}
 const toggle=page.locator("#monaco-main-toggle");if(await toggle.count()){await toggle.click();try{await page.waitForSelector("#monaco-main-editor .monaco-editor",{timeout:45000});await page.waitForTimeout(1400);await snap("12-monaco-code-editor","Monaco gelişmiş kod editörü");const problems=page.locator("#problems-toggle");if(await problems.count()){await problems.click();await snap("13-monaco-problems","Problems paneli")}}catch(error){failures.push("Monaco loading: "+error.message);await snap("07-monaco-load-status","Monaco yükleme durumu")}const pressed=await toggle.getAttribute("aria-pressed");if(pressed==="true")await toggle.click()}
 await openView("quiz");await snap("14-knowledge-check","Bilgi kontrolü");
 await openView("arcade");await snap("16-html-arcade-match","HTML Arcade — eşleştirme");
 for(const game of ["bug","boss"]){const tab=page.locator('[data-game="'+game+'"]');if(await tab.count()){await tab.click();await snap("15-html-arcade-"+game,game==="bug"?"HTML Arcade — hata avcısı":"HTML Arcade — boss sınavı")}}
 await openView("reference");await snap("17-html-encyclopedia","HTML Ansiklopedisi");
 await openView("builder");await snap("18-website-builder","Website Builder");
 const cards=captures.map(item=>'<article class="card"><a href="'+item.file+'"><img loading="lazy" src="'+item.file+'" alt="'+item.title+'"><h2>'+item.title+'</h2></a></article>').join("");
 const gallery='<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HTML Notes — Modül Ekran Görüntüleri</title><style>body{margin:0;padding:32px;background:#0b1020;color:#e8eef9;font:15px system-ui,sans-serif}h1{margin:0 0 8px}p{color:#9aa9c1}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;margin-top:28px}.card{overflow:hidden;border:1px solid #27344b;border-radius:12px;background:#111a2b}.card img{display:block;width:100%;height:auto}.card h2{font-size:15px;padding:0 14px 14px;margin:12px 0 0}.card a{color:inherit;text-decoration:none}.top a{color:#b4a7ff}</style></head><body><h1>HTML Notes — Modül Ekran Görüntüleri</h1><p>Bu görseller GitHub Actions tarafından gerçek Chromium tarayıcısında uygulamanın kendisinden otomatik olarak alınmıştır.</p><p class="top"><a href="../index.html">← HTML Notes ana sayfasına dön</a></p><main class="grid">'+cards+'</main></body></html>';
 await fs.writeFile(path.join(output,"index.html"),gallery,"utf8");
 await fs.writeFile(path.join(output,"capture-report.json"),JSON.stringify({capturedAt:new Date().toISOString(),viewport:{width:1600,height:1000},captures,failures},null,2),"utf8");
 await fs.writeFile(path.join(output,"README.md"),"# HTML Notes — Module Screenshots\n\nScreenshots are captured from the real application in Chromium by the GitHub Actions workflow.\n\nOpen index.html for the visual gallery. Images are regenerated when app HTML, lesson pages or assets change.\n","utf8");
 console.log("Captured "+captures.length+" screens.");if(captures.length<10)throw new Error("Screenshot coverage incomplete: "+captures.length);if(failures.length)console.warn(failures.join("\n"));
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
