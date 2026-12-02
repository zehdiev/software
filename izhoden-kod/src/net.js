/* ===== Модул: Интернет, е-услуги и комуникация ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.bw{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:14px;position:relative}
.bw .bbar{display:flex;gap:6px;align-items:center;background:#eef0f3;padding:6px 8px;border-bottom:1px solid #d6d9de}
.bw .bbar button{border:0;background:none;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:15px}
.bw .bbar button:hover{background:#dde1e6}
.bw .url{flex:1;min-width:0;background:#fff;border-radius:16px;padding:6px 12px;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}
.bw .url b{color:#111;font-weight:600}
.bw .page{min-height:380px;max-height:560px;overflow:auto;padding:16px}
.edu{font-size:11px;color:#8a6d3b;background:#fcf3dc;padding:3px 10px;text-align:center}
.srch{display:flex;gap:6px;max-width:560px}
.srch input{flex:1;font:inherit;padding:10px 14px;border:1px solid #ccc;border-radius:22px;min-width:0}
.srch button,.fbtn{border:0;background:#2b6a8a;color:#fff;border-radius:20px;padding:9px 16px;font:600 14px Inter,sans-serif;cursor:pointer}
.fbtn.sec{background:#e9edf1;color:#222}
.fbtn:disabled{opacity:.5;cursor:default}
.res{margin:14px 0;max-width:620px}
.res .u{font-size:12px;color:#1a6b2e}
.res a{font-size:17px;color:#1a0dab;cursor:pointer;text-decoration:none;display:block}
.res a:hover{text-decoration:underline}
.res .s{color:#4d5156;font-size:13px}
.res .tag{display:inline-block;font:700 11px Inter,sans-serif;border:1px solid #333;border-radius:3px;padding:0 4px;margin-right:6px;color:#333}
.chips{display:flex;gap:6px;margin:10px 0;flex-wrap:wrap}
.chips button{border:1px solid #ccc;background:#fff;border-radius:16px;padding:4px 12px;cursor:pointer;font-size:13px}
.chips button.on{background:#e8f0fe;border-color:#1a73e8;color:#1a73e8}
.ans{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px;background:#f6f7f9;border-top:1px solid #ddd}
.ans input{font:inherit;padding:7px 10px;border:1px solid #bbb;border-radius:6px;flex:1;min-width:140px}
.frm{max-width:560px;display:grid;gap:10px}
.frm label{font-size:13px;font-weight:600;display:block;margin-bottom:3px}
.frm input[type=text],.frm input[type=email],.frm input[type=tel],.frm select,.frm textarea{font:inherit;width:100%;padding:8px 10px;border:1px solid #b8bec6;border-radius:6px}
.frm .err{color:#c0392b;font-size:12px;margin-top:2px}
.frm .bad input,.frm .bad select{border-color:#c0392b;background:#fff6f5}
.frm .opt{display:flex;gap:6px;align-items:center;font-size:14px;font-weight:400}
.frm h4{margin:4px 0 0;font-size:16px}
.okbox{background:#e5f3ea;border:1px solid #b9dcc5;color:#1d5a37;border-radius:8px;padding:12px}
.sms{position:absolute;top:56px;right:10px;background:#222;color:#fff;border-radius:12px;padding:10px 14px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.35);z-index:5;max-width:240px}
/* поща */
.mail{display:grid;grid-template-columns:150px minmax(0,1fr);min-height:440px;font-size:14px}
.mail .side{background:#f3f5f8;padding:8px;border-right:1px solid #ddd;display:flex;flex-direction:column;gap:2px}
.mail .side button{border:0;background:none;text-align:left;padding:7px 10px;border-radius:16px;cursor:pointer;font-size:14px}
.mail .side button.on{background:#d3e3fd;font-weight:600}
.mail .side .new{background:#c2e7ff;font-weight:600;margin-bottom:8px;padding:10px 12px}
.mail .lst{overflow:auto;max-height:520px}
.mail .it{display:flex;gap:8px;padding:9px 12px;border-bottom:1px solid #eee;cursor:pointer}
.mail .it:hover{background:#f6f8fb}
.mail .it.unr b{font-weight:700}
.mail .it .fr{width:150px;flex:0 0 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mail .it .sb{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#444}
.mail .rd{padding:14px}
.mail .rd h3{margin:0 0 6px;font-size:18px}
.mail .tools{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.mail .att{display:inline-flex;gap:6px;align-items:center;border:1px solid #ccc;border-radius:6px;padding:4px 8px;font-size:13px;margin:4px 4px 0 0;background:#fafafa}
@media(max-width:640px){.mail{grid-template-columns:1fr}.mail .side{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid #ddd}.mail .side button{white-space:nowrap}.mail .side .new{margin:0}.mail .it .fr{width:100px}}
/* среща */
.meet{background:#202124;color:#fff;min-height:430px;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;position:relative}
.meet .tiles{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:10px}
.meet .tile{background:#3c4043;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:120px;position:relative;font-size:13px}
.meet .tile .av{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:700 22px Inter;margin-bottom:6px}
.meet .tile .mi{position:absolute;left:8px;bottom:6px;font-size:12px;opacity:.9}
.meet .tile .hand{position:absolute;right:8px;top:6px;background:#fbbc04;color:#000;border-radius:10px;padding:1px 7px;font-size:12px;font-weight:700}
.meet .tile.scr{grid-column:1/-1;background:#1e3a5f;min-height:160px}
.meet .ctl{position:relative;z-index:3;display:flex;justify-content:center;gap:8px;padding:10px;background:#18191b;flex-wrap:wrap}
.meet .ctl button{border:0;border-radius:22px;padding:10px 14px;background:#3c4043;color:#fff;cursor:pointer;font-size:13px}
.meet .ctl button.off{background:#ea4335}
.meet .ctl button.on{background:#8ab4f8;color:#000}
.meet .ctl .leave{background:#ea4335}
.meet .chat{position:absolute;right:0;top:0;bottom:56px;width:min(280px,85%);background:#fff;color:#222;display:flex;flex-direction:column;padding:10px;gap:6px}
.meet .chat .ms{flex:1;overflow:auto;font-size:13px}
.meet .chat .ms div{margin:4px 0}
.meet .chat form{display:flex;gap:4px}.meet .chat input{flex:1;font:inherit;padding:6px;border:1px solid #ccc;border-radius:6px;min-width:0}
.meet .pre{margin:auto;background:#fff;color:#222;border-radius:12px;padding:20px;max-width:380px;width:92%;display:grid;gap:10px}
.meet .pre input{font:inherit;padding:9px;border:1px solid #bbb;border-radius:6px}
.meet .pre .tg{display:flex;gap:8px}
.meet .pre .tg button{flex:1;border:1px solid #bbb;background:#fff;border-radius:8px;padding:8px;cursor:pointer}
.meet .pre .tg button.off{background:#fde8e6;border-color:#ea4335;color:#a50e0e}
/* облак */
.cl .row{display:flex;gap:10px;align-items:center;padding:8px 10px;border-bottom:1px solid #eee;cursor:pointer}
.cl .row:hover{background:#f6f8fb}.cl .row.sel{background:#e8f0fe}
.cl .row svg{width:22px;height:22px;flex:0 0 auto}
.cl .row .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cl .row .sh{font-size:12px;color:#5f6368}
`}));

function browser(host,url,opts={}){
  const b=el(`<div class="bw"><div class="bbar"><button title="Назад">←</button><button title="Презареди">⟳</button><div class="url"></div></div><div class="edu">Учебна страница – примерни данни, само за упражнение</div><div class="page"></div>${opts.answer?`<div class="ans"><b>Отговор:</b><input placeholder="${opts.answer}"></div>`:''}</div>`);
  host.appendChild(b);const api={el:b,page:$('.page',b),back:null};
  api.go=(u,html)=>{$('.url',b).innerHTML=u.replace(/^(https?:\/\/)?([^/]+)/,(m,p,d)=>`<span style="color:#188038">🔒</span> ${p||''}<b>${d}</b>`);api.page.innerHTML=html;api.page.scrollTop=0};
  $('.bbar button',b).onclick=()=>api.back&&api.back();
  api.go(url,'');return api;
}

/* --- Търсене --- */
const SRCH=[
  {kind:'ad',url:'https://bystri-uslugi-bg.example/udostoverenie',t:'Удостоверения за 5 минути – плати онлайн!',s:'Без опашки. Ние подаваме вместо вас. Такса обслужване 29 €.',date:'2026',page:'<h3>Бързи услуги</h3><p>Платете 29 € и ние ще подадем заявлението вместо вас. (Това е посредник, не институция.)</p>'},
  {kind:'forum',url:'https://forum-roditeli.example/tema/12345',t:'Някой знае ли до колко работи общината? – Форум',s:'Мисля, че до 16 ч., ама не съм сигурна… Писано: 03.2019',date:'2019',page:'<h3>Форум</h3><p><b>Гост_88:</b> Мисля, че до 16 ч. работят, ама не съм сигурна.<br><b>Ани:</b> Аз ходих миналата година, затваряха в 15:30.</p><p class="small">Тема от 2019 г.</p>'},
  {kind:'off',url:'https://www.primerovo.example.bg/cao',t:'Център за административно обслужване – Община Примерово',s:'Официален сайт. Работно време, услуги, такси и образци на документи.',date:'2026',page:`<h2 style="margin-top:0">Община Примерово</h2><h3>Център за административно обслужване</h3><p><b>Работно време:</b> понеделник – петък, <b>8:30 – 17:00</b> ч., без прекъсване.</p><p>Телефон: 0300 0 12 34 · Имейл: cao@primerovo.example.bg</p><h4>Образци на документи</h4><ul><li>Заявление за удостоверение за адресна регистрация (PDF)</li><li>Искане за издаване на удостоверение за наследници (PDF)</li></ul><p class="small">Последна актуализация: 10.11.2026 г.</p>`},
  {kind:'news',url:'https://novini-primerovo.example/2024/cao-novo-rabotno-vreme',t:'От 1 март общината с ново работно време',s:'Новина от 28.02.2024 – центърът ще работи до 18 ч. в сряда…',date:'2024',page:'<h3>Новина от 28.02.2024</h3><p>От 1 март 2024 г. центърът ще работи и в сряда до 18:00 ч. (временна мярка за 3 месеца).</p>'},
];
function searchSim(host){
  const st={opened:[],queries:[],filter:'all'};
  const B=browser(host,'https://tarsachka.example',{answer:'напишете работното време тук'});
  st.ans=$('.ans input',B.el);
  function homeP(){B.back=null;B.go('https://tarsachka.example',`<div style="text-align:center;padding:30px 0"><div style="font:700 34px Montserrat,sans-serif;color:#2b6a8a;margin-bottom:16px">Търсачка</div><form class="srch" style="margin:0 auto"><input placeholder="Какво търсите?"><button>Търси</button></form></div>`);wire()}
  function results(q){
    st.queries.push(q);const k=q.toLowerCase();
    let rs=SRCH.filter(r=>/(община|работно|време|център|обслужване|примерово|удостоверение|цао)/.test(k));
    if(st.filter==='year')rs=rs.filter(r=>r.date==='2026');
    if(st.filter==='news')rs=rs.filter(r=>r.kind==='news');
    B.back=homeP;
    B.go('https://tarsachka.example/search?q='+encodeURIComponent(q),`<form class="srch"><input value="${esc(q)}"><button>Търси</button></form>
     <div class="chips"><button data-f="all" class="${st.filter==='all'?'on':''}">Всички</button><button data-f="news" class="${st.filter==='news'?'on':''}">Новини</button><button data-f="year" class="${st.filter==='year'?'on':''}">Последната година</button></div>
     ${rs.length?rs.map((r,i)=>`<div class="res"><div class="u">${r.kind==='ad'?'<span class="tag">Реклама</span>':''}${esc(r.url)}</div><a data-i="${SRCH.indexOf(r)}">${esc(r.t)}</a><div class="s">${esc(r.s)}</div></div>`).join(''):'<p>Няма резултати. Опитайте с други думи, напр. <i>община примерово работно време</i>.</p>'}`);
    $$('.chips button',B.page).forEach(b=>b.onclick=()=>{st.filter=b.dataset.f;results(q)});
    $$('.res a',B.page).forEach(a=>a.onclick=()=>{const r=SRCH[+a.dataset.i];st.opened.push(r.kind);B.back=()=>results(q);B.go(r.url,r.page)});
    wire();
  }
  function wire(){const f=$('form.srch',B.page);if(f)f.onsubmit=e=>{e.preventDefault();const q=$('input',f).value.trim();if(q)results(q)}}
  homeP();return st;
}

/* --- Електронен формуляр --- */
function eformSim(host){
  const st={sent:false,data:null,tries:0};
  const B=browser(host,'https://e-uslugi.primerovo.example.bg/zayavlenie');
  B.go('https://e-uslugi.primerovo.example.bg/zayavlenie',`<h3 style="margin:0 0 4px">Портал за електронни услуги</h3><div class="small" style="margin-bottom:12px">Услуга: <b>Издаване на удостоверение за постоянен адрес</b> · Срок: 3 работни дни · Такса: 5 €</div>
  <form class="frm" novalidate>
   <h4>1. Данни за заявителя</h4>
   <div data-k="name"><label>Име, презиме и фамилия *</label><input type="text" name="name"></div>
   <div data-k="egn"><label>ЕГН *</label><input type="text" name="egn" inputmode="numeric" maxlength="10"></div>
   <div data-k="phone"><label>Телефон *</label><input type="tel" name="phone"></div>
   <div data-k="email"><label>Имейл *</label><input type="email" name="email"></div>
   <div data-k="addr"><label>Постоянен адрес *</label><input type="text" name="addr"></div>
   <h4>2. Начин на получаване</h4>
   <div data-k="recv"><label class="opt"><input type="radio" name="recv" value="email"> По имейл (с електронен подпис)</label><label class="opt"><input type="radio" name="recv" value="desk"> На гише в общината</label></div>
   <h4>3. Приложени документи</h4>
   <div data-k="file"><label>Прикачете копие от личната карта *</label><select name="file"><option value="">– изберете файл от устройството –</option><option>снимка_котка.jpg</option><option>лична_карта.pdf</option><option>рецепта.docx</option></select></div>
   <div data-k="gdpr"><label class="opt"><input type="checkbox" name="gdpr"> Съгласен/на съм личните ми данни да се обработват за целите на услугата *</label></div>
   <div><button class="fbtn">Подай заявлението</button></div>
  </form>`);
  const f=$('form',B.page);
  f.onsubmit=e=>{e.preventDefault();st.tries++;
    const d=Object.fromEntries(new FormData(f));d.gdpr=!!f.gdpr.checked;
    const E={};
    if(d.name.trim().split(/\s+/).length<3)E.name='Въведете трите имена.';
    if(!/^\d{10}$/.test(d.egn.trim()))E.egn='ЕГН трябва да е точно 10 цифри.';
    if(!/^(\+359|0)\d{8,9}$/.test(d.phone.replace(/\s/g,'')))E.phone='Невалиден телефон. Пример: 0888 123 456';
    if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(d.email.trim()))E.email='Невалиден имейл. Пример: ime@example.com';
    if(d.addr.trim().length<8)E.addr='Въведете пълния адрес.';
    if(!d.recv)E.recv='Изберете начин на получаване.';
    if(!d.file)E.file='Не сте прикачили файл.';
    if(!d.gdpr)E.gdpr='Без съгласие заявлението не може да се подаде.';
    $$('[data-k]',f).forEach(x=>{x.classList.toggle('bad',!!E[x.dataset.k]);const o=$('.err',x);if(o)o.remove();if(E[x.dataset.k])x.appendChild(el(`<div class="err">${E[x.dataset.k]}</div>`))});
    if(Object.keys(E).length){toast('Формулярът има грешки – вижте червените полета.');return}
    st.sent=true;st.data=d;
    B.go('https://e-uslugi.primerovo.example.bg/potvardenie',`<div class="okbox"><b>Заявлението е подадено успешно.</b><br>Входящ номер: <b>ЕУ-2026-004${Math.floor(100+Math.random()*899)}</b><br>Ще получите отговор ${d.recv==='email'?'на '+esc(d.email):'на гише'} до 3 работни дни.</div><p class="small">Запишете входящия номер – по него проверявате докъде е стигнало заявлението.</p>`);
  };
  return st;
}

/* --- Е-банкиране --- */
function bankSim(host){
  const st={done:null,codeShown:false};
  const B=browser(host,'https://online.uchebna-banka.example');
  const acc={iban:'BG18UCHB92001234567890',bal:820.45};
  function main(){B.go('https://online.uchebna-banka.example/plashtane',`<h3 style="margin:0">Учебна банка – онлайн банкиране</h3><div class="small" style="margin-bottom:12px">Сметка: ${acc.iban} · Наличност: <b>${xfmtNum(acc.bal,'n2')} €</b></div>
   <form class="frm" novalidate><h4>Нов превод</h4>
   <div data-k="to"><label>Име на получателя *</label><input type="text" name="to"></div>
   <div data-k="iban"><label>IBAN на получателя *</label><input type="text" name="iban" placeholder="BG.." data-latin></div>
   <div data-k="sum"><label>Сума (€) *</label><input type="text" name="sum" inputmode="decimal"></div>
   <div data-k="why"><label>Основание за плащане *</label><input type="text" name="why" maxlength="35"></div>
   <div><button class="fbtn">Продължи</button></div></form>`);
   const f=$('form',B.page);f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const E={};
     d.ibanN=d.iban.replace(/\s/g,'').toUpperCase();d.sumN=xnum(d.sum);
     if(d.to.trim().length<3)E.to='Въведете получателя.';if(!/^BG\d{2}[A-Z]{4}\d{14}$/.test(d.ibanN))E.iban='Българският IBAN е 22 знака: BG, 2 цифри, 4 букви и 14 цифри.';
     if(!(d.sumN>0))E.sum='Въведете сума, напр. 64,30';else if(d.sumN>acc.bal)E.sum='Недостатъчна наличност.';if(!d.why.trim())E.why='Въведете основание.';
     $$('[data-k]',f).forEach(x=>{x.classList.toggle('bad',!!E[x.dataset.k]);const o=$('.err',x);if(o)o.remove();if(E[x.dataset.k])x.appendChild(el(`<div class="err">${E[x.dataset.k]}</div>`))});
     if(Object.keys(E).length)return;confirm(d)}}
  function confirm(d){const code=String(Math.floor(100000+Math.random()*899999));
    B.back=main;
    B.go('https://online.uchebna-banka.example/potvardi',`<h4 style="margin-top:0">Проверете данните</h4><table class="small" style="font-size:14px"><tr><td>Получател:</td><td><b>${esc(d.to)}</b></td></tr><tr><td>IBAN:</td><td><b>${esc(d.ibanN)}</b></td></tr><tr><td>Сума:</td><td><b>${xfmtNum(d.sumN,'n2')} €</b></td></tr><tr><td>Основание:</td><td><b>${esc(d.why)}</b></td></tr></table>
     <form class="frm" style="margin-top:12px"><div data-k="c"><label>Код за потвърждение от SMS *</label><input type="text" name="c" inputmode="numeric" maxlength="6"></div><div style="display:flex;gap:8px"><button class="fbtn">Потвърди превода</button><button type="button" class="fbtn sec" id="bk">Назад</button></div></form>`);
    setTimeout(()=>{const s=el(`<div class="sms"><b>SMS от Учебна банка</b><br>Код: <b>${code}</b> за превод ${xfmtNum(d.sumN,'n2')} € към ${esc(d.to)}. Не съобщавайте кода на никого!</div>`);B.el.appendChild(s);st.codeShown=true;setTimeout(()=>s.remove(),9000)},700);
    $('#bk',B.page).onclick=main;
    $('form',B.page).onsubmit=e=>{e.preventDefault();const c=$('input',B.page).value.trim();if(c!==code){const x=$('[data-k]',B.page);x.classList.add('bad');const o=$('.err',x);if(o)o.remove();x.appendChild(el('<div class="err">Грешен код.</div>'));return}
      acc.bal-=d.sumN;st.done=d;$$('.sms',B.el).forEach(s=>s.remove());B.back=null;B.go('https://online.uchebna-banka.example/gotovo',`<div class="okbox"><b>Преводът е изпратен.</b><br>${xfmtNum(d.sumN,'n2')} € към ${esc(d.to)}.<br>Нова наличност: ${xfmtNum(acc.bal,'n2')} €</div><p><button class="fbtn sec" id="nw">Нов превод</button></p>`);$('#nw',B.page).onclick=main}}
  main();return st;
}

/* --- Електронна поща --- */
const ME='kursist@uchebna-posta.example';
function mailSim(host){
  const st={box:'in',open:null,sent:[],compose:null};
  st.msgs=[
    {id:1,box:'in',from:'Преподавател <prepodavatel@uchebna-posta.example>',subj:'Задание за утре',date:'09:12',unread:true,body:'Здравейте,\n\nМоля, изпратете ми попълненото заявление като прикачен файл, като отговорите на това писмо.\n\nПоздрави,\nПреподавател'},
    {id:2,box:'in',from:'Банка СИГУРНОСТ <secure-bank@b4nk-login.example>',subj:'СПЕШНО! Сметката ви е блокирана',date:'08:40',unread:true,body:'Уважаеми клиенти,\n\nСметката ви ще бъде блокирана до 24 часа. Влезте ВЕДНАГА от линка и въведете ПИН и номер на картата:\nhttp://b4nk-login.example/vhod\n\nБанката'},
    {id:3,box:'in',from:'Елена Димова <elena.dimova@uchebna-posta.example>',subj:'Покана за среща в петък',date:'вчера',unread:false,body:'Здравей,\n\nВ петък от 10:00 ч. ще има среща в читалището за новите курсове. Препрати поканата и на Мария, моля.\n\nЕлена'},
  ];
  const FILES=['Заявление.docx','Снимка.jpg','Отчет.xlsx'];
  const app=el('<div class="bw"><div class="bbar"><div class="url"></div></div><div class="edu">Учебна поща – писмата са примерни</div><div class="mail"><div class="side"></div><div class="lst"></div></div></div>');host.appendChild(app);
  $('.url',app).innerHTML='<b>uchebna-posta.example</b> · '+ME;
  const side=$('.side',app),lst=$('.lst',app);
  const BOX={in:'Входящи',sent:'Изпратени',spam:'Спам',trash:'Кошче'};
  function drawSide(){side.innerHTML='';const n=el('<button class="new">✎ Ново писмо</button>');n.onclick=()=>compose({});side.appendChild(n);
    for(const k in BOX){const c=st.msgs.filter(m=>m.box===k&&m.unread).length;const b=el(`<button class="${st.box===k&&!st.compose?'on':''}">${BOX[k]}${c?` (${c})`:''}</button>`);b.onclick=()=>{st.box=k;st.open=null;st.compose=null;draw()};side.appendChild(b)}}
  function draw(){drawSide();
    if(st.compose)return drawCompose();
    if(st.open){const m=st.msgs.find(x=>x.id===st.open);m.unread=false;drawSide();
      lst.innerHTML=`<div class="rd"><button class="fbtn sec" id="bk">← ${BOX[st.box]}</button><h3 style="margin-top:12px">${esc(m.subj)}</h3><div class="small">От: ${esc(m.from)}${m.to?'<br>До: '+esc(m.to):''} · ${m.date}</div>
       <div class="tools">${m.box==='in'||m.box==='spam'?'<button class="fbtn" data-a="rep">↩ Отговор</button><button class="fbtn" data-a="fwd">↪ Препрати</button>':''}${m.box==='in'?'<button class="fbtn sec" data-a="spam">⚠ Спам</button>':''}${m.box!=='trash'?'<button class="fbtn sec" data-a="del">🗑 Изтрий</button>':'<button class="fbtn sec" data-a="back">Върни във Входящи</button>'}</div>
       <div style="white-space:pre-wrap;line-height:1.5">${esc(m.body)}</div>${(m.att||[]).map(a=>`<span class="att">📎 ${esc(a)}</span>`).join('')}</div>`;
      $('#bk',lst).onclick=()=>{st.open=null;draw()};
      $$('[data-a]',lst).forEach(b=>b.onclick=()=>{const a=b.dataset.a;
        if(a==='rep')compose({to:m.from.replace(/.*<|>.*/g,''),subj:'RE: '+m.subj,body:'\n\n----- Писмо от '+m.from+' -----\n'+m.body,reply:m.id});
        if(a==='fwd')compose({to:'',subj:'FW: '+m.subj,body:'\n\n----- Препратено писмо -----\nОт: '+m.from+'\nТема: '+m.subj+'\n\n'+m.body,fwd:m.id,att:[...(m.att||[])]});
        if(a==='del'){m.box='trash';st.open=null;draw();toast('Писмото е преместено в Кошче.')}
        if(a==='spam'){m.box='spam';st.open=null;draw();toast('Писмото е отбелязано като спам.')}
        if(a==='back'){m.box='in';st.open=null;draw()}});
      return}
    const ms=st.msgs.filter(m=>m.box===st.box);
    lst.innerHTML=ms.length?'':'<div class="rd small">Няма писма.</div>';
    ms.forEach(m=>{const r=el(`<div class="it ${m.unread?'unr':''}"><span class="fr"><b>${esc(m.box==='sent'?'До: '+m.to:m.from.replace(/\s*<.*>/,''))}</b></span><span class="sb"><b>${esc(m.subj)}</b> – ${esc(m.body.slice(0,60))}</span><span class="small">${m.date}</span></div>`);r.onclick=()=>{st.open=m.id;draw()};lst.appendChild(r)});
  }
  function compose(o){st.compose={to:o.to||'',cc:'',subj:o.subj||'',body:o.body||'',att:o.att||[],reply:o.reply,fwd:o.fwd};st.open=null;draw()}
  function drawCompose(){const c=st.compose;
    lst.innerHTML=`<div class="rd"><h3>${c.reply?'Отговор':c.fwd?'Препращане':'Ново писмо'}</h3><form class="frm" novalidate>
     <div data-k="to"><label>До:</label><input type="email" name="to" value="${esc(c.to)}" placeholder="ime@example.com"></div>
     <div><label>Копие (Cc):</label><input type="email" name="cc" value="${esc(c.cc)}"></div>
     <div data-k="subj"><label>Тема:</label><input type="text" name="subj" value="${esc(c.subj)}"></div>
     <div><label>Текст:</label><textarea name="body" rows="7">${esc(c.body)}</textarea></div>
     <div><label>Прикачени файлове:</label><div id="atts">${c.att.map(a=>`<span class="att">📎 ${esc(a)}</span>`).join('')||'<span class="small">няма</span>'}</div>
       <select id="addatt" style="margin-top:6px"><option value="">📎 Прикачи файл…</option>${FILES.map(f=>`<option>${f}</option>`).join('')}</select></div>
     <div style="display:flex;gap:8px"><button class="fbtn">Изпрати</button><button type="button" class="fbtn sec" id="cx">Откажи</button></div></form></div>`;
    const f=$('form',lst);
    const save=()=>{c.to=f.to.value;c.cc=f.cc.value;c.subj=f.subj.value;c.body=f.body.value};
    $('#addatt',lst).onchange=e=>{save();if(e.target.value&&!c.att.includes(e.target.value))c.att.push(e.target.value);drawCompose()};
    $('#cx',lst).onclick=()=>{st.compose=null;draw()};
    f.onsubmit=e=>{e.preventDefault();save();const E={};
      if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(c.to.trim()))E.to='Въведете валиден адрес на получателя.';if(!c.subj.trim())E.subj='Писмо без тема изглежда непрофесионално – напишете тема.';
      $$('[data-k]',f).forEach(x=>{x.classList.toggle('bad',!!E[x.dataset.k]);const o=$('.err',x);if(o)o.remove();if(E[x.dataset.k])x.appendChild(el(`<div class="err">${E[x.dataset.k]}</div>`))});
      if(Object.keys(E).length)return;
      const m={id:Date.now(),box:'sent',from:ME,to:c.to.trim(),cc:c.cc,subj:c.subj,body:c.body,att:[...c.att],date:'сега',reply:c.reply,fwd:c.fwd};
      st.msgs.push(m);st.sent.push(m);st.compose=null;st.box='sent';draw();toast('Писмото е изпратено.')};
  }
  draw();return st;
}

/* --- Онлайн среща --- */
function meetSim(host){
  const st={joined:false,left:false,name:'',code:'',micAtJoin:null,chat:[],hand:false,shared:false,mic:true,cam:true};
  const app=el('<div class="meet"></div>');host.appendChild(app);
  const people=[['ПР','Преподавател','#8e24aa'],['АМ','Айше М.','#1e88e5'],['БИ','Борис И.','#43a047']];
  function pre(){app.innerHTML=`<div class="pre"><b style="font-size:17px">Учебни срещи – присъединяване</b><label class="small">Код на срещата</label><input id="mc" placeholder="напр. abc-defg-hij" data-latin><label class="small">Вашето име</label><input id="mn" placeholder="Име и фамилия"><div class="tg"><button id="tm">🎤 Микрофон: вкл.</button><button id="tc">📷 Камера: вкл.</button></div><button class="fbtn" id="jn">Присъедини се</button><div class="err" id="er" style="color:#c0392b;font-size:13px"></div></div>`;
    const upd=()=>{$('#tm',app).textContent='🎤 Микрофон: '+(st.mic?'вкл.':'изкл.');$('#tm',app).classList.toggle('off',!st.mic);$('#tc',app).textContent='📷 Камера: '+(st.cam?'вкл.':'изкл.');$('#tc',app).classList.toggle('off',!st.cam)};
    $('#tm',app).onclick=()=>{st.mic=!st.mic;upd()};$('#tc',app).onclick=()=>{st.cam=!st.cam;upd()};
    $('#jn',app).onclick=()=>{const c=$('#mc',app).value.trim().toLowerCase(),n=$('#mn',app).value.trim();if(c!=='aod-ikt-2026'){$('#er',app).textContent='Няма среща с такъв код. Проверете поканата.';return}if(n.split(/\s+/).length<2){$('#er',app).textContent='Въведете име и фамилия, за да ви познаят участниците.';return}
      st.code=c;st.name=n;st.joined=true;st.micAtJoin=st.mic;room()}}
  function room(){
    const me=st.name.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
    app.innerHTML=`<div class="tiles">${st.shared?`<div class="tile scr"><div style="font-size:15px">🖥 ${esc(st.name)} споделя екрана си</div><div class="small" style="color:#ccc">Всички виждат вашия екран</div></div>`:''}${[...people,[me,st.name+' (вие)','#f4511e']].map((p,i)=>`<div class="tile"><div class="av" style="background:${p[2]}">${p[0]}</div>${esc(p[1])}<span class="mi">${i===3?(st.mic?'🎤':'🔇'):(i===0?'🎤':'🔇')}</span>${i===3&&st.hand?'<span class="hand">✋</span>':''}</div>`).join('')}</div>
      <div class="ctl"><button data-a="mic" class="${st.mic?'':'off'}">${st.mic?'🎤 Микрофон':'🔇 Без звук'}</button><button data-a="cam" class="${st.cam?'':'off'}">📷 Камера</button><button data-a="share" class="${st.shared?'on':''}">🖥 ${st.shared?'Спри споделянето':'Сподели екрана'}</button><button data-a="hand" class="${st.hand?'on':''}">✋ Вдигни ръка</button><button data-a="chat">💬 Чат</button><button data-a="leave" class="leave">Напусни</button></div>`;
    $$('.ctl button',app).forEach(b=>b.onclick=()=>{const a=b.dataset.a;
      if(a==='mic')st.mic=!st.mic;if(a==='cam')st.cam=!st.cam;if(a==='share'){st.shared=!st.shared;if(st.shared)st.everShared=true}if(a==='hand'){st.hand=!st.hand;if(st.hand)st.everHand=true}
      if(a==='leave'){st.left=true;app.innerHTML='<div class="pre"><b>Напуснахте срещата.</b><button class="fbtn" id="rj">Влез отново</button></div>';$('#rj',app).onclick=room;return}
      if(a==='chat'){st.chatOpen=!st.chatOpen}room()});
    if(st.chatOpen){const c=el(`<div class="chat"><b>Чат на срещата</b><div class="ms">${['<div><b>Преподавател:</b> Добро утро! Пишете тук, ако нямате микрофон.</div>',...st.chat.map(m=>`<div><b>${esc(st.name)}:</b> ${esc(m)}</div>`)].join('')}</div><form><input placeholder="Съобщение до всички"><button class="fbtn">➤</button></form></div>`);app.appendChild(c);c.style.bottom=$('.ctl',app).offsetHeight+'px';
      $('form',c).onsubmit=e=>{e.preventDefault();const v=$('input',c).value.trim();if(v){st.chat.push(v);room()}}}
  }
  pre();return st;
}

/* --- Облак --- */
function cloudSim(host){
  const st={shares:{},link:false,folders:[]};
  const files=[{n:'График на курса.xlsx',t:'xlsx'},{n:'Учебен план.pdf',t:'pdf'},{n:'Снимки от курса',t:'dir'},{n:'Протокол_12.11.docx',t:'docx'}];
  const B=browser(host,'https://oblak.uchebna-posta.example/moite-failove');let sel=null;
  function draw(){
    B.go('https://oblak.uchebna-posta.example/moite-failove',`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px"><b style="font-size:17px;flex:1">Моите файлове</b><button class="fbtn sec" id="up">⬆ Качи</button><button class="fbtn" id="shb" ${sel==null?'disabled':''}>Сподели</button></div>
    <div class="cl">${files.map((f,i)=>`<div class="row ${sel===i?'sel':''}" data-i="${i}">${iconFor(f)}<span class="n">${esc(f.n)}</span><span class="sh">${st.shares[f.n]?'👥 Споделен':'Само вие'}</span></div>`).join('')}</div>`);
    $$('.row',B.page).forEach(r=>r.onclick=()=>{sel=+r.dataset.i;draw()});
    $('#up',B.page).onclick=()=>{if(!files.some(f=>f.n==='Заявление.docx')){files.push({n:'Заявление.docx',t:'docx'});st.uploaded=true;toast('„Заявление.docx“ е качен в облака.')}draw()};
    $('#shb',B.page).onclick=()=>share(files[sel]);
  }
  function share(f){
    const p=popup($('#shb',B.page),B.el,`<button class="x">×</button><h5>Споделяне на „${esc(f.n)}“</h5><label>Добавете хора (имейл):</label><input id="se" placeholder="ime@example.com" data-latin><label>Достъп:</label><select id="sp"><option value="view">Може да преглежда</option><option value="comment">Може да коментира</option><option value="edit">Може да редактира</option></select><div class="row"><button id="sok">Изпрати</button><button id="sl">🔗 Копирай връзката</button></div><div id="sm" class="small" style="margin-top:6px"></div>`);
    $('#sok',p).onclick=()=>{const e=$('#se',p).value.trim();if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(e)){$('#sm',p).textContent='Невалиден имейл.';return}(st.shares[f.n]=st.shares[f.n]||[]).push({email:e,perm:$('#sp',p).value});p.remove();draw();toast('Файлът е споделен с '+e)};
    $('#sl',p).onclick=()=>{st.link=f.n;$('#sm',p).textContent='Връзката е копирана. Всеки с нея ще може да преглежда файла.'};
  }
  draw();return st;
}

/* --- Онлайн пазаруване --- */
const SHOP=[{id:'paper',n:'Хартия А4, 500 листа',p:6.9},{id:'toner',n:'Тонер за принтер',p:34},{id:'fold',n:'Папки с ластик, 10 бр.',p:4.5},{id:'pens',n:'Химикалки, 20 бр.',p:3.2}];
function shopSim(host){
  const st={cart:{},order:null};
  const B=browser(host,'https://uchebno-magazinche.example');
  const tot=()=>SHOP.reduce((a,x)=>a+(st.cart[x.id]||0)*x.p,0),cnt=()=>Object.values(st.cart).reduce((a,b)=>a+b,0);
  function list(){B.back=null;B.go('https://uchebno-magazinche.example',`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:18px">Учебно магазинче – канцеларски материали</b><button class="fbtn" id="cart">🛒 Количка (${cnt()})</button></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px">${SHOP.map(x=>`<div style="border:1px solid #ddd;border-radius:10px;padding:10px"><b>${x.n}</b><div style="font-size:18px;margin:6px 0">${xfmtNum(x.p,'n2')} €</div><button class="fbtn" data-add="${x.id}">Добави в количката</button></div>`).join('')}</div>
    <p class="small" style="margin-top:12px">Търговец: Учебно магазинче ЕООД · ЕИК 000000000 · тел. 0300 0 00 00 · Право на отказ: 14 дни</p>`);
    $$('[data-add]',B.page).forEach(b=>b.onclick=()=>{st.cart[b.dataset.add]=(st.cart[b.dataset.add]||0)+1;toast('Добавено в количката.');list()});$('#cart',B.page).onclick=cart}
  function cart(){B.back=list;B.go('https://uchebno-magazinche.example/kolichka',`<h3 style="margin-top:0">Количка</h3>${cnt()?`<table class="small" style="font-size:15px;width:100%">${SHOP.filter(x=>st.cart[x.id]).map(x=>`<tr><td>${x.n}</td><td style="white-space:nowrap"><button class="fbtn sec" data-m="${x.id}">−</button> <b>${st.cart[x.id]}</b> <button class="fbtn sec" data-p="${x.id}">+</button></td><td style="text-align:right">${xfmtNum(st.cart[x.id]*x.p,'n2')} €</td></tr>`).join('')}</table><p style="font-size:17px">Общо: <b>${xfmtNum(tot(),'n2')} €</b></p><button class="fbtn" id="co">Към поръчката</button>`:'<p>Количката е празна.</p>'} <button class="fbtn sec" id="bk">← Продължи пазаруването</button>`);
    $$('[data-m]',B.page).forEach(b=>b.onclick=()=>{st.cart[b.dataset.m]--;if(!st.cart[b.dataset.m])delete st.cart[b.dataset.m];cart()});$$('[data-p]',B.page).forEach(b=>b.onclick=()=>{st.cart[b.dataset.p]++;cart()});$('#bk',B.page).onclick=list;const co=$('#co',B.page);if(co)co.onclick=checkout}
  function checkout(){B.back=cart;B.go('https://uchebno-magazinche.example/poruchka',`<form class="frm" novalidate><h4>Данни за доставка</h4>
    <div data-k="name"><label>Име и фамилия *</label><input type="text" name="name"></div><div data-k="phone"><label>Телефон *</label><input type="tel" name="phone"></div>
    <div data-k="del"><label>Доставка *</label><label class="opt"><input type="radio" name="del" value="office"> До офис на куриер</label><label class="opt"><input type="radio" name="del" value="addr"> До адрес</label></div>
    <div data-k="town"><label>Населено място *</label><input type="text" name="town"></div>
    <div data-k="pay"><label>Плащане *</label><label class="opt"><input type="radio" name="pay" value="cod"> Наложен платеж (плащате на куриера)</label><label class="opt"><input type="radio" name="pay" value="card"> С карта</label></div>
    <div data-k="terms"><label class="opt"><input type="checkbox" name="terms"> Приемам общите условия *</label></div>
    <div><button class="fbtn">Поръчай – ${xfmtNum(tot(),'n2')} €</button></div></form>`);
    const f=$('form',B.page);f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));d.terms=!!f.terms.checked;const E={};
      if(d.name.trim().split(/\s+/).length<2)E.name='Въведете име и фамилия.';if(!/^(\+359|0)\d{8,9}$/.test((d.phone||'').replace(/\s/g,'')))E.phone='Невалиден телефон.';if(!d.del)E.del='Изберете доставка.';if((d.town||'').trim().length<3)E.town='Въведете населено място.';if(!d.pay)E.pay='Изберете плащане.';if(!d.terms)E.terms='Трябва да приемете условията.';
      $$('[data-k]',f).forEach(x=>{x.classList.toggle('bad',!!E[x.dataset.k]);const o=$('.err',x);if(o)o.remove();if(E[x.dataset.k])x.appendChild(el(`<div class="err">${E[x.dataset.k]}</div>`))});
      if(Object.keys(E).length)return;st.order={...d,cart:{...st.cart},total:tot()};B.back=null;B.go('https://uchebno-magazinche.example/gotovo',`<div class="okbox"><b>Поръчката е приета.</b><br>Номер: <b>УМ-${Math.floor(10000+Math.random()*89999)}</b><br>Сума: ${xfmtNum(st.order.total,'n2')} €</div>`)}}
  list();return st;
}

addModule({id:'net',name:'Интернет и е-услуги',sub:'Търсене, формуляри, е-банкиране, имейл, срещи, облак',letter:'@',color:'#6a4fb3',
 intro:'Работа в интернет: търсене и проверка на източници, електронни услуги и плащания, имейл, онлайн срещи и облак.',
 lessons:[
 {id:'net1',title:'Търсене в интернет и проверка на източниците',plan:'А3 1.3.1 · Б2 1.2 · А3 4.2',
  theory:`<ul><li>Пишете <b>ключови думи</b>, не цели изречения: <i>община примерово работно време</i>.</li><li>Филтрите (<b>Новини</b>, <b>Последната година</b>) премахват старите резултати.</li><li><b>Реклама</b> най-горе не е официален източник – често е посредник срещу заплащане.</li><li>Официални източници: сайтът на самата институция (общини, министерства – .bg, .government.bg).</li><li>Проверете <b>датата</b>: форум от 2019 г. или новина от 2024 г. може вече да не е вярна.</li></ul>`,
  goal:`<p>Намерете <b>работното време</b> на Центъра за административно обслужване на <b>Община Примерово</b> (учебен пример). Отворете <b>официалния</b> източник и напишете работното време в полето „Отговор“.</p>`,
  phone:['Отворете Chrome и докоснете полето за търсене.','Напишете ключови думи и докоснете резултата от официалния сайт.','Под полето има бутони за филтри (Новини, Инструменти → Време).'],
  pc:['В адресната лента на Chrome напишете ключови думи и <kbd>Enter</kbd>.','Пропуснете резултатите с надпис „Реклама“/„Спонсорирано“.','Отворете официалния сайт и проверете датата на информацията.'],
  sim:h=>searchSim(h),
  check:s=>{const e=[];W(e,s.queries.length>0,'Още не сте търсили.');W(e,s.opened.includes('off'),'Не сте отворили официалния сайт на общината.');const a=(s.ans.value||'').replace(/\s/g,'').replace(/[–—]/g,'-').replace(/ч\.?/g,'');W(e,/8[:.]30-17[:.]?0?0?/.test(a),'В полето „Отговор“ напишете работното време от официалния сайт (напр. 8:30 – 17:00).');return e},
  after:'Забележете: форумът и новината даваха друго (остаряло) време, а рекламата водеше към платен посредник.'},
 {id:'net2',title:'Електронни формуляри и административни портали',plan:'А3 1.3.3 – Попълване на електронни формуляри, електронно подаване',
  theory:`<ul><li>Много услуги се заявяват онлайн – без опашки, 24 часа в денонощието.</li><li>Полетата със <b>*</b> са задължителни.</li><li>Порталът проверява данните: ЕГН – 10 цифри, имейл с <b>@</b>, телефон.</li><li>Документите се <b>прикачват</b> като файл (PDF или снимка).</li><li>След подаване се получава <b>входящ номер</b> – запишете го.</li><li>Много услуги изискват <b>електронен подпис</b> (КЕП) или ПИК.</li></ul>`,
  goal:`<p>Подайте заявлението с данните:</p><ul><li><b>Иван Петров Иванов</b>, ЕГН <b>8001011234</b> (учебно)</li><li>тел. <b>0888 123 456</b>, имейл <b>ivan.petrov@example.com</b></li><li>адрес: <b>с. Примерово, ул. „Липа“ 7</b></li><li>получаване <b>по имейл</b>, прикачен файл <b>лична_карта.pdf</b>, съгласие отметнато.</li></ul>`,
  phone:['Отворете портала в Chrome. Попълнете полетата едно по едно.','За прикачване докоснете „Избери файл“ → Файлове → изберете документа.','Натиснете „Подай“ и запишете входящия номер.'],
  pc:['Попълнете полетата; <kbd>Tab</kbd> минава към следващото.','„Прикачи файл“ → изберете файла от папката.','Натиснете „Подай“ и запишете (или снимайте) входящия номер.'],
  sim:h=>eformSim(h),
  check:s=>{if(!s.sent)return['Заявлението още не е подадено.'];const d=s.data,e=[];W(e,/иван петров иванов/i.test(d.name),'Името не е „Иван Петров Иванов“.');W(e,d.egn.trim()==='8001011234','ЕГН не е 8001011234.');W(e,d.phone.replace(/\s/g,'')==='0888123456','Телефонът не е 0888 123 456.');W(e,d.email.trim().toLowerCase()==='ivan.petrov@example.com','Имейлът не е ivan.petrov@example.com.');W(e,/Липа/i.test(d.addr)&&/7/.test(d.addr),'Адресът не е „с. Примерово, ул. „Липа“ 7“.');W(e,d.recv==='email','Изберете получаване по имейл.');W(e,d.file==='лична_карта.pdf','Прикачете „лична_карта.pdf“.');if(e.length)e.push('Натиснете „Отначало“ и подайте отново с верните данни.');return e}},
 {id:'net3',title:'Плащане по банков път (е-банкиране)',plan:'Б2 1.3 – Електронни услуги, е-банкиране · А3 1.3.3 – Онлайн плащания',
  theory:`<ul><li>За превод трябват: <b>име на получателя</b>, <b>IBAN</b>, <b>сума</b> и <b>основание</b>.</li><li>Българският IBAN е 22 знака и започва с <b>BG</b>.</li><li>Преди потвърждение проверете данните – грешен IBAN праща парите другаде.</li><li>Кодът от SMS се въвежда <b>само</b> в банката. Банката никога не иска код, ПИН или парола по телефона или по имейл.</li></ul>`,
  goal:`<p>Платете сметка за ток:</p><ul><li>получател: <b>ЕнергоПример АД</b></li><li>IBAN: <b>BG80 BNBG 9661 1020 3456 78</b></li><li>сума: <b>64,30 €</b></li><li>основание: <b>Ток ноември 2026</b></li></ul><p>Потвърдете с кода от SMS.</p>`,
  phone:['Отворете приложението на банката → <b>Плащания</b> → <b>Нов превод</b>.','Попълнете данните (IBAN може да се копира от сметката).','Проверете и потвърдете с код или пръстов отпечатък.'],
  pc:['Влезте в онлайн банкирането → <b>Преводи</b> → <b>Кредитен превод</b>.','Попълнете и натиснете „Продължи“.','Сравнете данните и въведете кода от SMS.'],
  sim:h=>bankSim(h),
  check:s=>{const d=s.done;if(!d)return['Преводът още не е потвърден.'];const e=[];W(e,/енергопример/i.test(d.to),'Получателят трябва да е „ЕнергоПример АД“.');W(e,d.ibanN==='BG80BNBG96611020345678','IBAN не съвпада.');W(e,near(d.sumN,64.3),'Сумата трябва да е 64,30 €.');W(e,/ток/i.test(d.why)&&/ноември/i.test(d.why),'Основанието трябва да е „Ток ноември 2026“.');if(e.length)e.push('Направете нов превод с верните данни (бутона „Отначало“).');return e}},
 {id:'net4',title:'Електронна поща',plan:'Б2 2.5 – Електронна поща · А2 1.3 – Професионален имейл · Б1 – Работа с електронна поща',
  theory:`<ul><li>Професионалният имейл има: ясна <b>тема</b>, обръщение, кратък текст, поздрав и подпис.</li><li><b>Отговор</b> – отговаряте на подателя; темата получава „RE:“.</li><li><b>Препращане</b> – изпращате писмото на друг човек; темата получава „FW:“.</li><li><b>Копие (Cc)</b> – за хора, които трябва да знаят, без да отговарят.</li><li>Писма, които искат пароли, ПИН или „спешно“ влизане през линк, са <b>измама (фишинг)</b> – маркирайте ги като спам.</li></ul>`,
  goal:`<ul><li><b>Отговорете</b> на писмото „Задание за утре“ и <b>прикачете</b> файла <b>Заявление.docx</b>.</li><li><b>Препратете</b> поканата от Елена на <b>maria.petrova@example.com</b>.</li><li>Писмото „СПЕШНО! Сметката ви е блокирана“ отбележете като <b>спам</b>.</li></ul>`,
  phone:['В Gmail/Outlook отворете писмото. Отдолу има <b>Отговор</b> и <b>Препращане</b>.','За прикачване докоснете 📎 → изберете файла.','Измама: ⋮ → <b>Съобщаване за спам</b>.'],
  pc:['Отворете писмото → <b>Отговор</b> (↩). Натиснете 📎 и изберете файла → <b>Изпрати</b>.','<b>Препращане</b> (↪) → напишете адреса → <b>Изпрати</b>.','Изберете измамното писмо → <b>Съобщаване за спам</b> (⚠).'],
  sim:h=>mailSim(h),
  check:s=>{const e=[];const rep=s.sent.find(m=>m.reply===1);W(e,rep,'Не сте отговорили на „Задание за утре“ (бутон „Отговор“).');if(rep)W(e,rep.att.includes('Заявление.docx'),'В отговора няма прикачен „Заявление.docx“.');
    const fw=s.sent.find(m=>m.fwd===3);W(e,fw,'Не сте препратили поканата (бутон „Препрати“).');if(fw)W(e,fw.to.toLowerCase()==='maria.petrova@example.com','Поканата трябва да отиде до maria.petrova@example.com.');
    W(e,s.msgs.find(m=>m.id===2).box==='spam','Измамното писмо не е отбелязано като спам.');return e}},
 {id:'net5',title:'Онлайн срещи и видеоразговори',plan:'Б2 1.4 – Софтуер за аудио- и видеоразговори · А2 1.3 – Онлайн срещи',
  theory:`<ul><li>Програми: Google Meet, Microsoft Teams, Zoom, Viber/WhatsApp (за кратки разговори).</li><li>Влиза се с <b>линк</b> или <b>код</b> от поканата.</li><li>Пишете истинското си име, за да ви познаят.</li><li>Влизайте с <b>изключен микрофон</b>; включвайте го, когато говорите.</li><li><b>Вдигни ръка</b> – когато искате думата. <b>Чат</b> – за кратки съобщения.</li><li><b>Сподели екрана</b> – показвате документ или презентация.</li></ul>`,
  goal:`<ul><li>Влезте в срещата с код <b>aod-ikt-2026</b>, с вашите име и фамилия и с <b>изключен микрофон</b>.</li><li>В чата напишете поздрав.</li><li>Вдигнете ръка, споделете екрана и накрая напуснете срещата.</li></ul>`,
  phone:['Отворете линка от поканата или приложението (Meet, Teams, Zoom) → <b>Присъединяване с код</b>.','Изключете микрофона преди „Присъедини се“.','Бутоните са долу; за чат и ръка – менюто ⋯.'],
  pc:['Отворете линка от поканата в Chrome.','Изключете микрофона, напишете името си → <b>Присъединяване</b>.','Долната лента: чат, вдигане на ръка, споделяне на екрана, червената слушалка за изход.'],
  sim:h=>meetSim(h),
  check:s=>{const e=[];if(!s.joined)return['Още не сте влезли в срещата.'];W(e,s.micAtJoin===false,'Влезте с изключен микрофон (изключете го преди „Присъедини се“). Натиснете „Отначало“.');W(e,s.chat.length>0,'Не сте писали в чата.');W(e,s.everHand,'Не сте вдигнали ръка.');W(e,s.everShared,'Не сте споделили екрана.');W(e,s.left,'Не сте напуснали срещата.');return e}},
 {id:'net6',title:'Облак: качване и споделяне на файлове',plan:'Б2 2.5 – Облачни технологии · А3 1.3.2 – Съхранение в облак',
  theory:`<ul><li><b>Облакът</b> (Google Drive, OneDrive) пази файловете в интернет – отваряте ги от телефона и компютъра.</li><li><b>Споделяне с човек</b>: въвеждате имейла му и избирате правата.</li><li><b>Може да преглежда</b> – само чете. <b>Може да редактира</b> – може да променя и трие.</li><li>Давайте най-малкото нужно право. Внимавайте с „всеки с връзката“ за лични данни.</li></ul>`,
  goal:`<ul><li><b>Качете</b> файла „Заявление.docx“ в облака.</li><li>Споделете <b>График на курса.xlsx</b> с <b>maria.petrova@example.com</b> само за <b>преглед</b>.</li><li>Споделете <b>Протокол_12.11.docx</b> с <b>elena.dimova@example.com</b> с право да <b>редактира</b>.</li></ul>`,
  phone:['Приложение Drive/OneDrive → <b>+</b> → <b>Качване</b>.','До файла ⋮ → <b>Споделяне</b> → имейл → изберете права → изпрати.'],
  pc:['Отворете drive.google.com или onedrive.com → <b>Нов</b> → <b>Качване на файл</b>.','Десен бутон върху файла → <b>Споделяне</b> → имейл и права → <b>Изпращане</b>.'],
  sim:h=>cloudSim(h),
  check:s=>{const e=[];W(e,s.uploaded,'Не сте качили „Заявление.docx“ (бутон „Качи“).');const a=(s.shares['График на курса.xlsx']||[]).find(x=>x.email.toLowerCase()==='maria.petrova@example.com');W(e,a&&a.perm==='view','„График на курса.xlsx“ не е споделен с maria.petrova@example.com само за преглед.');const b=(s.shares['Протокол_12.11.docx']||[]).find(x=>x.email.toLowerCase()==='elena.dimova@example.com');W(e,b&&b.perm==='edit','„Протокол_12.11.docx“ не е споделен с elena.dimova@example.com с право да редактира.');return e}},
 {id:'net7',title:'Онлайн пазаруване',plan:'Б2 1.3 – Онлайн пазаруване, електронни услуги',
  theory:`<ul><li>Изберете стоката → <b>Добави в количката</b> → <b>Количка</b> → <b>Към поръчката</b>.</li><li>В количката проверете бройките и сумата; с <b>+</b> и <b>−</b> ги променяте.</li><li><b>Наложен платеж</b> – плащате на куриера, когато получите пратката.</li><li>Сигурен магазин: адрес с <b>https</b>, име и ЕИК на фирмата, телефон, условия за връщане.</li><li>Имате право да откажете покупката в <b>14 дни</b>.</li></ul>`,
  goal:`<p>Поръчайте <b>2 пакета хартия А4</b> и <b>1 пакет папки</b> (нищо друго):</p><ul><li>име <b>Мария Петрова</b>, тел. <b>0888 123 456</b></li><li>доставка <b>до офис на куриер</b> в <b>Рудозем</b></li><li>плащане <b>наложен платеж</b>.</li></ul>`,
  pc:['Натиснете <b>Добави в количката</b> при стоката.','Отворете <b>🛒 Количка</b> и проверете бройките.','<b>Към поръчката</b> → попълнете → <b>Поръчай</b>.'],
  sim:h=>shopSim(h),
  check:s=>{const o=s.order;if(!o)return['Поръчката още не е направена.'];const e=[],c=o.cart;W(e,c.paper===2&&c.fold===1&&!c.toner&&!c.pens,'В поръчката трябва да има точно 2 пакета хартия и 1 пакет папки.');W(e,/мария петрова/i.test(o.name),'Името трябва да е Мария Петрова.');W(e,o.phone.replace(/\s/g,'')==='0888123456','Телефонът трябва да е 0888 123 456.');W(e,o.del==='office'&&/рудозем/i.test(o.town),'Доставката трябва да е до офис на куриер в Рудозем.');W(e,o.pay==='cod','Плащането трябва да е наложен платеж.');if(e.length)e.push('Натиснете „Отначало“ и поръчайте отново.');return e}},
 ]});
