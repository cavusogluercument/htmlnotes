const lessons=[
{id:1,title:"HTML belgesinin yapısı",category:"Başlangıç",time:"8 dk",icon:"⌘",desc:"DOCTYPE, html, head ve body etiketlerini tanı. İlk HTML belgeni oluştur.",file:"001_html_belgesi.html",content:"HTML belgesi tarayıcıya sayfanın yapısını anlatır. <!DOCTYPE html> bildirimi belge türünü belirtir. <html> kök elementtir; <head> sayfa bilgilerini, <body> ise görünen içeriği taşır."},
{id:2,title:"Başlıklar ve paragraflar",category:"Başlangıç",time:"10 dk",icon:"H",desc:"h1–h6 başlıkları ve p paragraf etiketiyle içeriğini düzenle.",content:"Başlıklar h1'den h6'ya kadar önem sırasını ifade eder. Sayfada ana başlık için genellikle bir h1 kullanılır. Paragraflar p etiketiyle yazılır."},
{id:3,title:"Bağlantılar ve görseller",category:"Temel",time:"12 dk",icon:"↗",desc:"a, href, img, src ve alt özellikleriyle sayfana bağlantı ve görsel ekle.",content:"a etiketi bağlantı oluşturur; href hedef adresi belirtir. img etiketi görsel ekler. alt metni görsel yüklenemediğinde veya ekran okuyucu kullanıldığında içeriği açıklar."},
{id:4,title:"Listeler",category:"Temel",time:"9 dk",icon:"☷",desc:"Sıralı, sırasız ve açıklama listeleri oluştur.",content:"ul sırasız liste, ol sıralı liste, li ise liste öğesidir. Açıklama listelerinde dl, dt ve dd kullanılır."},
{id:5,title:"Tablolar",category:"Temel",time:"14 dk",icon:"▦",desc:"Satır, hücre, başlık ve hücre birleştirme mantığını öğren.",file:"039_html_tablo_ornekleri_7.html",content:"table tabloyu, tr satırı, th başlık hücresini, td veri hücresini belirtir. rowspan satırları, colspan sütunları birleştirir. Tabloyu yalnızca tablo verileri için kullan."},
{id:6,title:"Formlar ve kullanıcı girdileri",category:"Temel",time:"16 dk",icon:"▤",desc:"input, label, textarea, select ve button ile form tasarla.",content:"form kullanıcı girdilerini toplar. label alanın amacını açıklar ve for/id ile input'a bağlanır. type özelliği giriş türünü belirler."},
{id:7,title:"CSS ile görünüm",category:"Uygulama",time:"18 dk",icon:"◈",desc:"Renk, yazı tipi, boşluk, kenarlık ve arka plan stillerini uygula.",file:"026_html_css_ornegi_6_demo.html",content:"CSS, HTML elemanlarının görünümünü belirler. Seçici hangi elemanın etkileneceğini; özellik ve değer ise nasıl görüneceğini belirtir. CSS dosyası link etiketiyle bağlanabilir."},
{id:8,title:"Semantik HTML ve erişilebilirlik",category:"Uygulama",time:"15 dk",icon:"◎",desc:"header, nav, main, section, article ve footer ile anlamlı sayfalar kur.",content:"Semantik etiketler içeriğin rolünü açıklar. main ana içeriği, nav gezinmeyi, article bağımsız içeriği belirtir. Doğru başlık sırası ve form etiketleri erişilebilirliği artırır."}
];
const questions=[{q:"Bir HTML belgesinin görünen sayfa içeriği hangi etiket içinde bulunur?",o:["<head>","<body>","<title>","<meta>"],a:1,e:"body etiketi, tarayıcıda görüntülenen sayfa içeriğini barındırır."},{q:"Bir bağlantının hedef adresini hangi özellik belirler?",o:["src","alt","href","target"],a:2,e:"href, a etiketinin bağlantı hedefini tanımlar."},{q:"Görselin açıklayıcı alternatif metni hangi özellikle verilir?",o:["title","alt","name","description"],a:1,e:"alt metni görseli göremeyen veya yüklenemeyen kullanıcılar için anlam sağlar."},{q:"Sıralı liste oluşturmak için hangi etiket kullanılır?",o:["<ul>","<li>","<dl>","<ol>"],a:3,e:"ol numaralı/sıralı liste oluşturur; li her bir öğeyi belirtir."},{q:"Tabloda bir hücreyi birden fazla sütuna yaymak için hangisi kullanılır?",o:["rowspan","colspan","cellspan","merge"],a:1,e:"colspan sütunları, rowspan satırları birleştirir."}];
const starter='<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="UTF-8">\n  <title>İlk Sayfam</title>\n</head>\n<body>\n  <h1>Merhaba, dünya!</h1>\n  <p>İlk web sayfamı oluşturdum.</p>\n  <a href="https://developer.mozilla.org/">HTML öğrenmeye devam et</a>\n</body>\n</html>';
let filter="all",view="learn",quizIndex=0,score=0,answered=false;
const done=new Set(JSON.parse(localStorage.getItem("htmlnotes-done")||"[]"));
const $=s=>document.querySelector(s);
function baseRenderLessons(){
 const query=$("#lesson-search").value.toLocaleLowerCase("tr");
 const shown=lessons.filter(l=>(filter==="all"||l.category===filter)&&[l.title,l.desc,l.category].join(" ").toLocaleLowerCase("tr").includes(query));
 const cards=shown.map(l=>`<article class="lesson-card"><div class="lesson-top"><span class="lesson-icon">${l.icon}</span><span class="lesson-tag">${l.category}</span></div><h3>${l.title}</h3><p>${l.desc}</p><div class="lesson-bottom"><span>${l.time} · ${done.has(l.id)?'<span class="completed-mark">✓ Tamamlandı</span>':'Ders '+String(l.id).padStart(2,"0")}</span><button class="lesson-action" data-lesson="${l.id}">${done.has(l.id)?"Tekrar et":"Derse başla"} →</button></div></article>`).join("");
 $("#lesson-grid").innerHTML=cards||"<p>Aramana uygun ders bulunamadı.</p>";
 $("#stat-completed").textContent=done.size;
 $("#stat-progress").textContent="%"+Math.round(done.size/lessons.length*100);
 $("#stat-lessons").textContent=lessons.length;
}
function renderTopics(){$("#topic-nav").innerHTML=lessons.map(l=>'<button class="topic-link" data-lesson="'+l.id+'"><span class="topic-number">'+String(l.id).padStart(2,"0")+'</span>'+l.title+'</button>').join("")}
function openLesson(id){const l=lessons.find(x=>x.id===id);if(!l)return;$("#crumb-current").textContent=l.title;$("#view-learn").innerHTML='<div class="page-title"><div class="eyebrow">DERS '+String(l.id).padStart(2,"0")+' / '+l.category.toLocaleUpperCase("tr")+'</div><h1>'+l.title+'</h1><p>'+l.desc+'</p></div><div class="quiz-card"><div class="lesson-tag">'+l.time+'</div><h2>Bu derste ne öğreneceksin?</h2><p style="color:var(--muted);line-height:1.9">'+l.content.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</p><h3>Şimdi dene</h3><p style="color:var(--muted)">Kod laboratuvarında bu konuyu uygulayarak pekiştir.</p><button class="primary-button" data-open="playground">Kod laboratuvarını aç →</button> <button class="secondary-button" id="mark-done">'+(done.has(id)?"Tamamlandı ✓":"Dersi tamamla ✓")+'</button></div><button class="secondary-button" id="back-home">← Öğrenme yoluna dön</button>';$("#back-home").onclick=()=>{location.reload()};$("#mark-done").onclick=()=>{done.add(id);localStorage.setItem("htmlnotes-done",JSON.stringify([...done]));$("#mark-done").textContent="Tamamlandı ✓";renderTopics()};}
function baseShowView(name){view=name;["learn","playground","quiz"].forEach(v=>$("#view-"+v).classList.toggle("hidden",v!==name));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#crumb-current").textContent={learn:"Genel bakış",dashboard:"Projelerim",playground:"Kod laboratuvarı",quiz:"Bilgi kontrolü"}[name];if(name==="quiz")renderQuiz()}
function renderQuiz(){const q=questions[quizIndex];$("#quiz-card").innerHTML='<div class="eyebrow">SORU '+(quizIndex+1)+' / '+questions.length+'</div><div class="quiz-progress"><span style="width:'+((quizIndex)/questions.length*100)+'%"></span></div><div class="quiz-question">'+q.q+'</div>'+q.o.map((o,i)=>'<button class="quiz-option" data-option="'+i+'">'+o.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</button>').join("")+'<div class="quiz-feedback" id="quiz-feedback"></div><button class="primary-button quiz-next" id="quiz-next" disabled>'+(quizIndex===questions.length-1?"Sonuçları gör":"Sonraki soru →")+'</button>';$("#quiz-next").onclick=()=>{if(!answered)return;quizIndex++;if(quizIndex>=questions.length){$("#quiz-card").innerHTML='<div class="eyebrow">TEST TAMAMLANDI</div><h2>Harika iş çıkardın!</h2><p style="color:var(--muted)">Skorun: '+score+' / '+questions.length+'</p><button class="primary-button" id="quiz-restart">Yeniden dene</button>';$("#quiz-restart").onclick=()=>{quizIndex=0;score=0;answered=false;renderQuiz()};return}answered=false;renderQuiz()};}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-view]");if(nav)showView(nav.dataset.view);const open=e.target.closest("[data-open]");if(open)showView(open.dataset.open);const lesson=e.target.closest("[data-lesson]");if(lesson)openLesson(Number(lesson.dataset.lesson));const opt=e.target.closest("[data-option]");if(opt&&!answered){answered=true;const chosen=Number(opt.dataset.option),q=questions[quizIndex];document.querySelectorAll(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===chosen&&chosen!==q.a)b.classList.add("wrong")});if(chosen===q.a)score++;$("#quiz-feedback").textContent=(chosen===q.a?"Doğru! ":"Tekrar düşün. ")+q.e;$("#quiz-next").disabled=false}});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));renderLessons()});
$("#lesson-search").addEventListener("input",renderLessons);
$("#code-editor").value=starter;function runCode(){$("#preview").srcdoc=$("#code-editor").value;$("#preview").focus()}$("#run-code").onclick=runCode;$("#reset-code").onclick=()=>{$("#code-editor").value=starter;runCode()};$("#code-editor").addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter")runCode();if(e.key==="Tab"){e.preventDefault();const s=e.target.selectionStart;e.target.setRangeText("  ",s,e.target.selectionEnd,"end")}});$("#theme-toggle").onclick=()=>{document.body.classList.toggle("light-mode")};
/* initialization is performed after the gamification layer */

/* HTML Notes gamification layer */
const gameKey="htmlnotes-game-v1";
const gameState=JSON.parse(localStorage.getItem(gameKey)||'{"xp":0,"completed":[],"challenges":[],"badges":[]}');
gameState.completed.forEach(id=>done.add(id));
const missions={
1:{title:"İlk HTML belgen",task:"Bir HTML belgesi oluştur. html, head, title ve body etiketlerini kullan; body içine bir h1 ve bir p ekle.",starter:'<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <title>İlk sayfam</title>\n</head>\n<body>\n  <h1>Merhaba HTML</h1>\n  <p>İlk web sayfam.</p>\n</body>\n</html>',checks:[["<html","html kök etiketi"],["<head","head etiketi"],["<title","title etiketi"],["<body","body etiketi"],["<h1","h1 başlığı"],["<p","p paragrafı"]]},
2:{title:"Başlık hiyerarşisi",task:"Bir h1 ana başlığı, bir h2 alt başlığı ve iki p paragrafı oluştur.",starter:'<h1>Benim Web Sitem</h1>\n<h2>Hakkımda</h2>\n<p>İlk paragrafım.</p>\n<p>İkinci paragrafım.</p>',checks:[["<h1","h1 ana başlığı"],["<h2","h2 alt başlığı"],["<p","paragraf etiketi"],["</p>","kapanış etiketi"]]},
3:{title:"Bağlantı ve görsel",task:"Bir web sitesine href kullanan bağlantı ve alt açıklaması olan bir img etiketi ekle.",starter:'<a href="https://example.com">Örnek site</a>\n<img src="photo.jpg" alt="Dağ manzarası">',checks:[["<a","a bağlantısı"],["href=","href hedefi"],["<img","img görseli"],["src=","src dosya yolu"],["alt=","alt açıklaması"]]},
4:{title:"Alışveriş listesi",task:"En az üç li öğesi içeren bir ul listesi oluştur.",starter:'<ul>\n  <li>Ekmek</li>\n  <li>Süt</li>\n  <li>Meyve</li>\n</ul>',checks:[["<ul","ul liste etiketi"],["<li","li liste öğesi"],["</ul>","ul kapanış etiketi"]]},
5:{title:"Ders programı tablosu",task:"En az bir th başlığı ve bir td veri hücresi bulunan table oluştur.",starter:'<table>\n  <tr><th>Ders</th><th>Saat</th></tr>\n  <tr><td>HTML</td><td>09:00</td></tr>\n</table>',checks:[["<table","table etiketi"],["<tr","tr satırı"],["<th","th başlık hücresi"],["<td","td veri hücresi"]]},
6:{title:"İletişim formu",task:"label ile ilişkilendirilmiş bir text input, bir email input ve bir button oluştur.",starter:'<form>\n  <label for="name">Adın</label>\n  <input id="name" type="text">\n  <label for="email">E-posta</label>\n  <input id="email" type="email">\n  <button type="submit">Gönder</button>\n</form>',checks:[["<form","form etiketi"],["<label","label etiketi"],["<input","input alanı"],["type=","input türü"],["<button","button etiketi"]]},
7:{title:"Kart tasarımı",task:"Bir div içine h2 ve p ekle. En az bir style özelliği kullan.",starter:'<div style="padding: 20px; background: #eee;">\n  <h2>HTML Kartım</h2>\n  <p>CSS ile görünüm kazandırdım.</p>\n</div>',checks:[["<div","div kapsayıcı"],["<h2","h2 başlık"],["<p","p paragraf"],["style=","inline CSS"]]},
8:{title:"Semantik sayfa iskeleti",task:"header, nav, main, section ve footer semantik etiketlerini kullan.",starter:'<header><h1>Site Başlığı</h1></header>\n<nav><a href="#main">Ana sayfa</a></nav>\n<main id="main">\n  <section><h2>İçerik</h2><p>Merhaba!</p></section>\n</main>\n<footer>Tüm hakları saklıdır.</footer>',checks:[["<header","header"],["<nav","nav"],["<main","main"],["<section","section"],["<footer","footer"]]}
};
function saveGame(){localStorage.setItem(gameKey,JSON.stringify(gameState));updateGameUI()}
function getLevel(xp){return Math.floor(xp/100)+1}
function updateGameUI(){let level=getLevel(gameState.xp),into=gameState.xp%100;let panel=document.querySelector(".sidebar-bottom");if(panel){panel.innerHTML='<div class="mini-avatar">E</div><div class="game-profile"><strong>Seviye '+level+' · HTML Kaşifi</strong><small>'+gameState.xp+' XP · '+gameState.completed.length+'/'+lessons.length+' ders</small><div class="xp-track"><span style="width:'+into+'%"></span></div></div><span class="online-dot"></span>'}const c=document.querySelector("#stat-completed");if(c)c.textContent=gameState.completed.length;const p=document.querySelector("#stat-progress");if(p)p.textContent="%"+Math.round(gameState.completed.length/lessons.length*100);const x=document.querySelector("#stat-xp");if(x)x.textContent=gameState.xp}
function awardBadge(id){const rules=[{id:"first-step",name:"İlk Adım",desc:"İlk dersini tamamladın.",test:()=>gameState.completed.length>=1},{id:"five-lessons",name:"İstikrarlı Öğrenci",desc:"Beş dersi tamamladın.",test:()=>gameState.completed.length>=5},{id:"first-builder",name:"Kod Ustası Adayı",desc:"İlk kod görevini bitirdin.",test:()=>gameState.challenges.length>=1},{id:"html-graduate",name:"HTML Kaşifi",desc:"Sekiz dersi tamamladın.",test:()=>gameState.completed.length>=8}];rules.filter(r=>r.test()&&!gameState.badges.includes(r.id)).forEach(r=>{gameState.badges.push(r.id);showToast("Rozet açıldı: "+r.name+" 🏅")})}
function showToast(message){let t=document.querySelector(".game-toast");if(!t){t=document.createElement("div");t.className="game-toast";document.body.appendChild(t)}t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function openLesson(id){const l=lessons.find(x=>x.id===id),m=missions[id];if(!l)return;$("#crumb-current").textContent=l.title;const passed=gameState.challenges.includes(id),completed=gameState.completed.includes(id);$("#view-learn").innerHTML='<div class="page-title"><div class="eyebrow">GÖREV '+String(id).padStart(2,"0")+' / '+l.category.toLocaleUpperCase("tr")+'</div><h1>'+l.title+'</h1><p>'+l.desc+'</p></div><div class="lesson-detail-grid"><article class="quiz-card lesson-theory"><div class="lesson-tag">'+l.time+' · '+(completed?"Tamamlandı":"Devam ediyor")+'</div><h2>Öğrenmen gerekenler</h2><p class="lesson-explanation">'+l.content.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</p><div class="lesson-reward">✦ Bu dersi tamamla: <strong>+25 XP</strong></div><button class="primary-button" id="complete-lesson" '+(completed?"disabled":"")+'>'+(completed?"Ders tamamlandı ✓":"Dersi tamamla · +25 XP")+'</button></article><article class="quiz-card mission-card"><div class="mission-heading"><div><div class="eyebrow">UYGULAMALI GÖREV</div><h2>'+m.title+'</h2></div><span class="xp-pill">+40 XP</span></div><p class="mission-task">'+m.task+'</p><textarea id="mission-code" spellcheck="false" aria-label="Görev kod editörü">'+m.starter+'</textarea><div class="mission-actions"><button class="secondary-button" id="mission-preview">▶ Önizle</button><button class="primary-button" id="mission-check">'+(passed?"Görev tamamlandı ✓":"Görevi kontrol et")+'</button></div><div id="mission-feedback" class="mission-feedback">'+(passed?"Bu görevi başarıyla tamamladın. İstersen tekrar deneyebilirsin.":"Kodunu kontrol et; tüm gereksinimleri karşılamaya çalış.")+'</div><iframe id="mission-frame" title="Görev önizlemesi" sandbox="" class="mission-frame"></iframe></article></div><section class="quiz-card achievements-panel"><div class="eyebrow">BAŞARILARIN</div><h2>Kazandığın rozetler</h2><div class="badge-list">'+(gameState.badges.length?gameState.badges.map(b=>'<span class="achievement-badge">🏅 '+({ "first-step":"İlk Adım","five-lessons":"İstikrarlı Öğrenci","first-builder":"Kod Ustası Adayı","html-graduate":"HTML Kaşifi"}[b]||b)+'</span>').join(""):'<span class="muted-note">İlk rozetin için bir ders veya kod görevi tamamla.</span>')+'</div></section><button class="secondary-button" id="back-home">← Öğrenme yoluna dön</button>';$("#back-home").onclick=()=>{showView("learn");renderLessons();renderTopics()};$("#complete-lesson").onclick=()=>{if(gameState.completed.includes(id))return;gameState.completed.push(id);gameState.xp+=25;awardBadge();saveGame();$("#complete-lesson").textContent="Ders tamamlandı ✓";$("#complete-lesson").disabled=true;showToast("+25 XP kazandın!");};$("#mission-preview").onclick=()=>{$("#mission-frame").srcdoc=$("#mission-code").value};$("#mission-check").onclick=()=>{const code=$("#mission-code").value.toLowerCase();const missing=m.checks.filter(([needle])=>!code.includes(needle));const feedback=$("#mission-feedback");if(missing.length){feedback.innerHTML='<strong>Biraz daha çalışalım.</strong><br>Eksik: '+missing.map(x=>x[1]).join(", ")+'.';feedback.className="mission-feedback error";return}if(!gameState.challenges.includes(id)){gameState.challenges.push(id);gameState.xp+=40;awardBadge();saveGame();showToast("+40 XP! Kod görevi tamamlandı.");}feedback.textContent="Mükemmel! Tüm gereksinimler karşılandı. Görevi başarıyla tamamladın.";feedback.className="mission-feedback success";$("#mission-check").textContent="Görev tamamlandı ✓";$("#mission-frame").srcdoc=$("#mission-code").value;};}
const oldRenderLessons=baseRenderLessons;
function renderLessons(){oldRenderLessons();updateGameUI();const stats=document.querySelector(".stats-grid");if(stats&&!document.querySelector("#xp-stat")){const card=document.createElement("article");card.className="stat-card";card.id="xp-stat";card.innerHTML='<span class="stat-icon purple">✦</span><div><strong id="stat-xp">'+gameState.xp+'</strong><small>Kazanılan XP</small></div>';stats.appendChild(card);$("#stat-xp").textContent=gameState.xp}}
const oldShowView=baseShowView;
function showView(name){view=name;["learn","dashboard","playground","quiz","arcade","reference","builder"].forEach(v=>$("#view-"+v).classList.toggle("hidden",v!==name));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#crumb-current").textContent={learn:"Genel bakış",playground:"Kod laboratuvarı",quiz:"Bilgi kontrolü",arcade:"HTML Arcade",reference:"HTML Ansiklopedisi",builder:"Website Builder"}[name];if(name==="learn"){renderLessons();renderTopics()}if(name==="dashboard")renderProjectDashboard();if(name==="quiz")renderQuiz();if(name==="arcade")arcadeTab("match");if(name==="reference")renderReference();if(name==="builder")renderBuilder()}
updateGameUI();

renderTopics();renderLessons();runCode();

/* Code Studio: HTML + CSS + JavaScript authoring */
const studioDefaults={
css:'body { font-family: Arial, sans-serif; padding: 2rem; background: #f4f6fb; color: #20283a; }\nh1 { color: #6556d8; }\n.card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 8px 24px #18213a18; }',
js:'document.querySelector("#demo-button")?.addEventListener("click", () => {\n  document.querySelector("#message").textContent = "JavaScript çalışıyor!";\n});'
};
const studioKey="htmlnotes-studio-v1";
let activeEditor="html";
function getStudioValues(){return {html:$("#code-editor").value,css:$("#css-editor").value,js:$("#js-editor").value}}
function setStudioValues(v){$("#code-editor").value=v.html||starter;$("#css-editor").value=v.css??studioDefaults.css;$("#js-editor").value=v.js??studioDefaults.js;if(typeof refreshAllHighlights==="function")refreshAllHighlights()}



const completionCatalog={
html:[
{label:"<div>",insert:"<div></div>",detail:"Blok kapsayıcı"},{label:"<section>",insert:"<section></section>",detail:"Anlamsal bölüm"},{label:"<article>",insert:"<article></article>",detail:"Bağımsız içerik"},{label:"<header>",insert:"<header></header>",detail:"Üst alan"},{label:"<footer>",insert:"<footer></footer>",detail:"Alt alan"},{label:"<nav>",insert:"<nav></nav>",detail:"Navigasyon"},{label:"<main>",insert:"<main></main>",detail:"Ana içerik"},{label:"<h1>",insert:"<h1></h1>",detail:"Ana başlık"},{label:"<p>",insert:"<p></p>",detail:"Paragraf"},{label:"<a>",insert:'<a href=""></a>',detail:"Bağlantı"},{label:"<img>",insert:'<img src="" alt="">',detail:"Görsel"},{label:"<button>",insert:'<button type="button"></button>',detail:"Buton"},{label:"<form>",insert:"<form></form>",detail:"Form"},{label:"<input>",insert:'<input type="text" name="">',detail:"Form alanı"}],
css:[
{label:"color:",insert:"color: ",detail:"Metin rengi"},{label:"background:",insert:"background: ",detail:"Arka plan"},{label:"display:",insert:"display: ",detail:"Yerleşim"},{label:"flex:",insert:"flex: ",detail:"Flex öğesi"},{label:"grid-template-columns:",insert:"grid-template-columns: ",detail:"Grid sütunları"},{label:"justify-content:",insert:"justify-content: ",detail:"Yatay hizalama"},{label:"align-items:",insert:"align-items: ",detail:"Dikey hizalama"},{label:"padding:",insert:"padding: ",detail:"İç boşluk"},{label:"margin:",insert:"margin: ",detail:"Dış boşluk"},{label:"gap:",insert:"gap: ",detail:"Öğeler arası boşluk"},{label:"border:",insert:"border: ",detail:"Kenar çizgisi"},{label:"border-radius:",insert:"border-radius: ",detail:"Köşe yuvarlama"},{label:"font-size:",insert:"font-size: ",detail:"Yazı boyutu"},{label:"width:",insert:"width: ",detail:"Genişlik"}],
js:[
{label:"const",insert:"const ",detail:"Sabit değişken"},{label:"let",insert:"let ",detail:"Değişken"},{label:"function",insert:"function ",detail:"Fonksiyon"},{label:"return",insert:"return ",detail:"Değer döndür"},{label:"if",insert:"if () {}",detail:"Koşul"},{label:"for",insert:"for (let i = 0; i <  ; i++) {}",detail:"Döngü"},{label:"addEventListener",insert:"addEventListener(\"click\", () => {})",detail:"Olay dinleyicisi"},{label:"querySelector",insert:"querySelector(\"\")",detail:"DOM seçici"},{label:"console.log",insert:"console.log()",detail:"Konsola yazdır"},{label:"fetch",insert:"fetch(\"\")",detail:"HTTP isteği"},{label:"async",insert:"async ",detail:"Asenkron fonksiyon"},{label:"try",insert:"try {} catch (error) {}",detail:"Hata yönetimi"},{label:"map",insert:"map((item) => item)",detail:"Dizi dönüştürme"},{label:"filter",insert:"filter((item) => true)",detail:"Dizi filtreleme"}]
};
function getCompletionSuggestions(language,token){if(!token||token.length<2)return [];const query=token.toLowerCase();return (completionCatalog[language]||[]).filter(item=>item.label.toLowerCase().startsWith(query)).slice(0,7)}
function completionTokenAt(source,caret,language){const before=source.slice(0,caret);const match=language==="html"?before.match(/<\/?[a-zA-Z][\w-]*$/):language==="css"?before.match(/[a-zA-Z-]+$/):before.match(/[a-zA-Z_$][\w$]*$/);return match?{token:match[0],start:caret-match[0].length,end:caret}:null}
function closeCompletions(language){const menu=document.querySelector('[data-completion-menu="'+language+'"]');if(menu){menu.classList.add("hidden");menu.innerHTML="";menu.removeAttribute("data-active-index")}}
function showCompletions(language){const editor=$("#"+(language==="html"?"code-editor":language+"-editor")),menu=document.querySelector('[data-completion-menu="'+language+'"]');if(!editor||!menu)return;const range=completionTokenAt(editor.value,editor.selectionStart,language);if(!range){closeCompletions(language);return}const items=getCompletionSuggestions(language,range.token);if(!items.length){closeCompletions(language);return}menu.innerHTML=items.map((item,index)=>'<button type="button" class="completion-option'+(index===0?" active":"")+'" role="option" aria-selected="'+(index===0?"true":"false")+'" data-completion-index="'+index+'"><span>'+escapeSyntax(item.label)+'</span><small>'+escapeSyntax(item.detail)+'</small></button>').join("");menu.dataset.activeIndex="0";menu.classList.remove("hidden")}
function acceptCompletion(language,index){const editor=$("#"+(language==="html"?"code-editor":language+"-editor")),menu=document.querySelector('[data-completion-menu="'+language+'"]');if(!editor||!menu||menu.classList.contains("hidden"))return false;const range=completionTokenAt(editor.value,editor.selectionStart,language);if(!range)return false;const items=getCompletionSuggestions(language,range.token),item=items[index];if(!item)return false;editor.setRangeText(item.insert,range.start,range.end,"end");editor.focus();closeCompletions(language);updateSyntaxHighlight(language);return true}
function moveCompletion(language,direction){const menu=document.querySelector('[data-completion-menu="'+language+'"]');if(!menu||menu.classList.contains("hidden"))return false;const options=[...menu.querySelectorAll("[data-completion-index]")];if(!options.length)return false;let index=Number(menu.dataset.activeIndex||0);index=(index+direction+options.length)%options.length;menu.dataset.activeIndex=String(index);options.forEach((el,i)=>{el.classList.toggle("active",i===index);el.setAttribute("aria-selected",String(i===index))});return true}
document.addEventListener("input",e=>{const lang={"code-editor":"html","css-editor":"css","js-editor":"js"}[e.target.id];if(lang)showCompletions(lang)});
document.addEventListener("input",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))scheduleProjectAutosave()});
document.addEventListener("click",e=>{const option=e.target.closest("[data-completion-index]");if(option){const menu=option.closest("[data-completion-menu]");acceptCompletion(menu.dataset.completionMenu,Number(option.dataset.completionIndex));return}["html","css","js"].forEach(lang=>{if(!e.target.closest('[data-completion-menu="'+lang+'"]')&&!e.target.closest("#"+(lang==="html"?"code-editor":lang+"-editor")))closeCompletions(lang)})});
document.addEventListener("keydown",e=>{const lang={"code-editor":"html","css-editor":"css","js-editor":"js"}[e.target.id];if(!lang)return;const menu=document.querySelector('[data-completion-menu="'+lang+'"]');if(!menu||menu.classList.contains("hidden"))return;if(e.key==="ArrowDown"){e.preventDefault();moveCompletion(lang,1)}else if(e.key==="ArrowUp"){e.preventDefault();moveCompletion(lang,-1)}else if(e.key==="Tab"||e.key==="Enter"){if(acceptCompletion(lang,Number(menu.dataset.activeIndex||0)))e.preventDefault()}else if(e.key==="Escape")closeCompletions(lang)});



function updateHtmlTagMatchStatus(editor){
 const status=$("#html-tag-match-status");if(!status)return;
 if(editor.id!=="code-editor"){status.textContent="";return}
 const value=editor.value,caret=editor.selectionStart;
 const tags=[...value.matchAll(/<\/?([a-zA-Z][\w:-]*)\b[^<>]*>/g)];
 let current=tags.find(x=>caret>=x.index&&caret<=x.index+x[0].length);
 if(!current)current=tags.find(x=>x.index+x[0].length===caret)||tags.find(x=>x.index===caret);
 if(!current){status.textContent="";return}
 const name=current[1].toLowerCase(),closing=current[0].startsWith("</"),selfClosing=/\/\s*>$/.test(current[0]),voids=/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/;
 if(selfClosing||voids.test(name)){status.textContent="Etiket: "+name+" · tekil";return}
 let depth=0,match=null;
 if(closing){for(let i=tags.indexOf(current)-1;i>=0;i--){const t=tags[i];if(t[1].toLowerCase()!==name)continue;if(t[0].startsWith("</"))depth++;else if(depth)depth--;else{match=t;break}}}
 else{for(let i=tags.indexOf(current)+1;i<tags.length;i++){const t=tags[i];if(t[1].toLowerCase()!==name)continue;if(t[0].startsWith("</")){if(depth===0){match=t;break}depth--}else if(!/\/\s*>$/.test(t[0]))depth++}}
 status.textContent=match?"Eşleşti: <"+name+"> ↔ </"+name+">":"Eşleşme yok: "+name;
}

function updateEditorCursorStatus(editor){
 const status=$("#editor-cursor-status");if(!status||!editor)return;
 const before=editor.value.slice(0,editor.selectionStart),lines=before.split("\n");
 status.textContent="Satır "+lines.length+", Sütun "+(lines[lines.length-1].length+1);updateHtmlTagMatchStatus(editor);
}
function isVoidHtmlTag(tag){return new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]).has(tag.toLowerCase())}
function handleEditorKeydown(e){
 if(e.defaultPrevented)return;
 const editor=e.target,language=({"code-editor":"html","css-editor":"css","js-editor":"js"})[editor.id],start=editor.selectionStart,end=editor.selectionEnd,value=editor.value;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();saveStudio();return}
 if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();if(start!==end){const selected=value.slice(start,end),replacement=selected.split("\n").map(line=>"  "+line).join("\n");editor.setRangeText(replacement,start,end,"select")}else editor.setRangeText("  ",start,end,"end");editor.dispatchEvent(new Event("input",{bubbles:true}));updateEditorCursorStatus(editor);return}
 const pairs={"(":")","[":"]","{":"}","\"":"\"","'":"'"};
 if(pairs[e.key]&&start===end&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  const next=value[start]||"";
  if(e.key==="\""||e.key==="'"){if(value[start-1]==="\\")return;if(next===e.key){e.preventDefault();editor.setSelectionRange(start+1,start+1);return}}
  if(!next||/[\s)\]}>,;:]/.test(next)){e.preventDefault();editor.setRangeText(e.key+pairs[e.key],start,end,"select");editor.setSelectionRange(start+1,start+1);editor.dispatchEvent(new Event("input",{bubbles:true}));updateEditorCursorStatus(editor);return}
 }
 if(language==="html"&&e.key===">"&&start===end){
  const before=value.slice(0,start),match=before.match(/<([a-zA-Z][\w:-]*)\b[^<>]*$/);
  if(match&&!/\/\s*$/.test(match[0])&&!isVoidHtmlTag(match[1])){
   e.preventDefault();const closing="</"+match[1]+">";editor.setRangeText(">"+closing,start,end,"end");editor.setSelectionRange(start+1,start+1);editor.dispatchEvent(new Event("input",{bubbles:true}));updateEditorCursorStatus(editor);return
  }
 }
 if(e.key==="Enter"&&start===end){
  const lineStart=value.lastIndexOf("\n",start-1)+1,line=value.slice(lineStart,start),indent=(line.match(/^\s*/)||[""])[0];
  const opens=/[{\[(]\s*$/.test(line.trimEnd()),closes=/^\s*[}\])]/.test(value.slice(start));
  if(indent||opens){e.preventDefault();const nextIndent=indent+(opens?"  ":"");const insertion="\n"+nextIndent+(opens&&closes?"\n"+indent:"");editor.setRangeText(insertion,start,end,"end");if(opens&&closes)editor.setSelectionRange(start+1+nextIndent.length,start+1+nextIndent.length);editor.dispatchEvent(new Event("input",{bubbles:true}));updateEditorCursorStatus(editor);return}
 }
}
document.addEventListener("keydown",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))handleEditorKeydown(e)});
document.addEventListener("keyup",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))updateEditorCursorStatus(e.target)});
document.addEventListener("click",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))updateEditorCursorStatus(e.target)});

