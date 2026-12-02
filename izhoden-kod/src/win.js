/* ===== Модул: Windows и File Explorer ===== */
const WIN_CSS=`
.desk{position:relative;height:560px;background:linear-gradient(135deg,#1d4e89,#3a7bd5 55%,#7fb2e5);border-radius:12px;overflow:hidden;user-select:none;-webkit-user-select:none;font-size:14px}
@media(max-width:600px){.desk{height:600px}}
.dicons{position:absolute;left:8px;top:8px;display:grid;gap:6px}
.dicon{width:76px;text-align:center;color:#fff;font-size:12px;padding:4px;border-radius:6px;cursor:pointer;text-shadow:0 1px 2px #000;background:none;border:0}
.dicon:hover{background:rgba(255,255,255,.18)}
.dicon svg{width:40px;height:40px;display:block;margin:0 auto 2px}
.taskbar{position:absolute;left:0;right:0;bottom:0;height:48px;background:rgba(243,243,243,.92);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;gap:4px;border-top:1px solid #ccc}
.taskbar .tb{width:42px;height:40px;border:0;background:none;border-radius:6px;cursor:pointer;display:grid;place-items:center;position:relative}
.taskbar .tb:hover{background:rgba(0,0,0,.07)}
.taskbar .tb svg{width:26px;height:26px}
.taskbar .tb.run:after{content:'';position:absolute;bottom:2px;left:50%;transform:translateX(-50%);width:6px;height:3px;border-radius:2px;background:#888}
.taskbar .tb.act:after{width:16px;background:#0067c0}
.taskbar .clock{position:absolute;right:10px;font-size:11px;text-align:right;line-height:1.3;color:#222}
.startm{position:absolute;bottom:56px;left:50%;transform:translateX(-50%);width:min(440px,calc(100% - 16px));background:rgba(248,248,248,.97);border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.35);padding:16px;z-index:40}
.startm input{width:100%;padding:9px 12px;border-radius:20px;border:1px solid #ccc;font:inherit;margin-bottom:12px}
.startm h6{margin:4px 0 8px;font-size:13px}
.startm .apps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.startm .apps button{border:0;background:none;border-radius:6px;padding:8px 2px;cursor:pointer;font-size:11px;color:#222}
.startm .apps button:hover{background:rgba(0,0,0,.06)}
.startm .apps svg{width:32px;height:32px;display:block;margin:0 auto 4px}
.startm .pwr{border:0;background:none;font-size:18px;cursor:pointer;border-radius:6px;padding:2px 8px}.startm .pwr:hover{background:rgba(0,0,0,.08)}
.startm .pmenu{position:absolute;right:12px;bottom:46px;background:#fff;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.3);padding:6px;display:grid}
.startm .pmenu button{border:0;background:none;text-align:left;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:13px}.startm .pmenu button:hover{background:#eef3fb}
.pov{position:absolute;inset:0;background:#0b1a2b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;z-index:60;cursor:pointer}
.startm .foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ddd;margin-top:12px;padding-top:10px;font-size:13px}
.wwin{position:absolute;background:#fff;border-radius:8px;box-shadow:0 8px 28px rgba(0,0,0,.4);display:flex;flex-direction:column;overflow:hidden;z-index:10}
.wwin.max{left:0!important;top:0!important;right:0!important;bottom:48px!important;width:auto!important;height:auto!important;border-radius:0}
.wwin.min{display:none}
.wtitle{height:36px;display:flex;align-items:center;background:#f3f3f3;border-bottom:1px solid #e3e3e3;padding-left:10px;gap:8px;font-size:13px;flex:0 0 auto}
.wtitle svg{width:18px;height:18px}
.wtitle .nm{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtitle .wb{width:46px;height:36px;border:0;background:none;cursor:pointer;display:grid;place-items:center}
.wtitle .wb:hover{background:#e0e0e0}
.wtitle .wb.cl:hover{background:#c42b1c;color:#fff}
.wbody{flex:1;overflow:auto;position:relative}
/* Explorer */
.xp{display:flex;flex-direction:column;height:100%;font-size:13px;position:relative}
.xp .addr{display:flex;gap:4px;padding:6px;align-items:center;border-bottom:1px solid #eee}
.xp .addr button.nav{width:30px;height:30px;border:0;background:none;border-radius:4px;cursor:pointer;font-size:15px}
.xp .addr button.nav:hover{background:#eee}
.xp .crumbs{flex:1;border:1px solid #ccc;border-radius:4px;padding:5px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.xp .crumbs span{cursor:pointer}.xp .crumbs span:hover{text-decoration:underline}
.xp .search{width:150px;border:1px solid #ccc;border-radius:4px;padding:5px 8px;font:inherit;min-width:0}
.xp .cmd{display:flex;gap:2px;padding:4px 6px;border-bottom:1px solid #eee;overflow-x:auto;flex:0 0 auto}
.xp .cmd button{border:0;background:none;border-radius:4px;padding:6px 8px;cursor:pointer;font-size:12px;white-space:nowrap;display:flex;align-items:center;gap:4px;color:#222}
.xp .cmd button:hover{background:#eee}
.xp .cmd button:disabled{opacity:.35;cursor:default;background:none}
.xp .cmd svg{width:16px;height:16px}
.xp .main{flex:1;display:flex;min-height:0}
.xp .navp{width:150px;border-right:1px solid #eee;padding:6px 4px;overflow:auto;flex:0 0 auto}
.xp .navp button{display:flex;align-items:center;gap:6px;width:100%;border:0;background:none;padding:5px 6px;border-radius:4px;cursor:pointer;font-size:12px;text-align:left}
.xp .navp button:hover,.xp .navp button.on{background:#e5f0fb}
.xp .navp svg{width:16px;height:16px;flex:0 0 auto}
.xp .list{flex:1;overflow:auto;min-width:0}
.xp .row{display:flex;align-items:center;gap:8px;padding:5px 8px;cursor:default;border:1px solid transparent}
.xp .row:hover{background:#f2f7fd}
.xp .row.sel{background:#cce4f7;border-color:#99c9ef}
.xp .row.drop{outline:2px dashed #0067c0}
.xp .row input[type=checkbox]{margin:0;width:16px;height:16px}
.xp .row svg{width:20px;height:20px;flex:0 0 auto}
.xp .row .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xp .row .ty,.xp .row .dt{width:110px;color:#666;font-size:12px;white-space:nowrap;overflow:hidden}
.xp .row .ren{flex:1;font:inherit;padding:2px 4px;border:1px solid #0067c0}
.xp .hdr{display:flex;gap:8px;padding:4px 8px 4px 32px;color:#666;font-size:12px;border-bottom:1px solid #eee}
.xp .hdr .nm{flex:1}.xp .hdr .ty,.xp .hdr .dt{width:110px}
.xp .status{font-size:12px;color:#555;padding:4px 8px;border-top:1px solid #eee}
.xp .empty{padding:20px;color:#888;text-align:center}
.xp .navchips{display:none;gap:4px;padding:6px;overflow-x:auto;border-bottom:1px solid #eee;flex:0 0 auto}
.xp .navchips button{border:1px solid #ccc;background:#fafafa;border-radius:14px;padding:4px 10px;font-size:12px;white-space:nowrap;cursor:pointer}
.xp .navchips button.on{background:#e5f0fb;border-color:#0067c0}
.xp .msg{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);background:#fff;border:1px solid #bbb;box-shadow:0 6px 20px rgba(0,0,0,.25);padding:14px;border-radius:8px;max-width:90%;z-index:5;font-size:13px}
@media(max-width:640px){.xp .navp{display:none}.xp .navchips{display:flex}.xp .row .ty,.xp .row .dt,.xp .hdr .ty,.xp .hdr .dt{display:none}.xp .search{width:90px}}
.appdoc{padding:20px;background:#e9e9e9;height:100%}
.appdoc .pg{background:#fff;max-width:520px;margin:0 auto;height:100%;min-height:200px;box-shadow:0 1px 4px rgba(0,0,0,.15);padding:24px;font-family:'Times New Roman',serif;color:#444}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:WIN_CSS}));

const WICON={
  dir:'<svg viewBox="0 0 24 24"><path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z" fill="#f8c444"/><path d="M2 9h20v9a2 2 0 01-2 2H4a2 2 0 01-2-2z" fill="#ffd866"/></svg>',
  file:(c,l)=>`<svg viewBox="0 0 24 24"><path d="M5 2h10l5 5v15H5z" fill="#fff" stroke="#999"/><path d="M15 2v5h5" fill="#eee" stroke="#999"/><rect x="2" y="11" width="13" height="9" rx="1.5" fill="${c}"/><text x="8.5" y="18.3" font-size="7" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${l}</text></svg>`,
  bin:'<svg viewBox="0 0 24 24"><path d="M6 7h12l-1 14H7z" fill="#dfe8f1" stroke="#7a8a9a"/><path d="M4 7h16M9 7V4h6v3" stroke="#7a8a9a" stroke-width="1.5" fill="none"/></svg>',
  pc:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1" fill="#3b82c4"/><rect x="4.5" y="5.5" width="15" height="9" fill="#9fd0ff"/><path d="M9 20h6M12 16v4" stroke="#555" stroke-width="2"/></svg>',
  cloud:'<svg viewBox="0 0 24 24"><path d="M7 18a5 5 0 01-.6-9.96A6 6 0 0118 9a4.5 4.5 0 01-.5 9z" fill="#2b88d8"/></svg>',
  start:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8.5" height="8.5" fill="#0078d4"/><rect x="12.5" y="3" width="8.5" height="8.5" fill="#0078d4"/><rect x="3" y="12.5" width="8.5" height="8.5" fill="#0078d4"/><rect x="12.5" y="12.5" width="8.5" height="8.5" fill="#0078d4"/></svg>',
  chrome:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#db4437"/><path d="M12 12L3.3 7A10 10 0 0012 22z" fill="#0f9d58"/><path d="M12 12l8.7-5A10 10 0 0112 22z" fill="#ffcd40"/><circle cx="12" cy="12" r="4.3" fill="#4285f4" stroke="#fff" stroke-width="1.5"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#6b7280"/><circle cx="12" cy="12" r="3.5" fill="#fff"/></svg>',
  calc:'<svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2" fill="#444"/><rect x="7" y="4" width="10" height="4" fill="#9fd0ff"/><g fill="#ddd"><rect x="7" y="10" width="3" height="3"/><rect x="11" y="10" width="3" height="3"/><rect x="7" y="14" width="3" height="3"/><rect x="11" y="14" width="3" height="3"/></g><rect x="15" y="10" width="2" height="7" fill="#f59e0b"/></svg>',
  note:'<svg viewBox="0 0 24 24"><path d="M5 3h14v18H5z" fill="#cde6ff" stroke="#2b6a8a"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#2b6a8a"/></svg>',
  cut:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 16L18 3M16 16L6 3"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><rect x="8" y="8" width="12" height="13" rx="1"/><path d="M16 8V4H4v13h4"/></svg>',
  paste:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><rect x="5" y="4" width="14" height="17" rx="1"/><rect x="9" y="2" width="6" height="4" fill="#fff"/></svg>',
  ren:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><rect x="3" y="7" width="18" height="10" rx="1"/><path d="M14 4v16M12 4h4M12 20h4"/></svg>',
  del:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><path d="M5 7h14l-1 14H6zM3 7h18M9 7V4h6v3"/></svg>',
  zip:'<svg viewBox="0 0 24 24"><path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z" fill="#f8c444"/><path d="M11 6v14" stroke="#555" stroke-width="2" stroke-dasharray="2 2"/></svg>',
  newf:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#0067c0"/><path d="M12 7v10M7 12h10" stroke="#fff" stroke-width="2"/></svg>',
  open:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><path d="M4 20V6h6l2 2h8v12zM9 14h7M13 11l3 3-3 3"/></svg>',
  restore:'<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.6"><path d="M4 12a8 8 0 108-8H7M7 1v3h3"/></svg>',
};
const FT={docx:['#2b579a','W','Документ на Microsoft Word'],xlsx:['#217346','X','Работен лист на Microsoft Excel'],pptx:['#c43e1c','P','Презентация на PowerPoint'],pdf:['#d32f2f','PDF','PDF документ'],jpg:['#7b4fb8','JPG','JPG файл'],png:['#7b4fb8','PNG','PNG файл'],zip:['#6b7280','ZIP','Компресирана (zip) папка'],txt:['#555','TXT','Текстов документ']};
function iconFor(n){if(n.t==='dir')return WICON.dir;if(n.t==='zip')return WICON.zip;const f=FT[n.t]||['#888','?'];return WICON.file(f[0],f[1])}
function typeName(n){return n.t==='dir'?'Папка с файлове':(FT[n.t]||[,,'Файл'])[2]}
const APPS={
  word:{name:'Word',icon:WICON.file('#2b579a','W'),title:'Документ1 – Word'},
  excel:{name:'Excel',icon:WICON.file('#217346','X'),title:'Книга1 – Excel'},
  ppt:{name:'PowerPoint',icon:WICON.file('#c43e1c','P'),title:'Презентация1 – PowerPoint'},
  explorer:{name:'File Explorer',icon:WICON.dir,title:'File Explorer'},
  chrome:{name:'Chrome',icon:WICON.chrome,title:'Нов раздел – Google Chrome'},
  settings:{name:'Настройки',icon:WICON.gear,title:'Настройки'},
  calc:{name:'Калкулатор',icon:WICON.calc,title:'Калкулатор'},
  notepad:{name:'Бележник',icon:WICON.note,title:'Неозаглавен – Бележник'},
};
// Създава файлова система от кратко описание: {'Документи':{'a.docx':0,'Папка':{...}}}
function mkfs(o){const c=[];for(const k in o){const v=o[k];if(v&&typeof v==='object')c.push({n:k,t:'dir',c:mkfs(v)});else c.push({n:k,t:(k.split('.').pop()||'').toLowerCase()})}return c}
const ROOTS=['Работен плот','Документи','Изтегляния','Снимки','OneDrive','Кошче'];
function baseFs(extra){
  const o={'Работен плот':{},'Документи':{},'Изтегляния':{},'Снимки':{},'OneDrive':{},'Кошче':{}};
  for(const k in extra)o[k]=extra[k];
  return {n:'Този компютър',t:'dir',c:mkfs(o)};
}
const BAD=/[\\/:*?"<>|]/;

function winSim(host,cfg){
  const st={fs:baseFs(cfg.fs||{}),launched:{},startOpened:false,flags:{},opened:[],wins:[]};
  const desk=el(`<div class="desk"><div class="dicons"></div><div class="taskbar"></div></div>`);
  host.appendChild(desk);
  const dicons=$('.dicons',desk),tb=$('.taskbar',desk);
  [['Този компютър',WICON.pc,()=>launch('explorer',[])],['Кошче',WICON.bin,()=>launch('explorer',['Кошче'])],['Документи',WICON.dir,()=>launch('explorer',['Документи'])]].forEach(([n,ic,fn])=>{
    const b=el(`<button class="dicon">${ic}${n}</button>`);let last=0;
    b.onclick=()=>{const t=Date.now();if(t-last<450||device==='phone'){fn()}last=t};dicons.appendChild(b);
  });
  function find(path){let n=st.fs;for(const p of path){n=(n.c||[]).find(x=>x.n===p);if(!n)return null}return n}
  st.find=find;
  function drawTaskbar(){
    tb.innerHTML='';
    const sb=el(`<button class="tb" title="Старт">${WICON.start}</button>`);sb.onclick=toggleStart;tb.appendChild(sb);
    ['explorer','word','excel','chrome'].forEach(a=>{
      const w=st.wins.filter(x=>x.app===a);
      const b=el(`<button class="tb ${w.length?'run':''} ${w.some(x=>!x.min&&x===top())?'act':''}" title="${APPS[a].name}">${APPS[a].icon}</button>`);
      b.onclick=()=>{if(!w.length)return launch(a,a==='explorer'?['Документи']:null);const x=w[0];if(x.min){x.min=false;st.flags.restored=true}else if(x===top()){x.min=true;st.flags.minimized=true}focusWin(x);drawWins()};
      tb.appendChild(b);
    });
    const d=new Date();tb.appendChild(el(`<div class="clock">${d.toLocaleTimeString('bg-BG',{hour:'2-digit',minute:'2-digit'})}<br>${d.toLocaleDateString('bg-BG')}</div>`));
  }
  function top(){const v=st.wins.filter(w=>!w.min);return v[v.length-1]}
  function toggleStart(){
    const old=$('.startm',desk);if(old){old.remove();return}
    st.startOpened=true;
    const m=el(`<div class="startm" style="position:absolute"><input placeholder="Въведете тук, за да търсите" data-latin><h6>Закачени</h6><div class="apps"></div><div class="foot"><span>Курсист</span><button class="pwr" title="Захранване">⏻</button></div></div>`);
    $('.pwr',m).onclick=e=>{e.stopPropagation();const o=$('.pmenu',m);if(o){o.remove();return}const pm=el('<div class="pmenu"><button data-p="lock">🔒 Заключване</button><button data-p="sleep">☾ Режим на заспиване</button><button data-p="shutdown">⏻ Изключване</button><button data-p="restart">⟳ Рестартиране</button></div>');m.appendChild(pm);
      $$('button',pm).forEach(b=>b.onclick=()=>power(b.dataset.p))};
    const apps=$('.apps',m);
    const fill=q=>{apps.innerHTML='';Object.entries(APPS).filter(([k,a])=>!q||a.name.toLowerCase().includes(q.toLowerCase())).forEach(([k,a])=>{const b=el(`<button data-app="${k}">${a.icon}${a.name}</button>`);b.onclick=()=>{m.remove();launch(k,k==='explorer'?['Документи']:null)};apps.appendChild(b)})};
    fill('');$('input',m).oninput=e=>fill(e.target.value);
    desk.appendChild(m);
  }
  desk.addEventListener('pointerdown',e=>{const m=$('.startm',desk);if(m&&!m.contains(e.target)&&!tb.contains(e.target))m.remove()});
  function power(k){
    const m=$('.startm',desk);if(m)m.remove();st.power=k;st.powerLog=(st.powerLog||[]).concat(k);
    const txt={lock:'Заключено. Натиснете, за да влезете.',sleep:'Компютърът „спи“. Натиснете, за да го събудите.',shutdown:'Изключване…',restart:'Рестартиране…'}[k];
    const ov=el(`<div class="pov">${txt}</div>`);desk.appendChild(ov);
    if(k==='shutdown'){st.wins=[];setTimeout(()=>{ov.innerHTML='<div>Компютърът е изключен.</div><button class="btn primary" style="margin-top:14px">⏻ Включи</button>';$('button',ov).onclick=()=>{ov.remove();drawWins()}},1200)}
    else if(k==='restart'){st.wins=[];setTimeout(()=>{ov.textContent='Windows се стартира…';setTimeout(()=>{ov.remove();drawWins()},900)},900)}
    else ov.onclick=()=>ov.remove();
  }
  function launch(app,path){
    st.launched[app]=true;
    const narrow=desk.clientWidth<640;
    const w={id:Math.random(),app,min:false,max:narrow||!!cfg.maxed,path:path||[],x:30+st.wins.length*24,y:20+st.wins.length*20};
    st.wins.push(w);drawWins();return w;
  }
  st.launch=launch;
  function focusWin(w){st.wins=st.wins.filter(x=>x!==w);st.wins.push(w)}
  function drawWins(){
    $$('.wwin',desk).forEach(x=>x.remove());
    st.wins.forEach((w,i)=>{
      const a=APPS[w.app];
      const W=el(`<div class="wwin ${w.max?'max':''} ${w.min?'min':''}" style="left:${w.x}px;top:${w.y}px;width:min(720px,calc(100% - ${w.x+10}px));height:calc(100% - ${w.y+70}px);z-index:${10+i}">
        <div class="wtitle">${a.icon}<span class="nm">${w.app==='explorer'?esc(w.path[w.path.length-1]||'Този компютър'):a.title}</span>
        <button class="wb" data-a="min" title="Минимизиране">—</button><button class="wb" data-a="max" title="${w.max?'Възстановяване':'Максимизиране'}">${w.max?'❐':'☐'}</button><button class="wb cl" data-a="close" title="Затваряне">✕</button></div>
        <div class="wbody"></div></div>`);
      W.addEventListener('pointerdown',()=>{if(top()!==w){focusWin(w);drawWins()}});
      $$('.wb',W).forEach(b=>b.onclick=e=>{e.stopPropagation();const act=b.dataset.a;
        if(act==='min'){w.min=true;st.flags.minimized=true}
        if(act==='max'){w.max=!w.max;st.flags[w.max?'maximized':'unmaximized']=true}
        if(act==='close'){st.wins=st.wins.filter(x=>x!==w);st.flags.closed=st.flags.closed||{};st.flags.closed[w.app]=true}
        drawWins()});
      // влачене на прозореца
      const tt=$('.wtitle',W);tt.addEventListener('pointerdown',e=>{if(w.max||e.target.closest('.wb'))return;const sx=e.clientX-w.x,sy=e.clientY-w.y;tt.setPointerCapture(e.pointerId);
        tt.onpointermove=ev=>{w.x=Math.max(0,ev.clientX-sx);w.y=Math.max(0,ev.clientY-sy);W.style.left=w.x+'px';W.style.top=w.y+'px'};tt.onpointerup=()=>{tt.onpointermove=null}});
      tt.ondblclick=()=>{w.max=!w.max;st.flags[w.max?'maximized':'unmaximized']=true;drawWins()};
      const body=$('.wbody',W);
      if(w.app==='explorer')explorer(body,w);
      else body.innerHTML=`<div class="appdoc"><div class="pg">${a.name==='Word'?'Тук пишете текста на документа…':'Приложението „'+a.name+'“ е отворено.'}</div></div>`;
      desk.insertBefore(W,tb);
    });
    drawTaskbar();
  }
  // ---------- File Explorer ----------
  let clip=null;
  function explorer(body,w){
    w.sel=w.sel||[];w.hist=w.hist||[];w.fwd=w.fwd||[];
    const X=el(`<div class="xp">
      <div class="addr"><button class="nav" data-n="back" title="Назад">←</button><button class="nav" data-n="fwd" title="Напред">→</button><button class="nav" data-n="up" title="Нагоре">↑</button><div class="crumbs"></div><input class="search" placeholder="Търсене"></div>
      <div class="cmd"></div><div class="navchips"></div>
      <div class="main"><div class="navp"></div><div class="list"></div></div><div class="status"></div></div>`);
    body.appendChild(X);
    const list=$('.list',X),cmd=$('.cmd',X),srch=$('.search',X);
    srch.value=w.q||'';
    const nav=p=>{w.hist.push(w.path);w.fwd=[];w.path=p;w.sel=[];w.q='';drawWins()};
    $$('.nav',X).forEach(b=>b.onclick=()=>{const n=b.dataset.n;
      if(n==='back'&&w.hist.length){w.fwd.push(w.path);w.path=w.hist.pop()}
      else if(n==='fwd'&&w.fwd.length){w.hist.push(w.path);w.path=w.fwd.pop()}
      else if(n==='up'&&w.path.length){w.hist.push(w.path);w.path=w.path.slice(0,-1)}
      w.sel=[];w.q='';drawWins()});
    // адресна лента
    const cr=$('.crumbs',X);const parts=['Този компютър',...w.path];
    cr.innerHTML=parts.map((p,i)=>`<span data-i="${i}">${esc(p)}</span>`).join(' › ');
    $$('span',cr).forEach(s=>s.onclick=()=>nav(w.path.slice(0,+s.dataset.i)));
    // навигационен панел
    const np=$('.navp',X),nc=$('.navchips',X);
    ROOTS.forEach(r=>{const ic=r==='Кошче'?WICON.bin:r==='OneDrive'?WICON.cloud:WICON.dir;
      const on=w.path[0]===r&&w.path.length===1;
      const b=el(`<button class="${on?'on':''}">${ic}${r}</button>`);b.onclick=()=>nav([r]);dropTarget(b,[r]);np.appendChild(b);
      const c=el(`<button class="${on?'on':''}">${r}</button>`);c.onclick=()=>nav([r]);nc.appendChild(c)});
    const here=find(w.path);
    const inBin=w.path[0]==='Кошче';
    // съдържание (или резултати от търсене)
    let items;
    if(w.q){items=[];(function walk(n,p){(n.c||[]).forEach(ch=>{if(ch.n.toLowerCase().includes(w.q.toLowerCase()))items.push({node:ch,path:p});if(ch.t==='dir')walk(ch,[...p,ch.n])})})(here,w.path);st.flags.searched=true}
    else items=(here.c||[]).map(n=>({node:n,path:w.path}));
    items.sort((a,b)=>(a.node.t==='dir'?0:1)-(b.node.t==='dir'?0:1)||a.node.n.localeCompare(b.node.n,'bg'));
    list.innerHTML=`<div class="hdr"><span class="nm">Име</span><span class="dt">${w.q?'Папка':'Дата на промяна'}</span><span class="ty">Тип</span></div>`;
    if(!items.length)list.appendChild(el(`<div class="empty">${w.q?'Няма намерени елементи.':'Тази папка е празна.'}</div>`));
    items.forEach(({node,path})=>{
      const key=[...path,node.n].join('/');
      const r=el(`<div class="row ${w.sel.includes(key)?'sel':''}" draggable="${!w.q&&!inBin}"><input type="checkbox" ${w.sel.includes(key)?'checked':''}>${iconFor(node)}<span class="nm">${esc(node.n)}</span><span class="dt">${w.q?esc(path.join(' › ')):(node.d||'12.11.2026 г. 10:24')}</span><span class="ty">${typeName(node)}</span></div>`);
      let last=0;
      r.onclick=e=>{
        if(e.target.type==='checkbox'){w.sel=e.target.checked?[...w.sel,key]:w.sel.filter(k=>k!==key);drawWins();return}
        const t=Date.now();
        if(t-last<450&&w.sel.length===1&&w.sel[0]===key){openItem(node,path);return}
        last=t;
        if(e.ctrlKey||e.metaKey)w.sel=w.sel.includes(key)?w.sel.filter(k=>k!==key):[...w.sel,key];else w.sel=[key];
        // запазваме времето през прерисуването
        const keep=last;drawWins();const nr=$$('.wwin .row',desk).find(x=>x.querySelector('.nm')&&x.querySelector('.nm').textContent===node.n);if(nr)nr._last=keep;
      };
      if(r._last)last=r._last;
      Object.defineProperty(r,'_last',{set(v){last=v},get(){return last}});
      r.addEventListener('dragstart',e=>{if(!w.sel.includes(key))w.sel=[key];e.dataTransfer.setData('text/plain','x');st.drag={w,keys:[...w.sel]}});
      if(node.t==='dir'&&!w.q)dropTarget(r,[...path,node.n]);
      list.appendChild(r);
    });
    function dropTarget(elm,target){
      elm.addEventListener('dragover',e=>{if(st.drag){e.preventDefault();elm.classList.add('drop')}});
      elm.addEventListener('dragleave',()=>elm.classList.remove('drop'));
      elm.addEventListener('drop',e=>{e.preventDefault();elm.classList.remove('drop');if(!st.drag)return;
        const nodes=st.drag.keys.map(k=>k.split('/'));transfer(nodes,target,e.ctrlKey?'copy':'move');st.drag=null;st.drag=null;drawWins()});
    }
    const selNodes=()=>w.sel.map(k=>{const p=k.split('/');return {path:p.slice(0,-1),name:p[p.length-1],node:find(p)}}).filter(x=>x.node);
    // команди
    const C=[];
    if(inBin)C.push(['restore','Възстанови',WICON.restore,()=>{selNodes().forEach(s=>{const bin=find(['Кошче']);bin.c=bin.c.filter(x=>x!==s.node);const dest=find(s.node.from||['Документи'])||find(['Документи']);delete s.node.from;dest.c.push(s.node);st.flags.restored=st.flags.restored||[];st.flags.restored.push(s.node.n)});w.sel=[];drawWins();toast('Елементът е възстановен на старото си място.')},()=>w.sel.length]);
    else C.push(['new','Нов',WICON.newf,b=>{const p=popup(b,X,`<div class="grid"><button data-k="dir">Папка</button><button data-k="docx">Документ на Microsoft Word</button><button data-k="xlsx">Работен лист на Microsoft Excel</button></div>`);
      $$('button',p).forEach(x=>x.onclick=()=>{p.remove();const k=x.dataset.k;let base=k==='dir'?'Нова папка':k==='docx'?'Нов документ на Microsoft Word.docx':'Нов работен лист на Microsoft Excel.xlsx';let nm=base,i=2;while(here.c.some(c=>c.n===nm))nm=k==='dir'?`${base} (${i++})`:base.replace(/(\.\w+)$/,` (${i++})$1`);
        here.c.push(k==='dir'?{n:nm,t:'dir',c:[]}:{n:nm,t:k});w.sel=[[...w.path,nm].join('/')];w.renaming=nm;drawWins()})},()=>!w.q]);
    C.push(['open','Отвори',WICON.open,()=>{const s=selNodes()[0];if(s)openItem(s.node,s.path)},()=>w.sel.length===1&&!inBin]);
    C.push(['cut','Изрежи',WICON.cut,()=>{clip={mode:'move',items:w.sel.map(k=>k.split('/'))};toast('Изрязано. Отидете в друга папка и натиснете „Постави“.')},()=>w.sel.length&&!inBin]);
    C.push(['copy','Копирай',WICON.copy,()=>{clip={mode:'copy',items:w.sel.map(k=>k.split('/'))};toast('Копирано. Отидете в друга папка и натиснете „Постави“.')},()=>w.sel.length&&!inBin]);
    C.push(['paste','Постави',WICON.paste,()=>{transfer(clip.items,w.path,clip.mode);if(clip.mode==='move')clip=null;drawWins()},()=>clip&&!inBin&&!w.q]);
    C.push(['ren','Преименувай',WICON.ren,()=>{w.renaming=selNodes()[0].name;drawWins()},()=>w.sel.length===1&&!inBin&&!w.q]);
    C.push(['del','Изтрий',WICON.del,()=>{
      if(inBin){const bin=find(['Кошче']);selNodes().forEach(s=>bin.c=bin.c.filter(x=>x!==s.node));toast('Изтрито завинаги.')}
      else selNodes().forEach(s=>{const par=find(s.path);par.c=par.c.filter(x=>x!==s.node);s.node.from=s.path;find(['Кошче']).c.push(s.node);st.flags.deleted=st.flags.deleted||[];st.flags.deleted.push(s.node.n)});
      w.sel=[];drawWins()},()=>w.sel.length]);
    C.push(['zip','Компресирай в ZIP',WICON.zip,()=>{const s=selNodes();const par=find(s[0].path);const nm=s[0].name.replace(/\.\w+$/,'')+'.zip';
      if(par.c.some(c=>c.n===nm)){toast('Вече има файл „'+nm+'“.');return}
      par.c.push({n:nm,t:'zip',c:JSON.parse(JSON.stringify(s.map(x=>x.node)))});w.sel=[[...s[0].path,nm].join('/')];w.renaming=null;st.flags.zipped=nm;drawWins();toast('Създаден е архивът „'+nm+'“.')},()=>w.sel.length&&!inBin&&!w.q]);
    C.forEach(([id,label,ic,fn,en])=>{const b=el(`<button data-c="${id}">${ic}<span>${label}</span></button>`);b.disabled=!en();b.onclick=()=>fn(b);cmd.appendChild(b)});
    // преименуване на място
    if(w.renaming){
      const row=$$('.row',list).find(r=>$('.nm',r).textContent===w.renaming);
      if(row){const old=w.renaming;const inp=el(`<input class="ren">`);inp.value=old;$('.nm',row).replaceWith(inp);
        setTimeout(()=>{inp.focus();const dot=old.lastIndexOf('.');const nd=find([...w.path,old]);inp.setSelectionRange(0,nd&&nd.t!=='dir'&&dot>0?dot:old.length)},0);
        let doneR=false;
        const commit=()=>{if(doneR)return;doneR=true;let v=inp.value.trim();w.renaming=null;
          if(!v||v===old){drawWins();return}
          if(BAD.test(v)){showMsg('Името на файл не може да съдържа следните знаци:<br><b style="font-size:16px">\\ / : * ? " &lt; &gt; |</b>');return}
          if(here.c.some(c=>c.n.toLowerCase()===v.toLowerCase())){showMsg('В тази папка вече има елемент с име „'+esc(v)+'“.');return}
          const nd=find([...w.path,old]);const oe=old.includes('.')&&nd.t!=='dir'?old.split('.').pop():null;
          if(oe&&!v.toLowerCase().endsWith('.'+oe.toLowerCase())){v=v+'.'+oe;toast('Разширението .'+oe+' е запазено, за да може файлът да се отваря.')}
          nd.n=v;w.sel=[[...w.path,v].join('/')];st.flags.renamed=true;drawWins()};
        inp.onkeydown=e=>{if(e.key==='Enter')commit();if(e.key==='Escape'){doneR=true;w.renaming=null;drawWins()}};
        inp.onblur=commit;inp.onclick=e=>e.stopPropagation();
      }
    }
    function showMsg(h){const m=el(`<div class="msg">${h}<div style="text-align:right;margin-top:10px"><button class="btn primary" style="padding:6px 14px">OK</button></div></div>`);X.appendChild(m);$('button',m).onclick=()=>{m.remove();w.renaming=null;drawWins()}}
    $('.status',X).textContent=`${items.length} елемента${w.sel.length?` | избрани: ${w.sel.length}`:''}`;
    srch.oninput=()=>{w.q=srch.value;w.sel=[];const pos=srch.selectionStart;drawWins();const ns=$$('.wwin .search',desk).pop();if(ns){ns.focus();ns.setSelectionRange(pos,pos)}};
    function openItem(node,path){
      if(node.t==='dir'){nav([...path,node.n]);return}
      st.opened.push([...path,node.n].join('/'));toast('Отворен е файлът „'+node.n+'“.');
    }
  }
  function transfer(paths,target,mode){
    const dest=find(target);let n=0;
    paths.forEach(p=>{
      const node=find(p);if(!node)return;const from=p.slice(0,-1);
      if(from.join('/')===target.join('/')&&mode==='move')return;
      if([...target].join('/').startsWith(p.join('/'))){toast('Не може папка да се премести в самата себе си.');return}
      let copy=mode==='copy'?JSON.parse(JSON.stringify(node)):node;
      let nm=copy.n;if(dest.c.some(c=>c.n===nm)){if(mode==='move'){toast('В целевата папка вече има „'+nm+'“.');return}nm=nm.replace(/(\.\w+)?$/,' – Копие$1');copy.n=nm}
      if(mode==='move'){const par=find(from);par.c=par.c.filter(x=>x!==node)}
      dest.c.push(copy);n++;
    });
    if(n)toast((mode==='move'?'Преместени':'Копирани')+' елементи: '+n);
    st.wins.forEach(w=>w.sel=[]);
  }
  (cfg.open||[]).forEach(o=>launch(o.app,o.path));
  if(!(cfg.open||[]).length)drawWins();
  return st;
}
const has=(st,path)=>!!st.find(path);

addModule({id:'win',name:'Windows и File Explorer',sub:'Работен плот, прозорци, файлове и папки',letter:'⊞',color:'#0067c0',
 intro:'Основи на Windows: меню „Старт“, прозорци, папки, файлове, архиви и облак.',
 phoneNote:['Windows и File Explorer са програми за компютър. На телефона упражнявайте в симулатора отдясно/долу – той изглежда като на компютър.','На телефон с Android подобна програма е „Файлове“ (Files), а на iPhone – „Файлове“.'],
 lessons:[
 {id:'win1',title:'Работен плот и меню „Старт“',plan:'Б2 1.1 – Елементи на работното пространство в Windows',
  theory:`<ul><li><b>Работен плот</b> – основният екран с икони (Кошче, Този компютър).</li><li><b>Лента на задачите</b> – долу; там са бутонът „Старт“, закачените програми и часовникът.</li><li><b>Меню „Старт“</b> – от него се стартират програмите. Може и да търсите програма, като пишете името ѝ.</li><li>Клавишът <kbd>⊞ Win</kbd> също отваря менюто „Старт“.</li></ul>`,
  goal:`<p>Отворете менюто <b>„Старт“</b> и стартирайте <b>Word</b>, а след това <b>Excel</b>.</p>`,
  pc:['Натиснете бутона <b>Старт</b> (четирите квадратчета) в лентата на задачите или клавиша <kbd>⊞ Win</kbd>.','Щракнете върху <b>Word</b> в „Закачени“.','Отворете пак „Старт“, напишете <b>excel</b> в полето за търсене и щракнете върху резултата.'],
  sim:h=>winSim(h,{}),
  check:s=>{const e=[];if(!s.startOpened)e.push('Не сте отворили менюто „Старт“.');if(!s.launched.word)e.push('Word още не е стартиран.');if(!s.launched.excel)e.push('Excel още не е стартиран.');return e}},
 {id:'win2',title:'Работа с прозорци',plan:'Б2 1.1 – Работен прозорец',
  theory:`<ul><li>Всяка програма се отваря в <b>прозорец</b>. Горе е заглавната лента с името.</li><li><b>—</b> Минимизиране – прозорецът се скрива в лентата на задачите.</li><li><b>☐</b> Максимизиране – прозорецът заема целия екран. <b>❐</b> го връща в нормален размер.</li><li><b>✕</b> Затваряне – програмата се затваря.</li><li>Скрит прозорец се връща, като щракнете иконата му в лентата на задачите.</li></ul>`,
  goal:`<p>С отворения прозорец на Word направете по ред:</p><ul><li>минимизирайте го;</li><li>върнете го от лентата на задачите;</li><li>максимизирайте го;</li><li>затворете го.</li></ul>`,
  pc:['Натиснете <b>—</b> горе вдясно на прозореца.','Щракнете иконата на Word в лентата на задачите.','Натиснете <b>☐</b> (или щракнете два пъти върху заглавната лента).','Натиснете <b>✕</b>.'],
  sim:h=>winSim(h,{open:[{app:'word'}]}),
  check:s=>{const f=s.flags,e=[];if(!f.minimized)e.push('Прозорецът не е минимизиран.');if(!f.restored)e.push('Прозорецът не е върнат от лентата на задачите.');if(!f.maximized)e.push('Прозорецът не е максимизиран.');if(!(f.closed&&f.closed.word))e.push('Word още не е затворен.');return e}},
 {id:'win3',title:'File Explorer и файловата система',plan:'Б2 1.1 – Файлова система, Windows Explorer',
  theory:`<ul><li><b>File Explorer</b> (Проводник) показва папките и файловете на компютъра.</li><li><b>Папка</b> е като папка в шкаф – в нея има файлове и други папки.</li><li><b>Пътят</b> показва къде сте, напр. <i>Документи › Курс › Графици</i>.</li><li>Типът на файла личи по <b>разширението</b>: .docx – Word, .xlsx – Excel, .pptx – PowerPoint, .pdf – PDF.</li><li>Двойно щракване отваря папка или файл. Стрелката <b>↑</b> връща една папка нагоре.</li></ul>`,
  goal:`<p>Намерете и отворете файла <b>График на курса.xlsx</b>. Той е в <i>Документи › Курс АОД › Графици</i>.</p>`,
  pc:['Отворете File Explorer от лентата на задачите (жълтата папка).','Вляво щракнете <b>Документи</b>.','Щракнете два пъти върху <b>Курс АОД</b>, после върху <b>Графици</b>.','Щракнете два пъти върху <b>График на курса.xlsx</b>.'],
  sim:h=>winSim(h,{fs:{'Документи':{'Курс АОД':{'Графици':{'График на курса.xlsx':0,'Почивни дни.docx':0},'Учебен план.pdf':0},'Лични':{'Снимка.jpg':0}}}}),
  check:s=>s.opened.includes('Документи/Курс АОД/Графици/График на курса.xlsx')?[]:['Файлът „График на курса.xlsx“ още не е отворен. Отворете го с двойно щракване или с бутона „Отвори“.']},
 {id:'win4',title:'Създаване на папки',plan:'А3 1.3.2 – Създаване на папки',
  theory:`<ul><li>Подредените папки пестят време – всеки документ има своето място.</li><li>Нова папка: <b>Нов → Папка</b> или <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>.</li><li>Веднага напишете името и натиснете <kbd>Enter</kbd>.</li><li>Добре е имената да са ясни: <i>„Заявления 2026“</i>, а не <i>„Нова папка (3)“</i>.</li></ul>`,
  goal:`<p>В папка <b>Документи</b> създайте папка <b>Курс АОД 2026</b>, а в нея – папка <b>Заявления</b>.</p>`,
  pc:['В File Explorer отворете <b>Документи</b>.','Натиснете <b>Нов → Папка</b>.','Напишете <b>Курс АОД 2026</b> и натиснете <kbd>Enter</kbd>.','Отворете новата папка и по същия начин създайте <b>Заявления</b>.'],
  sim:h=>winSim(h,{fs:{'Документи':{'Лични':{}}},open:[{app:'explorer',path:['Документи']}]}),
  check:s=>{const e=[];if(!has(s,['Документи','Курс АОД 2026']))e.push('В „Документи“ няма папка „Курс АОД 2026“. Проверете дали името е написано точно.');else if(!has(s,['Документи','Курс АОД 2026','Заявления']))e.push('В „Курс АОД 2026“ още няма папка „Заявления“.');return e}},
 {id:'win5',title:'Именуване и преименуване на файлове',plan:'А3 1.3.2 – Именуване на файлове',
  theory:`<ul><li>Името трябва да казва какво има във файла: <i>Заявление_Мария_Петрова.docx</i>.</li><li>Не можете да използвате знаците <b>\\ / : * ? " &lt; &gt; |</b>.</li><li>Не сменяйте <b>разширението</b> (.docx, .xlsx) – иначе файлът може да не се отваря.</li><li>Преименуване: изберете файла и натиснете <b>Преименувай</b> или <kbd>F2</kbd>.</li></ul>`,
  goal:`<p>В папка <b>Документи</b> преименувайте <b>Документ1.docx</b> на <b>Заявление_Мария_Петрова.docx</b> и <b>Книга1.xlsx</b> на <b>Присъствие_ноември.xlsx</b>.</p>`,
  pc:['Щракнете веднъж върху файла, за да го изберете.','Натиснете <b>Преименувай</b> или <kbd>F2</kbd>.','Напишете новото име (разширението остава) и натиснете <kbd>Enter</kbd>.'],
  sim:h=>winSim(h,{fs:{'Документи':{'Документ1.docx':0,'Книга1.xlsx':0,'Протокол.docx':0}},open:[{app:'explorer',path:['Документи']}]}),
  check:s=>{const e=[];if(!has(s,['Документи','Заявление_Мария_Петрова.docx']))e.push('Няма файл „Заявление_Мария_Петрова.docx“.');if(!has(s,['Документи','Присъствие_ноември.xlsx']))e.push('Няма файл „Присъствие_ноември.xlsx“.');return e}},
 {id:'win6',title:'Копиране и преместване',plan:'А3 1.3.2 – Организиране на информация',
  theory:`<ul><li><b>Преместване</b> (Изрежи → Постави): файлът отива на новото място и изчезва от старото.</li><li><b>Копиране</b> (Копирай → Постави): получавате два еднакви файла.</li><li>Клавиши: <kbd>Ctrl</kbd>+<kbd>X</kbd> изрязване, <kbd>Ctrl</kbd>+<kbd>C</kbd> копиране, <kbd>Ctrl</kbd>+<kbd>V</kbd> поставяне.</li><li>Няколко файла избирате с <kbd>Ctrl</kbd>+щракване или с отметките.</li><li>Може и да ги провлачите с мишката върху папката.</li></ul>`,
  goal:`<p>Преместете трите файла <b>Заявление_1.docx</b>, <b>Заявление_2.docx</b> и <b>Заявление_3.docx</b> от <b>Изтегляния</b> в <b>Документи › Заявления</b>. Файлът <b>Инструкция.pdf</b> копирайте там (да остане и в Изтегляния).</p>`,
  pc:['Отворете <b>Изтегляния</b>. Изберете трите заявления с отметките или с <kbd>Ctrl</kbd>+щракване.','Натиснете <b>Изрежи</b>.','Отворете <b>Документи › Заявления</b> и натиснете <b>Постави</b>.','Върнете се в Изтегляния, изберете <b>Инструкция.pdf</b> → <b>Копирай</b> → в Заявления → <b>Постави</b>.'],
  sim:h=>winSim(h,{fs:{'Изтегляния':{'Заявление_1.docx':0,'Заявление_2.docx':0,'Заявление_3.docx':0,'Инструкция.pdf':0,'снимка_телефон.jpg':0},'Документи':{'Заявления':{}}},open:[{app:'explorer',path:['Изтегляния']}]}),
  check:s=>{const e=[];[1,2,3].forEach(i=>{const n='Заявление_'+i+'.docx';if(!has(s,['Документи','Заявления',n]))e.push(`„${n}“ не е в Документи › Заявления.`);else if(has(s,['Изтегляния',n]))e.push(`„${n}“ още е и в Изтегляния – трябва да се премести, не да се копира.`)});
    if(!has(s,['Документи','Заявления','Инструкция.pdf']))e.push('„Инструкция.pdf“ не е копиран в Заявления.');else if(!has(s,['Изтегляния','Инструкция.pdf']))e.push('„Инструкция.pdf“ трябваше да остане и в Изтегляния (копиране, не преместване).');return e}},
 {id:'win7',title:'Изтриване и Кошче',plan:'А3 1.3.2 – Организиране на информация',
  theory:`<ul><li>Изтритите файлове отиват в <b>Кошчето</b>. Оттам могат да се <b>възстановят</b>.</li><li>Ако изтриете файл от Кошчето, той се губи завинаги.</li><li>Клавиш за изтриване: <kbd>Delete</kbd>.</li></ul>`,
  goal:`<p>В <b>Документи</b> изтрийте <b>стар_списък.docx</b>. След това отворете <b>Кошчето</b> и възстановете <b>Важен_договор.pdf</b>, който е изтрит по погрешка.</p>`,
  pc:['Изберете <b>стар_списък.docx</b> и натиснете <b>Изтрий</b>.','Вляво отворете <b>Кошче</b>.','Изберете <b>Важен_договор.pdf</b> и натиснете <b>Възстанови</b>.'],
  sim:h=>{const s=winSim(h,{fs:{'Документи':{'стар_списък.docx':0,'Отчет.xlsx':0}},open:[{app:'explorer',path:['Документи']}]});const bin=s.find(['Кошче']);bin.c.push({n:'Важен_договор.pdf',t:'pdf',from:['Документи']},{n:'чернова.txt',t:'txt',from:['Документи']});return s},
  check:s=>{const e=[];if(has(s,['Документи','стар_списък.docx']))e.push('„стар_списък.docx“ още е в Документи.');if(!has(s,['Документи','Важен_договор.pdf']))e.push('„Важен_договор.pdf“ не е възстановен в Документи.');if(has(s,['Документи','Отчет.xlsx'])===false)e.push('Изтрили сте и „Отчет.xlsx“ – върнете го от Кошчето.');return e}},
 {id:'win8',title:'Архивиране (ZIP) и съхранение в облак',plan:'А3 1.3.2 – Архивиране, съхранение в облак',
  theory:`<ul><li><b>ZIP архивът</b> събира много файлове в един и ги смалява. Удобно е за изпращане по имейл.</li><li>Създаване: изберете папката → <b>Компресирай в ZIP</b> (десен бутон → „Компресиране до ZIP файл“).</li><li><b>Облак</b> (OneDrive, Google Drive) – файловете се пазят в интернет и се отварят от всяко устройство.</li><li>Копие в облака пази документите, ако компютърът се повреди.</li></ul>`,
  goal:`<p>В <b>Документи</b> създайте архив <b>Снимки от курса.zip</b> от папката „Снимки от курса“. После <b>копирайте</b> архива в <b>OneDrive</b>.</p>`,
  pc:['Изберете папката <b>Снимки от курса</b>.','Натиснете <b>Компресирай в ZIP</b>.','Изберете новия ZIP файл → <b>Копирай</b>.','Вляво отворете <b>OneDrive</b> → <b>Постави</b>.'],
  sim:h=>winSim(h,{fs:{'Документи':{'Снимки от курса':{'ден1.jpg':0,'ден2.jpg':0,'група.jpg':0},'Отчет.xlsx':0}},open:[{app:'explorer',path:['Документи']}]}),
  check:s=>{const e=[];if(!has(s,['Документи','Снимки от курса.zip']))e.push('В Документи няма „Снимки от курса.zip“.');if(!has(s,['OneDrive','Снимки от курса.zip']))e.push('Архивът не е копиран в OneDrive.');return e}},
 {id:'win9',title:'Търсене на файлове',plan:'Б2 1.1, А3 1.3.2 – Търсене на информация',
  theory:`<ul><li>Полето <b>Търсене</b> горе вдясно търси в текущата папка и всички папки в нея.</li><li>Достатъчна е част от името, напр. <i>протокол</i>.</li><li>Под резултатите се вижда в коя папка е всеки файл.</li></ul>`,
  goal:`<p>Някъде в <b>Документи</b> има файл с „<b>12.11</b>“ в името – протоколът от срещата. Намерете го с търсене и го отворете.</p>`,
  pc:['Отворете <b>Документи</b>.','Щракнете в полето <b>Търсене</b> и напишете <b>протокол</b>.','Отворете файла с датата 12.11.'],
  sim:h=>winSim(h,{fs:{'Документи':{'2025':{'Протокол_05.06.docx':0,'Отчет.xlsx':0},'2026':{'Ноември':{'Срещи':{'Протокол_12.11.docx':0,'Покана.docx':0}},'Октомври':{'Протокол_20.10.docx':0}}}},open:[{app:'explorer',path:['Документи']}]}),
  check:s=>{const e=[];if(!s.opened.some(p=>p.endsWith('Протокол_12.11.docx')))e.push('Файлът „Протокол_12.11.docx“ още не е отворен.');if(!s.flags.searched)e.push('Опитайте да го намерите с полето „Търсене“.');return e}},

 {id:'win10',title:'Изключване и рестартиране на компютъра',plan:'Б2 1.1 – Работа с Windows',
  theory:`<ul><li>Компютърът се изключва от <b>Старт → ⏻ Захранване → Изключване</b>, а не с копчето на кутията.</li><li>Преди това <b>запишете</b> документите и затворете програмите.</li><li><b>Рестартиране</b> – изключва и веднага включва отново. Помага, когато нещо „забие“.</li><li><b>Заключване</b> – когато ставате от бюрото за малко: никой не вижда работата ви.</li><li>Копчето на кутията се държи дълго само ако компютърът изобщо не реагира.</li></ul>`,
  goal:`<p><b>Изключете</b> компютъра правилно, след това го <b>включете</b> отново и го <b>заключете</b>.</p>`,
  pc:['Натиснете <b>Старт</b>.','Долу вдясно натиснете <b>⏻</b>.','Изберете <b>Изключване</b> (или <b>Рестартиране</b>, <b>Заключване</b>).'],
  sim:h=>winSim(h,{}),
  check:s=>{const l=s.powerLog||[],e=[];W(e,l.includes('shutdown'),'Компютърът не е изключен (Старт → ⏻ → Изключване).');W(e,l.includes('shutdown')&&l.lastIndexOf('lock')>l.indexOf('shutdown'),'След включването заключете компютъра (Старт → ⏻ → Заключване).');return e}},
 ]});
