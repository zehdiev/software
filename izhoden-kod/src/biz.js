/* ===== Модул: Бизнес програми и регистри ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.ba{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:14px;position:relative}
.ba .ah{background:#37474f;color:#fff;padding:8px 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.ba .ah b{font:700 15px Montserrat,sans-serif}
.ba .ah button{background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:6px;padding:6px 10px;cursor:pointer;font-size:13px}
.ba .ah button.on{background:#fff;color:#37474f;font-weight:600}
.ba .bd{padding:12px;overflow:auto;max-height:560px}
.ba table.g{border-collapse:collapse;width:100%;font-size:13px;min-width:520px}
.ba table.g th{background:#eceff1;text-align:left;padding:6px;border-bottom:2px solid #b0bec5;white-space:nowrap}
.ba table.g td{padding:6px;border-bottom:1px solid #eee;white-space:nowrap}
.ba table.g tr.sel td{background:#e3f2fd}
.ba table.g tr{cursor:pointer}
.ba .tb{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center}
.ba .tb input,.ba .tb select{font:inherit;padding:6px 8px;border:1px solid #b8bec6;border-radius:6px}
.ba .sum{margin-top:10px;background:#fff8e1;border:1px solid #ffe082;border-radius:8px;padding:10px;font-size:14px}
.paper{background:#fffdf5;border:1px solid #e3dcc5;box-shadow:2px 2px 0 #e9e2cc;padding:10px 12px;font:13px/1.45 "Times New Roman",serif;margin-bottom:8px}
.paper .stampv{float:right;border:2px solid #b5501f;color:#b5501f;font:700 11px Inter,sans-serif;padding:2px 6px;transform:rotate(-6deg)}
`}));
function fieldsErr(f,E){$$('[data-k]',f).forEach(x=>{x.classList.toggle('bad',!!E[x.dataset.k]);const o=$('.err',x);if(o)o.remove();if(E[x.dataset.k])x.appendChild(el(`<div class="err">${E[x.dataset.k]}</div>`))});return Object.keys(E).length>0}

/* --- Клиенти (въвеждане на данни) --- */
function clientsSim(host){
  const st={rows:[{eik:'204512378',firm:'Офис Снаб ООД',city:'Смолян',phone:'0301 6 21 21',email:'office@ofissnab.example'},{eik:'131245789',firm:'Родопа Транс ЕООД',city:'Рудозем',phone:'0306 1 22 33',email:'info@rodopatrans.example'},{eik:'201987654',firm:'Зелена долина ЕТ',city:'Мадан',phone:'0888 765 432',email:'dolina@zelena.example'}],sel:null,q:''};
  const app=el('<div class="ba"><div class="ah"><b>ОфисПро · Клиенти</b><span class="small" style="color:#cfd8dc">учебна програма</span></div><div class="bd"></div></div>');host.appendChild(app);const bd=$('.bd',app);
  function list(){
    const rs=st.rows.filter(r=>!st.q||(r.firm+r.city+r.eik).toLowerCase().includes(st.q.toLowerCase()));
    bd.innerHTML=`<div class="tb"><button class="fbtn" id="nw">+ Нов клиент</button><button class="fbtn sec" id="ed" ${st.sel==null?'disabled':''}>✎ Редактирай</button><input id="q" placeholder="Търсене…" value="${esc(st.q)}"><span class="small">${rs.length} записа</span></div>
    <table class="g"><tr><th>ЕИК</th><th>Фирма</th><th>Град</th><th>Телефон</th><th>Имейл</th></tr>${rs.map(r=>`<tr data-e="${r.eik}" class="${st.sel===r.eik?'sel':''}"><td>${r.eik}</td><td>${esc(r.firm)}</td><td>${esc(r.city)}</td><td>${esc(r.phone)}</td><td>${esc(r.email)}</td></tr>`).join('')}</table>`;
    $$('tr[data-e]',bd).forEach(t=>{t.onclick=()=>{st.sel=t.dataset.e;list()};t.ondblclick=()=>form(st.rows.find(r=>r.eik===t.dataset.e))});
    $('#nw',bd).onclick=()=>form(null);$('#ed',bd).onclick=()=>form(st.rows.find(r=>r.eik===st.sel));
    const q=$('#q',bd);q.oninput=()=>{st.q=q.value;const p=q.selectionStart;list();const n=$('#q',bd);n.focus();n.setSelectionRange(p,p)};
  }
  function form(r){
    const o=r||{eik:'',firm:'',city:'',phone:'',email:''};
    bd.innerHTML=`<form class="frm" novalidate><h4>${r?'Редакция на клиент':'Нов клиент'}</h4>
    <div data-k="eik"><label>ЕИК (БУЛСТАТ) *</label><input type="text" name="eik" value="${o.eik}" ${r?'readonly':''} inputmode="numeric"></div>
    <div data-k="firm"><label>Име на фирмата *</label><input type="text" name="firm" value="${esc(o.firm)}"></div>
    <div data-k="city"><label>Град *</label><select name="city">${['','Рудозем','Смолян','Мадан','Чепинци','Пловдив'].map(c=>`<option ${c===o.city?'selected':''}>${c}</option>`).join('')}</select></div>
    <div data-k="phone"><label>Телефон</label><input type="tel" name="phone" value="${esc(o.phone)}"></div>
    <div data-k="email"><label>Имейл</label><input type="email" name="email" value="${esc(o.email)}"></div>
    <div style="display:flex;gap:8px"><button class="fbtn">Запиши</button><button type="button" class="fbtn sec" id="cx">Откажи</button></div></form>`;
    const f=$('form',bd);$('#cx',bd).onclick=list;
    f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const E={};
      d.eik=d.eik.trim();if(!/^\d{9}(\d{4})?$/.test(d.eik))E.eik='ЕИК е 9 цифри (или 13 за клон).';else if(!r&&st.rows.some(x=>x.eik===d.eik))E.eik='Вече има клиент с този ЕИК.';
      if(d.firm.trim().length<3)E.firm='Въведете името на фирмата.';if(!d.city)E.city='Изберете град.';
      if(d.email&&!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(d.email.trim()))E.email='Невалиден имейл.';
      if(fieldsErr(f,E))return;
      Object.keys(d).forEach(k=>d[k]=d[k].trim());
      if(r)Object.assign(r,d);else st.rows.push(d);st.sel=d.eik;toast('Записът е запазен.');list()};
  }
  list();return st;
}