function safeColorSwatch(value){return /^#[0-9a-f]{3,8}$/i.test(value)||/^(?:rgba?|hsla?)\(\s*[\d.%+\-,/\s]+\)$/i.test(value)||/^(?:transparent|currentcolor|black|white|red|green|blue|yellow|orange|tomato|coral|crimson|gold|indigo|violet|cyan|khaki|plum|salmon|orchid|chocolate|beige|ivory|azure|aliceblue|whitesmoke|rebeccapurple|purple|pink|gray|grey|silver|navy|teal|olive|maroon|lime|aqua|fuchsia)$/i.test(value)}
function escapeSyntax(value){return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function highlightTokens(source,language){
 const pattern=language==="html"
 ?/(<!--[\s\S]*?-->|<!doctype\b[^>]*>|<\/?[a-zA-Z][\w:-]*|\/?>)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\bhttps?:\/\/[^\s"'<>]+)/gi
 :language==="css"
 ?/(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\b(?:rgba?|hsla?)\([^)]*\)|\b(?:transparent|currentColor|black|white|red|green|blue|yellow|orange|tomato|coral|crimson|gold|indigo|violet|cyan|khaki|plum|salmon|orchid|chocolate|beige|ivory|azure|aliceblue|whitesmoke|rebeccapurple|purple|pink|gray|grey|silver|navy|teal|olive|maroon|lime|aqua|fuchsia)\b)|([.#]?[a-zA-Z_][\w-]*(?=\s*\{))|([a-zA-Z-]+(?=\s*:))|(--[\w-]+)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b)|(!important\b)/gi
 :/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|this|try|catch|finally|throw|async|await|import|export|from|default|of|in|typeof|instanceof|void|null|undefined|true|false)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Z][A-Za-z0-9_]*(?=\s*\())/g;
 let output="",last=0,match;
 while((match=pattern.exec(source))!==null){
  output+=escapeSyntax(source.slice(last,match.index));
  const token=match[0],groups=match.slice(1);let cls="syntax-token";
  if(language==="html"){if(groups[0])cls="syntax-tag";else if(groups[1])cls="syntax-string";else cls="syntax-url"}
  else if(language==="css"){if(groups[0])cls="syntax-comment";else if(groups[1])cls="syntax-string";else if(groups[2])cls="syntax-color";else if(groups[3])cls="syntax-selector";else if(groups[4])cls="syntax-property";else if(groups[5])cls="syntax-property";else if(groups[6])cls="syntax-number";else cls="syntax-important"}
  else{if(groups[0])cls="syntax-comment";else if(groups[1])cls="syntax-string";else if(groups[2])cls="syntax-keyword";else if(groups[3])cls="syntax-number";else cls="syntax-function"}
  output+='<span class="'+cls+'"'+(cls==="syntax-color"&&safeColorSwatch(token)?' style="--color-swatch:'+escapeSyntax(token)+'"><span class="syntax-color-swatch" aria-hidden="true"></span>':">")+escapeSyntax(token)+'</span>';last=pattern.lastIndex;
 }
 output+=escapeSyntax(source.slice(last));return output+"\n";
}

function collectCodeOutline(language,source){
 const lines=source.split("\n"),items=[];
 const add=(kind,label,line)=>items.push({kind,label,line});
 lines.forEach((raw,index)=>{
  const line=raw.trim();if(!line)return;
  if(language==="html"){
   const heading=line.match(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/i);
   if(heading)add("Başlık H"+heading[1],heading[2].replace(/<[^>]*>/g,"").trim()||"Başlık",index+1);
   else {const landmark=line.match(/<(main|header|footer|nav|section|article|form|aside)\b[^>]*>/i);if(landmark)add("HTML",landmark[1],index+1)}
  }else if(language==="css"){
   const selector=line.match(/^([^@/][^{]*?)\s*\{\s*$/);
   if(selector)add("CSS",selector[1].trim(),index+1);
   else if(/^@media\b/i.test(line))add("Media",line.replace(/\s*\{$/,""),index+1);
  }else{
   const fn=line.match(/^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/)||line.match(/^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/)||line.match(/^(?:export\s+)?class\s+([A-Za-z_$][\w$]*)\b/);
   if(fn)add("JavaScript",fn[1],index+1);
  }
 });
 return items;
}
function renderCodeOutline(){
 const panel=$("#code-outline-panel"),list=$("#code-outline-items"),count=$("#code-outline-count");
 if(!panel||!list||!count)return;
 const language=activeEditor,editor=editorForLanguage(language),items=collectCodeOutline(language,editor?.value||"");
 count.textContent=items.length+" öğe";
 list.innerHTML=items.length?items.map(item=>'<button type="button" class="code-outline-item" data-outline-line="'+item.line+'" data-outline-language="'+language+'"><span class="code-outline-kind">'+escapeBuilder(item.kind)+'</span><span class="code-outline-label">'+escapeBuilder(item.label)+'</span><span class="code-outline-line">'+item.line+'</span></button>').join(""):'<p class="code-outline-empty">Bu dosyada listelenecek bir yapı bulunamadı.</p>';
}
document.addEventListener("click",e=>{
 if(e.target.closest("#code-outline-toggle")){
  const panel=$("#code-outline-panel"),button=$("#code-outline-toggle"),opening=panel.classList.contains("hidden");
  panel.classList.toggle("hidden",!opening);button.setAttribute("aria-expanded",String(opening));
  if(opening)renderCodeOutline();
  return;
 }
 const item=e.target.closest("[data-outline-line]");if(!item)return;
 const language=item.dataset.outlineLanguage,line=Math.max(1,Number(item.dataset.outlineLine)||1),editor=editorForLanguage(language);
 setActiveEditor(language);editor.focus();
 const lines=editor.value.split("\n"),position=lines.slice(0,line-1).reduce((n,value)=>n+value.length+1,0);
 editor.setSelectionRange(position,position);editor.scrollTop=Math.max(0,(line-2)*parseFloat(getComputedStyle(editor).lineHeight||"20"));
 syncHighlightScroll(editor);updateEditorCursorStatus(editor);
});
document.addEventListener("input",e=>{
 if(["code-editor","css-editor","js-editor"].includes(e.target.id)&&!$("#code-outline-panel")?.classList.contains("hidden"))renderCodeOutline();
});

function updateSyntaxHighlight(language){const editor=$("#"+(language==="html"?"code-editor":language+"-editor")),code=$("#highlight-"+language);if(!editor||!code)return;code.innerHTML=highlightTokens(editor.value,language);const wrap=editor.closest(".syntax-editor");if(wrap)wrap.classList.toggle("is-focused",document.activeElement===editor)}
function refreshAllHighlights(){["html","css","js"].forEach(updateSyntaxHighlight)}

function updateLineNumbers(language){
 const editor=editorForLanguage(language),gutter=document.querySelector('[data-line-numbers="'+language+'"]');
 if(!editor||!gutter)return;
 const count=Math.max(1,editor.value.split("\n").length);
 if(gutter.dataset.count!==String(count)){gutter.textContent=Array.from({length:count},(_,i)=>i+1).join("\n");gutter.dataset.count=String(count)}
 gutter.scrollTop=editor.scrollTop;
}
function refreshLineNumbers(){["html","css","js"].forEach(updateLineNumbers)}
function filterFileTree(query){
 const normalized=(query||"").trim().toLocaleLowerCase();
 const items=[...document.querySelectorAll("#file-tree [data-open-file]")];
 items.forEach(item=>{const path=item.dataset.openFile||"";item.hidden=!!normalized&&!path.toLocaleLowerCase().includes(normalized)});
 document.querySelectorAll("#file-tree .file-tree-folder").forEach(folder=>{
  const label=folder.querySelector(".folder-name")?.textContent||"";
  const hasVisible=items.some(item=>!item.hidden&&item.dataset.openFile.startsWith(label+"/"));
  folder.hidden=!!normalized&&!label.toLocaleLowerCase().includes(normalized)&&!hasVisible;
 });
}


function syncHighlightScroll(editor){const code=editor.closest(".syntax-editor")?.querySelector(".syntax-highlight");if(code){code.scrollTop=editor.scrollTop;code.scrollLeft=editor.scrollLeft}const lang=editor.id==="code-editor"?"html":editor.id.replace("-editor","");updateLineNumbers(lang)}
document.addEventListener("input",e=>{const map={"code-editor":"html","css-editor":"css","js-editor":"js"};const language=map[e.target.id];if(language){updateSyntaxHighlight(language);updateLineNumbers(language)}});
document.addEventListener("scroll",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))syncHighlightScroll(e.target)},{capture:true});
document.addEventListener("input",e=>{if(e.target.id==="file-tree-search")filterFileTree(e.target.value)});
document.addEventListener("focusin",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id))updateSyntaxHighlight(({"code-editor":"html","css-editor":"css","js-editor":"js"})[e.target.id])});

