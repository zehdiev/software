/* ===== Ядро: навигация, прогрес, уроци ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={
  get(k,d){try{const v=localStorage.getItem('aodsoft:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('aodsoft:'+k,JSON.stringify(v))}catch(e){}}
};
const MODS=[];
function addModule(m){MODS.push(m)}
let progress=store.get('progress',{});
let device='pc'; // приложението е за компютър
let current=null; // {mod, idx, api}

function toast(msg,ms=2200){let t=$('.toast');if(!t){t=el('<div class="toast"></div>');document.body.appendChild(t)}t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),ms)}

// Затваря изскачащи прозорци при щракване другаде
document.addEventListener('pointerdown',e=>{$$('.pop').forEach(p=>{if(!p.contains(e.target)&&!(p._owner&&p._owner.contains(e.target)))p.remove()})},true);
// Показва изскачащ прозорец под бутон, вътре в контейнер
function popup(owner,container,html){
  $$('.pop',container).forEach(p=>p.remove());
  const p=el(`<div class="pop">${html}</div>`);p._owner=owner;container.appendChild(p);
  const cr=container.getBoundingClientRect(),br=owner.getBoundingClientRect();
  let left=br.left-cr.left;const top=br.bottom-cr.top+4;
  p.style.top=top+'px';p.style.left='8px';
  const w=p.offsetWidth;left=Math.max(8,Math.min(left,cr.width-w-8));p.style.left=left+'px';
  p.querySelectorAll('button').forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault())});
  const x=p.querySelector('.x');if(x)x.onclick=()=>p.remove();
  return p;
}
// Лента с раздели (като в Office). tabs: [{name, tools:[{id,html,title,run}]}]
function ribbon(app,color,tabs,fname,startTab){
  const head=el(`<div class="rtabs" style="background:${color}"></div>`);
  const bar=el('<div class="tbar"></div>');
  let cur=startTab!=null?startTab:tabs.findIndex(t=>t.tools.length);
  tabs.forEach((t,i)=>{const b=el(`<button>${t.name}</button>`);b.onclick=()=>{cur=i;draw()};head.appendChild(b)});
  if(fname)head.appendChild(el(`<span class="fname">${esc(fname)}</span>`));
  function draw(){
    $$('button',head).forEach((b,i)=>b.classList.toggle('on',i===cur));
    bar.innerHTML='';
    const tools=tabs[cur].tools;
    if(!tools.length)bar.appendChild(el('<span class="small" style="padding:0 8px">В този раздел няма нужни инструменти за задачата.</span>'));
    tools.forEach(t=>{
      if(t==='|'){bar.appendChild(el('<span class="sep"></span>'));return}
      const b=el(`<button title="${esc(t.title||'')}" data-tool="${t.id}">${t.html}</button>`);
      b.addEventListener('pointerdown',e=>{if(!t.focusable)e.preventDefault()});
      b.addEventListener('mousedown',e=>{if(!t.focusable)e.preventDefault()});
      b.onclick=e=>t.run(b,e);
      if(t.active)b._active=t.active;
      bar.appendChild(b);
    });
    refresh();
  }
  function refresh(){$$('button',bar).forEach(b=>{if(b._active)b.classList.toggle('on',!!b._active())})}
  app.appendChild(head);app.appendChild(bar);draw();
  return {refresh,select(name){const i=tabs.findIndex(t=>t.name===name);if(i>=0){cur=i;draw()}}};
}

/* ---------- маршрути ---------- */
function go(hash){if(location.hash==='#'+hash||(!hash&&!location.hash))route();else location.hash=hash}
window.addEventListener('hashchange',route);
function route(){
  const h=location.hash.slice(1);
  if(h==='grafik')return schedPage();
  const m=h.match(/^([a-z]+)(?:-(\d+))?$/);
  const mod=m&&MODS.find(x=>x.id===m[1]);
  if(!mod)return home();
  if(m[2]){const i=+m[2]-1;if(mod.lessons[i])return lesson(mod,i)}
  modulePage(mod);
}
function topbar(title,sub,back){
  return `<div class="topbar">${back!=null?`<button class="back" onclick="go('${back}')">← Назад</button>`:''}<div class="ttl">${title}<small>${sub||''}</small></div>${back==null&&showInstall()?'<button class="devsw inst" id="instbtn" title="Инсталиране на приложението">⬇ Инсталирай</button>':''}<span class="kbind" id="kbind" title="Език на клавиатурата">${kbLabel()}</span><button class="devsw" id="setbtn" title="Настройки">⚙ Настройки</button></div>`;
}
function wireDev(){const b=$('#devsw');if(b)b.onclick=()=>{setDevice(device==='phone'?'pc':'phone')};const i=$('#instbtn');if(i)i.onclick=install;const sb=$('#setbtn');if(sb)sb.onclick=()=>settingsDlg();const ki=$('#kbind');if(ki)ki.onclick=()=>settingsDlg();$$('.instbig').forEach(x=>x.onclick=install)}
function setDevice(d){device=d;store.set('device',d);if(current&&current.redrawSteps){current.redrawSteps();const b=$('#devsw');if(b)b.textContent=device==='phone'?'Телефон':'Компютър'}else route()}
function modDone(m){return m.lessons.filter(l=>progress[l.id]).length}