/* --- Продажби (справки) --- */
const SALES=(()=>{const c=['Офис Снаб ООД','Родопа Транс ЕООД','Зелена долина ЕТ','Читалище „Светлина“'],ci={'Офис Снаб ООД':'Смолян','Родопа Транс ЕООД':'Рудозем','Зелена долина ЕТ':'Мадан','Читалище „Светлина“':'Рудозем'};
  const raw=[['2026-10-03',0,120],['2026-10-15',1,340],['2026-10-28',3,75],['2026-11-02',1,210],['2026-11-05',0,95],['2026-11-09',3,60],['2026-11-12',2,180],['2026-11-18',1,130],['2026-11-20',3,45],['2026-11-27',1,290],['2026-11-30',2,80],['2026-12-01',1,150]];
  return raw.map(([d,i,s],k)=>({no:1001+k,date:d,client:c[i],city:ci[c[i]],sum:s}))})();
function reportSim(host){
  const st={from:'2026-10-01',to:'2026-12-31',city:'',ran:null};
  const app=el('<div class="ba"><div class="ah"><b>ОфисПро · Справки за продажби</b><span class="small" style="color:#cfd8dc">учебна програма</span></div><div class="bd"></div><div class="ans"><b>Отговор:</b><input placeholder="обща сума в €"></div></div>');host.appendChild(app);const bd=$('.bd',app);st.ans=$('.ans input',app);
  const fd=d=>d.split('-').reverse().join('.');
  function draw(){
    const rs=st.ran?SALES.filter(r=>r.date>=st.ran.from&&r.date<=st.ran.to&&(!st.ran.city||r.city===st.ran.city)):SALES;
    const tot=rs.reduce((a,r)=>a+r.sum,0);
    bd.innerHTML=`<div class="tb"><label class="small">От: <input type="date" id="f" value="${st.from}"></label><label class="small">До: <input type="date" id="t" value="${st.to}"></label><label class="small">Град: <select id="c">${['','Рудозем','Смолян','Мадан'].map(c=>`<option value="${c}" ${c===st.city?'selected':''}>${c||'всички'}</option>`).join('')}</select></label><button class="fbtn" id="go">Изведи справка</button></div>
    <table class="g"><tr><th>№</th><th>Дата</th><th>Клиент</th><th>Град</th><th style="text-align:right">Сума (€)</th></tr>${rs.map(r=>`<tr><td>${r.no}</td><td>${fd(r.date)}</td><td>${esc(r.client)}</td><td>${r.city}</td><td style="text-align:right">${xfmtNum(r.sum,'n2')}</td></tr>`).join('')}</table>
    <div class="sum">${st.ran?`Справка: ${fd(st.ran.from)} – ${fd(st.ran.to)}${st.ran.city?', град '+st.ran.city:''} · Брой продажби: <b>${rs.length}</b> · Обща сума: <b>${xfmtNum(tot,'n2')} €</b>`:'Показани са всички продажби. Задайте период и град и натиснете „Изведи справка“.'}</div>`;
    $('#f',bd).onchange=e=>st.from=e.target.value;$('#t',bd).onchange=e=>st.to=e.target.value;$('#c',bd).onchange=e=>st.city=e.target.value;
    $('#go',bd).onclick=()=>{if(st.from>st.to){toast('Началната дата е след крайната.');return}st.ran={from:st.from,to:st.to,city:st.city,count:0};st.ran.total=SALES.filter(r=>r.date>=st.from&&r.date<=st.to&&(!st.city||r.city===st.city)).reduce((a,r)=>a+r.sum,0);draw()};
  }
  draw();return st;
}

