# HTML Notes — Learn by Building

HTML öğrenmek isteyenler için Türkçe, interaktif ve uygulama odaklı öğrenme platformu.

![HTML Notes](https://img.shields.io/badge/HTML5-learning-orange) ![CSS](https://img.shields.io/badge/CSS3-responsive-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow)

## ✨ Özellikler

- **Öğrenme yolu:** HTML temellerinden semantik HTML ve erişilebilirliğe uzanan 8 modül.
- **Ders arama ve filtreleme:** Konuya ve seviyeye göre dersleri keşfet.
- **İlerleme takibi:** Tamamlanan dersler tarayıcının localStorage alanında saklanır.
- **Kod laboratuvarı / Code Studio:** Ayrı HTML, CSS ve JavaScript editörleri; canlı önizleme, tarayıcıda taslak saklama ve tek dosyalı HTML dışa aktarma.
- **Project Workspace:** Birden fazla projeyi oluşturma, seçme, çoğaltma ve silme; proje dosyalarını tarayıcıda saklama ve HTML/CSS/JS/README içeren ZIP paketi indirme.
- **Project Dashboard:** Projeleri kartlarla listeleme, arama, açma, çoğaltma ve ZIP indirme; proje ve kod karakteri özetleri.
- **Code Quality Analyzer:** HTML/SEO/semantik/erişilebilirlik kontrolleri, CSS parantez denetimi ve JavaScript sözdizimi kontrolü; önem seviyeli bulgular, satır bilgisi ve açıklamalı kalite puanı. Analiz bulgusundan ilgili editör satırına doğrudan geçiş.
- **Testing Center:** HTML ayrıştırma, title/h1, benzersiz ID, görsel alt metni, form etiketleri, viewport, SEO description, CSS parantezleri, responsive media query ve JavaScript sözdizimi için 12 otomatik kontrol.
- **Browser Preview Tests:** İzole iframe önizlemesinde DOM hazır olma, title/h1, görsel alt metni, bağlantı hedefleri, buton/form erişilebilir adları, yatay taşma ve responsive media query için 9 kontrol; masaüstü/tablet/mobil genişlik önizlemesi.
- **Snippet Library:** HTML/CSS/JavaScript için 12 hazır kod parçacığı; aktif editör kontrolü ve imleç konumuna ekleme.
- **Code Formatter:** HTML ve CSS için temel otomatik biçimlendirme; `Ctrl + Shift + F` kısayolu. JavaScript otomatik biçimlendirmesi henüz desteklenmez.
- **Syntax Highlighting:** Harici kütüphane gerektirmeyen HTML/CSS/JavaScript sözdizimi renklendirme katmanı; yazarken güncellenir, imleç/selection ve kaydırma editörle senkron kalır.
- **Editor Line Numbers:** HTML, CSS ve JavaScript editörlerinde satır numaraları; metin ve kaydırma ile senkron güncellenir.
- **Autocomplete:** HTML etiketleri, CSS özellikleri ve JavaScript anahtar kelime/DOM yöntemleri için bağlama göre kod önerileri; ok tuşlarıyla gezinme, Enter/Tab ile tamamlama ve Escape ile kapatma.
- **Project File Explorer:** Her projede temel `index.html`, `styles.css`, `script.js` dosyaları; ek HTML/CSS/JS dosyaları ve klasörler, açık dosya sekmeleri, dosya silme/yeniden adlandırma, klasör silme/yeniden adlandırma ve ZIP dışa aktarma. Çalışma alanı tarayıcı `localStorage` alanında saklanır.
- **Find & Replace:** Açık projenin tüm HTML, CSS ve JavaScript dosyalarında metin arama ve değiştirme.
- **File Explorer Search:** Dosya ağacında dosya ve klasör yollarına göre anlık filtreleme.
- **Multi-file Preview:** Ek CSS ve JavaScript dosyaları canlı önizlemeye otomatik eklenir. HTML bileşenleri `<!-- include:components/header.html -->` yorumuyla ana sayfaya dahil edilebilir.
- **Bilgi kontrolü:** Çoktan seçmeli sorular ve anında geri bildirim.
- **Oyunlaştırma:** XP, seviye ilerlemesi, ders tamamlama ödülleri ve başarı rozetleri.
- **Kodlama görevleri:** Her modül için başlangıç kodu, gereksinim kontrolü ve sandbox önizlemesi.
- **HTML Arcade:** Sürükle-bırak etiket eşleştirme, hata avcısı ve boss sınavı mini oyunları.
- **HTML Ansiklopedisi:** Aranabilir 26 etiket/element referansı, kategori filtreleri ve örnek kodu tek tıkla laboratuvara aktarma.
- **Website Builder:** Hero, başlık, paragraf, buton, kart, görsel ve footer bileşenleriyle görsel sayfa oluşturma; sıralama, metin düzenleme, yerel taslak ve HTML dışa aktarma.
- **Görsel tasarım kontrolleri:** Vurgu/arka plan rengi, yazı tipi ve içerik genişliği ayarları; bileşen çoğaltma ve tema ayarlarını taslakla saklama.
- **Hazır şablon galerisi:** SaaS, e-ticaret, portfolio, blog ve ajans başlangıç şablonları; tek tıkla düzenlenebilir bileşen ve tema yükleme.
- **Responsive arayüz:** Masaüstü, tablet ve mobil ekranlarla uyumlu.
- **Sıfır bağımlılık:** Vanilla HTML, CSS ve JavaScript.

## 🚀 Başlangıç

```bash
git clone https://github.com/cavusogluercument/htmlnotes.git
cd htmlnotes
python -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Alternatif olarak `index.html` dosyasını doğrudan açabilirsin.

## 📁 Proje yapısı

```text
htmlnotes/
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── 001_html_belgesi.html
├── ...
├── 039_html_tablo_ornekleri_7.html
├── style.css
└── README.md
```

Numaralandırılmış HTML dosyaları orijinal örnek arşividir ve korunmuştur. Yeni öğrenme arayüzü bu örneklerden bağımsız çalışır.

## 🧭 Öğrenme müfredatı

1. HTML belgesinin yapısı
2. Başlıklar ve paragraflar
3. Bağlantılar ve görseller
4. Listeler
5. Tablolar
6. Formlar ve kullanıcı girdileri
7. CSS ile görünüm
8. Semantik HTML ve erişilebilirlik

## 🛠️ Teknolojiler

HTML5 · CSS3 · Vanilla JavaScript · localStorage · Sandboxed iframe

## 🔐 Güvenlik

Kod laboratuvarındaki önizleme sandbox edilmiş bir iframe içinde çalışır. Bu platform güvenilmeyen kodları sunucu tarafında çalıştırmak için tasarlanmamıştır.

## 📄 Lisans

Henüz lisans belirtilmemiştir. Açık kaynak dağıtımı planlanıyorsa uygun bir lisans eklenmelidir.

---

**Merak et. Üret. Geliştir.**


### ZIP project import

Use the **ZIP ↑** action in the project explorer to import a ZIP archive. The importer reads HTML, CSS and JavaScript files (including nested paths), supports stored and DEFLATE ZIP entries, validates paths and CRC32 checksums, rejects encrypted and ZIP64 archives, limits archive size to 25 MB, the entry count to 2,000 and extracted text content to 20 MB, then creates a separate workspace project. Other file types are skipped; imported assets such as images are not yet wired into the preview.


### Editor productivity

- Line-number gutters are synchronized with the HTML, CSS and JavaScript editors while typing and scrolling.
- File explorer search filters project files and folders by path.
- Code analysis findings with line numbers provide a **Satıra git** action to focus the relevant editor location.
- Existing HTML/CSS/JavaScript analysis and formatting actions remain available from the studio toolbar.


### Autosave and version history

- Code editor changes are automatically saved to browser `localStorage` after a short idle delay; the save status is shown in the studio toolbar.
- **Sürüm geçmişi** stores up to 20 manual project snapshots per project. Use **Taslağı kaydet** to create a version checkpoint, then restore a selected checkpoint from the history panel.
- Browser storage is local to the current browser/profile. Export ZIP backups regularly; clearing browser storage can remove local projects and history.


### Code Studio keyboard editing

- HTML automatically inserts a matching closing tag after typing `>` for non-void opening tags.
- Parentheses, brackets, braces and quotes are paired; the caret remains between the pair.
- Pressing Enter inside an indented block continues indentation and adds a closing-line indentation when appropriate.
- Tab inserts two spaces or indents selected lines. `Ctrl/Cmd + S` saves a manual version checkpoint; `Ctrl/Cmd + Enter` runs the preview.
- The editor status displays the current line and column.


### CSS color previews

The CSS editor highlights common color literals (hex, rgb/rgba, hsl/hsla and common named colors) with a small inline swatch. The preview is visual only; the original CSS text is unchanged.


### JavaScript formatting and HTML tag matching

- The **Biçimlendir** action now formats JavaScript indentation and common statement spacing without changing string/comment contents.
- For safety, the formatter declines regular-expression literals and template literals with interpolation rather than risk rewriting ambiguous syntax.
- While the caret is inside an HTML tag, the editor status reports its matching opening/closing tag when found; void and self-closing tags are identified separately.


### JavaScript diagnostic locations

The code analyzer now attempts to identify the line and column for common JavaScript syntax errors. Its **Satıra git** action places the caret at the estimated source position. Some JavaScript engine error messages do not expose exact parser offsets, so locations are best-effort rather than guaranteed for every syntax error.


### Code structure navigator

The editor includes a lightweight outline panel for HTML headings and landmark elements, CSS selectors and media queries, and JavaScript functions, arrow-function declarations and classes. Selecting an item switches to its file, moves the caret to the matching line, and scrolls the editor. This is a source-preserving navigation aid, not true code folding; the textarea editor keeps the original source and line positions intact.


## Monaco Editor Lab (experimental)

Open `monaco-lab.html` for a separate Monaco-powered workspace with native code folding, syntax-aware editing, minimap, formatting, HTML/CSS/JavaScript tabs, browser preview, and local draft persistence. The original Code Studio remains unchanged. Monaco is loaded from the jsDelivr CDN, so an internet connection is required. This experimental workspace is not yet connected to the original multi-file project storage.


### Integrated Monaco editor (main Code Studio)

The Code Studio now offers a **Monaco editörünü aç** control inside the existing multi-file workspace. It mounts Monaco over the existing HTML/CSS/JavaScript textareas and synchronizes edits back into the original project buffers, so the existing project explorer, autosave, analysis, tests, preview and ZIP export continue to use the same source of truth. Switching files/languages refreshes the Monaco model. If the CDN is unavailable, the original textarea editor remains available. Monaco is loaded lazily when first enabled.


### Monaco Problems panel

The integrated Code Studio now has a Problems panel backed by Monaco language-service markers for HTML, CSS and JavaScript. It groups errors, warnings and informational diagnostics across the three core files. Selecting a diagnostic switches to its file and navigates the editor to the reported line and column. These are editor diagnostics, not a substitute for running the project or browser tests.


## Module screenshots

Real Chromium screenshots are generated and committed to the screenshots folder by the **Capture module screenshots** GitHub Actions workflow. Open the [screenshot gallery](screenshots/index.html) after the workflow finishes. The workflow captures the learning path, project dashboard, code laboratory, browser test report, code quality analysis, Testing Center, Monaco editor and Problems panel, quiz, HTML Arcade modes, encyclopedia, and Website Builder. Run it manually from **Actions → Capture module screenshots → Run workflow** when needed.


## JavaScript line debugger

The Code Laboratory includes an educational JavaScript line viewer. It lets learners step through source lines, add/remove breakpoint markers, and reset the walkthrough. This is a visual learning aid; it does not execute code one statement at a time or inspect runtime variables. The screenshot workflow includes dedicated debugger views.


## Runtime Console

The Code Laboratory Runtime Console captures real `console.log`, `info`, `warn`, `error`, and `debug` events from the isolated preview iframe, plus uncaught JavaScript errors and unhandled Promise rejections. Messages are sent to the parent UI with `postMessage`; the preview remains sandboxed with scripts enabled and no same-origin permission. This provides real runtime output and error visibility, but is not a full step-through debugger or runtime variable inspector.


## JavaScript Variable Inspector

The Code Laboratory includes a live variable inspector backed by Babel Standalone instrumentation in the isolated preview. It reports simple identifier declarations (`let`, `const`, `var`) and direct assignments, including the current value, JavaScript type, and update count. The first iteration intentionally does not claim complete debugger coverage: loop initializer declarations, destructuring patterns, module imports, and increment/decrement operators are not tracked. Babel is loaded from unpkg at runtime; if unavailable, the project code still runs normally and the inspector reports that tracking is unavailable.


## Live JavaScript Execution Trace

The Code Laboratory instruments the user JavaScript preview with Babel Standalone to report executed source lines, function entry/exit events, a live call stack, function parameters, and local variables observed at declaration or direct assignment. The Watch panel currently watches a single identifier name and resolves it against the current function scope or the Variable Inspector values. This is an execution trace, not a pausing debugger: it does not suspend the JavaScript engine, provide true step-over/step-into control, or implement runtime breakpoints. Function scope reporting includes parameters and local identifiers observed by the declaration/assignment tracker; destructuring and some advanced syntax are not fully represented. If Babel cannot load, user code runs without instrumentation and trace panels remain unavailable.