const editorSnippets=[
{id:"html-card",lang:"html",label:"HTML · Kart bileşeni",code:'<article class="card">\n  <h2>Kart başlığı</h2>\n  <p>Kısa açıklama metni.</p>\n  <a href="#">Detayları incele</a>\n</article>'},
{id:"html-form",lang:"html",label:"HTML · Erişilebilir form",code:'<form>\n  <label for="email">E-posta adresi</label>\n  <input id="email" name="email" type="email" autocomplete="email" required>\n  <button type="submit">Gönder</button>\n</form>'},
{id:"html-nav",lang:"html",label:"HTML · Navigasyon",code:'<nav aria-label="Ana menü">\n  <ul>\n    <li><a href="#home">Ana sayfa</a></li>\n    <li><a href="#about">Hakkımızda</a></li>\n    <li><a href="#contact">İletişim</a></li>\n  </ul>\n</nav>'},
{id:"html-image",lang:"html",label:"HTML · Görsel",code:'<img src="images/example.jpg" alt="Görselin açıklaması" loading="lazy">'},
{id:"css-flex",lang:"css",label:"CSS · Flexbox",code:'.container {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}'},
{id:"css-grid",lang:"css",label:"CSS · Responsive Grid",code:'.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1.25rem;\n}'},
{id:"css-button",lang:"css",label:"CSS · Buton",code:'.button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.75rem 1.25rem;\n  border: 0;\n  border-radius: 0.75rem;\n  cursor: pointer;\n  transition: transform 160ms ease;\n}\n.button:hover { transform: translateY(-2px); }'},
{id:"css-mobile",lang:"css",label:"CSS · Mobil kırılım",code:'@media (max-width: 640px) {\n  .container { padding-inline: 1rem; }\n  .grid { grid-template-columns: 1fr; }\n}'},
{id:"js-listener",lang:"js",label:"JS · Event listener",code:'const button = document.querySelector("#my-button");\nbutton?.addEventListener("click", () => {\n  console.log("Butona tıklandı.");\n});'},
{id:"js-form",lang:"js",label:"JS · Form doğrulama",code:'const form = document.querySelector("#contact-form");\nform?.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const formData = new FormData(form);\n  console.log(Object.fromEntries(formData));\n});'},
{id:"js-fetch",lang:"js",label:"JS · Fetch API",code:'async function loadData(url) {\n  try {\n    const response = await fetch(url);\n    if (!response.ok) throw new Error("HTTP " + response.status);\n    return await response.json();\n  } catch (error) {\n    console.error("Veri yüklenemedi:", error);\n    return null;\n  }\n}'},
{id:"js-storage",lang:"js",label:"JS · localStorage",code:'const settings = { theme: "dark" };\nlocalStorage.setItem("app-settings", JSON.stringify(settings));\nconst savedSettings = JSON.parse(localStorage.getItem("app-settings") || "{}");'}
];
function activeEditorElement(){return $("#"+(activeEditor==="html"?"code-editor":activeEditor==="css"?"css-editor":"js-editor"))}
function renderSnippetPicker(){const picker=$("#snippet-picker");if(!picker)return;const current=picker.value;picker.innerHTML='<option value="">Kod parçacığı seç…</option>'+editorSnippets.map(x=>'<option value="'+x.id+'">['+x.lang.toUpperCase()+'] '+escapeBuilder(x.label.split(" · ")[1])+'</option>').join("");if(editorSnippets.some(x=>x.id===current))picker.value=current}
function insertEditorSnippet(){const picker=$("#snippet-picker"),snippet=editorSnippets.find(x=>x.id===picker.value);if(!snippet){showToast("Önce bir kod parçacığı seç.");return}if(snippet.lang!==activeEditor){showToast("Bu parçacık "+snippet.lang.toUpperCase()+" editörü için. Önce ilgili sekmeyi aç.");return}const editor=activeEditorElement(),start=editor.selectionStart,end=editor.selectionEnd,before=editor.value.slice(0,start),after=editor.value.slice(end),prefix=before&& !before.endsWith("\n")?"\n":"",suffix=after&& !after.startsWith("\n")?"\n":"";editor.setRangeText(prefix+snippet.code+suffix,start,end,"end");editor.focus();showToast("Kod parçacığı eklendi: "+snippet.label)}
function formatHtmlSource(source){const tokens=source.match(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+/g)||[];const voids=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);const raw=new Set(["script","style","pre","textarea"]);let depth=0,rawTag=null;const out=[];for(const token of tokens){const trimmed=token.trim();if(!trimmed)continue;if(rawTag){out.push("  ".repeat(depth)+trimmed);if(new RegExp("</"+rawTag+"\\s*>","i").test(trimmed))rawTag=null;continue}if(/^<\//.test(trimmed)){depth=Math.max(0,depth-1);out.push("  ".repeat(depth)+trimmed);continue}out.push("  ".repeat(depth)+trimmed);const open=trimmed.match(/^<([a-zA-Z][\w:-]*)\b[^>]*>$/);if(open&&!/^<!/.test(trimmed)&&!trimmed.endsWith("/>")&&!voids.has(open[1].toLowerCase())){const tag=open[1].toLowerCase();if(!raw.has(tag))depth++;else rawTag=tag}}return out.join("\n")}
function formatCssSource(source){let out="",depth=0,line="";const flush=(forceSemicolon=false)=>{let v=line.trim();if(v&&forceSemicolon&&!/[;{}]$/.test(v))v+=";";if(v)out+="  ".repeat(depth)+v+"\n";line=""};for(const ch of source){if(ch==="{"){const selector=line.trim();line="";out+="  ".repeat(depth)+(selector?selector+" ":"")+"{\n";depth++;}else if(ch==="}"){flush(true);depth=Math.max(0,depth-1);out+="  ".repeat(depth)+"}\n";}else if(ch===";"){line+=";";flush()}else if(ch==="\n"){flush()}else line+=ch}flush();return out.trimEnd()}

function formatJavaScriptSource(source){
 if(new RegExp("\x60[^\x60]*\\$\\{").test(source))return {ok:false,reason:"Template literal interpolasyonu algılandı. Güvenli biçimlendirme için bu kodu değiştirmedim."};
 const tokens=[];let i=0;
 while(i<source.length){
  const ch=source[i];
  if(/\s/.test(ch)){i++;continue}
  if(ch==="/"&&source[i+1]==="/"){let j=i+2;while(j<source.length&&source[j]!=="\n")j++;tokens.push({v:source.slice(i,j),type:"comment"});i=j;continue}
  if(ch==="/"&&source[i+1]==="*"){let j=source.indexOf("*/",i+2);if(j<0)return {ok:false,reason:"Kapanmamış yorum bulundu; kod değiştirilmedi."};tokens.push({v:source.slice(i,j+2),type:"comment"});i=j+2;continue}
  if(ch==="'"||ch==='"'||ch==="\x60"){const quote=ch;let j=i+1,closed=false;while(j<source.length){if(source[j]==="\\"){j+=2;continue}if(source[j]===quote){j++;closed=true;break}j++}if(!closed)return {ok:false,reason:"Kapanmamış metin ifadesi bulundu; kod değiştirilmedi."};tokens.push({v:source.slice(i,j),type:"literal"});i=j;continue}
  if(/[A-Za-z_$0-9]/.test(ch)){let j=i+1;while(j<source.length&&/[A-Za-z0-9_$\.]/.test(source[j]))j++;tokens.push({v:source.slice(i,j),type:"word"});i=j;continue}
  if(ch==="/"&&["=","(","[",",",":",";","!","?","return","=>","&&","||","??"].includes(tokens[tokens.length-1]?.v)){
   let j=i+1,inClass=false,closed=false;
   while(j<source.length){if(source[j]==="\\"){j+=2;continue}if(source[j]==="[")inClass=true;else if(source[j]==="]")inClass=false;else if(source[j]==="/"&&!inClass){j++;closed=true;break}if(source[j]==="\n")break;j++}
   if(!closed)return {ok:false,reason:"Düzenli ifade tamamlanmamış; kod değiştirilmedi."};
   while(j<source.length&&/[a-z]/i.test(source[j]))j++;
   tokens.push({v:source.slice(i,j),type:"literal"});i=j;continue
  }
  const op=["===","!==",">>>","**=","=>","==","!=","<=",">=","++","--","&&","||","??","?.","+=","-=","*=","/=","%=","**","<<",">>"].find(x=>source.startsWith(x,i));
  if(op){tokens.push({v:op,type:"op"});i+=op.length;continue}
  tokens.push({v:ch,type:"punct"});i++;
 }
 let out="",depth=0,paren=0,bracket=0,lineStart=true,prev="";
 const indent=()=>{if(lineStart){out+="  ".repeat(Math.max(0,depth));lineStart=false}};
 const trim=()=>{out=out.replace(/[ \t]+$/,"")};
 const newline=()=>{trim();if(out&&!out.endsWith("\n"))out+="\n";lineStart=true};
 const write=(v,space=false)=>{indent();if(space&&out&&!/[ \n\t]$/.test(out))out+=" ";out+=v};
 for(let n=0;n<tokens.length;n++){
  const t=tokens[n],v=t.v,next=tokens[n+1]?.v||"";
  if(t.type==="comment"){if(v.startsWith("//")){write(v,true);newline()}else{write(v,true);if(v.includes("\n"))newline()}prev=v;continue}
  if(v==="("){write(v,["if","for","while","switch","catch","with"].includes(prev));paren++}
  else if(v===")"){trim();write(v);paren=Math.max(0,paren-1)}
  else if(v==="["){write(v);bracket++}
  else if(v==="]"){trim();write(v);bracket=Math.max(0,bracket-1)}
  else if(v==="{"){write(v,true);depth++;newline()}
  else if(v==="}"){depth=Math.max(0,depth-1);if(!lineStart)newline();write(v);if(next==="else"||next==="catch"||next==="finally")out+=" ";else if(next!==";"&&next!==")"&&next!==","&&next!=="]"&&next!==".")newline()}
  else if(v===";"){trim();write(v);if(paren===0)newline();else out+=" "}
  else if(v===","){trim();write(v);out+=" "}
  else if(v===":"){trim();write(v);out+=" "}
  else if(v==="."||v==="?."){trim();write(v)}
  else if(["=","+","-","*","/","%","===","==","!==","!=","<",">","<=",">=","&&","||","??","=>","+=","-=","*=","/=","**"].includes(v)){trim();write(v,true);out+=" "}
  else if(v==="++"||v==="--"){trim();write(v)}
  else{const needsSpace=!!prev&&((tokens[n-1]?.type==="word"||tokens[n-1]?.type==="literal")&&(t.type==="word"||t.type==="literal"));write(v,needsSpace)}
  prev=v;
 }
 trim();return {ok:true,code:out.trim()+"\n"};
}

function formatActiveEditor(){const editor=activeEditorElement(),original=editor.value;if(!original.trim()){showToast("Editör boş.");return}if(activeEditor==="html")editor.value=formatHtmlSource(original);else if(activeEditor==="css")editor.value=formatCssSource(original);else{const result=formatJavaScriptSource(original);if(!result.ok){showToast(result.reason);return}editor.value=result.code}editor.dispatchEvent(new Event("input",{bubbles:true}));editor.focus();showToast(activeEditor.toUpperCase()+" kodu biçimlendirildi.")}
function setActiveEditor(name){activeEditor=name;renderSnippetPicker();document.querySelectorAll("[data-syntax-editor]").forEach(w=>w.classList.toggle("hidden",w.dataset.syntaxEditor!==name));["html","css","js"].forEach(lang=>{if(lang!==name)closeCompletions(lang)});document.querySelectorAll("[data-editor-tab]").forEach(b=>b.classList.toggle("active",b.dataset.editorTab===name));["html","css","js"].forEach(k=>$("#"+(k==="html"?"code-editor":k+"-editor")).classList.toggle("hidden",k!==name));$("#active-filename").textContent={html:"index.html",css:"styles.css",js:"script.js"}[name];$("#active-language").textContent=name.toUpperCase()}
renderSnippetPicker();
refreshAllHighlights();refreshLineNumbers();
function buildStudioDocument(){const project=currentProject();const v=project.files;const extras=project.extraFiles||{};let pageHtml=v.html;const includePattern=/<!--\s*include:([\w./-]+)\s*-->/g;for(let pass=0;pass<8;pass++){let changed=false;pageHtml=pageHtml.replace(includePattern,(marker,path)=>{if(path.split("/").some(part=>part===".."||part==="."))return marker;const fragment=extras[path];if(typeof fragment!=="string")return marker;changed=true;return fragment});if(!changed)break}const extraCss=Object.entries(extras).filter(([path])=>fileLanguage(path)==="css").map(([,content])=>content).join("\n");const extraJs=Object.entries(extras).filter(([path])=>fileLanguage(path)==="js") .map(([,content])=>content).join(String.fromCharCode(10));const v2={html:pageHtml,css:v.css+String.fromCharCode(10)+extraCss,js:v.js+String.fromCharCode(10)+extraJs};const safeJs=v2.js.replace(/<\/script/gi,"<\\/script");const safeCss=v2.css.replace(/<\/style/gi,"<\\/style");const styleTag="<style>"+safeCss+"</style>";const reporter='<script>(function(){function safe(v){try{if(v instanceof Error)return v.name+": "+v.message;var seen=new WeakSet();var out=JSON.stringify(v,function(k,x){if(typeof x==="function")return "[Function "+(x.name||"anonymous")+"]";if(typeof x==="bigint")return String(x)+"n";if(x&&typeof x==="object"){if(seen.has(x))return "[Circular]";seen.add(x)}return x});return out===undefined?String(v):out}catch(e){return String(v)}}["log","info","warn","error","debug"].forEach(function(level){var original=console[level];console[level]=function(){var args=[].slice.call(arguments).map(safe);parent.postMessage({type:"htmlnotes-runtime-event",level:level,args:args,time:Date.now()},"*");try{original.apply(console,arguments)}catch(e){}}});window.addEventListener("error",function(event){parent.postMessage({type:"htmlnotes-runtime-event",level:"error",args:[String(event.message||"JavaScript hatası"),"Satır: "+(event.lineno||"?")+(event.colno?":"+event.colno:"")],time:Date.now()},"*")});window.addEventListener("unhandledrejection",function(event){parent.postMessage({type:"htmlnotes-runtime-event",level:"error",args:["Yakalanmamış Promise hatası",safe(event.reason)],time:Date.now()},"*")})})();<\/script>';let doc=v2.html;if(/<head([^>]*)>/i.test(doc))doc=doc.replace(/<head([^>]*)>/i,"<head$1>\n<meta charset=\"UTF-8\">\n"+styleTag);else doc=styleTag+doc;const runtimeBootstrap='<script>(function(){var source='+JSON.stringify(safeJs)+';function fallback(){var plain=document.createElement("script");plain.text=source;document.body.appendChild(plain)}function plugin(api){var t=api.types;return{visitor:{Statement:{enter:function(path){if(path.isBlockStatement()||path.isFunctionDeclaration()||path.isEmptyStatement()||!path.node.loc)return;var parent=path.parentPath;if(!(parent.isProgram()||parent.isBlockStatement()||parent.isSwitchCase()))return;var probe=t.expressionStatement(t.callExpression(t.identifier("__htmlNotesDebugLine"),[t.numericLiteral(path.node.loc.start.line)]));path.insertBefore(probe)}},VariableDeclaration:{exit:function(path){if(path.parentPath.isLoop()||path.parentPath.isForStatement()||path.parentPath.isForInStatement()||path.parentPath.isForOfStatement())return;var expressions=[];path.node.declarations.forEach(function(declaration){if(t.isIdentifier(declaration.id)){var name=declaration.id.name;expressions.push(t.expressionStatement(t.callExpression(t.identifier("__htmlNotesTrack"),[t.stringLiteral(name),t.identifier(name),t.stringLiteral(path.node.kind)])))}});if(expressions.length)path.insertAfter(expressions)}},AssignmentExpression:{exit:function(path){if(!t.isIdentifier(path.node.left))return;var name=path.node.left.name;var original=path.node;path.replaceWith(t.callExpression(t.identifier("__htmlNotesTrack"),[t.stringLiteral(name),original,t.stringLiteral("assignment"),t.arrowFunctionExpression([],t.identifier(name))]));path.skip()}},Function:{exit:function(path){var body=path.node.body;if(!t.isBlockStatement(body)){body=t.blockStatement([t.returnStatement(body)]);path.node.body=body}var params=[];path.node.params.forEach(function(param){if(t.isIdentifier(param))params.push(t.objectProperty(t.stringLiteral(param.name),t.identifier(param.name)))});var name=path.node.id&&path.node.id.name||path.node.key&&((path.node.key.name)||path.node.key.value)||"anonymous";var original=body.body.slice();var enter=t.expressionStatement(t.callExpression(t.identifier("__htmlNotesDebugEnter"),[t.stringLiteral(String(name)),t.objectExpression(params)]));var leave=t.expressionStatement(t.callExpression(t.identifier("__htmlNotesDebugExit"),[]));body.body=[enter,t.tryStatement(t.blockStatement(original),null,t.blockStatement([leave]))]}}}}}function send(type,data){parent.postMessage(Object.assign({type:type,time:Date.now()},data||{}),"*")}function safeDebugScope(input){var output={};Object.keys(input||{}).forEach(function(key){try{var value=input[key];if(typeof value==="function")output[key]="[Function "+(value.name||"anonymous")+"]";else{var serialized=JSON.stringify(value,function(k,v){if(typeof v==="bigint")return String(v)+"n";if(typeof v==="function")return "[Function "+(v.name||"anonymous")+"]";return v});output[key]=serialized===undefined?String(value):serialized}}catch(error){output[key]="[Unserializable]"}});return output}window.__htmlNotesDebugStack=[];window.__htmlNotesDebugEnter=function(name,scope){var frame={name:name,scope:safeDebugScope(scope)};window.__htmlNotesDebugStack.push(frame);send("htmlnotes-debug-stack",{stack:window.__htmlNotesDebugStack.map(function(x){return x.name})});send("htmlnotes-debug-scope",{name:name,scope:frame.scope})};window.__htmlNotesDebugExit=function(){var stack=window.__htmlNotesDebugStack,finished=stack.pop(),top=stack[stack.length-1];send("htmlnotes-debug-stack",{stack:stack.map(function(x){return x.name}),lastCall:finished?finished.name:""});if(top)send("htmlnotes-debug-scope",{name:top.name,scope:top.scope});else if(finished)send("htmlnotes-debug-scope",{name:"Son: "+finished.name,scope:finished.scope})};window.__htmlNotesDebugLine=function(line){var stack=window.__htmlNotesDebugStack,top=stack[stack.length-1];send("htmlnotes-debug-line",{line:line,functionName:top?top.name:"Global",scope:top?top.scope:{}})};window.__htmlNotesTrack=function(name,value,kind,getter){var current=value;try{if(getter)current=getter()}catch(e){}var type=current===null?"null":Array.isArray(current)?"array":typeof current;var display;try{display=JSON.stringify(current,function(k,v){if(typeof v==="bigint")return String(v)+"n";if(typeof v==="function")return "[Function "+(v.name||"anonymous")+"]";return v});if(display===undefined)display=String(current)}catch(e){display=String(current)}send("htmlnotes-variable-event",{name:name,value:display,valueType:type,kind:kind});var stack=window.__htmlNotesDebugStack,top=stack&&stack[stack.length-1];if(top){top.scope[name]=display;send("htmlnotes-debug-scope",{name:top.name,scope:top.scope})}return value};function execute(){try{var transformed=Babel.transform(source,{sourceType:"script",plugins:[plugin],comments:true,compact:false}).code;var output=document.createElement("script");output.text=transformed;document.body.appendChild(output);send("htmlnotes-variable-status",{status:"Babel ile değişken ve yürütme izi etkin."})}catch(error){send("htmlnotes-variable-status",{status:"Enstrümantasyon yapılamadı: "+error.message});fallback()}}var loader=document.createElement("script");loader.src="https://unpkg.com/@babel/standalone/babel.min.js";loader.onload=execute;loader.onerror=function(){send("htmlnotes-variable-status",{status:"Babel yüklenemedi; kod normal çalıştırıldı, izleme kullanılamıyor."});fallback()};document.head.appendChild(loader)})();<\/script>';;const injected=reporter+runtimeBootstrap;if(/<\/body>/i.test(doc))return doc.replace(/<\/body>/i,injected+"\n</body>");return doc+injected}
let browserTestPending=false,browserTestViewport="100%";
function browserHarness(){return '<script>(function(){window.addEventListener("message",function(event){if(event.data&&event.data.type==="htmlnotes-run-browser-tests"){var d=document,imgs=[...d.images],links=[...d.querySelectorAll("a")],buttons=[...d.querySelectorAll("button")],inputs=[...d.querySelectorAll("input,select,textarea")],checks=[{name:"Sayfa DOM olarak yüklendi",ok:d.readyState==="complete"||d.readyState==="interactive",detail:"Belge hazır olma durumu: "+d.readyState},{name:"Sayfa başlığı mevcut",ok:!!(d.title&&d.title.trim()),detail:"title: "+(d.title||"Bulunamadı")},{name:"Ana başlık mevcut",ok:!!d.querySelector("h1"),detail:"h1 öğesi aranıyor."},{name:"Görsel alternatif metinleri",ok:imgs.every(function(x){return x.hasAttribute("alt")}),detail:imgs.length+" görsel kontrol edildi."},{name:"Bağlantı hedefleri",ok:links.every(function(x){return x.hasAttribute("href")&&x.getAttribute("href").trim()!==""}),detail:links.length+" bağlantı kontrol edildi."},{name:"Buton adları",ok:buttons.every(function(x){return !!(x.innerText||x.getAttribute("aria-label")||x.getAttribute("title"))}),detail:buttons.length+" buton kontrol edildi."},{name:"Form alanı erişilebilir adları",ok:inputs.every(function(x){return !!(x.getAttribute("aria-label")||x.getAttribute("aria-labelledby")||(x.id&&d.querySelector("label[for="+JSON.stringify(x.id)+"]")))}),detail:inputs.length+" form alanı kontrol edildi."},{name:"Yatay taşma kontrolü",ok:d.documentElement.scrollWidth<=window.innerWidth+1,detail:"İçerik genişliği: "+d.documentElement.scrollWidth+" px; görünüm: "+window.innerWidth+" px."},{name:"Mobil media query",ok:[...d.styleSheets].some(function(s){try{return [...s.cssRules].some(function(r){return r.conditionText&&/max-width|min-width/.test(r.conditionText)})}catch(e){return false}}),detail:"Erişilebilir stil sayfalarında responsive media query aranıyor."}];parent.postMessage({type:"htmlnotes-browser-results",checks:checks,viewport:window.innerWidth},"*");}});})();<\/script>'}
function runStudio(){const output=$("#studio-console");$("#preview-status").textContent="RUNNING";const frame=$("#preview");let doc=buildStudioDocument();const harness=browserHarness();if(/<\/body>/i.test(doc))doc=doc.replace(/<\/body>/i,harness+"</body>");else doc+=harness;frame.srcdoc=doc;output.textContent="Önizleme güncellendi. Tarayıcı testleri için test düğmesini kullan.";frame.onload=()=>{$("#preview-status").textContent="READY";if(browserTestPending)requestBrowserTests()}}
function requestBrowserTests(){const frame=$("#preview");if(!frame||!frame.contentWindow){showToast("Önizleme alanı bulunamadı.");return}browserTestPending=true;$("#preview-status").textContent="TESTING";if(!frame.srcdoc){runStudio();return}frame.contentWindow.postMessage({type:"htmlnotes-run-browser-tests"},"*")}
function renderBrowserTestResults(checks,viewport){const panel=$("#browser-test-panel"),results=$("#browser-test-results"),passed=checks.filter(x=>x.ok).length;panel.classList.remove("hidden");$("#browser-test-score").textContent=passed+"/"+checks.length;$("#browser-test-summary").textContent=viewport+" px görünümünde "+passed+" başarılı, "+(checks.length-passed)+" başarısız kontrol.";results.innerHTML=checks.map(x=>'<article class="browser-check '+(x.ok?"pass":"fail")+'"><span>'+(x.ok?"PASS":"FAIL")+'</span><div><strong>'+escapeBuilder(x.name)+'</strong><p>'+escapeBuilder(x.detail)+'</p></div></article>').join("");browserTestPending=false;$("#preview-status").textContent=passed===checks.length?"PASS":"ISSUES";showToast("Tarayıcı kontrolleri: "+passed+"/"+checks.length)}
function setPreviewSize(size){browserTestViewport=size;const frame=$("#preview");frame.style.width=size;document.querySelectorAll("[data-preview-size]").forEach(b=>b.classList.toggle("active",b.dataset.previewSize===size));$("#preview-status").textContent="VIEW";if(frame.contentWindow){frame.contentWindow.dispatchEvent(new Event("resize"))}}
window.addEventListener("message",e=>{if(e.source!==$("#preview")?.contentWindow)return;if(e.data?.type==="htmlnotes-browser-results"){renderBrowserTestResults(e.data.checks,e.data.viewport)}});
document.addEventListener("click",e=>{const size=e.target.closest("[data-preview-size]");if(size)setPreviewSize(size.dataset.previewSize);if(e.target.id==="browser-test")requestBrowserTests()});

function saveStudio(){clearTimeout(autosaveTimer);const created=saveProjectVersion();persistProjects();showToast(created?"Proje kaydedildi ve yeni sürüm oluşturuldu.":"Proje kaydedildi; içerik değişmediği için yeni sürüm oluşturulmadı.")}
function exportStudio(){syncCurrentProject();persistProjects();const content=buildStudioDocument(),blob=new Blob([content],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="html-notes-project.html";a.click();URL.revokeObjectURL(url);showToast("HTML projesi dışa aktarıldı.")}
document.addEventListener("click",e=>{const tab=e.target.closest("[data-editor-tab]");if(tab)setActiveEditor(tab.dataset.editorTab);if(e.target.id==="snippet-insert")insertEditorSnippet();if(e.target.id==="studio-format")formatActiveEditor();if(e.target.id==="run-code")runStudio();if(e.target.id==="studio-save")saveStudio();if(e.target.id==="studio-history"){renderVersionHistory();$("#version-history-panel").classList.remove("hidden")}if(e.target.id==="studio-history-close")$("#version-history-panel").classList.add("hidden");if(e.target.id==="studio-version-restore")restoreProjectVersion();if(e.target.id==="studio-export")exportStudio()});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"&&["code-editor","css-editor","js-editor"].includes(e.target.id)){e.preventDefault();runStudio()}});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="f"&&["code-editor","css-editor","js-editor"].includes(e.target.id)){e.preventDefault();formatActiveEditor()}});
const runtimePanel=$("#runtime-console-panel"),runtimeOutput=$("#runtime-console-output"),runtimeStatus=$("#runtime-console-status");let runtimeEventCount=0;
function clearRuntimeConsole(){runtimeEventCount=0;runtimeOutput.replaceChildren();const empty=document.createElement("p");empty.className="runtime-empty";empty.textContent="Konsol temizlendi. Yeni çıktılar burada görünecek.";runtimeOutput.append(empty);runtimeStatus.textContent="Temizlendi"}
function renderRuntimeEvent(data){if(!runtimePanel||!runtimeOutput)return;if(runtimeEventCount===0)runtimeOutput.replaceChildren();runtimeEventCount++;const row=document.createElement("article");row.className="runtime-event "+(data.level||"log");const level=document.createElement("span");level.className="runtime-level";level.textContent=(data.level||"log").toUpperCase();const message=document.createElement("code");message.textContent=(data.args||[]).join(" ");const time=document.createElement("time");time.textContent=new Date(data.time||Date.now()).toLocaleTimeString();row.append(level,message,time);runtimeOutput.append(row);runtimeStatus.textContent=runtimeEventCount+" olay yakalandı";runtimeOutput.scrollTop=runtimeOutput.scrollHeight}
document.addEventListener("click",e=>{if(e.target.id==="runtime-console-toggle"){const opening=runtimePanel.classList.contains("hidden");runtimePanel.classList.toggle("hidden",!opening);e.target.setAttribute("aria-expanded",String(opening))}if(e.target.id==="runtime-console-clear")clearRuntimeConsole()});
window.addEventListener("message",e=>{if(e.source!==$("#preview")?.contentWindow||e.data?.type!=="htmlnotes-runtime-event")return;renderRuntimeEvent(e.data);if(e.data.level==="error")$("#preview-status").textContent="ERROR"});
const variablePanel=$("#variable-inspector-panel"),variableBody=$("#variable-inspector-body"),variableStatus=$("#variable-inspector-status"),variableValues=new Map();
function renderVariableInspector(){if(!variableBody)return;variableBody.replaceChildren();if(!variableValues.size){const row=document.createElement("tr"),cell=document.createElement("td");cell.colSpan=4;cell.className="variable-empty";cell.textContent="Henüz değişken yakalanmadı.";row.append(cell);variableBody.append(row);return}for(const [name,item] of variableValues){const row=document.createElement("tr");[name,item.type,item.value,item.changes].forEach(value=>{const cell=document.createElement("td");cell.textContent=String(value);row.append(cell)});variableBody.append(row)}}
function clearVariableInspector(){variableValues.clear();renderVariableInspector();if(variableStatus)variableStatus.textContent="Değişken geçmişi temizlendi."}
const originalRunStudioWithInspector=runStudio;runStudio=function(){clearVariableInspector();originalRunStudioWithInspector()};
const debuggerStack=$("#debugger-call-stack"),debuggerCallCount=$("#debugger-call-count"),debuggerScopeName=$("#debugger-scope-name"),debuggerScopeValues=$("#debugger-scope-values"),debuggerWatchInput=$("#debugger-watch-input"),debuggerWatchList=$("#debugger-watch-list"),debuggerWatches=new Set();let currentDebugScope={};
let lastDebugStack=[];function renderDebugStack(stack){if(!debuggerStack)return;if(stack&&stack.length)lastDebugStack=stack.slice();const shown=stack&&stack.length?stack:lastDebugStack;debuggerStack.replaceChildren();if(!shown.length){const item=document.createElement("li");item.className="debugger-empty";item.textContent="Henüz fonksiyon çağrısı yok.";debuggerStack.append(item)}else shown.slice().reverse().forEach((name,index)=>{const item=document.createElement("li");item.className=index===0?"debugger-stack-active":"";item.textContent=(index===0?"▶ ":"  ")+name;debuggerStack.append(item)});if(debuggerCallCount)debuggerCallCount.textContent=String(shown.length)}
function renderDebugScope(name,scope){currentDebugScope=scope||{};if(debuggerScopeName)debuggerScopeName.textContent=name||"Global";if(!debuggerScopeValues)return;debuggerScopeValues.replaceChildren();const entries=Object.entries(currentDebugScope);if(!entries.length){const empty=document.createElement("p");empty.className="debugger-empty";empty.textContent="Bu kapsamda parametre bulunamadı.";debuggerScopeValues.append(empty)}entries.forEach(([key,value])=>{const row=document.createElement("div");row.className="debugger-scope-row";const keyNode=document.createElement("code");keyNode.textContent=key;const valueNode=document.createElement("span");valueNode.textContent=debugValue(value);row.append(keyNode,valueNode);debuggerScopeValues.append(row)});renderDebugWatches()}
function debugValue(value){try{const text=typeof value==="string"?value:JSON.stringify(value);return text===undefined?String(value):text}catch(e){return String(value)}}
function renderDebugWatches(){if(!debuggerWatchList)return;debuggerWatchList.replaceChildren();if(!debuggerWatches.size){const empty=document.createElement("p");empty.className="debugger-empty";empty.textContent="Henüz izleme ifadesi yok.";debuggerWatchList.append(empty);return}debuggerWatches.forEach(name=>{const row=document.createElement("div");row.className="debugger-watch-row";const key=document.createElement("code");key.textContent=name;const value=document.createElement("span");if(Object.prototype.hasOwnProperty.call(currentDebugScope,name))value.textContent=debugValue(currentDebugScope[name]);else if(variableValues.has(name))value.textContent=variableValues.get(name).value;else value.textContent="— kapsam dışında";const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label",name+" izlemeyi kaldır");remove.addEventListener("click",()=>{debuggerWatches.delete(name);renderDebugWatches()});row.append(key,value,remove);debuggerWatchList.append(row)})}
function addDebugWatch(){const name=(debuggerWatchInput?.value||"").trim();if(!/^[A-Za-z_$][\w$]*$/.test(name)){showToast("Geçerli bir değişken adı gir.");return}debuggerWatches.add(name);debuggerWatchInput.value="";renderDebugWatches()}
document.getElementById("debugger-watch-add")?.addEventListener("click",addDebugWatch);
debuggerWatchInput?.addEventListener("keydown",event=>{if(event.key==="Enter")addDebugWatch()});
window.addEventListener("message",event=>{if(event.source!==$("#preview")?.contentWindow)return;const data=event.data||{};if(data.type==="htmlnotes-debug-stack")renderDebugStack(data.stack);if(data.type==="htmlnotes-debug-scope")renderDebugScope(data.name,data.scope);if(data.type==="htmlnotes-debug-line"){const pos=$("#debugger-position");if(pos)pos.textContent=data.functionName+" · Satır "+data.line}});
function handleVariableEvent(data){const previous=variableValues.get(data.name),changes=previous?(previous.changes+1):0;variableValues.set(data.name,{type:data.valueType||"unknown",value:data.value,changes:changes});renderVariableInspector();if(variableStatus)variableStatus.textContent=variableValues.size+" değişken izleniyor · son güncelleme: "+data.name}
document.addEventListener("click",e=>{if(e.target.id==="variable-inspector-toggle"){const opening=variablePanel.classList.contains("hidden");variablePanel.classList.toggle("hidden",!opening);e.target.setAttribute("aria-expanded",String(opening))}if(e.target.id==="variable-inspector-clear")clearVariableInspector()});
window.addEventListener("message",e=>{if(e.source!==$("#preview")?.contentWindow)return;if(e.data?.type==="htmlnotes-variable-event")handleVariableEvent(e.data);if(e.data?.type==="htmlnotes-variable-status"&&variableStatus)variableStatus.textContent=e.data.status});
window.addEventListener("message",e=>{if(e.source!==$("#preview")?.contentWindow||e.data?.type!=="htmlnotes-error")return;$("#studio-console").textContent="JavaScript hatası: "+e.data.message;$("#preview-status").textContent="ERROR"});
const originalRunCode=runCode;
runCode=function(){runStudio()};
const projectStoreKey="htmlnotes-project-workspace-v1";
function makeProject(name,files){return {id:"p"+Date.now()+Math.random().toString(36).slice(2,7),name,files:{html:files.html,css:files.css,js:files.js},extraFiles:{},folders:[],updatedAt:new Date().toISOString()}}
const legacyStudio=JSON.parse(localStorage.getItem(studioKey)||"null");
let studioProjects=JSON.parse(localStorage.getItem(projectStoreKey)||"null");
if(!Array.isArray(studioProjects)||!studioProjects.length)studioProjects=[makeProject("İlk Web Projem",legacyStudio||{html:starter,css:studioDefaults.css,js:studioDefaults.js})];
let activeProjectId=studioProjects[0].id;
function currentProject(){return studioProjects.find(p=>p.id===activeProjectId)||studioProjects[0]}
function persistProjects(){try{localStorage.setItem(projectStoreKey,JSON.stringify(studioProjects));localStorage.setItem(studioKey,JSON.stringify(getStudioValues()));const status=$("#studio-save-status");if(status){status.textContent="Kaydedildi";status.dataset.state="saved"}}catch(error){const status=$("#studio-save-status");if(status){status.textContent="Kayıt başarısız";status.dataset.state="error"}showToast("Tarayıcı depolaması dolu olabilir. Projeyi ZIP olarak dışa aktar.")}}
let autosaveTimer=null;
function scheduleProjectAutosave(){const status=$("#studio-save-status");if(status){status.textContent="Kaydediliyor…";status.dataset.state="saving"}clearTimeout(autosaveTimer);autosaveTimer=setTimeout(()=>{syncCurrentProject();persistProjects()},650)}
function projectSnapshot(){const p=currentProject();return {id:"v"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),createdAt:new Date().toISOString(),files:{...p.files},extraFiles:{...(p.extraFiles||{})},folders:[...(p.folders||[])]}}
function saveProjectVersion(){const p=currentProject();if(!p)return;syncCurrentProject();p.versions=Array.isArray(p.versions)?p.versions:[];const snapshot=projectSnapshot();const last=p.versions[0];if(last&&JSON.stringify({files:last.files,extraFiles:last.extraFiles,folders:last.folders})===JSON.stringify({files:snapshot.files,extraFiles:snapshot.extraFiles,folders:snapshot.folders})){persistProjects();return false}p.versions.unshift(snapshot);p.versions=p.versions.slice(0,20);persistProjects();return true}
function renderVersionHistory(){const p=currentProject(),select=$("#studio-version-select"),empty=$("#studio-version-empty"),restore=$("#studio-version-restore");if(!p||!select)return;const versions=Array.isArray(p.versions)?p.versions:[];select.innerHTML=versions.map((v,i)=>'<option value="'+i+'">'+new Date(v.createdAt).toLocaleString("tr-TR")+' · Sürüm '+(versions.length-i)+'</option>').join("");select.disabled=!versions.length;restore.disabled=!versions.length;empty.classList.toggle("hidden",!!versions.length)}
function restoreProjectVersion(){const p=currentProject(),index=Number($("#studio-version-select").value),selected=p?.versions?.[index];if(!selected)return;if(!confirm("Seçilen sürümü geri yüklemek istiyor musun? Mevcut içerik yeni bir sürüm olarak korunacak."))return;const version=JSON.parse(JSON.stringify(selected));saveProjectVersion();p.files={...version.files};p.extraFiles={...(version.extraFiles||{})};p.folders=[...(version.folders||[])];activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(p.files);renderFileExplorer();renderFileTabs();runStudio();persistProjects();renderVersionHistory();$("#version-history-panel").classList.add("hidden");showToast("Seçilen proje sürümü geri yüklendi.")}
function syncCurrentProject(){const p=currentProject();if(!p)return;if(activeFilePath&&!isCoreFile(activeFilePath)){writeActiveFile()}else{p.files=getStudioValues()}p.updatedAt=new Date().toISOString()}
function renderProjectSelector(){const select=$("#studio-project-select");if(!select)return;select.innerHTML=studioProjects.map(p=>'<option value="'+p.id+'">'+escapeBuilder(p.name)+'</option>').join("");select.value=activeProjectId}
function switchProject(id){clearTimeout(autosaveTimer);syncCurrentProject();const p=studioProjects.find(x=>x.id===id);if(!p)return;activeProjectId=id;activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(p.files);renderProjectSelector();renderFileExplorer();renderFileTabs();runStudio();persistProjects();showToast(p.name+" açıldı.")}
function createProject(){syncCurrentProject();const count=studioProjects.length+1;const p=makeProject("Yeni Proje "+count,{html:starter,css:studioDefaults.css,js:studioDefaults.js});studioProjects.push(p);activeProjectId=p.id;activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(p.files);renderProjectSelector();renderFileExplorer();renderFileTabs();runStudio();persistProjects();showToast("Yeni proje oluşturuldu.")}
function duplicateProject(){syncCurrentProject();const p=currentProject();if(!p)return;const copy=makeProject(p.name+" kopyası",{...p.files});copy.extraFiles={...(p.extraFiles||{})};copy.folders=[...(p.folders||[])];studioProjects.push(copy);activeProjectId=copy.id;activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(copy.files);renderProjectSelector();renderFileExplorer();renderFileTabs();persistProjects();runStudio();showToast("Proje kopyalandı.")}
function deleteProject(){clearTimeout(autosaveTimer);if(studioProjects.length===1){showToast("Son projeyi silemezsin. Önce yeni proje oluştur.");return}const p=currentProject();studioProjects=studioProjects.filter(x=>x.id!==p.id);activeProjectId=studioProjects[0].id;activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(currentProject().files);renderProjectSelector();renderFileExplorer();renderFileTabs();persistProjects();runStudio();showToast("Proje silindi.")}
function crc32(bytes){let crc=-1;for(let i=0;i<bytes.length;i++){crc^=bytes[i];for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return(crc^-1)>>>0}
function zipStore(files){const encoder=new TextEncoder(),local=[],central=[];let offset=0;for(const file of files){const name=encoder.encode(file.name),data=encoder.encode(file.content),crc=crc32(data),localHeader=new Uint8Array(30+name.length),lv=new DataView(localHeader.buffer);lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0,true);lv.setUint16(8,0,true);lv.setUint16(12,0x0021,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,name.length,true);localHeader.set(name,30);local.push(localHeader,data);const ch=new Uint8Array(46+name.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0,true);cv.setUint16(10,0,true);cv.setUint16(14,0x0021,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);ch.set(name,46);central.push(ch);offset+=localHeader.length+data.length}const centralSize=central.reduce((n,x)=>n+x.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,centralSize,true);ev.setUint32(16,offset,true);return new Blob([...local,...central,end],{type:"application/zip"})}

async function importProjectZip(file){
 if(!file||!/\.zip$/i.test(file.name)){showToast("Lütfen bir .zip dosyası seç.");return}
 if(file.size>25*1024*1024){showToast("ZIP dosyası en fazla 25 MB olabilir.");return}
 const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer);
 const read32=(offset)=>view.getUint32(offset,true),read16=(offset)=>view.getUint16(offset,true);
 let eocd=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--){if(read32(i)===0x06054b50){eocd=i;break}}
 if(eocd<0)throw new Error("ZIP dizini bulunamadı veya dosya bozuk.");
 const entries=read16(eocd+10),centralOffset=read32(eocd+16);
 if(entries>2000)throw new Error("ZIP içinde 2000'den fazla dosya var.");
 const decoder=new TextDecoder("utf-8",{fatal:false}),imported={},folders=new Set();
 let cursor=centralOffset,total=0;
 for(let n=0;n<entries;n++){
  if(read32(cursor)!==0x02014b50)throw new Error("ZIP dosya dizini okunamadı.");
  const flags=read16(cursor+8),method=read16(cursor+10),expectedCrc=read32(cursor+16),compressedSize=read32(cursor+20),size=read32(cursor+24),nameLength=read16(cursor+28),extraLength=read16(cursor+30),commentLength=read16(cursor+32),localOffset=read32(cursor+42);
  const path=decoder.decode(bytes.slice(cursor+46,cursor+46+nameLength));cursor+=46+nameLength+extraLength+commentLength;
  if(flags&1)throw new Error("Şifreli ZIP dosyaları desteklenmiyor.");if(size===0xffffffff||compressedSize===0xffffffff||localOffset===0xffffffff)throw new Error("ZIP64 arşivleri şu anda desteklenmiyor.");if(path.endsWith("/")){folders.add(path.replace(/\/$/,""));continue}
  if(path.startsWith("/")||path.includes("\\")||path.split("/").some(part=>!part||part==="."||part===".."))continue;
  if(!/\.(html|css|js)$/i.test(path))continue;
  if(size>5*1024*1024||(total+=size)>20*1024*1024)throw new Error("Aktarılacak metin dosyaları 20 MB sınırını aşıyor.");
  if(read32(localOffset)!==0x04034b50)throw new Error("ZIP yerel dosya başlığı okunamadı.");
  const localName=read16(localOffset+26),localExtra=read16(localOffset+28),dataStart=localOffset+30+localName+localExtra;
  const compressed=bytes.slice(dataStart,dataStart+compressedSize);let data;
  if(method===0)data=compressed;
  else if(method===8){if(typeof DecompressionStream==="undefined")throw new Error("Bu tarayıcı DEFLATE ZIP açmayı desteklemiyor.");const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));data=new Uint8Array(await new Response(stream).arrayBuffer())}
  else throw new Error("Desteklenmeyen ZIP sıkıştırma yöntemi: "+method);
  if(data.length!==size||crc32(data)!==expectedCrc)throw new Error("ZIP dosya doğrulaması başarısız: "+path);
  const content=decoder.decode(data);if(/^(index\.html|styles\.css|script\.js)$/i.test(path))continue;imported[path]=content;
  const parts=path.split("/");for(let k=1;k<parts.length;k++)folders.add(parts.slice(0,k).join("/"));
 }
 const htmlPath=Object.keys(imported).find(path=>/^index\.html$/i.test(path));
 const cssPath=Object.keys(imported).find(path=>/^styles\.css$/i.test(path));
 const jsPath=Object.keys(imported).find(path=>/^script\.js$/i.test(path));
 const projectFiles={html:htmlPath?imported[htmlPath]:"<!doctype html>\n<html lang=\"tr\">\n<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Imported Project</title></head>\n<body><h1>Imported Project</h1></body>\n</html>",css:cssPath?imported[cssPath]:"",js:jsPath?imported[jsPath]:""};
 if(htmlPath)delete imported[htmlPath];if(cssPath)delete imported[cssPath];if(jsPath)delete imported[jsPath];
 const name=file.name.replace(/\.zip$/i,"").slice(0,60)||"Imported Project";
 const project=makeProject(name,projectFiles);project.extraFiles=imported;project.folders=[...folders];studioProjects.push(project);activeProjectId=project.id;activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];setStudioValues(project.files);renderProjectSelector();renderFileExplorer();renderFileTabs();runStudio();persistProjects();showToast("ZIP içe aktarıldı: "+(Object.keys(imported).length+3)+" dosya.");
}