/* --- Деловоден регистър --- */
function registrySim(host){
  const st={rows:[{no:455,date:'01.12.2026',kind:'Писмо',from:'Община Примерово',about:'Покана за среща',pages:1,to:'Директор'},{no:456,date:'01.12.2026',kind:'Заявление',from:'Георги Илиев',about:'Издаване на удостоверение',pages:2,to:'Обучения'}],next:457};
  const app=el(`<div class="ba"><div class="ah"><b>Деловодна система · Входяща поща</b><span class="small" style="color:#cfd8dc">учебна програма</span></div><div class="bd"></div></div>`);host.appendChild(app);const bd=$('.bd',app);
  const _t=new Date(),today=`${String(_t.getDate()).padStart(2,'0')}.${String(_t.getMonth()+1).padStart(2,'0')}.${_t.getFullYear()}`;
  function list(){
    bd.innerHTML=`<div class="small" style="margin-bottom:6px">Документи за регистриране (на бюрото ви):</div>
    <div class="paper"><span class="stampv">ВХОДЯЩ</span><b>ЗАЯВЛЕНИЕ</b> от <b>Мария Иванова Петрова</b>, с. Чепинци<br>Относно: издаване на служебна бележка за курсист · 1 лист</div>
    <div class="paper"><span class="stampv">ВХОДЯЩ</span><b>ФАКТУРА № 0000123</b> от <b>Офис Снаб ООД</b>, гр. Смолян<br>Относно: доставка на канцеларски материали · 2 листа</div>
    <div class="tb" style="margin-top:12px"><button class="fbtn" id="nw">+ Регистрирай входящ документ</button><input id="q" placeholder="Търсене по подател или относно"></div>
    <table class="g"><tr><th>Рег. №</th><th>Дата</th><th>Вид</th><th>Подател</th><th>Относно</th><th>Листа</th><th>Насочен към</th></tr>${st.rows.slice().reverse().map(r=>`<tr><td><b>ВХ-${r.no}</b></td><td>${r.date}</td><td>${r.kind}</td><td>${esc(r.from)}</td><td>${esc(r.about)}</td><td>${r.pages}</td><td>${r.to}</td></tr>`).join('')}</table>`;
    $('#nw',bd).onclick=form;
    $('#q',bd).oninput=e=>{const q=e.target.value.toLowerCase();st.searched=st.searched||q.length>2;$$('table.g tr',bd).forEach((t,i)=>{if(i)t.style.display=t.textContent.toLowerCase().includes(q)?'':'none'})};
  }
  function form(){
    bd.innerHTML=`<form class="frm" novalidate><h4>Регистриране на входящ документ</h4><div class="small">Регистрационният номер се дава автоматично: <b>ВХ-${st.next}/${today}</b></div>
    <div data-k="kind"><label>Вид документ *</label><select name="kind">${['','Заявление','Молба','Писмо','Фактура','Жалба','Покана'].map(k=>`<option>${k}</option>`).join('')}</select></div>
    <div data-k="from"><label>Подател *</label><input type="text" name="from"></div>
    <div data-k="about"><label>Относно (кратко съдържание) *</label><input type="text" name="about"></div>
    <div data-k="pages"><label>Брой листа *</label><input type="text" name="pages" inputmode="numeric"></div>
    <div data-k="to"><label>Насочи към (отговорен отдел) *</label><select name="to">${['','Директор','Счетоводство','Обучения','Деловодство','Човешки ресурси'].map(k=>`<option>${k}</option>`).join('')}</select></div>
    <div style="display:flex;gap:8px"><button class="fbtn">Регистрирай</button><button type="button" class="fbtn sec" id="cx">Откажи</button></div></form>`;
    const f=$('form',bd);$('#cx',bd).onclick=list;
    f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const E={};
      if(!d.kind)E.kind='Изберете вида.';if(d.from.trim().length<3)E.from='Въведете подателя.';if(d.about.trim().length<5)E.about='Опишете накратко за какво е документът.';if(!/^\d+$/.test(d.pages.trim())||+d.pages<1)E.pages='Въведете брой листа (число).';if(!d.to)E.to='Изберете към кого да се насочи.';
      if(fieldsErr(f,E))return;
      st.rows.push({no:st.next++,date:today,kind:d.kind,from:d.from.trim(),about:d.about.trim(),pages:+d.pages,to:d.to});toast(`Документът е регистриран с № ВХ-${st.next-1}/${today}. Напишете номера върху документа.`,3500);list()};
  }
  list();return st;
}