function home(){
  current=null;
  const root=$('#root');
  const total=MODS.reduce((a,m)=>a+m.lessons.length,0),done=MODS.reduce((a,m)=>a+modDone(m),0);
  root.innerHTML=topbar('Офис програми','Административни и офис дейности')+`<main>
    <div class="hero"><h1>Офис програми – упражнения</h1>
    <p>Задачите са подредени по графика на курса. Всеки урок има кратко обяснение и упражнение с проверка.</p></div>
    ${todayCard()}
    ${showInstall()?`<div class="instcard"><div><b>Инсталирайте приложението</b><div class="small">Ще се появи като икона на телефона или компютъра и ще работи и без интернет.</div></div><button class="btn primary instbig">⬇ Инсталирай</button></div>`:''}
    <div class="mods">${MODS.map(m=>`<button class="modcard" onclick="go('${m.id}')">
      <div class="row"><div class="applogo" style="background:${m.color}">${m.letter}</div><div><h2>${m.name}</h2><div class="sub">${m.sub}</div></div></div>
      <div class="bar"><i style="width:${Math.round(modDone(m)/m.lessons.length*100)}%"></i></div>
      <div class="small">${modDone(m)} от ${m.lessons.length} урока</div></button>`).join('')}</div>
    <div class="note">Общо изпълнени: <b>${done} от ${total}</b> упражнения. Напредъкът се пази на това устройство.
    <div id="offst" class="offst">${offlineText()}</div>
    <div class="actions"><button class="btn ghost" id="resetall">Изчисти напредъка</button></div></div>
  </main>`;
  wireDev();
  $('#resetall').onclick=e=>{if(e.target.dataset.sure){progress={};store.set('progress',progress);home()}else{e.target.dataset.sure=1;e.target.textContent='Натиснете пак за потвърждение'}};
  scrollTo(0,0);
}
function modulePage(m){
  current=null;
  $('#root').innerHTML=topbar(m.name,m.sub,'')+`<main>
   <div class="hero"><div style="display:flex;gap:12px;align-items:center"><div class="applogo" style="background:${m.color}">${m.letter}</div><div><h1 style="margin:0">${m.name}</h1><p>${m.intro}</p></div></div></div>
   <div class="lessons">${m.lessons.map((l,i)=>`<button class="lrow ${progress[l.id]?'done':''}" onclick="go('${m.id}-${i+1}')"><span class="n">${progress[l.id]?'✓':i+1}</span><span class="t"><b>${l.title}</b><span>${l.plan}</span></span><span>›</span></button>`).join('')}</div>
  </main>`;
  wireDev();scrollTo(0,0);
}
function lesson(m,i){
  const L=m.lessons[i];
  $('#root').innerHTML=topbar(m.name,`Урок ${i+1} от ${m.lessons.length}: ${L.title}`,m.id)+`<main>
   <div class="lhead"><div class="crumb"><a href="#">Начало</a> › <a href="#${m.id}">${m.name}</a> › Урок ${i+1}</div><h1>${L.title}</h1><span class="plan">По учебния план: ${L.plan}</span>${lessonDays(L.id).length?` <a class="plan pd" href="#grafik">По графика: ${lessonDays(L.id).join(', ')}</a>`:''}</div>
   <div id="tzone"></div>
   <div class="layout">
    <div class="taskcol"><div class="card">
      <details class="theory" ${L.tour?'':'open'}><summary>Какво трябва да знаете</summary>${dv(L.theory)}</details>
      <div class="goal"><div class="k">Задача</div>${dv(L.goal)}</div>
      <div class="howto"><h4>Как става в истинската програма</h4>
        <ol class="steps" id="steps"></ol></div>
      <div class="actions"><button class="btn primary" id="check">Провери</button><button class="btn ghost" id="reset">Отначало</button><a class="btn ghost jump" href="javascript:void(0)" id="jump">Към упражнението ↓</a></div>
      <div class="feedback" id="fb"></div>
    </div></div>
    <div><p class="simlabel" id="simtop">Упражнение – работете тук:</p><div id="sim"></div>
      <div class="lnav">${i>0?`<button class="btn ghost" onclick="go('${m.id}-${i}')">← Предишен</button>`:'<span></span>'}${i<m.lessons.length-1?`<button class="btn ghost" onclick="go('${m.id}-${i+2}')">Следващ →</button>`:`<button class="btn ghost" onclick="go('${m.id}')">Към уроците</button>`}</div>
    </div>
   </div></main>`;
  wireDev();
  const redrawSteps=()=>{
    $$('.dev button').forEach(b=>b.classList.toggle('on',b.dataset.d===device));
    const st=L.pc;
    $('#steps').innerHTML=(Array.isArray(st)?st:[st]).map(s=>`<li>${dv(s)}</li>`).join('');
  };
  $$('.dev button').forEach(b=>b.onclick=()=>setDevice(b.dataset.d));
  const start=()=>{const host=$('#sim');host.innerHTML='';$('#fb').className='feedback';current.api=L.sim(host)||{}};
  current={mod:m,idx:i,redrawSteps,api:null};
  redrawSteps();start();
  if(L.tour)tourUI(m,L,start);
  $('#reset').onclick=start;
  $('#jump').onclick=()=>$('#simtop').scrollIntoView({behavior:'smooth'});
  $('#check').onclick=()=>{
    const fb=$('#fb');let errs;
    try{errs=L.check(current.api)}catch(e){console.error(e);errs=['Нещо не е наред с проверката. Опитайте „Отначало“.']}
    if(!errs.length){
      progress[L.id]=true;store.set('progress',progress);
      fb.className='feedback ok';
      const last=i===m.lessons.length-1;const day=dayFocus();let nxt=null,lbl=last?'Към уроците':'Следващ урок →',tgt=last?m.id:`${m.id}-${i+2}`;
      if(day.L.includes(L.id)){const nid=day.L.find(id=>!progress[id]);if(nid){const x=lessonById(nid);tgt=`${x.m.id}-${x.i+1}`;lbl='Следваща задача за деня →'}else{tgt='grafik';lbl='Всички задачи за деня са готови – към графика'}}
      fb.innerHTML=`<b>${['Точно така!','Браво!','Отлично!','Чудесно!'][i%4]}</b> Задачата е изпълнена.${L.after?`<div style="margin-top:6px">${L.after}</div>`:''}<div class="actions"><button class="btn next" id="nx">${lbl}</button></div>`;
      $('#nx').onclick=()=>go(tgt);
    }else{
      fb.className='feedback bad';
      fb.innerHTML='<b>Още малко:</b><ul>'+errs.map(x=>`<li>${x}</li>`).join('')+'</ul>';
    }
    if(innerWidth<980)fb.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  scrollTo(0,0);
}

/* ===== Инсталиране и работа без интернет ===== */
let installEvt=null,offReady=false;
const UA=navigator.userAgent;
const isIOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=/Android/i.test(UA);
const inAppBrowser=/FBAN|FBAV|FB_IAB|Instagram|Viber|Line\/|MicroMessenger|Telegram|; wv\)/i.test(UA);
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let inFrame=false;try{inFrame=window.top!==window.self}catch(e){inFrame=true}
const canSW=()=>'serviceWorker' in navigator&&window.isSecureContext&&!inFrame&&location.protocol!=='file:';
function showInstall(){return !isStandalone()}
function offlineText(){
  if(isStandalone()&&offReady)return '✓ Инсталирано и готово за работа без интернет.';
  if(offReady)return '✓ Готово за работа без интернет на това устройство.';
  if(!canSW())return 'Работата без интернет и инсталирането са достъпни, когато приложението е отворено от адреса му в интернет (GitHub).';
  return 'Подготовка за работа без интернет…';
}
function refreshOff(){const o=$('#offst');if(o)o.textContent=offlineText()}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
window.addEventListener('appinstalled',()=>{installEvt=null;toast('Приложението е инсталирано. Ще го намерите като икона „Офис програми“.',4000);route()});
function modal(html){
  const m=el(`<div class="modal"><div class="mbox"><button class="mx" aria-label="Затвори">×</button>${html}</div></div>`);
  document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.classList.contains('mx')||e.target.closest('[data-close]'))m.remove()};return m;
}
function chromeIntent(){return `intent://${location.host}${location.pathname}${location.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.href)};end`}
async function install(){
  if(installEvt){const e=installEvt;installEvt=null;try{await e.prompt();const r=await e.userChoice;if(r&&r.outcome==='accepted'){toast('Инсталира се…');return}}catch(err){}return}
  if(!canSW()){modal(`<h3>Инсталиране</h3><p>От този преглед приложението не може да се инсталира. Отворете го от адреса му в GitHub (напр. <i>https://…github.io/…</i>) в Chrome или Safari и натиснете <b>Инсталирай</b> там.</p><div class="actions"><button class="btn primary" data-close>Разбрах</button></div>`);return}
  if(isAndroid&&inAppBrowser){modal(`<h3>Отворете в Chrome</h3><p>Този вграден браузър (Viber, Facebook и др.) не може да инсталира приложения. Отворете страницата в <b>Chrome</b> и натиснете пак <b>Инсталирай</b>.</p><div class="actions"><a class="btn primary" href="${chromeIntent()}">Отвори в Chrome</a><button class="btn ghost" data-close>Затвори</button></div><p class="small">Ако бутонът не работи: менюто ⋮ горе вдясно → „Отваряне в браузър“.</p>`);return}
  if(isIOS){const safari=/Safari/.test(UA)&&!/CriOS|FxiOS|EdgiOS/.test(UA)&&!inAppBrowser;
    modal(`<h3>Инсталиране на iPhone / iPad</h3>${safari?'':'<p><b>Първо отворете страницата в Safari</b> (копирайте адреса и го поставете в Safari).</p>'}<ol class="steps" style="font-size:15px"><li>Натиснете бутона <b>Сподели</b> <span class="ishare">⬆</span> (долу в средата или горе вдясно).</li><li>Превъртете и изберете <b>„Добави към начален екран“</b>.</li><li>Натиснете <b>„Добави“</b>. Иконата „Офис програми“ ще се появи на началния екран.</li></ol><div class="actions"><button class="btn primary" data-close>Разбрах</button></div>`);return}
  modal(`<h3>Инсталиране</h3><ol class="steps" style="font-size:15px">${isAndroid?'<li>Отворете менюто <b>⋮</b> горе вдясно в Chrome.</li><li>Изберете <b>„Инсталиране на приложението“</b> или <b>„Добавяне към началния екран“</b>.</li><li>Потвърдете с <b>„Инсталиране“</b>.</li>':'<li>В Chrome или Edge натиснете иконата за инсталиране <b>⊕</b> в края на адресната лента<br>или менюто <b>⋮</b> → <b>„Предаване, запазване и споделяне“</b> → <b>„Инсталиране на страницата като приложение“</b>.</li><li>Потвърдете с <b>„Инсталиране“</b>.</li>'}</ol><p class="small">Ако не виждате тази възможност, презаредете страницата и изчакайте няколко секунди.</p><div class="actions"><button class="btn primary" data-close>Разбрах</button></div>`);
}
// Вграден браузър на Android → предлагаме Chrome веднъж
if(isAndroid&&inAppBrowser&&canSW()&&!store.get('chromeAsked',false)){store.set('chromeAsked',true);setTimeout(()=>modal(`<h3>По-добре в Chrome</h3><p>Отворихте приложението във вграден браузър. В <b>Chrome</b> то може да се инсталира и да работи без интернет.</p><div class="actions"><a class="btn primary" href="${chromeIntent()}">Отвори в Chrome</a><button class="btn ghost" data-close>Остани тук</button></div>`),400)}
function registerSW(){
  if(!canSW())return;
  navigator.serviceWorker.register('sw.js').then(reg=>{
    reg.addEventListener('updatefound',()=>{const w=reg.installing;if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)toast('Има нова версия – презаредете страницата.',4000)})});
    return navigator.serviceWorker.ready;
  }).then(()=>caches.keys()).then(k=>{offReady=k.some(x=>x.startsWith('aod-soft-'));refreshOff()}).catch(()=>{});
}
window.addEventListener('online',refreshOff);window.addEventListener('offline',()=>toast('Няма интернет – приложението продължава да работи.'));

