/* ===== Модул: Word ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.wpw{background:#e9e9e9;padding:16px;overflow:auto}
.wpage{background:#fff;max-width:640px;min-height:360px;margin:0 auto;box-shadow:0 1px 4px rgba(0,0,0,.15);display:flex;flex-direction:column;font:16px/1.55 "Times New Roman",Times,serif;color:#111}
.wpage.card{max-width:420px;min-height:240px;aspect-ratio:9/5}
.wed{flex:1;padding:28px 36px;outline:none;min-height:200px}
.wed:focus{box-shadow:inset 0 0 0 2px #2b579a33}
.wed ul,.wed ol{margin:4px 0;padding-left:28px}
.wed table{border-collapse:collapse;width:100%;margin:6px 0}
.wed td,.wed th{border:1px solid #444;padding:4px 6px;min-width:40px;height:26px;vertical-align:top}
.wed img{max-width:100%;vertical-align:middle}
.whf{padding:8px 36px;min-height:34px;font-size:13px;color:#333;outline:none;border:1px dashed transparent}
.whf.show{border-color:#9bb3d6}
.whf.show:empty:before{content:attr(data-ph);color:#8aa}
.whf:focus{border-color:#2b579a;background:#f6f9ff}
.wf{background:#e7eefb;border-radius:3px;padding:0 2px;color:#1e4b8f;white-space:nowrap}
.wph{background:#fff3b0}
.wmerged{max-width:640px;margin:12px auto 0;display:grid;gap:10px}
.wmerged .m{background:#fff;padding:14px 20px;box-shadow:0 1px 3px rgba(0,0,0,.15);font:14px/1.5 "Times New Roman",serif}
.wmerged h6{margin:0 0 6px;font:600 12px Inter,sans-serif;color:#2b579a}
.wrec{max-width:640px;margin:0 auto 10px;background:#fff;border:1px solid #ccc;border-radius:6px;font-size:13px;overflow:auto}
.wrec table{border-collapse:collapse;width:100%}.wrec td,.wrec th{border:1px solid #ddd;padding:4px 6px;text-align:left}
.wrec th{background:#f1f5fb}
.wstat{font-size:12px;color:#555;background:#f3f3f3;border-top:1px solid #ddd;padding:3px 10px}
@media(max-width:600px){.wpw{padding:8px}.wed{padding:18px 14px;font-size:15px}.whf{padding:6px 14px}}
.wpage.para .wed div:after,.wpage.para .wed li:after{content:'¶';color:#7aa7d6;margin-left:2px}
.sdlg{position:absolute;inset:0;background:rgba(0,0,0,.35);z-index:50;display:flex;align-items:center;justify-content:center;padding:10px}
.sdlg .box{background:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.35);width:min(560px,100%);font-size:14px;overflow:hidden}
.sdlg .hd{background:#f3f3f3;padding:10px 14px;font-weight:600;border-bottom:1px solid #ddd}
.sdlg .bd{display:grid;grid-template-columns:150px 1fr;gap:12px;padding:12px 14px}
.sdlg .fl{display:flex;flex-direction:column;gap:2px}
.sdlg .fl button{border:0;background:none;text-align:left;padding:7px 8px;border-radius:6px;cursor:pointer;display:flex;gap:6px;align-items:center;font-size:13px}
.sdlg .fl button svg{width:18px;height:18px}
.sdlg .fl button.on{background:#cce4f7}
.sdlg label{display:block;font-size:13px;font-weight:600;margin:6px 0 3px}
.sdlg input,.sdlg select{font:inherit;width:100%;padding:7px 9px;border:1px solid #aaa;border-radius:6px}
.sdlg .ft{display:flex;gap:8px;justify-content:flex-end;padding:10px 14px;border-top:1px solid #eee}
.sdlg .ft button{border:1px solid #bbb;border-radius:6px;padding:8px 16px;cursor:pointer;background:#fff;font:inherit}
.sdlg .ft .pri{background:#0067c0;color:#fff;border-color:#0067c0}
.sdlg .err{color:#c0392b;font-size:12px;margin-top:4px}
.sdlg .pp{border:1px solid #ccc;background:#fff;margin:6px auto 0;box-shadow:0 1px 4px rgba(0,0,0,.2);display:flex;flex-direction:column;gap:4px;padding:8px}
.sdlg .pp i{display:block;height:4px;background:#ddd}
@media(max-width:560px){.sdlg .bd{grid-template-columns:1fr}.sdlg .fl{flex-direction:row;overflow-x:auto}}
.env{max-width:560px;margin:0 auto;aspect-ratio:22/11;background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.2);position:relative;font:14px/1.4 "Times New Roman",serif}
.env .from{position:absolute;left:5%;top:8%;white-space:pre-line;font-size:12px}
.env .to{position:absolute;left:45%;top:48%;white-space:pre-line}
.env .stamp{position:absolute;right:4%;top:8%;width:50px;height:60px;border:2px dashed #bbb;font-size:10px;color:#aaa;display:grid;place-items:center}
.envform{display:grid;gap:10px;max-width:560px;margin:0 auto 14px;background:#fff;border:1px solid #ccc;border-radius:8px;padding:12px}
.envform label{font-size:13px;font-weight:600}
.envform textarea{font:14px Inter,sans-serif;width:100%;padding:6px;border:1px solid #bbb;border-radius:6px}
`}));

const WI={
  left:'<svg viewBox="0 0 20 20"><path d="M3 4h14M3 8h9M3 12h14M3 16h9" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  center:'<svg viewBox="0 0 20 20"><path d="M3 4h14M6 8h8M3 12h14M6 16h8" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  right:'<svg viewBox="0 0 20 20"><path d="M3 4h14M8 8h9M3 12h14M8 16h9" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  justify:'<svg viewBox="0 0 20 20"><path d="M3 4h14M3 8h14M3 12h14M3 16h14" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  ul:'<svg viewBox="0 0 20 20"><circle cx="4" cy="5" r="1.6" fill="currentColor"/><circle cx="4" cy="10" r="1.6" fill="currentColor"/><circle cx="4" cy="15" r="1.6" fill="currentColor"/><path d="M8 5h9M8 10h9M8 15h9" stroke="currentColor" stroke-width="2"/></svg>',
  ol:'<svg viewBox="0 0 20 20"><text x="1" y="7" font-size="6" fill="currentColor">1.</text><text x="1" y="12" font-size="6" fill="currentColor">2.</text><text x="1" y="17" font-size="6" fill="currentColor">3.</text><path d="M8 5h9M8 10h9M8 15h9" stroke="currentColor" stroke-width="2"/></svg>',
  undo:'<svg viewBox="0 0 20 20"><path d="M7 5L3 9l4 4M3 9h9a5 5 0 010 10h-2" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  redo:'<svg viewBox="0 0 20 20"><path d="M13 5l4 4-4 4M17 9H8a5 5 0 000 10h2" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  table:'<svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="14" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 8h16M2 12.5h16M7.5 3v14M12.5 3v14" stroke="currentColor" stroke-width="1.2"/></svg>',
  pic:'<svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="8" r="1.8" fill="currentColor"/><path d="M3 16l5-5 3 3 3-4 4 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  find:'<svg viewBox="0 0 20 20"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12l5 5" stroke="currentColor" stroke-width="2"/></svg>',
  cols:'<svg viewBox="0 0 20 20"><path d="M2 4h7M2 8h7M2 12h7M2 16h7M11 4h7M11 8h7M11 12h7M11 16h7" stroke="currentColor" stroke-width="1.8"/></svg>',
  hdr:'<svg viewBox="0 0 20 20"><rect x="3" y="2" width="14" height="16" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="5" y="4" width="10" height="3" fill="currentColor"/></svg>',
  ftr:'<svg viewBox="0 0 20 20"><rect x="3" y="2" width="14" height="16" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="5" y="13" width="10" height="3" fill="currentColor"/></svg>',
  textbox:'<svg viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 1.5"/><path d="M7 7h6M10 7v6" stroke="currentColor" stroke-width="1.6"/></svg>',
};
// Картинки за вмъкване (вградени, без интернет)
const WPICS={
  'Лого':'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60"><path d="M5 50L30 15l15 20 12-14 25 29z" fill="#2b6a8a"/><circle cx="90" cy="18" r="8" fill="#e8a33d"/><text x="60" y="58" font-family="Arial" font-size="9" fill="#1f2a35" text-anchor="middle">РОДОПИ ООД</text></svg>'),
  'Телефон':'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"><path d="M6 2h5l1 5-3 2a12 12 0 006 6l2-3 5 1v5a2 2 0 01-2 2A19 19 0 014 4a2 2 0 012-2z" fill="#2b579a"/></svg>'),
  'Цвете':'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 40 40"><g fill="#e57399"><circle cx="20" cy="10" r="6"/><circle cx="30" cy="18" r="6"/><circle cx="26" cy="29" r="6"/><circle cx="14" cy="29" r="6"/><circle cx="10" cy="18" r="6"/></g><circle cx="20" cy="20" r="5" fill="#f5c542"/></svg>'),
};

/* Общ симулатор на Word.
   cfg: {doc, tools:[...], page:'card', hf:true, fields:[], records:[], fname} */