/* --- Изходяща поща --- */
function outRegistrySim(host){
  const _t=new Date(),today=`${String(_t.getDate()).padStart(2,'0')}.${String(_t.getMonth()+1).padStart(2,'0')}.${_t.getFullYear()}`;
  const st={rows:[{no:210,date:'28.11.2026',kind:'Писмо',to:'Община Примерово',about:'Списък на курсистите',pages:2,by:'Директор'}],next:211};
  const app=el(`<div class="ba"><div class="ah"><b>Деловодна система · Изходяща поща</b><span class="small" style="color:#cfd8dc">учебна програма</span></div><div class="bd"></div></div>`);host.appendChild(app);const bd=$('.bd',app);
  function list(){
    bd.innerHTML=`<div class="small" style="margin-bottom:6px">Документи за изпращане (подписани, на бюрото ви):</div>
    <div class="paper"><b>СЛУЖЕБНА БЕЛЕЖКА</b> до <b>Мария Иванова Петрова</b><br>Относно: удостоверява, че е курсист · 1 лист · Изготвил: Георги Илиев</div>
    <div class="paper"><b>ПОКАНА</b> до <b>Община Примерово</b><br>Относно: церемония по връчване на удостоверенията · 1 лист · Изготвил: Директор</div>
    <div class="tb" style="margin-top:12px"><button class="fbtn" id="nw">+ Регистрирай изходящ документ</button></div>
    <table class="g"><tr><th>Изх. №</th><th>Дата</th><th>Вид</th><th>Получател</th><th>Относно</th><th>Листа</th><th>Изготвил</th></tr>${st.rows.slice().reverse().map(r=>`<tr><td><b>ИЗХ-${r.no}</b></td><td>${r.date}</td><td>${r.kind}</td><td>${esc(r.to)}</td><td>${esc(r.about)}</td><td>${r.pages}</td><td>${r.by}</td></tr>`).join('')}</table>`;
    $('#nw',bd).onclick=form}
  function form(){
    bd.innerHTML=`<form class="frm" novalidate><h4>Регистриране на изходящ документ</h4><div class="small">Номерът се дава автоматично: <b>ИЗХ-${st.next}/${today}</b></div>
    <div data-k="kind"><label>Вид документ *</label><select name="kind">${['','Писмо','Покана','Служебна бележка','Удостоверение','Отговор'].map(k=>`<option>${k}</option>`).join('')}</select></div>
    <div data-k="to"><label>Получател *</label><input type="text" name="to"></div>
    <div data-k="about"><label>Относно *</label><input type="text" name="about"></div>
    <div data-k="pages"><label>Брой листа *</label><input type="text" name="pages" inputmode="numeric"></div>
    <div data-k="by"><label>Изготвил *</label><select name="by">${['','Директор','Георги Илиев','Мария Петрова'].map(k=>`<option>${k}</option>`).join('')}</select></div>
    <div style="display:flex;gap:8px"><button class="fbtn">Регистрирай</button><button type="button" class="fbtn sec" id="cx">Откажи</button></div></form>`;
    const f=$('form',bd);$('#cx',bd).onclick=list;
    f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const E={};
      if(!d.kind)E.kind='Изберете вида.';if(d.to.trim().length<3)E.to='Въведете получателя.';if(d.about.trim().length<5)E.about='Опишете накратко.';if(!/^\d+$/.test(d.pages.trim())||+d.pages<1)E.pages='Въведете брой листа (число).';if(!d.by)E.by='Изберете кой е изготвил документа.';
      if(fieldsErr(f,E))return;
      st.rows.push({no:st.next++,date:today,kind:d.kind,to:d.to.trim(),about:d.about.trim(),pages:+d.pages,by:d.by});toast(`Регистриран с № ИЗХ-${st.next-1}/${today}.`,3000);list()};
  }
  list();return st;
}