function exportProjectZip(project){syncCurrentProject();const p=project||currentProject();const zipFiles=[{name:"index.html",content:p.files.html},{name:"styles.css",content:p.files.css},{name:"script.js",content:p.files.js},...Object.entries(p.extraFiles||{}).map(([name,content])=>({name,content})),{name:"README.txt",content:"HTML Notes project: "+p.name+"\nFiles: index.html, styles.css, script.js"+Object.keys(p.extraFiles||{}).join(", ")+"\nOpen index.html in your browser."}];const blob=zipStore(zipFiles);const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".zip";a.click();URL.revokeObjectURL(url);showToast("Proje ZIP paketi hazır.")}
document.addEventListener("input",e=>{if(["code-editor","css-editor","js-editor"].includes(e.target.id)){writeActiveFile();persistProjects()}});
document.addEventListener("change",e=>{if(e.target.id==="studio-project-select")switchProject(e.target.value)});
document.addEventListener("change",async e=>{if(e.target.id==="project-zip-input"&&e.target.files?.[0]){try{await importProjectZip(e.target.files[0])}catch(error){showToast("ZIP içe aktarma başarısız: "+error.message)}finally{e.target.value=""}}});
document.addEventListener("click",e=>{const rf=e.target.closest("[data-rename-file]");if(rf){e.stopPropagation();renameWorkspaceFile(rf.dataset.renameFile);return}const df=e.target.closest("[data-delete-folder]");if(df){e.stopPropagation();deleteWorkspaceFolder(df.dataset.deleteFolder);return}const rfo=e.target.closest("[data-rename-folder]");if(rfo){e.stopPropagation();renameWorkspaceFolder(rfo.dataset.renameFolder);return}const del=e.target.closest("[data-delete-file]");if(del){e.stopPropagation();deleteWorkspaceFile(del.dataset.deleteFile);return}const close=e.target.closest("[data-close-file]");if(close){e.stopPropagation();closeWorkspaceTab(close.dataset.closeFile);return}const open=e.target.closest("[data-open-file]");if(open){openProjectFile(open.dataset.openFile);return}if(e.target.id==="workspace-search")workspaceFindReplace();if(e.target.id==="file-new")createWorkspaceFile();if(e.target.id==="folder-new")createWorkspaceFolder();if(e.target.id==="file-import-trigger")$("#project-zip-input").click();if(e.target.id==="file-export")exportProjectZip();if(e.target.id==="project-new")createProject();if(e.target.id==="project-duplicate")duplicateProject();if(e.target.id==="project-delete")deleteProject();if(e.target.id==="project-export-zip")exportProjectZip()});