function wordSim(host,cfg){
  const T=new Set(cfg.tools||['b','i','u','align','undo']);
  const app=el('<div class="app"></div>');host.appendChild(app);
  const st={cols:1,merged:false,preview:false,rec:0,replaced:0,cfg};
  let saved=null,lastEd=null;
  const pw=el(`<div class="wpw">${cfg.records?'<div class="wrec"></div>':''}<div class="wpage ${cfg.page==='card'?'card':''}">
     <div class="whf hdr ${cfg.hf?'show':''}" ${cfg.hf?'contenteditable="true"':''} data-ph="Горен колонтитул – щракнете тук"></div>
     <div class="wed" contenteditable="true" spellcheck="false"></div>
     <div class="whf ftr ${cfg.hf?'show':''}" ${cfg.hf?'contenteditable="true"':''} data-ph="Долен колонтитул – щракнете тук"></div></div><div class="wmerged"></div></div>`);
  const ed=$('.wed',pw),hdr=$('.hdr',pw),ftr=$('.ftr',pw);
  ed.innerHTML=cfg.doc;
  st.ed=ed;st.hdr=hdr;st.ftr=ftr;st.page=$('.wpage',pw);
  const edits=[ed,hdr,ftr];
  document.addEventListener('selectionchange',()=>{const s=getSelection();if(!s.rangeCount)return;const t=edits.find(x=>x.contains(s.anchorNode));if(t){saved=s.getRangeAt(0).cloneRange();lastEd=t;rb&&rb.refresh()}});
  function restore(){const t=lastEd||ed;t.focus();if(saved&&t.contains(saved.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(saved)}return t}
  function exec(c,v){restore();document.execCommand(c,false,v==null?null:v)}
  function insertHTML(h){const t=restore();if(!saved||!t.contains(saved.startContainer)){const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}document.execCommand('insertHTML',false,h)}
  try{document.execCommand('defaultParagraphSeparator',false,'div')}catch(e){}
  const q=c=>{try{return document.queryCommandState(c)}catch(e){return false}};
  const tool=(id,html,title,run,active,extra)=>Object.assign({id,html,title,run,active},extra||{});
  const home=[],ins=[],lay=[],mail=[];
  if(T.has('b'))home.push(tool('b','<span class="t">B</span>','Удебелен (Ctrl+B)',()=>exec('bold'),()=>q('bold')),tool('i','<span class="t" style="font-style:italic">I</span>','Курсив (Ctrl+I)',()=>exec('italic'),()=>q('italic')),tool('u','<span class="t" style="text-decoration:underline">U</span>','Подчертан (Ctrl+U)',()=>exec('underline'),()=>q('underline')));
  if(T.has('size'))home.push(tool('size','<span style="font-weight:600">Размер</span> ▾','Размер на шрифта',b=>{
    const p=popup(b,app,`<h5>Размер на шрифта</h5><div class="grid" style="grid-template-columns:repeat(5,1fr)">${[8,10,11,12,14,16,18,20,24,28].map(s=>`<button data-s="${s}">${s}</button>`).join('')}</div>`);
    $$('button',p).forEach(x=>x.onclick=()=>{p.remove();setSize(+x.dataset.s)})}));
  if(home.length)home.push('|');
  if(T.has('align'))home.push(tool('left',WI.left,'Подравняване вляво (Ctrl+L)',()=>exec('justifyLeft')),tool('center',WI.center,'Центриране (Ctrl+E)',()=>exec('justifyCenter')),tool('right',WI.right,'Подравняване вдясно (Ctrl+R)',()=>exec('justifyRight')),tool('justify',WI.justify,'Двустранно подравняване (Ctrl+J)',()=>exec('justifyFull')),'|');
  if(T.has('lists'))home.push(tool('ul',WI.ul,'Водещи символи',()=>exec('insertUnorderedList'),()=>q('insertUnorderedList')),tool('ol',WI.ol,'Номериране',()=>exec('insertOrderedList'),()=>q('insertOrderedList')),'|');
  if(T.has('find'))home.push(tool('find',WI.find+' Замести','Търсене и заместване (Ctrl+H)',b=>findDlg(b)),'|');
  home.push(tool('undo',WI.undo,'Отмяна (Ctrl+Z)',()=>exec('undo')),tool('redo',WI.redo,'Връщане (Ctrl+Y)',()=>exec('redo')));
  if(T.has('table'))ins.push(tool('table',WI.table+' Таблица','Вмъкване на таблица',b=>tableDlg(b)));
  if(T.has('pic'))ins.push(tool('pic',WI.pic+' Картини','Вмъкване на картина',b=>{
    const p=popup(b,app,`<h5>Вмъкване на картина</h5><div class="grid" style="grid-template-columns:repeat(3,1fr)">${Object.keys(WPICS).map(k=>`<button data-k="${k}"><img src="${WPICS[k]}" style="height:36px;display:block;margin:0 auto 4px">${k}</button>`).join('')}</div>`);
    $$('button',p).forEach(x=>x.onclick=()=>{p.remove();insertHTML(`<img src="${WPICS[x.dataset.k]}" alt="${x.dataset.k}">`)})}));
  if(T.has('textbox'))ins.push(tool('textbox',WI.textbox+' Текстово поле','Вмъкване на текстово поле',()=>insertHTML('<div style="border:1.5px solid #2b579a;padding:6px 10px;margin:6px 0;display:inline-block;min-width:160px">Текст в поле</div><div><br></div>')));
  if(T.has('symbol'))ins.push(tool('symbol','<span style="font:700 17px Georgia">Ω</span> Символ','Вмъкване на символ',b=>{
    const p=popup(b,app,`<h5>Символ</h5><div class="grid" style="grid-template-columns:repeat(6,1fr)">${['№','©','®','™','€','§','„','“','–','—','•','°','½','±','×','→'].map(s=>`<button data-s="${s}" style="font-size:18px">${s}</button>`).join('')}</div>`);
    $$('button',p).forEach(x=>x.onclick=()=>{p.remove();restore();document.execCommand('insertText',false,x.dataset.s)})}));
  if(T.has('hf'))ins.push('|',tool('hdr',WI.hdr+' Горен колонтитул','Горен колонтитул',()=>{hdr.focus();lastEd=hdr}),tool('ftr',WI.ftr+' Долен колонтитул','Долен колонтитул',()=>{ftr.focus();lastEd=ftr}),tool('pnum','<b>#</b> Номер на страница','Номер на страница (в долния колонтитул)',()=>{ftr.focus();lastEd=ftr;const r=document.createRange();r.selectNodeContents(ftr);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('insertHTML',false,'<span class="pnum">1</span>');st.pnum=true}));
  if(T.has('cols'))lay.push(tool('cols',WI.cols+' Колони ▾','Колони',b=>{
    const p=popup(b,app,`<h5>Колони</h5><div class="grid">${[['1','Една'],['2','Две'],['3','Три']].map(([n,t])=>`<button data-n="${n}">${t}</button>`).join('')}</div>`);
    $$('button',p).forEach(x=>x.onclick=()=>{p.remove();st.cols=+x.dataset.n;ed.style.columnCount=st.cols>1?st.cols:'';ed.style.columnGap='28px'})}));
  if(T.has('merge')){
    mail.push(tool('field','Вмъкни поле ▾','Вмъкване на поле за сливане',b=>{
      const p=popup(b,app,`<h5>Поле за сливане</h5><div class="grid">${cfg.fields.map(f=>`<button data-f="${f}">${f}</button>`).join('')}</div>`);
      $$('button',p).forEach(x=>x.onclick=()=>{p.remove();insertHTML(`<span class="wf" contenteditable="false" data-f="${x.dataset.f}">«${x.dataset.f}»</span>&nbsp;`)})}),
    tool('prev','Преглед на резултатите','Преглед на резултатите',()=>{st.preview=!st.preview;showFields()},()=>st.preview),
    tool('pr','◀','Предишен запис',()=>{st.rec=Math.max(0,st.rec-1);showFields()}),tool('nx','▶','Следващ запис',()=>{st.rec=Math.min(cfg.records.length-1,st.rec+1);showFields()}),'|',
    tool('fin','Завърши и слей','Завършване и сливане – отделен документ за всеки запис',()=>finish()));
    const rec=$('.wrec',pw);
    rec.innerHTML=`<div style="padding:4px 8px;font-weight:600">Списък с получатели (източник на данни)</div><table><tr>${cfg.fields.map(f=>`<th>${f}</th>`).join('')}</tr>${cfg.records.map(r=>`<tr>${cfg.fields.map(f=>`<td>${esc(r[f])}</td>`).join('')}</tr>`).join('')}</table>`;
  }
  const file=T.has('file')?[{id:'saveas',html:'💾 Запиши като',title:'Запиши като',run:()=>saveDialog(app,st,{name:(cfg.fname||'Документ1.docx').replace(/\.\w+$/,''),types:[['docx','Документ на Word (*.docx)'],['pdf','PDF (*.pdf)']]})},{id:'print',html:'🖶 Печат',title:'Печат (Ctrl+P)',run:()=>printDialog(app,st)}]:[];
  if(T.has('para'))home.push('|',{id:'para',html:'<b style="font-size:18px">¶</b>',title:'Покажи всички знаци',run:()=>{st.para=!st.para;st.page.classList.toggle('para',st.para)},active:()=>st.para});
  const tabs=[{name:'Файл',tools:file},{name:'Начало',tools:home},{name:'Вмъкване',tools:ins},{name:'Оформление',tools:lay}];
  if(T.has('merge'))tabs.push({name:'Пощенски списъци',tools:mail});
  tabs.push({name:'Преглед',tools:[]});
  const rb=ribbon(app,'#2b579a',tabs,cfg.fname||'Документ1.docx',1);
  app.appendChild(pw);
  app.appendChild(el('<div class="wstat">Страница 1 от 1 · Български</div>'));
  function setSize(pt){
    restore();document.execCommand('fontSize',false,'7');
    $$('font[size="7"]',lastEd||ed).forEach(f=>{const s=document.createElement('span');s.style.fontSize=pt+'pt';s.innerHTML=f.innerHTML;f.replaceWith(s)});
  }
  function findDlg(b){
    const p=popup(b,app,`<button class="x">×</button><h5>Търсене и заместване</h5><label>Търси:</label><input id="ff"><label>Замести с:</label><input id="fr"><div class="row"><button id="fn">Намери следващия</button><button id="fa">Замести всички</button></div><div id="fm" style="margin-top:8px;color:#2b579a"></div>`);
    $('#ff',p).focus();
    $('#fn',p).onclick=()=>{const f=$('#ff',p).value;if(!f)return;const w=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const i=n.nodeValue.indexOf(f);if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+f.length);const s=getSelection();s.removeAllRanges();s.addRange(r);$('#fm',p).textContent='Намерено.';return}}$('#fm',p).textContent='Не е намерено.'};
    $('#fa',p).onclick=()=>{const f=$('#ff',p).value,r=$('#fr',p).value;if(!f)return;let c=0;const w=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);const ns=[];let n;while(n=w.nextNode())ns.push(n);ns.forEach(n=>{const parts=n.nodeValue.split(f);if(parts.length>1){c+=parts.length-1;n.nodeValue=parts.join(r)}});st.replaced+=c;$('#fm',p).textContent=c?`Готово. Направени са ${c} замествания.`:'Не е намерено.'};
  }
  function tableDlg(b){
    const p=popup(b,app,`<button class="x">×</button><h5>Вмъкване на таблица</h5><label>Брой колони:</label><input id="tc" type="number" min="1" max="8" value="3"><label>Брой редове:</label><input id="tr" type="number" min="1" max="12" value="3"><div class="row"><button id="ti">Вмъкни</button></div>`);
    $('#ti',p).onclick=()=>{const c=Math.max(1,Math.min(8,+$('#tc',p).value||1)),r=Math.max(1,Math.min(12,+$('#tr',p).value||1));p.remove();
      insertHTML('<table>'+Array.from({length:r},()=>'<tr>'+'<td><br></td>'.repeat(c)+'</tr>').join('')+'</table><div><br></div>')};
  }
  function showFields(){$$('.wf',ed).forEach(f=>{const k=f.dataset.f;f.textContent=st.preview?cfg.records[st.rec][k]:'«'+k+'»'});rb.refresh()}
  function finish(){
    const out=$('.wmerged',pw);const tpl=ed.cloneNode(true);
    if(!$$('.wf',ed).length){toast('Първо вмъкнете полета от „Вмъкни поле“.');return}
    out.innerHTML=cfg.records.map((r,i)=>{const c=tpl.cloneNode(true);$$('.wf',c).forEach(f=>f.replaceWith(document.createTextNode(r[f.dataset.f])));return `<div class="m"><h6>Писмо ${i+1} от ${cfg.records.length}</h6>${c.innerHTML}</div>`}).join('');
    st.merged=true;toast(`Създадени са ${cfg.records.length} писма – вижте под документа.`);
  }
  ed.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const m={e:'justifyCenter',r:'justifyRight',l:'justifyLeft',j:'justifyFull'}[e.key.toLowerCase()];if(m){e.preventDefault();document.execCommand(m)}if(e.key.toLowerCase()==='h'&&T.has('find')){e.preventDefault();rb.select('Начало');findDlg($('[data-tool=find]',app))}});
  return st;
}
/* ----- помощни проверки ----- */
function wText(ed){return ed.innerText.replace(/ /g,' ')}
function wRange(ed,word){
  const w=document.createTreeWalker(ed,NodeFilter.SHOW_TEXT);let nodes=[],full='',n;
  while(n=w.nextNode()){nodes.push([n,full.length]);full+=n.nodeValue}
  const s=full.indexOf(word);if(s<0)return null;const e=s+word.length;
  return nodes.filter(([node,pos])=>!(pos+node.nodeValue.length<=s||pos>=e)).map(x=>x[0].parentElement);
}
function wAll(ed,word,test){const r=wRange(ed,word);return !!r&&r.length>0&&r.every(test)}
const isBold=e=>parseInt(getComputedStyle(e).fontWeight,10)>=600;
const isItalic=e=>getComputedStyle(e).fontStyle==='italic';
const isUnder=e=>{for(let x=e;x&&!x.classList.contains('wed');x=x.parentElement){if(/underline/.test(getComputedStyle(x).textDecorationLine))return true}return false};
const alignOf=e=>{const a=getComputedStyle(e).textAlign;return a==='start'?'left':a==='end'?'right':a};
const ptOf=e=>parseFloat(getComputedStyle(e).fontSize)*0.75;
function W(errs,cond,msg){if(!cond)errs.push(msg)}