addModule({id:'biz',name:'Бизнес програми и регистри',sub:'Въвеждане на данни, справки, деловоден регистър',letter:'≣',color:'#37474f',
 intro:'Специализиран софтуер в офиса: въвеждане и поправяне на записи, справки и електронен регистър на документите.',
 phoneNote:'Такива програми обикновено се ползват на компютър или през браузъра. Упражнявайте в симулатора – стъпките са същите.',
 lessons:[
 {id:'biz1',title:'Въвеждане и редактиране на данни',plan:'А3 1.3.4 – Въвеждане на данни в специализирани софтуерни продукти',
  theory:`<ul><li>В офиса се работи с програми за клиенти, склад, фактури, заплати. Всички се ползват по сходен начин: <b>списък</b> със записи и <b>форма</b> за нов запис.</li><li>Програмата <b>проверява</b> данните: ЕИК е 9 цифри; не може двама клиенти с един ЕИК.</li><li>Поправка: изберете записа → <b>Редактирай</b> → <b>Запиши</b>.</li><li>Проверявайте преди запис – грешните данни отиват във фактурите и справките.</li></ul>`,
  goal:`<ul><li>Добавете клиент: <b>Мегатекс ООД</b>, ЕИК <b>205551234</b>, град <b>Рудозем</b>, тел. <b>0888 111 222</b>.</li><li>Добавете клиент: <b>Читалище „Светлина“</b>, ЕИК <b>000612345</b>, град <b>Чепинци</b>.</li><li>Телефонът на <b>Зелена долина ЕТ</b> се е сменил – поправете го на <b>0888 765 400</b>.</li></ul>`,
  pc:['Натиснете <b>+ Нов клиент</b>, попълнете полетата и <b>Запиши</b>.','За поправка: щракнете реда → <b>Редактирай</b> (или двойно щракване).','Използвайте полето за търсене, ако списъкът е дълъг.'],
  sim:h=>clientsSim(h),
  check:s=>{const e=[],g=k=>s.rows.find(r=>r.eik===k);const a=g('205551234');W(e,a&&/мегатекс/i.test(a.firm)&&a.city==='Рудозем'&&a.phone.replace(/\s/g,'')==='0888111222','Клиентът „Мегатекс ООД“ липсва или данните му не са точни.');const b=g('000612345');W(e,b&&/светлина/i.test(b.firm)&&b.city==='Чепинци','Клиентът „Читалище „Светлина““ липсва или данните му не са точни.');const c=g('201987654');W(e,c&&c.phone.replace(/\s/g,'')==='0888765400','Телефонът на „Зелена долина ЕТ“ не е поправен на 0888 765 400.');return e}},
 {id:'biz2',title:'Извличане на справки',plan:'А3 1.3.4 – Проверка и извличане на справки · А2 1.3 – Статистика',
  theory:`<ul><li><b>Справка</b> е извадка от данните по условия: период, клиент, град.</li><li>Задайте <b>начална</b> и <b>крайна</b> дата – и двете влизат в справката.</li><li>Програмата пресмята <b>брой</b> и <b>обща сума</b> автоматично.</li><li>Винаги проверявайте условията, преди да предадете справката.</li></ul>`,
  goal:`<p>Изведете справка за продажбите в град <b>Рудозем</b> за месец <b>ноември 2026</b> (01.11 – 30.11). Напишете <b>общата сума</b> в полето „Отговор“.</p>`,
  pc:['Задайте „От“ 01.11.2026 и „До“ 30.11.2026.','Изберете град <b>Рудозем</b>.','Натиснете <b>Изведи справка</b> и прочетете общата сума.'],
  sim:h=>reportSim(h),
  check:s=>{const e=[],r=s.ran;W(e,r&&r.from==='2026-11-01'&&r.to==='2026-11-30','Справката не е за периода 01.11.2026 – 30.11.2026.');W(e,r&&r.city==='Рудозем','В справката не е избран град Рудозем.');const v=xnum((s.ans.value||'').replace(/[€\s]|лв\.?/g,''));W(e,near(v,735),'В полето „Отговор“ напишете общата сума от справката.');return e}},
 {id:'biz3',title:'Електронен деловоден регистър',plan:'А3 1.3.9 – Електронни регистри · А3 3.3–3.4 – Документооборот, регистрация',
  theory:`<ul><li>Всеки <b>входящ</b> документ се <b>регистрира</b> веднага: получава номер и дата (<i>ВХ-457/02.12.2026</i>).</li><li>Записват се: вид, подател, относно, брой листа и към кого се <b>насочва</b>.</li><li>Номерът се пише и върху самия документ.</li><li>Насочване: фактури → Счетоводство, заявления на курсисти → Обучения, писма до ръководството → Директор.</li><li>По регистъра всеки документ се намира бързо с търсене.</li></ul>`,
  goal:`<p>Регистрирайте двата документа от бюрото:</p><ul><li>заявлението на Мария Петрова → насочете към <b>Обучения</b>;</li><li>фактурата от Офис Снаб ООД → към <b>Счетоводство</b>.</li></ul><p>Попълнете вида, подателя, „Относно“ и броя листа точно по документа.</p>`,
  pc:['Натиснете <b>+ Регистрирай входящ документ</b>.','Попълнете полетата по документа и изберете отдела.','<b>Регистрирай</b> – запишете дадения номер върху документа.'],
  sim:h=>registrySim(h),
  check:s=>{const e=[],n=s.rows.slice(2);const a=n.find(r=>/мария/i.test(r.from)&&/петрова/i.test(r.from));W(e,a,'Заявлението на Мария Петрова не е регистрирано.');if(a){W(e,a.kind==='Заявление','Видът на документа от Мария Петрова трябва да е „Заявление“.');W(e,a.to==='Обучения','Заявлението трябва да се насочи към „Обучения“.');W(e,a.pages===1,'Заявлението е 1 лист.');W(e,/бележка/i.test(a.about),'В „Относно“ на заявлението напишете, че е за служебна бележка.')}
    const b=n.find(r=>/офис снаб/i.test(r.from));W(e,b,'Фактурата от Офис Снаб ООД не е регистрирана.');if(b){W(e,b.kind==='Фактура','Видът трябва да е „Фактура“.');W(e,b.to==='Счетоводство','Фактурата трябва да се насочи към „Счетоводство“.');W(e,b.pages===2,'Фактурата е 2 листа.')}return e}},
 {id:'biz4',title:'Изходяща поща',plan:'А3 1.3.9 – Електронни регистри · А3 3.4 – Изходящи документи',
  theory:`<ul><li><b>Изходящ</b> е документ, който организацията <b>изпраща</b>: писма, покани, служебни бележки.</li><li>Преди изпращане се регистрира: получава <b>изходящ номер</b> и дата (<i>ИЗХ-211/02.12.2026</i>).</li><li>Записват се: вид, получател, относно, брой листа и кой го е <b>изготвил</b>.</li><li>Номерът се пише върху документа и копието, което остава в архива.</li></ul>`,
  goal:`<p>Регистрирайте двата документа от бюрото като изходящи – точно по написаното на тях (вид, получател, относно, листа, изготвил).</p>`,
  pc:['<b>+ Регистрирай изходящ документ</b>.','Попълнете полетата по документа.','<b>Регистрирай</b> и напишете номера върху документа.'],
  sim:h=>outRegistrySim(h),
  check:s=>{const e=[],n=s.rows.slice(1);const a=n.find(r=>/петрова/i.test(r.to));W(e,a,'Служебната бележка до Мария Петрова не е регистрирана.');if(a){W(e,a.kind==='Служебна бележка','Видът трябва да е „Служебна бележка“.');W(e,a.by==='Георги Илиев','Служебната бележка е изготвена от Георги Илиев.');W(e,a.pages===1,'Служебната бележка е 1 лист.')}
    const b=n.find(r=>/примерово/i.test(r.to));W(e,b,'Поканата до Община Примерово не е регистрирана.');if(b){W(e,b.kind==='Покана','Видът трябва да е „Покана“.');W(e,b.by==='Директор','Поканата е изготвена от Директора.');W(e,/церемони/i.test(b.about),'В „Относно“ напишете, че е за церемонията.')}return e}},
 ]});