/* ----- Урок стъпка по стъпка: начален екран и край ----- */
function tourUI(m,L,start){
  const main=$('main'),tz=$('#tzone');
  const intro=()=>{main.classList.add('tourmode');
    tz.innerHTML=`<div class="tintro"><div class="ic" style="background:${m.color}">${m.letter}</div><div class="bd"><h2>Урок стъпка по стъпка</h2><p>Ще ви покажем къде да натиснете – стъпка по стъпка. Жълтата рамка показва мястото.</p>${L.learn?`<p style="margin-top:8px"><b>Ще научите:</b></p><ul>${L.learn.map(x=>`<li>${dv(x)}</li>`).join('')}</ul>`:''}
     <div class="bt"><button class="btn primary big" id="tgo">▶ Започни урока</button>${progress['tour:'+L.id]?'<button class="btn ghost big" id="tskip">Направо към задачата</button>':''}</div></div></div>`;
    $('#tgo').onclick=()=>{start();tz.innerHTML='';$('#simtop').textContent='Урок – следвайте жълтата рамка:';setTimeout(()=>startTour(L.tour,current.api,fin),300)};
    const sk=$('#tskip');if(sk)sk.onclick=()=>taskMode(false)};
  const fin=okd=>{if(!okd)return intro();progress['tour:'+L.id]=true;store.set('progress',progress);start();taskMode(true)};
  const taskMode=fresh=>{main.classList.remove('tourmode');
    tz.innerHTML=fresh?`<div class="tdone"><h2>✓ Браво! Урокът е завършен.</h2>Сега опитайте <b>сами</b> – упражнението започва отначало. Вижте задачата вляво и я изпълнете. Ако се объркате, натиснете „Покажи ми пак“.</div>`:'';
    $('#simtop').textContent='Упражнение – работете тук:';
    if(!$('#tagain')){const b=el('<button class="btn ghost" id="tagain">▶ Покажи ми пак</button>');b.onclick=()=>{start();intro();$('#tgo').click()};$('.taskcol .actions').appendChild(b)}
    scrollTo({top:0,behavior:'smooth'})};
  intro();
}