const coreFilePaths={html:"index.html",css:"styles.css",js:"script.js"};
let activeFilePath="index.html",openFilePaths=["index.html","styles.css","script.js"];
function fileLanguage(path){const ext=path.split(".").pop().toLowerCase();return ext==="css"?"css":ext==="js"?"js":"html"}
function isCoreFile(path){return Object.values(coreFilePaths).includes(path)}
function editorForLanguage(lang){return $("#"+(lang==="html"?"code-editor":lang+"-editor"))}
function readActiveBuffer(){const lang=fileLanguage(activeFilePath);return editorForLanguage(lang)?.value||""}
function writeActiveFile(){const p=currentProject();if(!p||!activeFilePath)return;const content=readActiveBuffer();if(isCoreFile(activeFilePath)){const key=Object.keys(coreFilePaths).find(k=>coreFilePaths[k]===activeFilePath);p.files[key]=content}else{p.extraFiles=p.extraFiles||{};p.extraFiles[activeFilePath]=content}p.updatedAt=new Date().toISOString()}
function readProjectFile(project,path){if(isCoreFile(path)){const key=Object.keys(coreFilePaths).find(k=>coreFilePaths[k]===path);return project.files[key]||""}return project.extraFiles?.[path]||""}
function openProjectFile(path){const p=currentProject();if(!p)return;if(activeFilePath)writeActiveFile();if(!isCoreFile(path)&&!Object.prototype.hasOwnProperty.call(p.extraFiles||{},path))return;activeFilePath=path;const lang=fileLanguage(path);setActiveEditor(lang);editorForLanguage(lang).value=readProjectFile(p,path);if(typeof refreshAllHighlights==="function")refreshAllHighlights();refreshLineNumbers();if(!openFilePaths.includes(path))openFilePaths.push(path);renderFileExplorer();renderFileTabs();$("#active-filename").textContent=path;$("#active-language").textContent=lang.toUpperCase();editorForLanguage(lang).focus()}
function renderFileExplorer(){const p=currentProject(),tree=$("#file-tree");if(!p||!tree)return;p.extraFiles=p.extraFiles||{};p.folders=p.folders||[];const files=[...Object.values(coreFilePaths),...Object.keys(p.extraFiles)].sort((a,b)=>a.localeCompare(b));const folders=[...p.folders].sort();tree.innerHTML=folders.map(folder=>'<div class="file-tree-folder" role="treeitem"><span>▾</span><span class="folder-name">'+escapeBuilder(folder)+'</span><span class="folder-actions"><span data-rename-folder="'+escapeBuilder(folder)+'" title="Klasörü yeniden adlandır">✎</span><span data-delete-folder="'+escapeBuilder(folder)+'" title="Klasörü sil">×</span></span></div>').join("")+files.map(path=>'<button class="file-tree-item'+(path===activeFilePath?" active":"")+'" role="treeitem" data-open-file="'+escapeBuilder(path)+'"><span class="file-type-icon '+fileLanguage(path)+'">'+(fileLanguage(path)==="html"?"◇":fileLanguage(path)==="css"?"#":"JS")+'</span><span>'+escapeBuilder(path)+'</span>'+(isCoreFile(path)?'':'<span class="file-actions"><span data-rename-file="'+escapeBuilder(path)+'" title="Yeniden adlandır">✎</span><span class="file-delete" data-delete-file="'+escapeBuilder(path)+'" title="Dosyayı sil">×</span></span>')+'</button>').join("");$("#file-count").textContent=files.length+" dosya · "+folders.length+" klasör";filterFileTree($("#file-tree-search")?.value||"") }
function renderFileTabs(){const tabs=$("#studio-file-tabs");if(!tabs)return;tabs.innerHTML=openFilePaths.filter(path=>isCoreFile(path)||Object.prototype.hasOwnProperty.call(currentProject().extraFiles||{},path)).map(path=>'<button class="studio-tab'+(path===activeFilePath?" active":"")+'" data-open-file="'+escapeBuilder(path)+'">'+escapeBuilder(path.split("/").pop())+(isCoreFile(path)?'':'<span class="tab-close" data-close-file="'+escapeBuilder(path)+'">×</span>')+'</button>').join("")}
function createWorkspaceFile(){const raw=prompt("Dosya yolu ve adı (ör. components/card.html):","components/new-file.html");if(!raw)return;const path=raw.trim().replace(/^\/+|\/+$/g,"");if(!path||path.split("/").some(x=>!x||x==="."||x==="..")||!/\.(html|css|js)$/i.test(path)){showToast("Yalnızca geçerli .html, .css veya .js dosyası oluşturabilirsin.");return}const p=currentProject();if(isCoreFile(path)||Object.prototype.hasOwnProperty.call(p.extraFiles||{},path)){showToast("Bu dosya zaten mevcut.");return}writeActiveFile();p.extraFiles=p.extraFiles||{};const lang=fileLanguage(path);p.extraFiles[path]=lang==="html"?"<!-- "+path+" -->\n":lang==="css"?"/* "+path+" */\n":"// "+path+"\n";const folder=path.includes("/")?path.slice(0,path.lastIndexOf("/")):"";p.folders=p.folders||[];if(folder&&!p.folders.includes(folder))p.folders.push(folder);openProjectFile(path);persistProjects();showToast(path+" oluşturuldu.")}
function createWorkspaceFolder(){const raw=prompt("Klasör adı (ör. components):","components");if(!raw)return;const folder=raw.trim().replace(/^\/+|\/+$/g,"");if(!folder||folder.split("/").some(x=>!x||x==="."||x==="..")){showToast("Geçerli bir klasör adı gir.");return}const p=currentProject();p.folders=p.folders||[];if(!p.folders.includes(folder))p.folders.push(folder);renderFileExplorer();persistProjects();showToast("Klasör oluşturuldu: "+folder)}
function deleteWorkspaceFile(path){if(isCoreFile(path))return;const p=currentProject();if(!Object.prototype.hasOwnProperty.call(p.extraFiles||{},path))return;if(!confirm(path+" dosyasını silmek istiyor musun?"))return;writeActiveFile();delete p.extraFiles[path];openFilePaths=openFilePaths.filter(x=>x!==path);if(activeFilePath===path){activeFilePath="index.html";setActiveEditor("html");$("#code-editor").value=p.files.html;refreshAllHighlights()}renderFileExplorer();renderFileTabs();$("#active-filename").textContent=activeFilePath;persistProjects();showToast("Dosya silindi.")}
function closeWorkspaceTab(path){if(isCoreFile(path))return;writeActiveFile();openFilePaths=openFilePaths.filter(x=>x!==path);if(activeFilePath===path){const next=openFilePaths[openFilePaths.length-1]||"index.html";openProjectFile(next)}else renderFileTabs();persistProjects()}