addModule({id:'word',name:'Word',sub:'Текстообработка и документи',letter:'W',color:'#2b579a',
 intro:'Създаване и оформяне на писма, заявления, протоколи, таблици, визитки и пликове.',
 lessons:[
 {id:'word12',title:'Писане и поправяне на текст',plan:'Б2 2.1 – Правила при въвеждане на текст, непечатаеми символи · А3 1.3.5',
  theory:`<ul><li>Щракнете в бялата страница – там мига <b>курсорът</b> (вертикална черта). Буквите се появяват там.</li><li><b>Главна буква</b>: задръжте <kbd>Shift</kbd> и натиснете буквата.</li><li>Между думите – <b>само един</b> интервал. След запетая и точка – интервал.</li><li><kbd>Enter</kbd> – нов ред (нов абзац). <kbd>Backspace</kbd> – изтрива буквата <b>преди</b> курсора, <kbd>Delete</kbd> – <b>след</b> него.</li><li>Бутонът <b>¶</b> показва скритите знаци – къде сте натиснали Enter.</li></ul>`,
  goal:`<p>Напишете писмото точно така, на 4 реда:</p><div class="paper" style="font-size:15px">Уважаема госпожо Петрова,<br>Каним Ви на среща на 15 декември от 10 ч.<br>С уважение,<br>Мария</div>`,
  pc:['Щракнете в бялата страница.','Пишете; за главна буква задръжте <kbd>Shift</kbd>.','<kbd>Enter</kbd> за нов ред, <kbd>Backspace</kbd> за поправка.'],
  sim:h=>wordSim(h,{tools:['b','para'],fname:'Писмо.docx',doc:'<div><br></div>'}),
  check:s=>{const want=['Уважаема госпожо Петрова,','Каним Ви на среща на 15 декември от 10 ч.','С уважение,','Мария'];const raw=wText(s.ed);const got=raw.split('\n').map(x=>x.trim()).filter(Boolean);const e=[];
    if(/ {2,}/.test(raw))e.push('Има два интервала един до друг – между думите трябва да има само един.');
    want.forEach((w,i)=>{if(got[i]!==w)e.push(`Ред ${i+1} трябва да е: „${w}“${got[i]?` (сега е: „${esc(got[i])}“)`:''}.`)});
    if(got.length>4)e.push('Има повече от 4 реда.');return e}},
 {id:'word1',title:'Въвеждане и форматиране на текст',plan:'Б2 2.1 · А3 1.3.5',
  theory:`<ul><li>Текстът се пише непрекъснато – Word сам минава на нов ред. <kbd>Enter</kbd> се натиска само за нов абзац.</li><li>Преди форматиране текстът се <b>маркира</b>: двойно щракване – дума, тройно – абзац.</li><li><b>B</b> удебелен, <i>I</i> курсив, <u>U</u> подчертан.</li><li>Размерът на шрифта се мери в точки: основен текст 12, заглавия 14–16.</li><li>В официалните документи шрифтът е един и същ (напр. Times New Roman).</li></ul>`,
  goal:`<p>Оформете заявлението:</p><ul><li>думата <b>ЗАЯВЛЕНИЕ</b> – удебелена, размер <b>16</b>;</li><li>името <b>Мария Иванова Петрова</b> – курсив;</li><li>думата <b>служебна бележка</b> – подчертана.</li></ul>`,
  phone:['Докоснете два пъти думата, за да я маркирате (плъзнете дръжките за повече думи).','Отворете лентата с иконата <b>А с молив</b> → <b>Начало</b>.','Натиснете <b>B</b>, <b>I</b> или <b>U</b>. За размера докоснете полето с числото (напр. 11) и изберете <b>16</b>.'],
  pc:['Маркирайте думата с двойно щракване.','В раздел <b>Начало</b> натиснете <b>B</b> (<kbd>Ctrl</kbd>+<kbd>B</kbd>), <b>I</b> (<kbd>Ctrl</kbd>+<kbd>I</kbd>) или <b>U</b> (<kbd>Ctrl</kbd>+<kbd>U</kbd>).','За размера отворете списъка с числото до шрифта и изберете <b>16</b>.'],
  sim:h=>wordSim(h,{tools:['b','size'],fname:'Заявление.docx',doc:`<div>До Директора на ЦПО</div><div><br></div><div style="text-align:center">ЗАЯВЛЕНИЕ</div><div><br></div><div>от Мария Иванова Петрова, с. Чепинци</div><div><br></div><div>Уважаеми господин Директор,</div><div>Моля да ми бъде издадена служебна бележка, че съм курсист в курса „Административни и офис дейности“.</div>`}),
  check:s=>{const e=[],d=s.ed;W(e,wAll(d,'ЗАЯВЛЕНИЕ',isBold),'„ЗАЯВЛЕНИЕ“ не е удебелено.');W(e,wAll(d,'ЗАЯВЛЕНИЕ',x=>Math.round(ptOf(x))===16),'„ЗАЯВЛЕНИЕ“ не е с размер 16.');W(e,wAll(d,'Мария Иванова Петрова',isItalic),'Името не е в курсив.');W(e,wAll(d,'служебна бележка',isUnder),'„служебна бележка“ не е подчертано.');return e}},
 {id:'word2',title:'Подравняване на абзаци',plan:'Б2 2.1 · А3 1.3.5',
  theory:`<ul><li><b>Вляво</b> – обичайно за текст.</li><li><b>Центрирано</b> – за заглавия.</li><li><b>Вдясно</b> – за дата, подпис, адресат („До Директора“).</li><li><b>Двустранно</b> – текстът е изравнен от двете страни; използва се в официални писма и доклади.</li><li>Подравняването важи за целия абзац – достатъчно е курсорът да е в него.</li></ul>`,
  goal:`<ul><li>Редовете <b>До Кмета</b> и <b>на община Рудозем</b> – вдясно;</li><li><b>ДОКЛАД</b> – центриран;</li><li>основният абзац (започва с „През месец октомври“) – двустранно;</li><li><b>Дата</b> и <b>Изготвил</b> – вдясно.</li></ul>`,
  phone:['Докоснете в абзаца (или маркирайте няколко реда).','<b>Начало</b> → бутоните за подравняване (вляво, центрирано, вдясно, двустранно).'],
  pc:['Щракнете в абзаца или маркирайте няколко реда.','<b>Начало</b> → <b>Абзац</b>: вляво <kbd>Ctrl</kbd>+<kbd>L</kbd>, центриране <kbd>Ctrl</kbd>+<kbd>E</kbd>, вдясно <kbd>Ctrl</kbd>+<kbd>R</kbd>, двустранно <kbd>Ctrl</kbd>+<kbd>J</kbd>.'],
  sim:h=>wordSim(h,{tools:['b','align'],fname:'Доклад.docx',doc:`<div>До Кмета</div><div>на община Рудозем</div><div><br></div><div><b>ДОКЛАД</b></div><div><br></div><div>През месец октомври в читалището в с. Чепинци бяха проведени три обучения за младежи. В тях участваха общо 42 души, а 35 от тях получиха удостоверение за завършен курс. Предлагаме обученията да продължат и през следващата година.</div><div><br></div><div>Дата: 16.11.2026 г.</div><div>Изготвил: ...........</div>`}),
  check:s=>{const e=[],d=s.ed,R=x=>alignOf(x)==='right';W(e,wAll(d,'До Кмета',R)&&wAll(d,'на община Рудозем',R),'„До Кмета / на община Рудозем“ не са вдясно.');W(e,wAll(d,'ДОКЛАД',x=>alignOf(x)==='center'),'„ДОКЛАД“ не е центриран.');W(e,wAll(d,'През месец октомври',x=>alignOf(x)==='justify'),'Основният абзац не е двустранно подравнен.');W(e,wAll(d,'Дата:',R)&&wAll(d,'Изготвил:',R),'„Дата“ и „Изготвил“ не са вдясно.');return e}},
 {id:'word3',title:'Списъци с водещи символи и номериране',plan:'Б2 2.2 – Създаване на списъци',
  theory:`<ul><li><b>Водещи символи</b> (точки) – когато редът няма значение.</li><li><b>Номериране</b> (1, 2, 3) – когато има ред или стъпки.</li><li>Маркирайте редовете и натиснете бутона – всеки абзац става отделна точка.</li><li><kbd>Enter</kbd> два пъти подред спира списъка.</li></ul>`,
  goal:`<ul><li>Трите документа под „Прилагам:“ – <b>списък с водещи символи</b>;</li><li>трите стъпки под „Ред за подаване:“ – <b>номериран списък</b>.</li></ul>`,
  phone:['Маркирайте редовете.','<b>Начало</b> → <b>Водещи символи</b> или <b>Номериране</b>.'],
  pc:['Маркирайте редовете с мишката.','<b>Начало</b> → <b>Абзац</b> → <b>Водещи символи</b> или <b>Номериране</b>.'],
  sim:h=>wordSim(h,{tools:['b','lists'],fname:'Документи.docx',doc:`<div>Прилагам:</div><div>Копие от лична карта</div><div>Диплома за завършено образование</div><div>Медицинско свидетелство</div><div><br></div><div>Ред за подаване:</div><div>Попълнете заявлението</div><div>Приложете документите</div><div>Подайте ги в деловодството</div>`}),
  check:s=>{const e=[],d=s.ed;const ul=$$('ul li',d).map(x=>x.textContent),ol=$$('ol li',d).map(x=>x.textContent);
    ['Копие','Диплома','Медицинско'].forEach(t=>W(e,ul.some(x=>x.includes(t)),`„${t}…“ не е в списък с водещи символи.`));
    ['Попълнете','Приложете','Подайте'].forEach(t=>W(e,ol.some(x=>x.includes(t)),`„${t}…“ не е в номериран списък.`));
    W(e,![...ul,...ol].some(x=>/Прилагам|Ред за/.test(x)),'Заглавните редове („Прилагам:“, „Ред за подаване:“) не трябва да са в списъка.');return e}},
 {id:'word4',title:'Специални символи и колони',plan:'Б2 2.2 – Символи (Insert / Symbol), текст в колони',
  theory:`<ul><li>Знаци, които ги няма на клавиатурата (№, €, ©, §, „ “), се вмъкват от <b>Вмъкване → Символ</b>.</li><li>В документите се пише „Заповед <b>№</b> 15“, а не „No 15“.</li><li><b>Оформление → Колони</b> разделя текста като във вестник – удобно за обяви и листовки.</li></ul>`,
  goal:`<ul><li>Пред числото <b>15</b> в първия ред вмъкнете символа <b>№</b> (да стане „Заповед № 15“);</li><li>след „Цена: 25“ вмъкнете знака <b>€</b>;</li><li>направете целия документ на <b>две колони</b>.</li></ul>`,
  phone:['Докоснете мястото, където ще е символът.','<b>Вмъкване</b> → <b>Символ</b> и изберете знака.','Колони: <b>Оформление</b> → <b>Колони</b> → <b>Две</b>.'],
  pc:['Щракнете на мястото за символа.','<b>Вмъкване</b> → <b>Символ</b> → изберете знака (ако го няма – <b>Още символи</b>).','<b>Оформление</b> → <b>Колони</b> → <b>Две</b>.'],
  sim:h=>wordSim(h,{tools:['b','align','symbol','cols'],fname:'Обява.docx',doc:`<div>Заповед 15 / 16.11.2026 г.</div><div><br></div><div>Курс „Административни и офис дейности“ в с. Чепинци продължава до януари. Занятията са в читалището от 8:30 ч. Участниците се обучават на работа с документи, Word, Excel и PowerPoint.</div><div><br></div><div>Цена: 25</div><div>Записване в читалището или по телефона. Местата са ограничени, затова побързайте. Ще получите удостоверение след успешен изпит.</div>`}),
  check:s=>{const e=[],t=wText(s.ed);W(e,/№\s?15/.test(t),'Няма „№ 15“ в първия ред.');W(e,/25\s?€/.test(t),'Няма „25 €“.');W(e,s.cols===2,'Документът не е на две колони.');return e}},
 {id:'word5',title:'Търсене и заместване',plan:'Б2 2.3 – Търсене и заместване на текст',
  theory:`<ul><li><b>Търсене</b> (<kbd>Ctrl</kbd>+<kbd>F</kbd>) намира дума в дълъг документ.</li><li><b>Заместване</b> (<kbd>Ctrl</kbd>+<kbd>H</kbd>) сменя дума навсякъде наведнъж – без пропуснати места.</li><li>Пример: документ от миналата година – сменяте „2025“ с „2026“.</li><li><b>Отмяна</b> (<kbd>Ctrl</kbd>+<kbd>Z</kbd>) връща последното действие.</li></ul>`,
  goal:`<p>Документът е от миналата година. Заменете навсякъде <b>2025</b> с <b>2026</b> и името <b>Иванова</b> с <b>Георгиева</b>.</p>`,
  phone:['Натиснете иконата с лупа горе.','Напишете търсената дума, после отворете настройките (⚙ или ⋯) → <b>Замести</b>.','Въведете новата дума и натиснете <b>Замести всички</b>.'],
  pc:['<b>Начало</b> → <b>Замести</b> (или <kbd>Ctrl</kbd>+<kbd>H</kbd>).','В „Търси“ напишете <b>2025</b>, в „Замести с“ – <b>2026</b>.','Натиснете <b>Замести всички</b>. Повторете за името.'],
  sim:h=>wordSim(h,{tools:['b','find'],fname:'Протокол.docx',doc:`<div style="text-align:center"><b>ПРОТОКОЛ № 3</b></div><div style="text-align:center">от 12.11.2025 г.</div><div><br></div><div>Днес, 12.11.2025 г., се проведе среща на екипа. Присъстваха: Мария Иванова, Петър Стоянов и Елена Димова.</div><div>Мария Иванова представи плана за 2025 г. Решено бе отчетът за 2025 г. да се изпрати до 20.11.2025 г.</div><div><br></div><div>Протоколчик: Мария Иванова</div>`}),
  check:s=>{const e=[],t=wText(s.ed);W(e,!t.includes('2025'),'В текста все още има „2025“.');W(e,(t.match(/2026/g)||[]).length>=5,'Някои години не са сменени с „2026“.');W(e,!t.includes('Иванова'),'В текста все още има „Иванова“.');W(e,(t.match(/Георгиева/g)||[]).length>=3,'Името „Георгиева“ не е навсякъде.');return e}},
 {id:'word6',title:'Горен и долен колонтитул',plan:'Б2 2.3 – Постоянни заглавия, колонтитули',
  theory:`<ul><li><b>Колонтитулът</b> е текст, който се повтаря горе или долу на всяка страница.</li><li><b>Горен</b> – име на организацията, лого, заглавие на документа.</li><li><b>Долен</b> – номер на страница, адрес, телефон.</li><li>Пише се веднъж и се появява на всички страници.</li></ul>`,
  goal:`<ul><li>В <b>горния колонтитул</b> напишете: <b>Младежи за развитие и вдъхновение</b>;</li><li>в <b>долния колонтитул</b> вмъкнете <b>номер на страница</b>.</li></ul>`,
  phone:['<b>Вмъкване</b> → <b>Горен и долен колонтитул</b>.','Напишете текста в горната част.','За номер: <b>Вмъкване</b> → <b>Номера на страници</b>.'],
  pc:['<b>Вмъкване</b> → <b>Горен колонтитул</b> (или двойно щракване в най-горната част на страницата).','Напишете текста.','<b>Вмъкване</b> → <b>Номер на страница</b> → <b>Долу на страницата</b>.'],
  sim:h=>wordSim(h,{tools:['b','align','hf'],hf:true,fname:'Отчет.docx',doc:`<div style="text-align:center"><b>ОТЧЕТ ЗА ДЕЙНОСТТА</b></div><div><br></div><div>През годината сдружението организира обучения, срещи и доброволчески инициативи в общините Рудозем и Смолян.</div>`}),
  check:s=>{const e=[];W(e,/Младежи за развитие и вдъхновение/i.test(s.hdr.innerText),'Горният колонтитул не съдържа „Младежи за развитие и вдъхновение“.');W(e,/\d/.test(s.ftr.innerText),'В долния колонтитул няма номер на страница.');return e}},
 {id:'word7',title:'Картини, текстово поле и визитка',plan:'Б2 2.4 – Графични обекти · Б2 2.5 – Визитка',
  theory:`<ul><li><b>Вмъкване → Картини</b> добавя изображение (лого, снимка).</li><li><b>Текстово поле</b> е рамка с текст, която може да се мести свободно.</li><li><b>Визитката</b> е малка карта: име, длъжност, телефон, имейл, лого. Размер 9 × 5 см.</li><li>На визитката името е най-едро и обикновено центрирано.</li></ul>`,
  goal:`<p>Направете визитката:</p><ul><li>вмъкнете картината <b>Лого</b>;</li><li>името <b>Мария Петрова</b> – удебелено, центрирано, размер поне <b>16</b>;</li><li>вмъкнете картината <b>Телефон</b> пред телефонния номер.</li></ul>`,
  phone:['Докоснете мястото. <b>Вмъкване</b> → <b>Картини</b> и изберете снимка.','Маркирайте името → <b>Начало</b> → <b>B</b>, размер и центриране.'],
  pc:['Щракнете на мястото. <b>Вмъкване</b> → <b>Картини</b> → <b>Това устройство</b>.','Маркирайте името → <b>B</b>, <b>16</b>, <kbd>Ctrl</kbd>+<kbd>E</kbd>.'],
  sim:h=>wordSim(h,{tools:['b','size','align','pic','textbox'],page:'card',fname:'Визитка.docx',doc:`<div><br></div><div>Мария Петрова</div><div style="text-align:center">Офис администратор</div><div style="text-align:center">0888 123 456</div><div style="text-align:center">maria@rodopi.bg</div>`}),
  check:s=>{const e=[],d=s.ed,imgs=$$('img',d).map(i=>i.alt);W(e,imgs.includes('Лого'),'Няма вмъкната картина „Лого“.');W(e,imgs.includes('Телефон'),'Няма вмъкната картина „Телефон“.');W(e,wAll(d,'Мария Петрова',isBold),'Името не е удебелено.');W(e,wAll(d,'Мария Петрова',x=>alignOf(x)==='center'),'Името не е центрирано.');W(e,wAll(d,'Мария Петрова',x=>ptOf(x)>=15.9),'Името е с размер под 16.');return e}},
 {id:'word8',title:'Таблици в Word',plan:'Б2 2.5 – Работа с таблици · А3 1.3.5',
  theory:`<ul><li>Таблицата подрежда данни в <b>редове</b> и <b>колони</b>. Кутийката е <b>клетка</b>.</li><li><b>Вмъкване → Таблица</b> – избирате брой колони и редове.</li><li>Между клетките се минава с <kbd>Tab</kbd>. <kbd>Tab</kbd> в последната клетка добавя нов ред.</li><li>Първият ред е заглавен – обикновено удебелен.</li></ul>`,
  goal:`<p>Под „Списък на участниците“ вмъкнете таблица с <b>3 колони</b> и <b>3 реда</b>. В първия ред напишете <b>№</b>, <b>Име</b>, <b>Телефон</b> и ги удебелете. Попълнете още поне един участник.</p>`,
  phone:['Докоснете под заглавието. <b>Вмъкване</b> → <b>Таблица</b>.','Докоснете клетка и пишете. Таблицата се разширява от <b>Вмъкване</b> на ред/колона.'],
  pc:['Щракнете под заглавието. <b>Вмъкване</b> → <b>Таблица</b> → маркирайте 3 × 3 квадратчета.','Пишете в клетките, минавайте с <kbd>Tab</kbd>.','Маркирайте първия ред → <kbd>Ctrl</kbd>+<kbd>B</kbd>.'],
  sim:h=>wordSim(h,{tools:['b','align','table'],fname:'Участници.docx',doc:`<div style="text-align:center"><b>Списък на участниците</b></div><div><br></div>`}),
  check:s=>{const e=[],t=$('table',s.ed);if(!t)return['Няма вмъкната таблица.'];const rows=$$('tr',t);W(e,rows.length>=3,'Таблицата има по-малко от 3 реда.');W(e,rows[0]&&rows[0].cells.length===3,'Таблицата не е с 3 колони.');
    const h=rows[0]?[...rows[0].cells].map(c=>c.innerText.trim()):[];W(e,h[0]==='№'&&/^име$/i.test(h[1]||'')&&/^телефон$/i.test(h[2]||''),'Първият ред трябва да е: №, Име, Телефон.');
    W(e,rows[0]&&[...rows[0].cells].every(c=>!c.innerText.trim()||wAll(c,c.innerText.trim(),isBold)),'Заглавният ред не е удебелен.');W(e,rows.slice(1).some(r=>[...r.cells].some(c=>c.innerText.trim())),'Попълнете поне един участник.');return e}},
 {id:'word9',title:'Попълване на документ по шаблон',plan:'А3 1.3.8 – Попълване на документи по шаблон',
  theory:`<ul><li><b>Шаблонът</b> е готов документ с празни места. Използва се за молби, заявления, служебни бележки.</li><li>Попълват се само полетата – не се мени останалият текст.</li><li>Маркирайте полето в скоби (напр. <i>[Име]</i>) и напишете върху него – старият текст се заменя.</li><li>Проверете датата, ЕГН и имената – грешка в тях прави документа невалиден.</li></ul>`,
  goal:`<p>Попълнете служебната бележка: заменете всички полета в <span class="wph">[жълто]</span> с данни: име <b>Елена Димова Стоянова</b>, курс <b>Административни и офис дейности</b>, дата <b>16.11.2026</b>, място <b>с. Чепинци</b>.</p>`,
  phone:['Докоснете два пъти полето, разширете маркирането до двете скоби.','Напишете новия текст – той замества маркирания.'],
  pc:['Маркирайте полето заедно със скобите.','Напишете новия текст.','Минавайте към следващото поле.'],
  sim:h=>wordSim(h,{tools:['b','align'],fname:'Служебна бележка.docx',doc:`<div style="text-align:center"><b>СЛУЖЕБНА БЕЛЕЖКА</b></div><div><br></div><div>Удостоверяваме, че <span class="wph">[Име, презиме, фамилия]</span> е курсист в курса „<span class="wph">[Име на курса]</span>“, който се провежда в <span class="wph">[Населено място]</span>.</div><div><br></div><div>Бележката се издава, за да послужи пред работодател.</div><div><br></div><div>Дата: <span class="wph">[дд.мм.гггг]</span></div><div style="text-align:right">Директор: ...........</div>`}),
  check:s=>{const e=[],t=wText(s.ed);W(e,!/[\[\]]/.test(t),'Има непопълнени полета в квадратни скоби.');W(e,t.includes('Елена Димова Стоянова'),'Името „Елена Димова Стоянова“ липсва.');W(e,t.includes('Административни и офис дейности'),'Името на курса липсва.');W(e,t.includes('16.11.2026'),'Датата 16.11.2026 липсва.');W(e,/с\. ?Чепинци/.test(t),'Мястото „с. Чепинци“ липсва.');return e}},
 {id:'word10',title:'Слети документи (циркулярни писма)',plan:'Б2 2.6 – Създаване на слети документи',
  theory:`<ul><li><b>Сливането</b> прави много еднакви писма с различни имена и адреси – напр. 50 покани.</li><li>Три части: <b>главен документ</b> (текстът на писмото), <b>източник на данни</b> (списък – обикновено таблица в Excel) и <b>слят документ</b> (готовите писма).</li><li>В главния документ се вмъкват <b>полета</b> като «Име», «Адрес».</li><li><b>Преглед на резултатите</b> показва как изглежда всяко писмо преди края.</li><li>На телефон сливане няма – прави се на компютър.</li></ul>`,
  goal:`<p>В поканата вмъкнете полетата: <b>«Обръщение»</b> и <b>«Име»</b> след „Уважаем(а)“, а <b>«Адрес»</b> на реда „Адрес:“. Прегледайте резултатите и натиснете <b>Завърши и слей</b>.</p>`,
  phone:'Сливането на документи не се поддържа в мобилното приложение. Упражнявайте в симулатора, а на истинския компютър – с <b>Пощенски списъци</b>.',
  pc:['<b>Пощенски списъци</b> → <b>Избор на получатели</b> → <b>Използване на съществуващ списък</b> (файл от Excel).','Щракнете на мястото и натиснете <b>Вмъкни поле за сливане</b> → изберете полето.','<b>Преглед на резултатите</b> – вижте писмата със стрелките.','<b>Завърши и слей</b> → <b>Редактиране на отделни документи</b>.'],
  sim:h=>wordSim(h,{tools:['b','merge'],fname:'Покана.docx',fields:['Обръщение','Име','Адрес'],records:[{'Обръщение':'г-жо','Име':'Петрова','Адрес':'с. Чепинци, ул. „Родопи“ 5'},{'Обръщение':'г-н','Име':'Стоянов','Адрес':'гр. Рудозем, ул. „Вас. Левски“ 12'},{'Обръщение':'г-жо','Име':'Димова','Адрес':'с. Елховец, ул. „Здравец“ 3'}],
    doc:`<div>Адрес: </div><div><br></div><div style="text-align:center"><b>ПОКАНА</b></div><div><br></div><div>Уважаем(а) </div><div>Каним Ви на церемонията по връчване на удостоверенията на 15.01.2027 г. от 11:00 ч. в читалището в с. Чепинци.</div><div style="text-align:right">Екипът на курса</div>`}),
  check:s=>{const e=[],f=$$('.wf',s.ed).map(x=>x.dataset.f);['Обръщение','Име','Адрес'].forEach(k=>W(e,f.includes(k),`Не е вмъкнато полето «${k}».`));W(e,s.merged,'Не сте натиснали „Завърши и слей“ (или сте го натиснали преди да вмъкнете всички полета).');
    if(s.merged&&!$$('.wmerged .m').every(m=>!/«/.test(m.textContent)))e.push('Има неслети полета.');if(s.merged){const last=$('.wmerged .m:last-child');if(f.length===3&&last&&!last.textContent.includes('Димова'))e.push('Натиснете отново „Завърши и слей“, след като вмъкнете всички полета.')}return e}},
 {id:'word11',title:'Надписване на пликове',plan:'Б2 2.7 – Надписване на пликове',
  theory:`<ul><li>На плика горе вляво е <b>подателят</b>, а долу вдясно – <b>получателят</b>.</li><li>Ред на адреса: име → улица и номер → пощенски код и населено място.</li><li>Пощенският код се пише <b>преди</b> населеното място: <i>4960 Рудозем</i>.</li><li>В Word: <b>Пощенски списъци</b> → <b>Пликове</b>.</li></ul>`,
  goal:`<p>Надпишете плик:</p><ul><li><b>Получател:</b> Община Рудозем / пл. „Възраждане“ 1 / 4960 Рудозем</li><li><b>Подател:</b> Младежи за развитие и вдъхновение / с. Чепинци / 4964 Чепинци</li></ul><p>Всяка част на нов ред. После натиснете <b>Добави към документа</b>.</p>`,
  phone:'Пликове се надписват от Word за компютър. Упражнявайте в симулатора.',
  pc:['<b>Пощенски списъци</b> → <b>Пликове</b>.','Попълнете <b>Адрес за доставка</b> (получател) и <b>Адрес за връщане</b> (подател).','<b>Опции</b> – размер на плика (напр. DL). После <b>Добави към документа</b> или <b>Печат</b>.'],
  sim:h=>{const st={};const app=el('<div class="app"></div>');h.appendChild(app);
    ribbon(app,'#2b579a',[{name:'Файл',tools:[]},{name:'Начало',tools:[]},{name:'Вмъкване',tools:[]},{name:'Пощенски списъци',tools:[{id:'env',html:'✉ Пликове',title:'Пликове',run:()=>{}}]}],'Плик.docx',3);
    const box=el(`<div class="wpw"><div class="envform"><b>Пликове и етикети</b><label>Адрес за доставка (получател):</label><textarea id="to" rows="3"></textarea><label>Адрес за връщане (подател):</label><textarea id="fr" rows="3"></textarea><div><button class="btn primary" id="add">Добави към документа</button></div></div><div class="env"><div class="stamp">марка</div><div class="from"></div><div class="to"></div></div></div>`);
    app.appendChild(box);const up=()=>{$('.from',box).textContent=$('#fr',box).value;$('.to',box).textContent=$('#to',box).value};
    $('#to',box).oninput=up;$('#fr',box).oninput=up;$('#add',box).onclick=()=>{st.added=true;st.to=$('#to',box).value;st.fr=$('#fr',box).value;toast('Пликът е добавен към документа.')};st.box=box;return st},
  check:s=>{const e=[];if(!s.added)return['Натиснете „Добави към документа“.'];const to=s.to.split('\n').map(x=>x.trim()).filter(Boolean),fr=s.fr.split('\n').map(x=>x.trim()).filter(Boolean);
    W(e,to.length>=3,'Адресът на получателя трябва да е на 3 реда.');W(e,/Община Рудозем/i.test(to[0]||''),'Първият ред на получателя трябва да е „Община Рудозем“.');W(e,/^4960\s+Рудозем/.test(to[to.length-1]||''),'Последният ред на получателя трябва да е „4960 Рудозем“ (кодът е преди града).');
    W(e,fr.length>=3&&/Младежи/i.test(fr[0]),'Подателят трябва да започва с „Младежи за развитие и вдъхновение“ и да е на 3 реда.');W(e,/^4964\s+Чепинци/.test(fr[fr.length-1]||''),'Последният ред на подателя трябва да е „4964 Чепинци“.');
    if(!e.length&&(s.to!==$('#to',s.box).value||s.fr!==$('#fr',s.box).value))e.push('Променили сте адреса след добавянето – натиснете пак „Добави към документа“.');return e}},

 {id:'word13',title:'Запазване на документ',plan:'Б2 1.1 – Файлова система · А3 1.3.2 – Именуване и съхранение',
  theory:`<ul><li>Докато пишете, документът е само в паметта. Ако токът спре, работата се губи – затова <b>записвайте</b>.</li><li><b>Файл → Запиши като</b>: избирате <b>папка</b>, пишете <b>име</b> и <b>тип</b>.</li><li>Тип <b>Документ на Word (.docx)</b> – за поправяне по-късно. Тип <b>PDF</b> – за изпращане и печат; не се поправя лесно.</li><li>Бързо записване: <kbd>Ctrl</kbd>+<kbd>S</kbd>.</li></ul>`,
  goal:`<ul><li>Запишете документа в папка <b>Документи</b> с име <b>Покана за среща</b>, тип <b>Документ на Word</b>.</li><li>Запишете го още веднъж като <b>PDF</b> на <b>Работен плот</b> със същото име.</li></ul>`,
  pc:['<b>Файл</b> → <b>Запиши като</b> → изберете папката.','Напишете името и изберете типа.','Натиснете <b>Запиши</b>.'],
  sim:h=>wordSim(h,{tools:['b','file'],fname:'Документ1.docx',doc:`<div style="text-align:center"><b>ПОКАНА</b></div><div><br></div><div>Каним Ви на среща на 15 декември от 10 ч. в читалището в с. Чепинци.</div>`}),
  check:s=>{const sv=s.saves||[],e=[],n=x=>x.name.trim().toLowerCase()==='покана за среща';W(e,sv.some(x=>n(x)&&x.folder==='Документи'&&x.type==='docx'),'Няма запис „Покана за среща“ като Документ на Word в папка Документи.');W(e,sv.some(x=>n(x)&&x.folder==='Работен плот'&&x.type==='pdf'),'Няма запис „Покана за среща“ като PDF на Работен плот.');return e}},
 {id:'word14',title:'Печат на документ',plan:'Б2 2.2 – Отпечатване на документа',
  theory:`<ul><li><b>Файл → Печат</b> (<kbd>Ctrl</kbd>+<kbd>P</kbd>) отваря прозореца за печат.</li><li>Изберете <b>принтера</b>, броя <b>копия</b> и кои <b>страници</b>.</li><li>Вляво е прегледът – вижте го, преди да натиснете „Печат“, за да не хабите хартия.</li><li><b>Microsoft Print to PDF</b> не печата на хартия, а прави PDF файл.</li></ul>`,
  goal:`<p>Отпечатайте <b>3 копия</b> само на <b>текущата страница</b> на принтера <b>Офис принтер</b>.</p>`,
  pc:['<b>Файл</b> → <b>Печат</b>.','Изберете принтера, напишете броя копия, изберете страниците.','Натиснете <b>Печат</b>.'],
  sim:h=>wordSim(h,{tools:['b','file'],fname:'Покана.docx',doc:`<div style="text-align:center"><b>ПОКАНА</b></div><div><br></div><div>Каним Ви на среща на 15 декември от 10 ч. в читалището в с. Чепинци.</div>`}),
  check:s=>{const p=s.printed;if(!p)return['Още не сте отпечатали.'];const e=[];W(e,p.printer==='Офис принтер','Принтерът трябва да е „Офис принтер“.');W(e,p.copies===3,'Копията трябва да са 3.');W(e,p.pages==='cur','Изберете „Само текущата страница“.');return e}},
 ]});