/* ===== Настройки: мишка/тъчпад, език на клавиатурата, четене на глас ===== */
let pointer=store.get('pointer','mouse');   // 'mouse' | 'touch'
let kbLayout=store.get('kb','phon');        // 'en' | 'phon' | 'bds'
// ⟦текст за мишка¦текст за тъчпад⟧
function dv(t){return String(t==null?'':t).replace(/⟦([^¦⟧]*)¦([^⟧]*)⟧/g,(m,a,b)=>pointer==='touch'?b:a)}
const KBN={en:'Английски',phon:'БГ фонетична',bds:'БДС'};
const KBMAP={
 phon:{KeyQ:'я',KeyW:'в',KeyE:'е',KeyR:'р',KeyT:'т',KeyY:'ъ',KeyU:'у',KeyI:'и',KeyO:'о',KeyP:'п',BracketLeft:'ш',BracketRight:'щ',Backslash:'ю',Backquote:'ч',KeyA:'а',KeyS:'с',KeyD:'д',KeyF:'ф',KeyG:'г',KeyH:'х',KeyJ:'й',KeyK:'к',KeyL:'л',KeyZ:'з',KeyX:'ь',KeyC:'ц',KeyV:'ж',KeyB:'б',KeyN:'н',KeyM:'м'},
 bds:{KeyQ:',',KeyW:'у',KeyE:'е',KeyR:'и',KeyT:'ш',KeyY:'щ',KeyU:'к',KeyI:'с',KeyO:'д',KeyP:'з',BracketLeft:'ц',BracketRight:';',KeyA:'ь',KeyS:'я',KeyD:'а',KeyF:'о',KeyG:'ж',KeyH:'г',KeyJ:'т',KeyK:'н',KeyL:'в',Semicolon:'м',Quote:'ч',KeyZ:'ю',KeyX:'й',KeyC:'ъ',KeyV:'э',KeyB:'ф',KeyN:'х',KeyM:'п',Comma:'р',Period:'л',Slash:'б',Equal:'.',Backquote:'('}};