function renameWorkspaceFile(path){
 const p=currentProject();if(!Object.prototype.hasOwnProperty.call(p.extraFiles||{},path))return;
 const next=prompt("Yeni dosya yolu:",path);if(!next||next===path)return;
 const clean=next.trim(),parts=clean.split("/");
 if(!clean||parts.some(x=>!x||x==="."||x==="..")||!["html","css","js"].includes(clean.split(".").pop().toLowerCase())||isCoreFile(clean)||Object.prototype.hasOwnProperty.call(p.extraFiles,clean)){showToast("Geçersiz veya kullanılan dosya adı.");return}
 writeActiveFile();p.extraFiles[clean]=p.extraFiles[path];delete p.extraFiles[path];
 if(activeFilePath===path)activeFilePath=clean;openFilePaths=openFilePaths.map(x=>x===path?clean:x);
 const folder=clean.includes("/")?clean.slice(0,clean.lastIndexOf("/")):"";p.folders=p.folders||[];if(folder&&!p.folders.includes(folder))p.folders.push(folder);
 renderFileExplorer();renderFileTabs();$("#active-filename").textContent=activeFilePath;persistProjects();showToast("Dosya yeniden adlandırıldı.");
}
function renameWorkspaceFolder(folder){
 const p=currentProject(),next=prompt("Yeni klasör yolu:",folder);if(!next||next===folder)return;
 const clean=next.trim();if(!clean||clean.split("/").some(x=>!x||x==="."||x==="..")||(p.folders||[]).includes(clean)){showToast("Geçersiz veya kullanılan klasör adı.");return}
 const entries=Object.keys(p.extraFiles||{}).filter(path=>path.startsWith(folder+"/"));
 for(const path of entries){const renamed=clean+path.slice(folder.length);if(Object.prototype.hasOwnProperty.call(p.extraFiles,renamed)){showToast("Hedef klasörde aynı isimli dosya var.");return}}
 const moved={};for(const path of entries){moved[clean+path.slice(folder.length)]=p.extraFiles[path];delete p.extraFiles[path]}
 Object.assign(p.extraFiles,moved);p.folders=(p.folders||[]).filter(x=>x!==folder&&!x.startsWith(folder+"/"));p.folders.push(clean);
 if(activeFilePath.startsWith(folder+"/"))activeFilePath=clean+activeFilePath.slice(folder.length);
 openFilePaths=openFilePaths.map(x=>x.startsWith(folder+"/")?clean+x.slice(folder.length):x);
 renderFileExplorer();renderFileTabs();$("#active-filename").textContent=activeFilePath;persistProjects();showToast("Klasör yeniden adlandırıldı.");
}
function deleteWorkspaceFolder(folder){
 const p=currentProject(),files=Object.keys(p.extraFiles||{}).filter(path=>path.startsWith(folder+"/"));
 if(!confirm(folder+" klasörünü ve içindeki "+files.length+" dosyayı silmek istiyor musun?"))return;
 if(files.includes(activeFilePath)){activeFilePath="index.html";setActiveEditor("html");$("#code-editor").value=p.files.html;refreshAllHighlights()}
 files.forEach(path=>delete p.extraFiles[path]);openFilePaths=openFilePaths.filter(path=>!path.startsWith(folder+"/"));
 p.folders=(p.folders||[]).filter(x=>x!==folder&&!x.startsWith(folder+"/"));
 renderFileExplorer();renderFileTabs();$("#active-filename").textContent=activeFilePath;persistProjects();showToast("Klasör ve içeriği silindi.");
}
function workspaceFindReplace(){
 const p=currentProject();writeActiveFile();const find=prompt("Projede aranacak metin:");if(find===null||find==="")return;
 const replacement=prompt("Yerine yazılacak metin:");if(replacement===null)return;let count=0;
 for(const key of ["html","css","js"]){const parts=(p.files[key]||"").split(find);count+=parts.length-1;p.files[key]=parts.join(replacement)}
 p.extraFiles=p.extraFiles||{};for(const path of Object.keys(p.extraFiles)){const parts=p.extraFiles[path].split(find);count+=parts.length-1;p.extraFiles[path]=parts.join(replacement)}
 editorForLanguage(fileLanguage(activeFilePath)).value=readProjectFile(p,activeFilePath);refreshAllHighlights();persistProjects();runStudio();showToast(count+" eşleşme değiştirildi.");
}


const firstProject=currentProject();setStudioValues(firstProject.files);renderProjectSelector();setActiveEditor("html");activeFilePath="index.html";openFilePaths=["index.html","styles.css","script.js"];renderFileExplorer();renderFileTabs();runStudio();persistProjects();

function renderProjectDashboard(){const grid=$("#project-dashboard-grid"),summary=$("#project-dashboard-summary");if(!grid||!summary)return;const query=($("#project-dashboard-search")?.value||"").trim().toLocaleLowerCase("tr");const visible=studioProjects.filter(p=>p.name.toLocaleLowerCase("tr").includes(query));summary.innerHTML='<article><strong>'+studioProjects.length+'</strong><span>Toplam proje</span></article><article><strong>'+studioProjects.reduce((n,p)=>n+Object.values(p.files||{}).reduce((m,v)=>m+(v||"").length,0),0).toLocaleString("tr")+'</strong><span>Toplam kod karakteri</span></article><article><strong>'+studioProjects.filter(p=>p.id===activeProjectId).length+'</strong><span>Aktif proje</span></article>';grid.innerHTML=visible.map(p=>'<article class="project-dashboard-card"><div class="project-card-top"><span class="project-card-icon">&lt;/&gt;</span><span class="project-card-date">'+(p.updatedAt?new Date(p.updatedAt).toLocaleDateString("tr-TR"):"Yeni")+'</span></div><h3>'+escapeBuilder(p.name)+'</h3><p>HTML, CSS ve JavaScript projesi</p><div class="project-card-files"><span>HTML</span><span>CSS</span><span>JS</span></div><div class="project-card-actions"><button class="primary-button" data-dashboard-open="'+p.id+'">Projeyi aç</button><button class="secondary-button" data-dashboard-duplicate="'+p.id+'" aria-label="Projeyi çoğalt">⧉</button><button class="secondary-button" data-dashboard-zip="'+p.id+'" aria-label="ZIP indir">↓</button></div></article>').join("")||'<div class="project-dashboard-empty">Aramana uygun proje bulunamadı.</div>'}
document.addEventListener("input",e=>{if(e.target.id==="project-dashboard-search")renderProjectDashboard()});
document.addEventListener("click",e=>{if(e.target.id==="dashboard-new-project"){createProject();showView("playground");return}const open=e.target.closest("[data-dashboard-open]");if(open){switchProject(open.dataset.dashboardOpen);showView("playground");return}const duplicate=e.target.closest("[data-dashboard-duplicate]");if(duplicate){const p=studioProjects.find(x=>x.id===duplicate.dataset.dashboardDuplicate);if(p){const copy=makeProject(p.name+" kopyası",{...p.files});studioProjects.push(copy);activeProjectId=copy.id;persistProjects();renderProjectDashboard();showToast("Proje kopyalandı.")}return}const zip=e.target.closest("[data-dashboard-zip]");if(zip){const p=studioProjects.find(x=>x.id===zip.dataset.dashboardZip);if(p){exportProjectZip(p)}return}});



/* HTML Arcade mini-games */
const arcadeData={
match:[
{tag:"<h1>",meaning:"En önemli sayfa başlığı"},
{tag:"<p>",meaning:"Paragraf metni"},
{tag:"<a>",meaning:"Bağlantı oluşturur"},
{tag:"<img>",meaning:"Sayfaya görsel ekler"},
{tag:"<ul>",meaning:"Sırasız liste"},
{tag:"<form>",meaning:"Kullanıcı girdilerini toplar"}
],
bugs:[
{title:"Görsel erişilebilirliği",code:'<img src="cat.jpg">',choices:["img etiketinde alt metni eksik","src yerine href kullanılmalı","img etiketi kapatılmalı"],answer:0,explain:"Görselin amacını açıklayan alt metni ekle: alt=\"Kedi\"."},
{title:"Bağlantı hedefi",code:'<a>OpenAI</a>',choices:["a etiketi yerine p kullanılmalı","href özelliği eksik","a etiketi kapanmıyor"],answer:1,explain:"Bağlantının hedefi href özelliğiyle belirtilir."},
{title:"Liste yapısı",code:'<ul><p>Elma</p></ul>',choices:["ul içinde li kullanılmalı","ul etiketi başlık olmalı","p etiketi alt özelliği almalı"],answer:0,explain:"Liste öğeleri ul veya ol içinde li etiketiyle tanımlanır."},
{title:"Form etiketi",code:'<label for="email">E-posta</label><input id="name" type="email">',choices:["input type number olmalı","label for ile input id eşleşmeli","form etiketi kapatılmamalı"],answer:1,explain:"label for değeri, ilişkili input alanının id değeriyle aynı olmalıdır."}
],
boss:[
{q:"Bir sayfada ana içerik alanını hangi semantik etiket belirtir?",o:["<section>","<main>","<aside>","<footer>"],a:1,e:"main, sayfanın baskın ve ana içeriğini belirtir."},
{q:"Bir form alanını açıklayan etiketi input ile bağlamak için ne kullanılır?",o:["label for ve input id","label src ve input href","name ve class","title ve alt"],a:0,e:"label for değeri input id ile eşleşir."},
{q:"Tablo sütunlarını birleştiren özellik hangisidir?",o:["rowspan","colspan","merge","spanrow"],a:1,e:"colspan bir hücrenin kaç sütuna yayılacağını belirler."},
{q:"Aşağıdakilerden hangisi görsel için doğru erişilebilirlik yaklaşımıdır?",o:["alt metnini her zaman dosya adı yapmak","Görseli açıklayan anlamlı alt metin vermek","Görselde alt kullanmamak","Açıklamayı yalnızca title içine yazmak"],a:1,e:"Alt metin görselin işlevini veya anlamını bağlama göre açıklar."},
{q:"Sayfa navigasyon bağlantılarını hangi semantik etiket gruplar?",o:["<nav>","<article>","<figure>","<time>"],a:0,e:"nav, sayfa veya site içi gezinme bağlantılarını gruplar."}
]};
let matchSelections={left:null,right:null,matched:[]},bugIndex=0,bossIndex=0,bossScore=0,bossAnswered=false;
function arcadeTab(name){document.querySelectorAll("[data-game]").forEach(b=>b.classList.toggle("selected",b.dataset.game===name));if(name==="match")renderMatch();if(name==="bug")renderBug();if(name==="boss")renderBoss()}
function renderMatch(){matchSelections={left:null,right:null,matched:[]};const left=[...arcadeData.match].sort(()=>Math.random()-.5),right=[...arcadeData.match].sort(()=>Math.random()-.5);matchSelections.left=left;matchSelections.right=right;const root=$("#arcade-stage");root.innerHTML='<div class="arcade-card"><div class="arcade-head"><div><div class="eyebrow">OYUN 01 · EŞLEŞTİR</div><h2>Doğru etiketi bul</h2><p>Soldaki HTML etiketini sağdaki açıklamayla eşleştir. Sürükleyebilir veya sırayla dokunabilirsin.</p></div><span class="xp-pill">+30 XP</span></div><div class="match-board"><div><h3>HTML etiketleri</h3><div class="match-list">'+left.map((x,i)=>'<button draggable="true" class="match-item" data-left="'+i+'">'+x.tag+'</button>').join("")+'</div></div><div><h3>Görevleri</h3><div class="match-list">'+right.map((x,i)=>'<button class="match-item match-target" data-right="'+i+'">'+x.meaning+'</button>').join("")+'</div></div></div><div id="match-feedback" class="mission-feedback">Eşleşme: 0 / 6</div><button id="match-reset" class="secondary-button">Yeniden karıştır</button></div>'}
function matchTry(li,ri){if(matchSelections.matched.includes(li)||matchSelections.matched.includes("r"+ri))return;const a=matchSelections.left[li],b=matchSelections.right[ri],ok=a.tag===b.tag;const feedback=$("#match-feedback");if(ok){matchSelections.matched.push(li,"r"+ri);document.querySelector('[data-left="'+li+'"]').classList.add("matched");document.querySelector('[data-right="'+ri+'"]').classList.add("matched");feedback.textContent="Doğru eşleşme! "+(matchSelections.matched.length/2)+" / 6";feedback.className="mission-feedback success";if(matchSelections.matched.length===12){if(!gameState.challenges.includes("arcade-match")){gameState.challenges.push("arcade-match");gameState.xp+=30;saveGame();showToast("Etiket ustası! +30 XP");}feedback.textContent="Harika! Tüm etiketleri doğru eşleştirdin. +30 XP";}}else{feedback.textContent="Bu eşleşme doğru değil. Tekrar dene.";feedback.className="mission-feedback error";}}
function renderBug(){const item=arcadeData.bugs[bugIndex%arcadeData.bugs.length];$("#arcade-stage").innerHTML='<div class="arcade-card"><div class="arcade-head"><div><div class="eyebrow">OYUN 02 · HATA AVCISI</div><h2>'+item.title+'</h2><p>Kod parçasını incele ve doğru problemi seç.</p></div><span class="xp-pill">+20 XP</span></div><pre class="bug-code"><code>'+item.code.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</code></pre><div class="bug-options">'+item.choices.map((c,i)=>'<button class="quiz-option" data-bug="'+i+'">'+c+'</button>').join("")+'</div><div id="bug-feedback" class="mission-feedback"></div><button id="bug-next" class="primary-button" disabled>Sonraki hata →</button><div class="game-count">Soru '+(bugIndex%arcadeData.bugs.length+1)+' / '+arcadeData.bugs.length+'</div></div>'}
function renderBoss(){const q=arcadeData.boss[bossIndex];if(!q){const cleared=bossScore>=4;$("#arcade-stage").innerHTML='<div class="arcade-card boss-result"><div class="eyebrow">BÖLÜM SONU</div><h2>'+(cleared?"Boss yenildi! 🏆":"Bir tur daha dene!")+'</h2><p>Sonucun: '+bossScore+' / '+arcadeData.boss.length+'</p><p>'+(cleared?"HTML temel bilgilerini başarıyla kanıtladın.":"Boss sınavını geçmek için en az 4 doğru cevap gerekiyor.")+'</p><button class="primary-button" id="boss-retry">Yeniden dene</button></div>';if(cleared&&!gameState.challenges.includes("arcade-boss")){gameState.challenges.push("arcade-boss");gameState.xp+=100;gameState.badges.push("boss-slayer");saveGame();showToast("Boss Ustası rozeti ve +100 XP!");}return}$("#arcade-stage").innerHTML='<div class="arcade-card"><div class="arcade-head"><div><div class="eyebrow">OYUN 03 · BOSS SINAVI</div><h2>HTML Bilgi Ustası</h2><p>En az 4 doğru cevap vererek boss sınavını geç.</p></div><span class="xp-pill">+100 XP</span></div><div class="quiz-progress"><span style="width:'+((bossIndex)/arcadeData.boss.length*100)+'%"></span></div><div class="game-count">Soru '+(bossIndex+1)+' / '+arcadeData.boss.length+' · Doğru: '+bossScore+'</div><div class="quiz-question">'+q.q+'</div>'+q.o.map((o,i)=>'<button class="quiz-option" data-boss="'+i+'">'+o.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</button>').join("")+'<div id="boss-feedback" class="mission-feedback"></div><button id="boss-next" class="primary-button" disabled>'+(bossIndex===arcadeData.boss.length-1?"Sonucu gör":"Sonraki soru →")+'</button></div>'}
document.addEventListener("click",e=>{
const game=e.target.closest("[data-game]");if(game){arcadeTab(game.dataset.game);return}
const left=e.target.closest("[data-left]");if(left){const li=Number(left.dataset.left);const ri=matchSelections.pendingRight;if(ri!==undefined){delete matchSelections.pendingRight;matchTry(li,ri)}else matchSelections.pendingLeft=li;left.classList.add("selected");return}
const right=e.target.closest("[data-right]");if(right){const ri=Number(right.dataset.right);if(matchSelections.pendingLeft!==undefined){const li=matchSelections.pendingLeft;delete matchSelections.pendingLeft;matchTry(li,ri)}else matchSelections.pendingRight=ri;right.classList.add("selected");return}
const bug=e.target.closest("[data-bug]");if(bug){const item=arcadeData.bugs[bugIndex%arcadeData.bugs.length],choice=Number(bug.dataset.bug),ok=choice===item.answer;document.querySelectorAll("[data-bug]").forEach((b,i)=>{b.disabled=true;if(i===item.answer)b.classList.add("correct");if(i===choice&&!ok)b.classList.add("wrong")});$("#bug-feedback").textContent=(ok?"Doğru yakaladın! ":"Henüz değil. ")+item.explain;$("#bug-feedback").className="mission-feedback "+(ok?"success":"error");$("#bug-next").disabled=false;const bugKey="bug-"+(bugIndex%arcadeData.bugs.length);if(ok&&!gameState.challenges.includes(bugKey)){gameState.challenges.push(bugKey);gameState.xp+=20;saveGame();showToast("+20 XP");}return}
if(e.target.id==="bug-next"){bugIndex++;renderBug();return}
const boss=e.target.closest("[data-boss]");if(boss&&!bossAnswered){bossAnswered=true;const q=arcadeData.boss[bossIndex],choice=Number(boss.dataset.boss),ok=choice===q.a;document.querySelectorAll("[data-boss]").forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===choice&&!ok)b.classList.add("wrong")});if(ok)bossScore++;$("#boss-feedback").textContent=(ok?"Doğru! ":"Yanlış. ")+q.e;$("#boss-feedback").className="mission-feedback "+(ok?"success":"error");$("#boss-next").disabled=false;return}
if(e.target.id==="boss-next"){bossIndex++;bossAnswered=false;renderBoss();return}
if(e.target.id==="boss-retry"){bossIndex=0;bossScore=0;bossAnswered=false;renderBoss();return}
if(e.target.id==="match-reset")renderMatch();
});
document.addEventListener("dragstart",e=>{const item=e.target.closest("[data-left]");if(item)e.dataTransfer.setData("text/plain",item.dataset.left)});
document.addEventListener("dragover",e=>{if(e.target.closest("[data-right]"))e.preventDefault()});
document.addEventListener("drop",e=>{const target=e.target.closest("[data-right]");if(!target)return;e.preventDefault();matchTry(Number(e.dataTransfer.getData("text/plain")),Number(target.dataset.right))});

