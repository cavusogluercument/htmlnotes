(function(){
"use strict";
const LANGS=["html","css","js"];
const CDN="https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min";
let loading=null,editor=null,models={},active="html",enabled=false,ready=false;
const $=s=>document.querySelector(s);
const getTextarea=lang=>document.querySelector("#"+(lang==="html"?"code-editor":lang+"-editor"));
const languageId=lang=>lang==="js"?"javascript":lang;
function currentLang(){const visible=document.querySelector(".syntax-editor:not(.hidden)");if(!visible)return active;return visible.dataset.syntaxEditor||active}
function syncFromTextarea(lang){const ta=getTextarea(lang),model=models[lang];if(!ta||!model)return;const value=ta.value;if(model.getValue()!==value)model.setValue(value)}
function syncToTextarea(lang,value){const ta=getTextarea(lang);if(!ta)return; if(ta.value===value)return;ta.value=value;ta.dispatchEvent(new Event("input",{bubbles:true}))}
function setActive(lang){if(!LANGS.includes(lang))return;active=lang;if(!ready)return;syncFromTextarea(lang);const model=models[lang];if(model&&editor.getModel()!==model)editor.setModel(model)}
function reflectMode(){const panel=$(".editor-panel"),mount=$("#monaco-main-editor"),toggle=$("#monaco-main-toggle");if(!panel||!mount||!toggle)return;panel.classList.toggle("monaco-active",enabled&&ready);mount.classList.toggle("hidden",!enabled||!ready);toggle.setAttribute("aria-pressed",String(enabled&&ready));toggle.textContent=enabled&&ready?"Metin editörüne dön":"Monaco editörünü aç";if(enabled&&ready){active=currentLang();setActive(active);editor.layout();editor.focus()}}
function loadMonaco(){if(loading)return loading;loading=new Promise((resolve,reject)=>{if(window.monaco?.editor){resolve();return}const script=document.createElement("script");script.src=CDN+"/vs/loader.js";script.onload=()=>{window.MonacoEnvironment={getWorkerUrl(){const worker='self.MonacoEnvironment={baseUrl:"'+CDN+'/"};importScripts("'+CDN+'/vs/base/worker/workerMain.js");';return URL.createObjectURL(new Blob([worker],{type:"text/javascript"}))}};window.require.config({paths:{vs:CDN+"/vs"}});window.require(["vs/editor/editor.main"],resolve,reject)};script.onerror=()=>reject(new Error("Monaco CDN yüklenemedi. İnternet bağlantısını kontrol et."));document.head.appendChild(script)});return loading}

function renderProblems(){
 const list=$("#problems-list"),summary=$("#problems-summary"),count=$("#problems-count");
 if(!list||!summary||!count||!window.monaco)return;
 const all=LANGS.flatMap(lang=>monaco.editor.getModelMarkers({resource:models[lang]?.uri}).map(marker=>({lang,marker})));
 all.sort((a,b)=>a.lang.localeCompare(b.lang)||a.marker.startLineNumber-b.marker.startLineNumber||a.marker.startColumn-b.marker.startColumn);
 const errors=all.filter(x=>x.marker.severity===monaco.MarkerSeverity.Error).length;
 const warnings=all.filter(x=>x.marker.severity===monaco.MarkerSeverity.Warning).length;
 count.textContent=String(all.length);
 summary.textContent=errors+" hata · "+warnings+" uyarı · "+all.length+" toplam";
 if(!all.length){list.innerHTML='<p class="problems-empty">Monaco tarafından bildirilen bir hata veya uyarı yok.</p>';return}
 list.replaceChildren();
 all.forEach(({lang,marker})=>{
  const button=document.createElement("button");button.type="button";button.className="problems-item";
  button.dataset.problemLanguage=lang;button.dataset.problemLine=String(marker.startLineNumber);button.dataset.problemColumn=String(marker.startColumn);
  const severity=document.createElement("span");severity.className="problems-severity "+(marker.severity===monaco.MarkerSeverity.Error?"error":marker.severity===monaco.MarkerSeverity.Warning?"warning":"info");severity.textContent=marker.severity===monaco.MarkerSeverity.Error?"ERROR":marker.severity===monaco.MarkerSeverity.Warning?"WARNING":"INFO";
  const message=document.createElement("span");message.className="problems-message";message.textContent=marker.message;
  const location=document.createElement("span");location.className="problems-location";location.textContent=lang.toUpperCase()+" · "+marker.startLineNumber+":"+marker.startColumn;
  button.append(severity,message,location);list.append(button);
 });
}
function setupProblemsPanel(){
 const toggle=$("#problems-toggle"),panel=$("#problems-panel"),list=$("#problems-list");
 if(!toggle||!panel||!list)return;
 toggle.addEventListener("click",()=>{const open=panel.classList.contains("hidden");panel.classList.toggle("hidden",!open);toggle.setAttribute("aria-expanded",String(open));if(open)renderProblems()});
 list.addEventListener("click",event=>{const item=event.target.closest("[data-problem-language]");if(!item||!ready)return;const lang=item.dataset.problemLanguage;active=lang;enabled=true;reflectMode();const line=Number(item.dataset.problemLine)||1,column=Number(item.dataset.problemColumn)||1;editor.revealPositionInCenter({lineNumber:line,column});editor.setPosition({lineNumber:line,column});editor.focus()});
 monaco.editor.onDidChangeMarkers(()=>renderProblems());
 renderProblems();
}

function initialize(){const mount=$("#monaco-main-editor");if(!mount)throw new Error("Monaco editör alanı bulunamadı.");monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({noSemanticValidation:false,noSyntaxValidation:false});monaco.languages.html.htmlDefaults.setOptions({validate:{scripts:true,styles:true}});monaco.languages.css.cssDefaults.setOptions({validate:true});LANGS.forEach(lang=>{const ta=getTextarea(lang);models[lang]=monaco.editor.createModel(ta?.value||"",languageId(lang))});editor=monaco.editor.create(mount,{model:models[active],theme:document.body.classList.contains("light-mode")?"vs":"vs-dark",automaticLayout:true,minimap:{enabled:true},fontSize:13,fontFamily:"Consolas,monospace",fontLigatures:true,tabSize:2,insertSpaces:true,wordWrap:"off",scrollBeyondLastLine:false,folding:true,showFoldingControls:"always",bracketPairColorization:{enabled:true},guides:{bracketPairs:true,indentation:true},quickSuggestions:true,suggestOnTriggerCharacters:true,formatOnPaste:true,formatOnType:true,smoothScrolling:true,stickyScroll:{enabled:true},padding:{top:10,bottom:10}});LANGS.forEach(lang=>models[lang].onDidChangeContent(()=>{if(editor.getModel()===models[lang])syncToTextarea(lang,models[lang].getValue())}));editor.addCommand(monaco.KeyMod.CtrlCmd|monaco.KeyCode.KeyS,()=>{const ta=getTextarea(active);ta?.dispatchEvent(new Event("input",{bubbles:true}));document.querySelector("#studio-save")?.click()});ready=true;setupProblemsPanel();reflectMode();window.addEventListener("resize",()=>editor?.layout());}
function patchAppFunctions(){if(typeof window.setActiveEditor==="function"&&!window.setActiveEditor.__monacoWrapped){const original=window.setActiveEditor;const wrapped=function(lang){const result=original.apply(this,arguments);if(LANGS.includes(lang)){active=lang;if(ready){syncFromTextarea(lang);if(enabled)setActive(lang)}}return result};wrapped.__monacoWrapped=true;window.setActiveEditor=wrapped}
if(typeof window.openProjectFile==="function"&&!window.openProjectFile.__monacoWrapped){const original=window.openProjectFile;const wrapped=function(path){const result=original.apply(this,arguments);const lang=path.endsWith(".css")?"css":path.endsWith(".js")?"js":"html";active=lang;if(ready){syncFromTextarea(lang);if(enabled)setActive(lang)}return result};wrapped.__monacoWrapped=true;window.openProjectFile=wrapped}}
function activate(){const button=$("#monaco-main-toggle");if(!button)return;button.addEventListener("click",async()=>{if(enabled){enabled=false;reflectMode();getTextarea(active)?.focus();return}button.disabled=true;button.textContent="Monaco yükleniyor…";try{await loadMonaco();if(!ready)initialize();patchAppFunctions();active=currentLang();LANGS.forEach(syncFromTextarea);enabled=true;reflectMode()}catch(error){enabled=false;reflectMode();window.alert(error.message||"Monaco editörü yüklenemedi.");}finally{button.disabled=false;if(!enabled)button.textContent="Monaco editörünü aç"}});patchAppFunctions();const theme=$("#theme-toggle");theme?.addEventListener("click",()=>{if(editor)monaco.editor.setTheme(document.body.classList.contains("light-mode")?"vs":"vs-dark")});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",activate,{once:true});else activate();
})();