const KBSHIFT={phon:{},bds:{KeyQ:'ы',BracketRight:'§',Equal:'+',Backquote:')',KeyA:'Ѝ'}};
function kbLabel(){return '⌨ '+KBN[kbLayout]}
// Полета, в които се пише на латиница (имейл, IBAN, код, формули в Excel…)
function latinField(t){return !!(t.closest&&t.closest('[data-latin]'))||t.type==='email'||(t.classList&&t.classList.contains('fx')&&(t.value.startsWith('=')||t.value===''&&false))}
function textField(t){return t&&(t.isContentEditable||t.tagName==='TEXTAREA'||(t.tagName==='INPUT'&&/^(text|search|email|tel|)$/.test(t.type||'')))}
// Превръща натиснат клавиш в буква според избрания език (null – без промяна)
function kbChar(e){
  if(kbLayout==='en'||e.ctrlKey||e.metaKey||e.altKey)return null;
  if(!/^[\x21-\x7e]$/.test(e.key))return null;             // компютърът вече пише на кирилица
  const m=KBMAP[kbLayout][e.code];if(!m)return null;
  const caps=e.getModifierState&&e.getModifierState('CapsLock');
  if(e.shiftKey)return KBSHIFT[kbLayout][e.code]||m.toUpperCase();
  return caps?m.toUpperCase():m;
}
document.addEventListener('keydown',e=>{
  const t=e.target;if(!textField(t)||latinField(t)||t.closest('.sett'))return;
  if(t.classList.contains('fx')&&t.value===''&&e.key==='=')return;
  const ch=kbChar(e);if(ch==null)return;
  e.preventDefault();document.execCommand('insertText',false,ch);
},true);
function kbInd(){const k=$('#kbind');if(!k)return;const a=document.activeElement;k.textContent=(a&&textField(a)&&latinField(a)&&kbLayout!=='en')?'⌨ Латиница (тук)':kbLabel()}
document.addEventListener('focusin',kbInd);document.addEventListener('focusout',()=>setTimeout(kbInd,0));document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('fx'))kbInd()});
function settingsDlg(first){
  const m=modal(`<div class="sett"><h3>⚙ Настройки</h3>${first?'<p class="small" style="margin-top:-4px">Изберете веднъж за този компютър. После може да ги смените от бутона ⚙ горе.</p>':''}
   <h4>С какво движите стрелката?</h4><div class="opts">
    <label class="opt2"><input type="radio" name="pt" value="mouse" ${pointer==='mouse'?'checked':''}><span><b>🖱 Мишка</b><small>отделна мишка с бутони</small></span></label>
    <label class="opt2"><input type="radio" name="pt" value="touch" ${pointer==='touch'?'checked':''}><span><b>▭ Тъчпад</b><small>гладкото квадратче на лаптопа</small></span></label></div>
   <h4>Език на клавиатурата</h4><div class="opts">
    <label class="opt2"><input type="radio" name="kb" value="phon" ${kbLayout==='phon'?'checked':''}><span><b>БГ фонетична</b><small>Q=Я, W=В, E=Е, R=Р…</small></span></label>
    <label class="opt2"><input type="radio" name="kb" value="bds" ${kbLayout==='bds'?'checked':''}><span><b>БДС</b><small>стандартна, като на пишеща машина</small></span></label>
    <label class="opt2"><input type="radio" name="kb" value="en" ${kbLayout==='en'?'checked':''}><span><b>Английски</b><small>без промяна – както пише компютърът</small></span></label></div>
   <p class="small">В полетата за имейл, IBAN, кодове и формули в Excel приложението само пише на латиница. Ако компютърът вече пише на кирилица, буквите не се променят.</p>
   <label class="opt2" style="margin-top:6px"><input type="checkbox" id="svoice" ${store.get('voice',false)?'checked':''}><span><b>🔊 Четене на глас</b><small>текстът на всяка стъпка се чете автоматично</small></span></label>
   <div class="actions"><button class="btn primary" data-close id="sok2">Готово</button></div></div>`);
  $$('input[name=pt]',m).forEach(r=>r.onchange=()=>{pointer=r.value;store.set('pointer',pointer)});
  $$('input[name=kb]',m).forEach(r=>r.onchange=()=>{kbLayout=r.value;store.set('kb',kbLayout);kbInd()});
  $('#svoice',m).onchange=e=>store.set('voice',e.target.checked);
  const done=()=>{store.set('setup',true);if(!TV)route()};
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]')||e.target.classList.contains('mx'))setTimeout(done,0)});
}
setTimeout(()=>{if(!store.get('setup',false))settingsDlg(true)},300);