if(document.querySelector('#arcade-stage'))renderMatch();

/* Searchable HTML reference library */
const htmlReference=[
{tag:"<!DOCTYPE html>",category:"Belge",title:"Belge türü bildirimi",desc:"Tarayıcıya belgenin HTML5 standardında olduğunu bildirir.",example:"<!DOCTYPE html>"},
{tag:"<html>",category:"Belge",title:"Kök element",desc:"HTML belgesindeki diğer tüm elementleri kapsar. lang niteliği sayfa dilini belirtir.",example:'<html lang="tr">\n  ...\n</html>'},
{tag:"<head>",category:"Belge",title:"Belge üst bilgisi",desc:"Başlık, karakter seti, açıklama ve stil bağlantısı gibi sayfa bilgilerini içerir.",example:"<head>\n  <meta charset=\"UTF-8\">\n  <title>Sayfam</title>\n</head>"},
{tag:"<meta>",category:"Belge",title:"Metadata",desc:"Karakter seti, viewport ve açıklama gibi belge metaverilerini tanımlar.",example:'<meta name="viewport" content="width=device-width, initial-scale=1.0>'},
{tag:"<title>",category:"Belge",title:"Sayfa başlığı",desc:"Tarayıcı sekmesinde ve arama sonuçlarında kullanılan belge başlığını belirtir.",example:"<title>HTML Öğreniyorum</title>"},
{tag:"<body>",category:"Belge",title:"Görünen içerik",desc:"Kullanıcının sayfada gördüğü ana HTML içeriğini barındırır.",example:"<body>\n  <h1>Merhaba</h1>\n</body>"},
{tag:"<h1> – <h6>",category:"Metin",title:"Başlık seviyeleri",desc:"İçeriği hiyerarşik başlıklara ayırır. Başlık seviyesini görsel boyuta göre değil yapısal önemine göre seç.",example:"<h1>Ana başlık</h1>\n<h2>Alt başlık</h2>"},
{tag:"<p>",category:"Metin",title:"Paragraf",desc:"Metin paragrafı oluşturur.",example:"<p>HTML öğrenmeye başladım.</p>"},
{tag:"<strong>",category:"Metin",title:"Güçlü önem",desc:"İçeriğin önemli veya ciddi olduğunu anlamsal olarak belirtir.",example:"<p><strong>Önemli:</strong> Kaydet.</p>"},
{tag:"<em>",category:"Metin",title:"Vurgu",desc:"Metne anlamsal vurgu ekler.",example:"<p>Bu konu <em>çok</em> önemli.</p>"},
{tag:"<a>",category:"Medya",title:"Bağlantı",desc:"Başka bir sayfaya, dosyaya veya sayfa içi konuma bağlantı verir. Hedef href ile tanımlanır.",example:'<a href="https://example.com">Siteyi aç</a>'},
{tag:"<img>",category:"Medya",title:"Görsel",desc:"Sayfaya görsel ekler. src dosya yolunu, alt anlamlı alternatif metni belirtir.",example:'<img src="logo.png" alt="Site logosu">'},
{tag:"<video>",category:"Medya",title:"Video",desc:"Video içeriği gömer. Kontroller için controls niteliği kullanılabilir.",example:'<video controls src="tanitim.mp4"></video>'},
{tag:"<ul> / <ol>",category:"Liste",title:"Liste kapsayıcıları",desc:"ul sırasız, ol sıralı liste oluşturur. Öğeler li ile yazılır.",example:"<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>"},
{tag:"<li>",category:"Liste",title:"Liste öğesi",desc:"Sıralı veya sırasız listenin bir öğesini belirtir.",example:"<ol>\n  <li>Planla</li>\n  <li>Uygula</li>\n</ol>"},
{tag:"<form>",category:"Form",title:"Form kapsayıcısı",desc:"Kullanıcı girdilerini toplar. action ve method gönderim davranışını tanımlar.",example:'<form action="/kaydet" method="post">\n  ...\n</form>'},
{tag:"<label>",category:"Form",title:"Alan etiketi",desc:"Form kontrolünün ne için kullanıldığını açıklar. for değeri ilgili kontrolün id değeriyle eşleşir.",example:'<label for="email">E-posta</label>\n<input id="email" type="email">'},
{tag:"<input>",category:"Form",title:"Giriş alanı",desc:"Metin, e-posta, sayı, tarih ve benzeri kullanıcı girdilerini alır. type niteliği türü belirler.",example:'<input type="email" id="email" required>'},
{tag:"<button>",category:"Form",title:"Düğme",desc:"Tıklanabilir eylem oluşturur. Form içinde type değerini açıkça belirlemek iyi pratiktir.",example:'<button type="submit">Gönder</button>'},
{tag:"<table>",category:"Tablo",title:"Veri tablosu",desc:"İlişkili satır ve sütunlardan oluşan tablo verisini sunar. Sayfa düzeni kurmak için kullanma.",example:"<table>\n  <tr><th>Ad</th></tr>\n  <tr><td>Ayşe</td></tr>\n</table>"},
{tag:"<header>",category:"Semantik",title:"Üst bölüm",desc:"Sayfa veya bölümün giriş içeriğini tanımlar.",example:"<header><h1>Site başlığı</h1></header>"},
{tag:"<nav>",category:"Semantik",title:"Gezinme",desc:"Önemli gezinme bağlantılarını gruplar.",example:'<nav><a href="/">Ana sayfa</a></nav>'},
{tag:"<main>",category:"Semantik",title:"Ana içerik",desc:"Belgenin baskın ana içeriğini belirtir. Genellikle sayfada bir adet bulunur.",example:"<main>\n  <h1>İçerik</h1>\n</main>"},
{tag:"<section>",category:"Semantik",title:"Tematik bölüm",desc:"Kendi başlığı olan tematik içerik bölümünü gruplar.",example:"<section>\n  <h2>Hakkımızda</h2>\n</section>"},
{tag:"<article>",category:"Semantik",title:"Bağımsız içerik",desc:"Tek başına dağıtılabilir veya yeniden kullanılabilir içerik birimini tanımlar.",example:"<article><h2>Haber</h2><p>...</p></article>"},
{tag:"<footer>",category:"Semantik",title:"Alt bölüm",desc:"Sayfa veya bölümün alt bilgisini belirtir.",example:"<footer>© 2026</footer>"}
];
function renderReference(){const query=$("#reference-search")?.value.trim().toLocaleLowerCase("tr")||"",category=$("#reference-category")?.value||"all";const rows=htmlReference.filter(x=>(category==="all"||x.category===category)&&[x.tag,x.title,x.desc,x.category].join(" ").toLocaleLowerCase("tr").includes(query));$("#reference-count").textContent=rows.length+" / "+htmlReference.length+" etiket ve element";$("#reference-grid").innerHTML=rows.map((x,i)=>'<article class="reference-card"><div class="reference-card-top"><code>'+x.tag.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</code><span class="lesson-tag">'+x.category+'</span></div><h3>'+x.title+'</h3><p>'+x.desc+'</p><pre><code>'+x.example.replaceAll("<","&lt;").replaceAll(">","&gt;")+'</code></pre><button class="secondary-button" data-reference-copy="'+i+'">Kodu laboratuvara aktar ↗</button></article>').join("")||'<div class="arcade-card">Aramana uygun HTML etiketi bulunamadı.</div>';window.currentReferenceRows=rows}
document.addEventListener("input",e=>{if(e.target.id==="reference-search"||e.target.id==="reference-category")renderReference()});
document.addEventListener("change",e=>{if(e.target.id==="reference-category")renderReference()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-reference-copy]");if(!b)return;const item=window.currentReferenceRows[Number(b.dataset.referenceCopy)];if(!item)return;showView("playground");$("#code-editor").value=item.example;runCode();showToast(item.tag+" laboratuvara aktarıldı.")});


/* Visual Website Builder */
const builderKey="htmlnotes-website-builder-v1";
const builderTypes={
hero:{label:"Hero başlık",tag:"header",text:"Fikirlerini web'e taşı",sub:"İlk web siteni HTML Notes ile oluştur.",html:t=>'<header class="site-hero"><h1>'+escapeBuilder(t.text)+'</h1><p>'+escapeBuilder(t.sub)+'</p><a class="site-button" href="#content">Keşfet</a></header>'},
heading:{label:"Başlık",tag:"h2",text:"Yeni bölüm",html:t=>'<section class="site-section"><h2>'+escapeBuilder(t.text)+'</h2></section>'},
text:{label:"Paragraf",tag:"p",text:"Buraya kendi içeriğini yaz. Ziyaretçilerine anlatmak istediğin şeyi açık ve anlaşılır biçimde paylaş.",html:t=>'<section class="site-section"><p>'+escapeBuilder(t.text)+'</p></section>'},
button:{label:"Buton",tag:"a",text:"Daha fazla bilgi",sub:"#",html:t=>'<section class="site-section"><a class="site-button" href="'+escapeBuilder(t.sub||"#")+'">'+escapeBuilder(t.text)+'</a></section>'},
card:{label:"Bilgi kartı",tag:"article",text:"Hizmetlerimiz",sub:"Sunduğumuz çözümleri burada tanıtabilirsin.",html:t=>'<article class="site-card"><h2>'+escapeBuilder(t.text)+'</h2><p>'+escapeBuilder(t.sub)+'</p></article>'},
image:{label:"Görsel alanı",tag:"figure",text:"Görsel açıklaması",sub:"https://placehold.co/900x420",html:t=>'<figure class="site-image"><img src="'+escapeBuilder(t.sub)+'" alt="'+escapeBuilder(t.text)+'"><figcaption>'+escapeBuilder(t.text)+'</figcaption></figure>'},
footer:{label:"Alt bilgi",tag:"footer",text:"© 2026 Benim Web Sitem",html:t=>'<footer class="site-footer">'+escapeBuilder(t.text)+'</footer>'}
};
let builderItems=[],builderSelected=null,builderWidth="desktop",builderDrag=null;
const builderThemeDefaults={accent:"#6556d8",background:"#f5f7fb",font:"Arial, sans-serif",contentWidth:900};
let builderTheme={...builderThemeDefaults};
function escapeBuilder(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

const builderTemplates={
saas:{name:"SaaS / Teknoloji",theme:{accent:"#6556d8",background:"#f6f7fb",font:"Arial, sans-serif",contentWidth:1000},items:[["hero","Build better. Ship faster.","Tools that help modern teams turn ambitious ideas into real progress."],["heading","Everything you need to move forward"],["card","Plan with clarity","Bring your team, tasks and ideas together in one focused workspace."],["card","Work smarter","Automate repetitive work and spend more time creating value."],["card","See your progress","Understand what works with clear, useful insights."],["button","Start building","#"],["footer","© 2026 Buildflow. Built for better work."]]},
store:{name:"E-ticaret mağazası",theme:{accent:"#b77945",background:"#faf8f4",font:"Georgia, serif",contentWidth:1050},items:[["hero","Objects for everyday living.","Thoughtfully selected pieces for the spaces you love."],["heading","Discover the collection"],["card","Home essentials","Simple forms, considered materials and timeless details."],["card","New arrivals","Explore the latest additions to our collection."],["card","Made to last","Quality pieces selected for everyday use."],["button","Shop collection","#"],["footer","© 2026 Atelier Store. All rights reserved."]]},
portfolio:{name:"Kişisel portfolio",theme:{accent:"#d97757",background:"#f7f5f2",font:"Trebuchet MS, sans-serif",contentWidth:950},items:[["hero","Designing what's next.","I'm a multidisciplinary designer and developer turning ideas into useful digital experiences."],["heading","Selected work"],["card","Project One — Digital experience","A product experience focused on clarity, usability and thoughtful interaction."],["card","Project Two — Web platform","A responsive platform designed to make complex workflows feel simple."],["heading","About me"],["text","I enjoy solving problems through design, technology and continuous learning. This is where I share selected work and experiments."],["button","Get in touch","mailto:hello@example.com"],["footer","© 2026 Personal Portfolio."]]},
blog:{name:"Blog / Yayın",theme:{accent:"#2563a6",background:"#f8f9fb",font:"Georgia, serif",contentWidth:900},items:[["hero","Ideas worth sharing.","Notes on technology, culture, creativity and the things shaping tomorrow."],["heading","Latest stories"],["card","The art of learning","Why curiosity and consistent practice matter more than quick shortcuts."],["card","Building for the web","A practical look at creating accessible and responsive digital experiences."],["card","Small ideas, big impact","A collection of observations, experiments and useful discoveries."],["button","Explore all stories","#"],["footer","© 2026 The Daily Note."]]},
agency:{name:"Ajans / Kurumsal",theme:{accent:"#0f766e",background:"#f5f8f7",font:"Arial, sans-serif",contentWidth:1050},items:[["hero","We make brands matter.","An independent creative studio helping ambitious businesses build meaningful digital experiences."],["heading","What we do"],["card","Brand strategy","Positioning, identity and clear communication built around your audience."],["card","Digital experiences","Modern websites and products designed for people and businesses."],["card","Creative technology","Thoughtful development that turns ambitious concepts into working solutions."],["button","Start a conversation","mailto:hello@example.com"],["footer","© 2026 Studio North. Let's create something meaningful."]]}
};
function loadBuilderTemplate(name){const template=builderTemplates[name];if(!template)return;builderItems=template.items.map((entry,i)=>({id:"tpl"+Date.now()+i+Math.random().toString(36).slice(2,5),type:entry[0],text:entry[1],sub:entry[2]??""}));builderTheme={...builderThemeDefaults,...template.theme};builderSelected=builderItems[0]?.id||null;syncBuilderThemeControls();renderBuilder();showToast(template.name+" şablonu yüklendi. Bileşenleri düzenleyebilirsin.");$("#builder-canvas")?.scrollIntoView({behavior:"smooth",block:"start"})}
document.addEventListener("click",e=>{const template=e.target.closest("[data-builder-template]");if(template)loadBuilderTemplate(template.dataset.builderTemplate)});
function builderCreate(type){const def=builderTypes[type];if(!def)return;const item={id:"b"+Date.now()+Math.random().toString(36).slice(2,6),type,text:def.text,sub:def.sub||""};builderItems.push(item);builderSelected=item.id;renderBuilder()}
function builderMarkup(item){return builderTypes[item.type].html(item)}
function builderStyles(){const t=builderTheme;return ' *{box-sizing:border-box}body{margin:0;font-family:'+t.font+';color:#20283a;background:'+t.background+'}.site-hero{padding:72px 28px;text-align:center;background:linear-gradient(135deg,#26234f,'+t.accent+');color:white}.site-hero h1{font-size:clamp(30px,5vw,52px);margin:0 0 12px}.site-hero p{font-size:17px;opacity:.9}.site-section{max-width:'+t.contentWidth+'px;margin:24px auto;padding:12px 24px;line-height:1.7}.site-section h2{font-size:28px}.site-button{display:inline-block;padding:12px 20px;border-radius:8px;background:'+t.accent+';color:white;text-decoration:none;font-weight:700}.site-card{max-width:'+t.contentWidth+'px;margin:20px auto;padding:24px;border-radius:14px;background:white;box-shadow:0 8px 25px #18213a14}.site-image{max-width:'+t.contentWidth+'px;margin:24px auto}.site-image img{display:block;width:100%;max-height:360px;object-fit:cover;border-radius:12px}.site-image figcaption{font-size:12px;color:#667085;margin-top:8px}.site-footer{text-align:center;padding:25px;background:#20283a;color:white;margin-top:40px}@media(max-width:600px){.site-hero{padding:45px 18px}.site-section,.site-card,.site-image{margin:16px;padding:16px}}'}
function renderBuilder(){const canvas=$("#builder-canvas");if(!canvas)return;canvas.className="builder-canvas width-"+builderWidth;canvas.style.setProperty("--builder-accent",builderTheme.accent);canvas.style.setProperty("--builder-background",builderTheme.background);canvas.style.setProperty("--builder-font",builderTheme.font);canvas.style.setProperty("--builder-content-width",builderTheme.contentWidth+"px");canvas.innerHTML=builderItems.map((item,i)=>'<div class="builder-node '+(item.id===builderSelected?"selected":"")+'" draggable="true" data-builder-node="'+item.id+'"><span class="builder-node-label">'+(i+1)+". "+builderTypes[item.type].label+'</span><div class="builder-node-content">'+builderMarkup(item)+'</div></div>').join("")||'<div class="builder-empty"><strong>Web siten henüz boş.</strong><p>Soldan bir bileşen ekleyerek başla.</p></div>';renderBuilderInspector()}
function renderBuilderInspector(){const root=$("#builder-inspector-content"),item=builderItems.find(x=>x.id===builderSelected);if(!item){root.innerHTML='<p class="builder-hint">Düzenlemek için bir bileşen seç.</p>';return}const def=builderTypes[item.type];root.innerHTML='<label>Metin içeriği</label><textarea id="builder-text" rows="4">'+escapeBuilder(item.text)+'</textarea>'+(item.sub!==undefined?'<label>'+(item.type==="image"?"Görsel URL / alt açıklama":item.type==="button"?"Bağlantı adresi":"İkincil metin")+'</label><input id="builder-sub" value="'+escapeBuilder(item.sub)+'">':"")+'<div class="builder-inspector-actions"><button class="secondary-button" id="builder-up">↑ Yukarı</button><button class="secondary-button" id="builder-down">↓ Aşağı</button><button class="secondary-button" id="builder-duplicate">Çoğalt</button><button class="secondary-button danger-button" id="builder-remove">Sil</button></div><p class="builder-hint">Bileşen türü: '+def.label+'</p>'}
function exportBuilder(){const body=builderItems.map(builderMarkup).join("\n");const html='<!doctype html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Benim Web Sitem</title><style>'+builderStyles()+'</style></head><body>'+body+'</body></html>';const blob=new Blob([html],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="html-notes-website.html";a.click();URL.revokeObjectURL(url);showToast("Web siten HTML dosyası olarak dışa aktarıldı.")}
function saveBuilder(){localStorage.setItem(builderKey,JSON.stringify({items:builderItems,theme:builderTheme}));showToast("Website Builder taslağın kaydedildi.")}
document.addEventListener("click",e=>{const add=e.target.closest("[data-builder-add]");if(add){builderCreate(add.dataset.builderAdd);return}const node=e.target.closest("[data-builder-node]");if(node){builderSelected=node.dataset.builderNode;renderBuilder();return}if(e.target.id==="builder-up"||e.target.id==="builder-down"){const i=builderItems.findIndex(x=>x.id===builderSelected),j=i+(e.target.id==="builder-up"?-1:1);if(i>=0&&j>=0&&j<builderItems.length){[builderItems[i],builderItems[j]]=[builderItems[j],builderItems[i]];renderBuilder()}return}if(e.target.id==="builder-duplicate"){const i=builderItems.findIndex(x=>x.id===builderSelected);if(i>=0){const copy={...builderItems[i],id:"b"+Date.now()+Math.random().toString(36).slice(2,6)};builderItems.splice(i+1,0,copy);builderSelected=copy.id;renderBuilder()}return}if(e.target.id==="builder-remove"){builderItems=builderItems.filter(x=>x.id!==builderSelected);builderSelected=builderItems[0]?.id||null;renderBuilder();return}if(e.target.id==="builder-export")exportBuilder();if(e.target.id==="builder-save")saveBuilder();if(e.target.id==="builder-clear"){builderItems=[];builderSelected=null;renderBuilder()}const width=e.target.closest("[data-builder-width]");if(width){builderWidth=width.dataset.builderWidth;document.querySelectorAll("[data-builder-width]").forEach(b=>b.classList.toggle("selected",b===width));renderBuilder()}});
document.addEventListener("input",e=>{if(!["builder-text","builder-sub"].includes(e.target.id))return;const item=builderItems.find(x=>x.id===builderSelected);if(!item)return;item[e.target.id==="builder-text"?"text":"sub"]=e.target.value;const node=document.querySelector('[data-builder-node="'+builderSelected+'"] .builder-node-content');if(node)node.innerHTML=builderMarkup(item)});
document.addEventListener("dragstart",e=>{const node=e.target.closest("[data-builder-node]");if(node){builderDrag=node.dataset.builderNode;e.dataTransfer.setData("text/plain",builderDrag)}});
document.addEventListener("dragover",e=>{if(e.target.closest("[data-builder-node]"))e.preventDefault()});
document.addEventListener("drop",e=>{const target=e.target.closest("[data-builder-node]");if(!target||!builderDrag)return;e.preventDefault();const from=builderItems.findIndex(x=>x.id===builderDrag),to=builderItems.findIndex(x=>x.id===target.dataset.builderNode);if(from>=0&&to>=0&&from!==to){const [moved]=builderItems.splice(from,1);builderItems.splice(to,0,moved);builderSelected=moved.id;renderBuilder()}builderDrag=null});
const savedBuilder=JSON.parse(localStorage.getItem(builderKey)||"null");if(Array.isArray(savedBuilder))builderItems=savedBuilder;else if(savedBuilder&&Array.isArray(savedBuilder.items)){builderItems=savedBuilder.items;builderTheme={...builderThemeDefaults,...savedBuilder.theme}}


function syncBuilderThemeControls(){const ids={accent:"builder-accent",background:"builder-bg",font:"builder-font",contentWidth:"builder-content-width"};Object.entries(ids).forEach(([key,id])=>{const el=$("#"+id);if(el)el.value=builderTheme[key]});const width=$("#builder-width-value");if(width)width.textContent=builderTheme.contentWidth+" px"}
document.addEventListener("input",e=>{const map={"builder-accent":"accent","builder-bg":"background","builder-font":"font","builder-content-width":"contentWidth"};const key=map[e.target.id];if(!key)return;builderTheme[key]=key==="contentWidth"?Number(e.target.value):e.target.value;if(key==="contentWidth")$("#builder-width-value").textContent=builderTheme.contentWidth+" px";renderBuilder()});
syncBuilderThemeControls();



function locateJavaScriptSyntaxError(source,error){
 const message=String(error?.message||"");let index=-1;
 const unexpected=message.match(/Unexpected token ['"]([^'"]+)['"]/i);
 const duplicate=message.match(/Identifier ['"]([A-Za-z_$][\w$]*)['"] has already been declared/i);
 if(unexpected){const token=unexpected[1];index=token==="end of input"?source.length:source.lastIndexOf(token)}
 else if(duplicate){const name=duplicate[1],pattern=new RegExp("\\b(?:let|const|class)\\s+"+name+"\\b","g"),hits=[...source.matchAll(pattern)];if(hits.length>1)index=hits[1].index+hits[1][0].lastIndexOf(name)}
 else if(/Unexpected end of input|unterminated/i.test(message))index=source.length;
 else if(/Invalid or unexpected token/i.test(message))index=Math.max(0,source.length-1);
 if(index<0)return null;
 const before=source.slice(0,index),line=before.split("\n").length,column=index-before.lastIndexOf("\n");
 return {index,line,column};
}

/* Code Quality Analyzer */
function analyzeProject(){
 const files=getStudioValues(),issues=[],html=files.html||"",css=files.css||"",code=files.js||"";
 const add=(severity,category,title,detail,line,column)=>issues.push({severity,category,title,detail,line:line||null,column:column||null});
 const lineAt=(src,index)=>src.slice(0,index).split("\n").length;
 if(!/<html\b[^>]*\blang\s*=/i.test(html))add("warning","HTML","Sayfa dili tanımlanmamış","<html> etiketine lang=\"tr\" ekle.",1);
 if(!/<title\b[^>]*>[\s\S]*?<\/title>/i.test(html))add("error","SEO","Sayfa başlığı eksik","<head> içine açıklayıcı bir <title> ekle.");
 if(!/<meta\b[^>]*name\s*=\s*["']description["']/i.test(html))add("warning","SEO","Meta açıklaması eksik","Arama sonuçları için meta description ekle.");
 if(!/<meta\b[^>]*name\s*=\s*["']viewport["']/i.test(html))add("warning","Responsive","Viewport etiketi eksik","Mobil uyum için viewport meta etiketi ekle.");
 if(!/<h1\b/i.test(html))add("warning","Semantik","Ana başlık bulunamadı","Sayfanın konusunu anlatan bir h1 ekle.");
 const h1=(html.match(/<h1\b/gi)||[]).length;if(h1>1)add("warning","Semantik","Birden fazla h1 bulundu","Tek ana h1 kullanıp alt başlıkları h2/h3 ile sırala.");
 const headings=[...html.matchAll(/<h([1-6])\b/gi)];for(let i=1;i<headings.length;i++)if(Number(headings[i][1])>Number(headings[i-1][1])+1){add("warning","Erişilebilirlik","Başlık seviyesi atlanmış","Başlık hiyerarşisini sırayla ilerlet.",lineAt(html,headings[i].index));break}
 for(const m of html.matchAll(/<img\b[^>]*>/gi)){if(!/\balt\s*=/i.test(m[0]))add("error","Erişilebilirlik","Görselde alt niteliği eksik","img için açıklayıcı alt metni veya dekoratifse alt=\"\" kullan.",lineAt(html,m.index));if(!/\bsrc\s*=/i.test(m[0]))add("error","HTML","Görsel kaynağı eksik","img etiketine src ekle.",lineAt(html,m.index))}
 for(const m of html.matchAll(/<a\b[^>]*>/gi)){if(!/\bhref\s*=/i.test(m[0]))add("warning","HTML","Bağlantıda href eksik","Bağlantı hedefine href ekle.",lineAt(html,m.index));if(/\btarget\s*=\s*["']_blank["']/i.test(m[0])&&!/\brel\s*=\s*["'][^"']*noopener/i.test(m[0]))add("warning","Güvenlik","Yeni sekme bağlantısında rel eksik","target=\"_blank\" için rel=\"noopener noreferrer\" kullan.",lineAt(html,m.index))}
 for(const m of html.matchAll(/<button\b[^>]*>/gi))if(!/\btype\s*=/i.test(m[0]))add("info","HTML","Buton türü açıkça belirtilmemiş","button için type=\"button\" veya type=\"submit\" belirt.",lineAt(html,m.index));
 for(const m of html.matchAll(/<input\b[^>]*>/gi)){const id=(m[0].match(/\bid\s*=\s*["']([^"']+)/i)||[])[1];const labelled=/\baria-label\s*=/i.test(m[0])||(id&&(html.includes('for="'+id+'"')||html.includes("for='"+id+"'")));if(!labelled)add("warning","Erişilebilirlik","Form alanının etiketi bulunamadı","input için eşleşen label veya aria-label ekle.",lineAt(html,m.index))}
 if(!/<main\b/i.test(html))add("info","Semantik","main bölümü kullanılmamış","Ana içeriği <main> içinde gruplamayı düşün.");
 if(!/<footer\b/i.test(html))add("info","Semantik","footer bölümü kullanılmamış","Sayfa alt bilgisini <footer> ile tanımlayabilirsin.");
 if(!/<\/html\s*>/i.test(html))add("error","HTML","Kapanış html etiketi eksik","Belgenin sonunda </html> bulunmalı.");
 const ids=[...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]);[...new Set(ids.filter((id,i)=>ids.indexOf(id)!==i))].forEach(id=>add("error","HTML","Tekrarlanan id: "+id,"Her id belge içinde benzersiz olmalıdır."));
 let depth=0;for(let i=0;i<css.length;i++){if(css[i]==="{")depth++;if(css[i]==="}")depth--;if(depth<0){add("error","CSS","Fazladan kapanış parantezi","Bu noktada eşleşen bir { bulunamadı.",lineAt(css,i));depth=0}}if(depth>0)add("error","CSS","CSS bloğu kapatılmamış","Eksik } parantezini tamamla.",lineAt(css,css.length));
 if(/!important\s*!important/i.test(css))add("warning","CSS","Tekrarlanan !important","Seçicileri düzenleyerek öncelik çatışmasını çöz.");
 if(code.trim()){try{new Function(code)}catch(error){const location=locateJavaScriptSyntaxError(code,error);add("error","JavaScript","JavaScript sözdizimi hatası",error.message,location?.line,location?.column)}}else add("info","JavaScript","Henüz JavaScript kodu yok","script.js dosyasına etkileşim kodu ekleyebilirsin.");
 if(!issues.length)add("success","Genel","Belirgin sorun bulunamadı","Temel statik kontroller başarıyla tamamlandı.");
 const weights={error:15,warning:7,info:2,success:0},score=Math.max(0,100-issues.reduce((n,x)=>n+(weights[x.severity]||0),0));
 const panel=$("#code-analysis-panel"),results=$("#analysis-results");panel.classList.remove("hidden");$("#analysis-score").textContent=score+"/100";$("#analysis-summary").textContent=issues.length+" bulgu · "+issues.filter(x=>x.severity==="error").length+" hata · "+issues.filter(x=>x.severity==="warning").length+" uyarı · "+issues.filter(x=>x.severity==="info").length+" öneri";
 const labels={error:"Hata",warning:"Uyarı",info:"Öneri",success:"Başarılı"};
 results.innerHTML=issues.map(x=>{const language=x.category==="CSS"?"css":x.category==="JavaScript"?"js":"html";return '<article class="analysis-issue severity-'+x.severity+'"><div class="analysis-issue-top"><span class="analysis-severity">'+labels[x.severity]+'</span><span class="analysis-category">'+x.category+(x.line?" · Satır "+x.line+(x.column?" · Sütun "+x.column:""):"")+'</span></div><strong>'+escapeBuilder(x.title)+'</strong><p>'+escapeBuilder(x.detail)+'</p>'+(x.line?'<button class="analysis-jump" data-analysis-language="'+language+'" data-analysis-line="'+x.line+'" data-analysis-column="'+(x.column||1)+'">Satıra git ↗</button>':"")+'</article>'}).join("");
 panel.scrollIntoView({behavior:"smooth",block:"nearest"});showToast("Kod analizi tamamlandı: "+score+"/100");return {score,issues};
}
document.addEventListener("click",e=>{if(e.target.id==="studio-analyze")analyzeProject()});
document.addEventListener("click",e=>{const jump=e.target.closest("[data-analysis-language]");if(!jump)return;const lang=jump.dataset.analysisLanguage,line=Math.max(1,Number(jump.dataset.analysisLine)||1),column=Math.max(1,Number(jump.dataset.analysisColumn)||1),editor=editorForLanguage(lang);setActiveEditor(lang);editor.focus();const lines=editor.value.split("\n");const position=lines.slice(0,line-1).reduce((n,x)=>n+x.length+1,0)+Math.min(column-1,(lines[line-1]||"").length);editor.setSelectionRange(position,position);editor.scrollTop=Math.max(0,(line-2)*parseFloat(getComputedStyle(editor).lineHeight||"20"));syncHighlightScroll(editor);$("#active-filename").textContent=activeFilePath;$("#active-language").textContent=lang.toUpperCase()});



/* HTML Notes Testing Center */
function runProjectTests(){
 const files=getStudioValues(),html=files.html||"",css=files.css||"",code=files.js||"",tests=[];
 const test=(category,name,condition,detail)=>tests.push({category,name,status:condition?"pass":"fail",detail});
 const htmlDoc=(()=>{try{return new DOMParser().parseFromString(html,"text/html")}catch(e){return null}})();
 test("HTML","HTML belgesi ayrıştırılabilir",!!htmlDoc&&!htmlDoc.querySelector("parsererror"),"HTML metni tarayıcı DOMParser ile incelendi.");
 test("HTML","Belgede bir title etiketi var",!!htmlDoc?.querySelector("title")?.textContent.trim(),"Sayfa başlığı bulunmalı ve boş olmamalı.");
 test("HTML","Belgede bir ana başlık var",!!htmlDoc?.querySelector("h1"),"Sayfanın ana içeriğini tanımlayan h1 beklenir.");
 test("HTML","ID değerleri benzersiz",[...(html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi))].map(x=>x[1]).every((id,i,arr)=>arr.indexOf(id)===i),"Aynı id birden fazla öğede kullanılmamalı.");
 const images=htmlDoc?[...htmlDoc.querySelectorAll("img")]:[];
 test("Erişilebilirlik","Tüm görsellerde alt niteliği var",images.every(img=>img.hasAttribute("alt")),"Dekoratif görseller için alt=\"\" kullanılabilir.");
 const inputs=htmlDoc?[...htmlDoc.querySelectorAll("input,select,textarea")]:[];
 test("Erişilebilirlik","Form alanları etiketlenmiş",inputs.every(el=>el.hasAttribute("aria-label")||el.hasAttribute("aria-labelledby")||(el.id&&htmlDoc.querySelector('label[for="'+el.id+'"]'))),"Her form alanına label veya erişilebilir ad ekle.");
 test("Responsive","Viewport meta etiketi var",!!htmlDoc?.querySelector('meta[name="viewport"]'),"Mobil cihazlarda doğru ölçeklendirme için viewport meta etiketi ekle.");
 test("SEO","Meta description mevcut",!!htmlDoc?.querySelector('meta[name="description"]')?.content.trim(),"Arama motorları için kısa açıklama ekle.");
 let depth=0,balanced=true;for(const ch of css){if(ch==="{")depth++;else if(ch==="}")depth--;if(depth<0){balanced=false;break}}balanced=balanced&&depth===0;
 test("CSS","CSS süslü parantezleri dengeli",balanced,"Her açılan { için karşılık gelen } bulunmalı.");
 test("Responsive","CSS içinde mobil media query var",/@media\s*\([^)]*(max-width|min-width)/i.test(css),"Mobil/tablet kırılımları için media query ekle.");
 test("JavaScript","JavaScript sözdizimi geçerli",(()=>{try{new Function(code);return true}catch(e){return false}})(),"JavaScript parse edilebilmeli. Detay için Kod analizi raporunu çalıştır.");
 test("JavaScript","JavaScript boş değil",!!code.trim(),"Etkileşimli işlevler için script.js dosyasına kod ekle.");
 const passed=tests.filter(t=>t.status==="pass").length,failed=tests.length-passed;
 const panel=$("#testing-center-panel");panel.classList.remove("hidden");
 $("#testing-total").textContent=passed+"/"+tests.length;
 $("#testing-summary").textContent=failed===0?"Tüm otomatik kontroller başarılı.":"Bazı kontroller başarısız; önerileri incele.";
 $("#testing-pass-count").textContent=passed+" başarılı";$("#testing-fail-count").textContent=failed+" başarısız";$("#testing-skip-count").textContent="0 atlandı";
 $("#testing-results").innerHTML=tests.map(t=>'<article class="testing-result '+t.status+'"><div class="testing-result-heading"><span class="testing-status">'+(t.status==="pass"?"PASS":"FAIL")+'</span><span class="testing-category">'+t.category+'</span></div><strong>'+escapeBuilder(t.name)+'</strong><p>'+escapeBuilder(t.detail)+'</p></article>').join("");
 panel.scrollIntoView({behavior:"smooth",block:"nearest"});showToast("Testler tamamlandı: "+passed+"/"+tests.length+" başarılı.");return {tests,passed,failed};
}
document.addEventListener("click",e=>{if(e.target.id==="studio-test")runProjectTests()});



/* Live JavaScript execution trace viewer. */
(()=>{
 const state={lines:[],current:0,started:false};
 const panel=document.getElementById("debugger-panel");
 const source=document.getElementById("debugger-source");
 const position=document.getElementById("debugger-position");
 const count=document.getElementById("debugger-breakpoint-count");
 if(!panel||!source)return;
 const editor=document.getElementById("js-editor");
 function render(){
  source.replaceChildren();
  if(!state.lines.length){const p=document.createElement("p");p.className="debugger-empty";p.textContent="JavaScript dosyasını açıp Başlat düğmesine bas.";source.append(p)}
  state.lines.forEach((line,index)=>{
   const row=document.createElement("div");row.className="debugger-line"+(state.current===index+1&&state.started?" current":"");
   const mark=document.createElement("button");mark.type="button";mark.className="debugger-marker";mark.textContent="·";mark.title="Kaynak satırı";mark.setAttribute("aria-hidden","true");
   const number=document.createElement("span");number.className="debugger-line-number";number.textContent=String(index+1);
   const code=document.createElement("code");code.textContent=line||" ";
   row.append(mark,number,code);source.append(row);
  });
  count.textContent="Canlı yürütme izi";
  position.textContent=state.started?(state.current>state.lines.length?"Tamamlandı":"Satır "+state.current+" / "+state.lines.length):"Hazır";
  const active=source.querySelector(".current");if(active)active.scrollIntoView({block:"nearest"});
 }
 function start(){const values=getStudioValues();state.lines=(values.js||"").split("\n");state.current=0;state.started=true;setActiveEditor("js");render();runStudio();showToast(state.lines.length?"JavaScript önizlemesi çalıştırıldı; canlı izleme başladı.":"JavaScript dosyası boş.")}
 function reset(){state.current=0;state.started=false;render();lastDebugStack=[];renderDebugStack([]);renderDebugScope("—",{});position.textContent="İz kaydı temizlendi."}
 document.getElementById("debugger-toggle")?.addEventListener("click",()=>{const opening=panel.classList.contains("hidden");panel.classList.toggle("hidden",!opening);document.getElementById("debugger-toggle").setAttribute("aria-expanded",String(opening));if(opening){setActiveEditor("js");if(!state.started)start()}});
 document.getElementById("debugger-start")?.addEventListener("click",start);
 
 document.getElementById("debugger-reset")?.addEventListener("click",reset);
 editor?.addEventListener("input",()=>{if(panel.classList.contains("hidden"))return;state.lines=(editor.value||"").split("\n");state.started=false;state.current=0;render()});
 window.addEventListener("message",event=>{if(event.source!==document.getElementById("preview")?.contentWindow||event.data?.type!=="htmlnotes-debug-line")return;state.current=Number(event.data.line)||0;state.started=true;render()});
})();