/* ----- Общи прозорци „Запиши като“ и „Печат“ (Word, Excel, PowerPoint) ----- */
const SFOLD=['Документи','Работен плот','Изтегляния','OneDrive'];
function saveDialog(app,st,o){
  let folder='Документи';
  const d=el(`<div class="sdlg"><div class="box"><div class="hd">Запиши като</div><div class="bd"><div class="fl">${SFOLD.map(f=>`<button data-f="${f}" class="${f===folder?'on':''}">${f==='OneDrive'?WICON.cloud:WICON.dir}${f}</button>`).join('')}</div>
   <div><div class="small">Папка: <b id="sf">${folder}</b></div><label>Име на файла:</label><input id="sn" value="${esc(o.name)}"><label>Запиши като тип:</label><select id="stp">${o.types.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><div class="err" id="se"></div></div></div>
   <div class="ft"><button id="scx">Отказ</button><button class="pri" id="sok">Запиши</button></div></div></div>`);
  app.appendChild(d);
  $$('.fl button',d).forEach(b=>b.onclick=()=>{folder=b.dataset.f;$$('.fl button',d).forEach(x=>x.classList.toggle('on',x===b));$('#sf',d).textContent=folder});
  $('#scx',d).onclick=()=>d.remove();
  $('#sok',d).onclick=()=>{const n=$('#sn',d).value.trim();if(!n){$('#se',d).textContent='Напишете име на файла.';return}if(BAD.test(n)){$('#se',d).textContent='Името не може да съдържа \\ / : * ? " < > |';return}
    const t=$('#stp',d).value;st.saved={folder,name:n.replace(/\.\w+$/,''),type:t};(st.saves=st.saves||[]).push(st.saved);d.remove();const fn=$('.rtabs .fname',app);if(fn)fn.textContent=st.saved.name+'.'+t;toast(`Записано: ${folder} › ${st.saved.name}.${t}`)};
}
function printDialog(app,st){
  const d=el(`<div class="sdlg"><div class="box"><div class="hd">Печат</div><div class="bd"><div><div class="pp" id="ppv" style="width:90px;height:124px"><b style="font-size:9px">Преглед</b><i></i><i></i><i style="width:70%"></i><i></i><i style="width:50%"></i></div></div>
   <div><label>Принтер:</label><select id="ppr"><option>Офис принтер</option><option>Microsoft Print to PDF</option></select><label>Копия:</label><input id="pcp" type="number" min="1" max="50" value="1"><label>Страници:</label><select id="ppg"><option value="all">Всички страници</option><option value="cur">Само текущата страница</option></select><label>Ориентация:</label><select id="por"><option value="portrait">Книжна</option><option value="landscape">Албумна</option></select><div class="err" id="pe"></div></div></div>
   <div class="ft"><button id="pcx">Отказ</button><button class="pri" id="pok">🖶 Печат</button></div></div></div>`);
  app.appendChild(d);
  $('#por',d).onchange=e=>{const l=e.target.value==='landscape';Object.assign($('#ppv',d).style,{width:l?'124px':'90px',height:l?'90px':'124px'})};
  $('#pcx',d).onclick=()=>d.remove();
  $('#pok',d).onclick=()=>{const c=+$('#pcp',d).value;if(!(c>=1&&c<=50)){$('#pe',d).textContent='Броят копия трябва да е от 1 до 50.';return}
    st.printed={printer:$('#ppr',d).value,copies:c,pages:$('#ppg',d).value,orient:$('#por',d).value};d.remove();toast(`Изпратено за печат: ${c} ${c===1?'копие':'копия'}.`)};
}
