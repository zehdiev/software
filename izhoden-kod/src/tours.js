/* ===== Туториали (урок стъпка по стъпка) за всеки урок =====
   Всяка стъпка: {text, target(api)→елемент или масив, done(api)→true, когато е изпълнена (ако липсва – щракване в целта),
   act(api) – само за автоматичните тестове: изпълнява стъпката. */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function tap(e){if(!e)return;const r=e.getBoundingClientRect(),o={bubbles:true,cancelable:true,composed:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,button:0,pointerId:1,pointerType:'mouse',isPrimary:true};
  e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new MouseEvent('mousedown',o));e.dispatchEvent(new PointerEvent('pointerup',o));e.dispatchEvent(new MouseEvent('mouseup',o));e.dispatchEvent(new MouseEvent('click',o))}
function setVal(e,v){if(!e)return;e.focus();if(e.isContentEditable){const r=document.createRange();r.selectNodeContents(e);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('insertText',false,v)}else{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}
function selText(root,a,b,collapse){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n,s=null,e=null;while(n=w.nextNode()){if(!s&&n.nodeValue.includes(a))s=[n,n.nodeValue.indexOf(a)];if(s&&!e){const from=n===s[0]?s[1]:0,i=n.nodeValue.indexOf(b,from);if(i>=0)e=[n,i+b.length]}}if(!s)return;root.focus&&root.focus();const r=document.createRange();r.setStart(...s);if(collapse)r.collapse(true);else r.setEnd(...(e||s));const g=getSelection();g.removeAllRanges();g.addRange(r)}
const tg=x=>typeof x==='string'?()=>$(x):x;
const C=(text,target,done,o)=>Object.assign({text,target:tg(target),done},o||{});
const byTx=(sel,t)=>()=>$$(sel).find(b=>b.textContent.trim()===t);
const TAB=(name,text)=>C(text||`Горе натиснете раздела <b>${name}</b>.`,byTx('.rtabs button',name),()=>{const b=byTx('.rtabs button',name)();return !!b&&b.classList.contains('on')});
const TOOL=(id,text,done)=>C(text,`.tbar [data-tool="${id}"]`,done);
const POPB=(k,text,done)=>C(text,()=>$$('.pop button').find(b=>[b.dataset.k,b.dataset.s,b.dataset.n,b.dataset.f].includes(k)||b.textContent.trim()===k),done);
const TYPE=(text,target,done,val)=>C(text,target,done,{act:s=>setVal(tg(target)(s),typeof val==='function'?val(s):val)});
const SELV=(text,target,val)=>C(text,target,()=>{const e=tg(target)();return !!e&&(e.value===val||(e.selectedOptions&&e.selectedOptions[0]&&e.selectedOptions[0].text===val))},{act:()=>{const e=tg(target)();const o=[...e.options].find(o=>o.value===val||o.text===val);e.value=o.value;e.dispatchEvent(new Event('change',{bubbles:true}))}});
const anchorIn=e=>{const s=getSelection();return !!e&&s.rangeCount>0&&e.contains(s.anchorNode)};
// --- Word ---
const WB=t=>()=>{const ed=$('.wed');return ed&&[...ed.querySelectorAll('div,li,td')].filter(d=>d.textContent.includes(t)).pop()};
const WSEL=(text,a,b)=>C(text,()=>{const ed=$('.wed');if(!ed)return null;const x=[...ed.children].filter(d=>{const i=ed.textContent.indexOf(a),j=ed.textContent.indexOf(b);return d.textContent.includes(a)||d.textContent.includes(b)||(i>=0&&j>i&&ed.textContent.indexOf(d.textContent)>i&&ed.textContent.indexOf(d.textContent)<j&&d.textContent.trim())});return x.length?x:null},()=>{const t=getSelection().toString();return t.includes(a)&&t.includes(b)},{act:()=>selText($('.wed'),a,b)});
const WCARET=(text,t,at)=>C(text,WB(t),()=>anchorIn(WB(t)()),{act:()=>{const ed=$('.wed');if(at==null){const b=WB(t)();const r=document.createRange();r.selectNodeContents(b);r.collapse(false);ed.focus();const g=getSelection();g.removeAllRanges();g.addRange(r)}else selText(ed,at,at,true)}});
const isAlign=(t,a)=>()=>{const ed=$('.wed');return !!ed&&wAll(ed,t,x=>alignOf(x)===a)};
// --- Windows ---
const XW=s=>s.wins.find(w=>w.app==='explorer'&&!w.min);
const XROW=n=>()=>$$('.wwin:not(.min) .row').find(r=>{const x=$('.nm',r);return x&&x.textContent===n});
const XCMD=c=>`.wwin:not(.min) .cmd [data-c="${c}"]`;
const XNAV=r=>()=>$$('.wwin:not(.min) .navp button').find(b=>b.textContent.trim()===r);
const XPATH=p=>s=>{const w=XW(s);return !!w&&w.path.join('/')===p};
const XSEL=n=>s=>{const w=XW(s);return !!w&&w.sel.length===1&&w.sel[0].endsWith('/'+n)};
const XDBL=(text,n,done)=>C(text,XROW(n),done,{act:async()=>{tap(XROW(n)());await sleep(60);tap(XROW(n)())}});
const XCLICK=(text,n)=>C(text,XROW(n),XSEL(n));
const START=t=>C(t||'Натиснете бутона <b>„Старт“</b> долу – четирите сини квадратчета.','.taskbar .tb',()=>!!$('.startm'));
// --- Excel ---
const XL=r=>{const p=xparse(r);return ()=>$(`.xg td[data-r="${p.r}"][data-c="${p.c}"]`)};
const CELL=(ref,text)=>C(text||`Щракнете клетката <b>${ref}</b>.`,XL(ref),s=>{const p=xparse(ref);return s.act&&false||(current.api.sel.r1===p.r&&current.api.sel.c1===p.c&&current.api.sel.r2===p.r&&current.api.sel.c2===p.c)});
const norm=v=>String(v).toUpperCase().replace(/\s/g,'');
const FX=(text,v)=>C(text,'.xfx .fx',()=>{const f=$('.xfx .fx');return !!f&&norm(f.value)===norm(v)},{act:()=>setVal($('.xfx .fx'),v)});
const OKB=(ref,v,text)=>C(text||'Натиснете <b>✓</b> вляво от лентата (или клавиша <b>Enter</b>), за да запишете.','.xfx .ok',s=>norm(s.raw(ref))===norm(v),{act:()=>{const f=$('.xfx .fx');f.focus();f.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}});
const RANGE=(a,b,text)=>C(text||`⟦Натиснете върху <b>${a}</b>, задръжте левия бутон и плъзнете до <b>${b}</b>.¦Щракнете <b>${a}</b>, после задръжте клавиша <b>Shift</b> и щракнете <b>${b}</b>.⟧ Така се маркира област.`,()=>{const A=xparse(a),B=xparse(b),o=[];for(let r=A.r;r<=B.r;r++)for(let c=A.c;c<=B.c;c++){const e=XL(XC[c-1]+r)();if(e)o.push(e)}return o},()=>{const s=current.api.sel,A=xparse(a),B=xparse(b);return Math.min(s.r1,s.r2)===A.r&&Math.max(s.r1,s.r2)===B.r&&Math.min(s.c1,s.c2)===A.c&&Math.max(s.c1,s.c2)===B.c},{act:()=>{const nb=$('.xfx .nb');nb.value=a+':'+b;nb.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}});
// --- PowerPoint ---
const THUMB=(i,text)=>C(text,()=>$$('.pthumbs .th')[i],s=>s.cur===i);
const PF=(cls,text,f)=>C(text,'.stage '+cls,s=>document.activeElement===$('.stage '+cls)||s.sel===f,{act:()=>{const e=$('.stage '+cls);e.focus()}});
const PTYPE=(cls,f,text,v)=>TYPE(text,'.stage '+cls,s=>pTxt(s.slides[s.cur][f]).includes(v),v);
const QUIZ=[C('Прочетете въпроса. Щракнете <b>кръгчето</b> пред отговора, който смятате за верен.',()=>$('.qz .q'),s=>s.ans[0]!=null,{act:()=>tap($('.qz .q input'))}),
            C('Така се отговаря на всеки въпрос. Когато отговорите на всички, натиснете <b>Провери</b> (вляво). Сега натиснете <b>Напред</b>.',()=>null,null,{next:true})];

const TOURS={
 base2:[
  C('Щракнете в бялото поле. Ще се появи мигаща черта – <b>курсор</b>. Там ще се появяват буквите.','.kb textarea',s=>document.activeElement===s.ta,{act:s=>s.ta.focus()}),
  TYPE('Напишете с клавиатурата думата <b>мама</b>.','.kb textarea',s=>/мама/.test(s.ta.value),'мама'),
  TYPE('Натиснете <b>Интервал</b> – дългия клавиш най-долу. После напишете <b>Мария</b> с главно М: задръжте <b>Shift</b> и натиснете <b>М</b>.','.kb textarea',s=>/мама Мария/.test(s.ta.value),'мама Мария'),
  TYPE('Натиснете <b>Enter</b> – курсорът минава на нов ред.','.kb textarea',s=>/\n/.test(s.ta.value),'мама Мария\n'),
  TYPE('Напишете <b>грешкаа</b> – нарочно с две <b>а</b> накрая.','.kb textarea',s=>s.extra,'мама Мария\nгрешкаа'),
  TYPE('Изтрийте последното <b>а</b> с клавиша <b>Backspace</b> ⌫ (горе вдясно). Той изтрива буквата преди курсора.','.kb textarea',s=>s.extra&&/грешка$/.test(s.ta.value),'мама Мария\nгрешка'),
 ],
 base3:[
  C('⟦Поставете стрелката на мишката върху текста и завъртете <b>колелцето</b> към себе си.¦Поставете стрелката върху текста. Сложете <b>два пръста</b> на тъчпада и ги плъзнете нагоре или надолу.⟧ Страницата ще слезе надолу.',s=>s.box,s=>s.maxTop>150,{noScroll:true,act:s=>{s.box.scrollTop=400;s.box.dispatchEvent(new Event('scroll'))}}),
  C('Продължете надолу до края. Там натиснете бутона <b>Намерих края!</b>',s=>{const b=$('#sfin',s.box),r=b.getBoundingClientRect(),q=s.box.getBoundingClientRect();return r.bottom<=q.bottom&&r.top>=q.top?b:s.box},s=>s.found,{noScroll:true,act:s=>{s.box.scrollTop=99999;s.box.dispatchEvent(new Event('scroll'));tap($('#sfin',s.box))}}),
  C('Сега се върнете най-горе – ⟦завъртете колелцето <b>от себе си</b>¦плъзнете двата пръста <b>в обратната посока</b>⟧.',s=>s.box,s=>s.backTop,{noScroll:true,act:s=>{s.box.scrollTop=0;s.box.dispatchEvent(new Event('scroll'))}}),
 ],
 win1:[
  C('Това е <b>работният плот</b> на Windows – основният екран. Долу е <b>лентата на задачите</b>. Натиснете бутона <b>„Старт“</b> – четирите сини квадратчета.','.taskbar .tb',()=>!!$('.startm')),
  C('Отвори се менюто <b>„Старт“</b>. Тук са програмите. Натиснете <b>Word</b>.','.startm [data-app=word]',s=>s.launched.word),
  C('Word се отвори в <b>прозорец</b>. Горе вдясно има три бутона. С <b>✕</b> прозорецът се затваря. Натиснете <b>✕</b>.','.wwin .wb.cl',s=>s.flags.closed&&s.flags.closed.word),
  START('Програма може и да се <b>търси</b>. Отворете пак <b>„Старт“</b>.'),
  TYPE('Горе има поле за търсене. С клавиатурата напишете: <b>excel</b>','.startm input',()=>{const i=$('.startm input');return !!i&&/excel/i.test(i.value)},'excel'),
  C('Намери се <b>Excel</b>. Натиснете го.','.startm [data-app=excel]',s=>s.launched.excel),
 ],
 win2:[
  C('Това е прозорецът на Word. Горе вдясно натиснете <b>—</b>. Прозорецът ще се скрие (<b>минимизиране</b>).','.wwin:not(.min) [data-a=min]',s=>s.flags.minimized),
  C('Прозорецът е скрит в <b>лентата на задачите</b> долу. Натиснете иконата на <b>Word</b>, за да го върнете.','.taskbar .tb[title=Word]',s=>s.flags.restored),
  C('Натиснете <b>☐</b> – прозорецът ще стане на <b>цял екран</b> (максимизиране).','.wwin:not(.min) [data-a=max]',s=>s.flags.maximized),
  C('Натиснете <b>✕</b> – програмата ще се затвори.','.wwin:not(.min) [data-a=close]',s=>s.flags.closed&&s.flags.closed.word),
 ],
 win3:[
  C('Долу натиснете жълтата папка – това е <b>File Explorer</b>. С него се разглеждат папките и файловете.','.taskbar .tb[title="File Explorer"]',s=>!!XW(s)),
  C('Вляво са основните папки. Натиснете <b>Документи</b>.',XNAV('Документи'),XPATH('Документи')),
  XDBL('⟦Щракнете <b>два пъти бързо</b>¦Почукайте <b>два пъти бързо</b> по тъчпада⟧ върху папката <b>Курс АОД</b>, за да я отворите.','Курс АОД',XPATH('Документи/Курс АОД')),
  C('Горе в <b>адресната лента</b> се вижда къде сте: <i>Документи › Курс АОД</i>. Натиснете стрелката <b>↑</b>, за да се върнете една папка нагоре.','.wwin:not(.min) .nav[data-n=up]',XPATH('Документи')),
 ],
 win4:[
  C('Сега сте в папка <b>Документи</b>. Горе натиснете <b>Нов</b>.',XCMD('new'),()=>!!$('.pop')),
  POPB('dir','Изберете <b>Папка</b>.',()=>!!$('.ren')),
  C('Появи се нова папка и името ѝ е маркирано. Напишете <b>Моята папка</b> и натиснете <b>Enter</b>.','.ren',s=>has(s,['Документи','Моята папка']),{act:()=>{const i=$('.ren');i.value='Моята папка';i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}}),
 ],
 win5:[
  XCLICK('Щракнете <b>веднъж</b> върху файла <b>Протокол.docx</b>, за да го изберете. Той ще се оцвети в синьо.','Протокол.docx'),
  C('Горе натиснете <b>Преименувай</b>.',XCMD('ren'),()=>!!$('.ren')),
  C('Старото име е маркирано (без <b>.docx</b>). Напишете <b>Протокол_12.11</b> и натиснете <b>Enter</b>.','.ren',s=>has(s,['Документи','Протокол_12.11.docx']),{act:()=>{const i=$('.ren');i.value='Протокол_12.11';i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}}),
 ],
 win6:[
  C('Сложете <b>отметка</b> в квадратчето пред <b>Заявление_1.docx</b>.',()=>{const r=XROW('Заявление_1.docx')();return r&&$('input',r)},XSEL('Заявление_1.docx'),{act:()=>tap($('input',XROW('Заявление_1.docx')()))}),
  C('Натиснете <b>Изрежи</b>. Файлът ще се премести там, където го поставите.',XCMD('cut')),
  C('Вляво натиснете <b>Документи</b>.',XNAV('Документи'),XPATH('Документи')),
  XDBL('Отворете папката <b>Заявления</b> – ⟦щракнете два пъти бързо¦почукайте два пъти бързо по тъчпада⟧.','Заявления',XPATH('Документи/Заявления')),
  C('Натиснете <b>Постави</b>. Файлът е вече тук.',XCMD('paste'),s=>has(s,['Документи','Заявления','Заявление_1.docx'])),
 ],
 win7:[
  XCLICK('Щракнете веднъж върху <b>стар_списък.docx</b>.','стар_списък.docx'),
  C('Натиснете <b>Изтрий</b>. Файлът отива в Кошчето.',XCMD('del'),s=>!has(s,['Документи','стар_списък.docx'])),
  C('Вляво натиснете <b>Кошче</b>.',XNAV('Кошче'),XPATH('Кошче')),
  XCLICK('Тук са изтритите файлове. Щракнете върху <b>Важен_договор.pdf</b>.','Важен_договор.pdf'),
  C('Натиснете <b>Възстанови</b> – файлът се връща на старото място.',XCMD('restore'),s=>has(s,['Документи','Важен_договор.pdf'])),
 ],
 win8:[
  XCLICK('Щракнете веднъж върху папката <b>Снимки от курса</b>.','Снимки от курса'),
  C('Натиснете <b>Компресирай в ZIP</b>. Ще се появи архив с цип.',XCMD('zip'),s=>has(s,['Документи','Снимки от курса.zip'])),
  C('Архивът е избран. Натиснете <b>Копирай</b>.',XCMD('copy')),
  C('Вляво натиснете <b>OneDrive</b> – това е облакът.',XNAV('OneDrive'),XPATH('OneDrive')),
  C('Натиснете <b>Постави</b>.',XCMD('paste'),s=>has(s,['OneDrive','Снимки от курса.zip'])),
 ],
 win9:[
  C('Горе вдясно щракнете в полето <b>Търсене</b>.','.wwin:not(.min) .search',()=>document.activeElement===$('.wwin:not(.min) .search'),{act:()=>$('.wwin:not(.min) .search').focus()}),
  TYPE('Напишете <b>протокол</b>. Резултатите се показват веднага.','.wwin:not(.min) .search',s=>s.flags.searched&&/протокол/i.test(($('.wwin:not(.min) .search')||{}).value||''),'протокол'),
  XDBL('Отворете <b>Протокол_12.11.docx</b> – ⟦щракнете два пъти бързо¦почукайте два пъти бързо по тъчпада⟧.','Протокол_12.11.docx',s=>s.opened.some(p=>p.endsWith('Протокол_12.11.docx'))),
 ],
 win10:[
  START(),
  C('Долу вдясно в менюто натиснете <b>⏻</b> – бутона за захранване.','.startm .pwr',()=>!!$('.pmenu')),
  C('Изберете <b>Рестартиране</b>. Компютърът ще се изключи и веднага ще се включи отново.','.pmenu [data-p=restart]',s=>(s.powerLog||[]).includes('restart')),
 ],
 word12:[
  C('Това е празна страница. Щракнете в нея – ще се появи мигаща черта (<b>курсор</b>).','.wed',s=>anchorIn(s.ed),{act:s=>{s.ed.focus();const r=document.createRange();r.selectNodeContents(s.ed);r.collapse(false);getSelection().removeAllRanges();getSelection().addRange(r)}}),
  TYPE('Напишете <b>Здравейте,</b> – с главно З (задръжте <b>Shift</b>) и запетая накрая.','.wed',s=>wText(s.ed).includes('Здравейте,'),'Здравейте,'),
  C('Натиснете <b>Enter</b> – ще минете на нов ред. Напишете <b>Как сте?</b>','.wed',s=>/Здравейте,\s*\n\s*Как сте\?/.test(wText(s.ed)),{act:s=>{s.ed.focus();document.execCommand('insertParagraph');document.execCommand('insertText',false,'Как сте?')}}),
  TOOL('para','Натиснете <b>¶</b> – ще видите скритите знаци: <b>¶</b> е там, където сте натиснали Enter.',s=>s.para),
 ],
 word1:[
  C('Това е документ в Word. Преди да промените дума, трябва да я <b>маркирате</b>. ⟦Щракнете <b>два пъти бързо</b>¦Почукайте <b>два пъти бързо</b> по тъчпада⟧ върху думата <b>ЗАЯВЛЕНИЕ</b>.',WB('ЗАЯВЛЕНИЕ'),()=>/ЗАЯВЛЕНИЕ/.test(getSelection().toString()),{act:()=>selText($('.wed'),'ЗАЯВЛЕНИЕ','ЗАЯВЛЕНИЕ')}),
  TOOL('b','Думата е <b>маркирана</b> – оцветена е в синьо. Горе е лентата с бутони. Натиснете <b>B</b> – буквите ще станат удебелени.',s=>wAll(s.ed,'ЗАЯВЛЕНИЕ',isBold)),
  TOOL('size','Сега ще увеличим буквите. Натиснете <b>Размер</b>.',s=>!!$('.pop')),
  POPB('16','Това са размерите. По-голямо число – по-големи букви. Изберете <b>16</b>.',s=>wAll(s.ed,'ЗАЯВЛЕНИЕ',x=>Math.round(ptOf(x))===16)),
 ],
 word2:[
  WCARET('Щракнете някъде в думата <b>ДОКЛАД</b>. Подравняването важи за целия ред.','ДОКЛАД'),
  TOOL('center','Натиснете бутона <b>Центриране</b> (третият с чертите – чертите са в средата).',isAlign('ДОКЛАД','center')),
  WSEL('Маркирайте двата реда <b>До Кмета</b> и <b>на община Рудозем</b>: ⟦натиснете преди „До“, задръжте левия бутон и плъзнете до след „Рудозем“¦щракнете преди „До“, после задръжте клавиша <b>Shift</b> и щракнете след „Рудозем“⟧.','До Кмета','Рудозем'),
  TOOL('right','Натиснете <b>Подравняване вдясно</b>.',isAlign('До Кмета','right')),
 ],
 word3:[
  WSEL('Маркирайте трите реда от <b>Копие от лична карта</b> до <b>Медицинско свидетелство</b>: ⟦натиснете в началото на първия ред, задръжте левия бутон и плъзнете до в края на третия ред¦щракнете в началото на първия ред, после задръжте клавиша <b>Shift</b> и щракнете в края на третия ред⟧.','Копие','свидетелство'),
  TOOL('ul','Натиснете <b>Водещи символи</b> (бутона с точките). Всеки ред ще получи точка.',s=>$$('ul li',s.ed).length>=3),
 ],
 word4:[
  WCARET('Щракнете точно <b>пред числото 15</b> в първия ред.','Заповед 15','15'),
  TAB('Вмъкване'),
  TOOL('symbol','Натиснете <b>Символ</b>.',()=>!!$('.pop')),
  POPB('№','Изберете знака <b>№</b>.',s=>wText(s.ed).includes('№')),
  TAB('Оформление'),
  TOOL('cols','Натиснете <b>Колони</b>.',()=>!!$('.pop')),
  POPB('2','Изберете <b>Две</b>. Текстът ще се подреди в две колони, като във вестник.',s=>s.cols===2),
 ],
 word5:[
  TOOL('find','Натиснете <b>Замести</b> (лупата). Ще се отвори малък прозорец.',()=>!!$('#ff')),
  TYPE('В полето <b>Търси</b> напишете <b>2025</b>.','#ff',()=>($('#ff')||{}).value==='2025','2025'),
  TYPE('В полето <b>Замести с</b> напишете <b>2026</b>.','#fr',()=>($('#fr')||{}).value==='2026','2026'),
  C('Натиснете <b>Замести всички</b>. Word сменя навсякъде наведнъж.','#fa',s=>!wText(s.ed).includes('2025')),
 ],
 word6:[
  TAB('Вмъкване'),
  TOOL('hdr','Натиснете <b>Горен колонтитул</b>. Курсорът ще отиде най-горе на страницата.',s=>document.activeElement===s.hdr),
  TYPE('Напишете <b>Курс АОД</b>. Този текст ще се вижда на всяка страница.','.hdr',s=>/Курс АОД/.test(s.hdr.innerText),'Курс АОД'),
  TOOL('pnum','Натиснете <b>Номер на страница</b> – номерът отива в долния колонтитул.',s=>s.pnum),
 ],
 word7:[
  C('Щракнете в най-горния празен ред на визитката.',()=>{const ed=$('.wed');return ed&&ed.firstElementChild},()=>{const ed=$('.wed');return anchorIn(ed&&ed.firstElementChild)},{act:()=>{const ed=$('.wed'),r=document.createRange();r.selectNodeContents(ed.firstElementChild);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r)}}),
  TAB('Вмъкване'),
  TOOL('pic','Натиснете <b>Картини</b>.',()=>!!$('.pop')),
  POPB('Лого','Изберете картината <b>Лого</b>.',s=>$$('img',s.ed).some(i=>i.alt==='Лого')),
 ],
 word8:[
  C('Щракнете в празния ред под заглавието.',()=>{const ed=$('.wed');return ed&&ed.lastElementChild},()=>{const ed=$('.wed');return anchorIn(ed&&ed.lastElementChild)},{act:()=>{const ed=$('.wed'),r=document.createRange();r.selectNodeContents(ed.lastElementChild);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r)}}),
  TAB('Вмъкване'),
  TOOL('table','Натиснете <b>Таблица</b>.',()=>!!$('#ti')),
  C('Тук избирате колко колони и редове. Оставете 3 и 3 и натиснете <b>Вмъкни</b>.','#ti',s=>!!$('table',s.ed)),
  C('Щракнете в първата клетка горе вляво.',()=>$('.wed td'),()=>anchorIn($('.wed td')),{act:()=>{const td=$('.wed td'),r=document.createRange();r.selectNodeContents(td);r.collapse(true);$('.wed').focus();getSelection().removeAllRanges();getSelection().addRange(r)}}),
  TYPE('Напишете <b>№</b>. (Ако го няма на клавиатурата – Вмъкване → Символ.) С клавиша <b>Tab</b> се минава в следващата клетка.','.wed td',()=>($('.wed td')||{}).textContent==='№','№'),
 ],
 word9:[
  WSEL('Маркирайте полето <b>[Име, презиме, фамилия]</b> заедно със скобите: ⟦натиснете преди „[“, задръжте левия бутон и плъзнете до след „]“¦щракнете преди „[“, после задръжте клавиша <b>Shift</b> и щракнете след „]“⟧.','[Име, презиме','фамилия]'),
  C('Сега напишете <b>Елена Димова Стоянова</b>. Маркираният текст ще се замени с новия.',WB('е курсист'),s=>wText(s.ed).includes('Елена Димова Стоянова'),{act:()=>document.execCommand('insertText',false,'Елена Димова Стоянова')}),
 ],
 word10:[
  TAB('Пощенски списъци','Горе натиснете раздела <b>Пощенски списъци</b>. Там са инструментите за сливане.'),
  WCARET('Щракнете в края на реда <b>Уважаем(а)</b>.','Уважаем(а)'),
  TOOL('field','Натиснете <b>Вмъкни поле</b>.',()=>!!$('.pop')),
  POPB('Име','Изберете полето <b>Име</b>. На това място ще се появява името от списъка.',s=>$$('.wf',s.ed).some(f=>f.dataset.f==='Име')),
  TOOL('prev','Натиснете <b>Преглед на резултатите</b> – вижте как изглежда писмото с истинско име.',s=>s.preview),
  TOOL('fin','Натиснете <b>Завърши и слей</b>. Ще се направи по едно писмо за всеки човек.',s=>s.merged),
 ],
 word11:[
  TYPE('Щракнете в полето <b>Адрес за доставка</b> и напишете <b>Община Рудозем</b>. За нов ред – <b>Enter</b>.','#to',()=>/Община Рудозем/i.test(($('#to')||{}).value||''),'Община Рудозем'),
  C('Вижте – текстът се появи на плика долу вдясно. Натиснете <b>Добави към документа</b>.','#add',s=>s.added),
 ],
 word13:[
  TAB('Файл','Горе вляво натиснете <b>Файл</b>.'),
  TOOL('saveas','Натиснете <b>Запиши като</b>.',()=>!!$('.sdlg')),
  C('Вляво изберете папката <b>Работен плот</b>.','.sdlg [data-f="Работен плот"]',()=>{const b=$('.sdlg [data-f="Работен плот"]');return !!b&&b.classList.contains('on')}),
  TYPE('В полето <b>Име на файла</b> изтрийте старото име и напишете <b>Моят документ</b>.','#sn',()=>(($('#sn')||{}).value||'').trim()==='Моят документ','Моят документ'),
  C('Натиснете <b>Запиши</b>.','#sok',s=>(s.saves||[]).length>0),
 ],
 word14:[
  TAB('Файл','Горе вляво натиснете <b>Файл</b>.'),
  TOOL('print','Натиснете <b>Печат</b>.',()=>!!$('.sdlg')),
  TYPE('В полето <b>Копия</b> напишете <b>2</b>.','#pcp',()=>($('#pcp')||{}).value==='2','2'),
  C('Натиснете <b>Печат</b>.','#pok',s=>!!s.printed),
 ],
 excel1:[
  CELL('A5','Таблицата е от клетки. Колоните са с букви (A, B, C), редовете – с числа. Щракнете клетката <b>A5</b> – колона A, ред 5.'),
  FX('Напишете <b>Тетрадка</b>. Текстът се появява и в лентата <b>fx</b> горе.','Тетрадка'),
  OKB('A5','Тетрадка'),
  CELL('B5'),FX('Напишете <b>30</b>.','30'),OKB('B5','30'),
 ],
 excel2:[
  RANGE('A1','D1'),
  TOOL('b','Натиснете <b>B</b> – заглавията ще станат удебелени.',s=>['A1','B1','C1','D1'].every(r=>s.cell(r).b)),
  RANGE('C2','C5','Маркирайте цените: от <b>C2</b> до <b>C5</b>.'),
  TOOL('fmt','Натиснете <b>Формат</b>.',()=>!!$('.pop')),
  POPB('eur','Изберете <b>Валута (€)</b>.',s=>['C2','C3','C4','C5'].every(r=>s.cell(r).f==='eur')),
 ],
 excel3:[
  CELL('D2'),
  FX('Напишете формулата <b>=B2*C2</b>. Всяка формула започва със знака <b>=</b>. Знакът <b>*</b> е умножение.','=B2*C2'),
  OKB('D2','=B2*C2'),
  RANGE('D2','D5','Маркирайте от <b>D2</b> до <b>D5</b>.'),
  TOOL('fill','Натиснете <b>Попълни</b>. Формулата се копира надолу и сама сменя редовете.',s=>norm(s.raw('D5'))==='=B5*C5'),
 ],
 excel4:[
  CELL('B8','Щракнете клетката <b>B8</b> – до „Общо“.'),
  TOOL('sum','Натиснете <b>Σ АвтоСума</b>. Excel сам събира числата над клетката.',s=>/SUM/i.test(s.raw('B8'))),
  CELL('B9','Щракнете <b>B9</b> – до „Средно“.'),
  FX('Напишете <b>=AVERAGE(B2:B7)</b>. B2:B7 означава „от B2 до B7“.','=AVERAGE(B2:B7)'),
  OKB('B9','=AVERAGE(B2:B7)'),
 ],
 excel5:[
  CELL('C2'),
  FX('Напишете <b>=B2*$F$1</b>. Знакът <b>$</b> „заковава“ клетката F1 – тя няма да се мести при копиране.','=B2*$F$1'),
  OKB('C2','=B2*$F$1'),
  RANGE('C2','C5','Маркирайте от <b>C2</b> до <b>C5</b>.'),
  TOOL('fill','Натиснете <b>Попълни</b>. Вижте: B се сменя, а $F$1 остава.',s=>norm(s.raw('C5'))==='=B5*$F$1'),
 ],
 excel6:[
  CELL('A3','Щракнете някоя клетка в колона <b>Име</b>, например <b>A3</b>.'),
  TAB('Данни'),
  TOOL('az','Натиснете <b>А→Я</b>. Редовете ще се подредят по азбука.',s=>!!s.sorted),
  TOOL('filter','Натиснете <b>Филтър</b>. В заглавията ще се появят малки бутони ▾.',s=>!!s.filter),
  C('Натиснете бутона <b>▾</b> до „Населено място“.','.fb[data-fc="2"]',()=>!!$('#fok')),
  C('Махнете отметката <b>(Избери всички)</b>.',()=>{const a=$('.pop #all');return a&&a.closest('label')},()=>{const a=$('.pop #all');return !!a&&!a.checked},{act:()=>{const a=$('.pop #all');a.checked=false;a.dispatchEvent(new Event('change',{bubbles:true}))}}),
  C('Сложете отметка само на <b>Чепинци</b>.',()=>{const a=$('.pop input[value="Чепинци"]');return a&&a.closest('label')},()=>{const a=$('.pop input[value="Чепинци"]');return !!a&&a.checked},{act:()=>{$('.pop input[value="Чепинци"]').checked=true}}),
  C('Натиснете <b>OK</b>. Останаха само хората от Чепинци – другите са скрити, не изтрити.','#fok',s=>!!(s.filter&&s.filter.crit[2])),
 ],
 excel7:[
  RANGE('A1','B6','Маркирайте данните заедно със заглавията: от <b>A1</b> до <b>B6</b>.'),
  TAB('Вмъкване'),
  TOOL('chart','Натиснете <b>Диаграма</b>.',()=>!!$('.pop')),
  POPB('bar','Изберете <b>Стълбовидна</b>. Диаграмата ще се появи под таблицата.',s=>!!s.chart),
 ],
 excel8:[
  CELL('B3','Щракнете някоя клетка в таблицата, например <b>B3</b>.'),
  TAB('Вмъкване'),
  TOOL('pivot','Натиснете <b>Обобщена таблица</b>.',()=>!!$('#pok')),
  SELV('В „Редове“ изберете <b>Град</b> – по него ще се групира.','#pr','Град'),
  C('В „Стойности“ е <b>Сума</b>, а функцията е <b>Сума</b>. Натиснете <b>OK</b>.','#pok',s=>!!s.pivot),
  C('Готово – по един ред за град. Натиснете <b>Обобщена диаграма</b>.','#pch',s=>s.pivotChart),
 ],
 excel9:[
  TAB('Оформление на страницата'),
  TOOL('orient','Натиснете <b>Ориентация</b>.',()=>!!$('.pop')),
  POPB('landscape','Изберете <b>Албумна</b> – листът ще е легнал.',s=>s.orient==='landscape'),
  TOOL('prev','Натиснете <b>Печат</b> – ще видите как ще изглежда листът.',s=>!!$('.xprev')),
  C('Всичко е на една страница. Натиснете <b>Затвори</b>.','.xprev button',()=>!$('.xprev')),
 ],
 excel10:[
  CELL('D2'),
  FX('Напишете <b>=B2/C2</b>. Знакът <b>/</b> е деление.','=B2/C2'),
  OKB('D2','=B2/C2'),
  RANGE('D2','D6','Маркирайте от <b>D2</b> до <b>D6</b>.'),
  TOOL('fill','Натиснете <b>Попълни</b>.',s=>norm(s.raw('D6'))==='=B6/C6'),
  TOOL('fmt','Числата са като 0,9. Натиснете <b>Формат</b>.',()=>!!$('.pop')),
  POPB('pct','Изберете <b>Процент</b> – 0,9 става 90%.',s=>s.cell('D2').f==='pct'),
 ],
 excel11:[
  CELL('B9','Щракнете клетката <b>B9</b> – до „Брой курсисти“.'),
  FX('Напишете <b>=COUNTA(A2:A8)</b>. COUNTA брои попълнените клетки.','=COUNTA(A2:A8)'),
  OKB('B9','=COUNTA(A2:A8)'),
 ],
 ppt1:[
  PF('.ti','Щракнете в полето <b>„Щракнете, за да добавите заглавие“</b>.','title'),
  PTYPE('.ti','title','Напишете <b>Моята първа презентация</b>.','Моята първа презентация'),
  PF('.su','Щракнете в долното поле – <b>подзаглавие</b>.','sub'),
  PTYPE('.su','sub','Напишете вашето име, например <b>Мария Петрова</b>.','Мария Петрова'),
 ],
 ppt2:[
  TOOL('new','Натиснете <b>Нов слайд</b>.',()=>!!$('.pop')),
  POPB('content','Изберете <b>Заглавие и съдържание</b>.',s=>s.slides.length>=2),
  PF('.ti','Щракнете в полето за заглавие.','title'),
  PTYPE('.ti','title','Напишете <b>Нашите услуги</b>.','Нашите услуги'),
  PF('.bo','Щракнете в голямото поле отдолу.','body'),
  PTYPE('.bo','body','Напишете <b>Ксерокопиране</b>. С <b>Enter</b> се добавя нов ред с точка.','Ксерокопиране'),
 ],
 ppt3:[
  THUMB(1,'Вляво са слайдовете. Щракнете <b>втория</b> слайд.'),
  C('Под слайда е полето за <b>бележки</b>. Щракнете в него.','.pnotes',()=>document.activeElement===$('.pnotes'),{act:()=>$('.pnotes').focus()}),
  TYPE('Напишете <b>Да кажа за цените</b>. Публиката не вижда бележките.','.pnotes',s=>/цените/.test(s.slides[1].notes),'Да кажа за цените'),
 ],
 ppt4:[
  TAB('Дизайн'),
  TOOL('th-ion','Изберете темата <b>Йон</b>. Всички слайдове сменят цветовете си.',s=>s.theme==='ion'),
  TAB('Начало'),
  C('Маркирайте името в подзаглавието: ⟦натиснете преди <b>Мария</b>, задръжте левия бутон и плъзнете до в края на реда¦щракнете преди <b>Мария</b>, после задръжте клавиша <b>Shift</b> и щракнете в края на реда⟧.','.stage .su',()=>/Мария/.test(getSelection().toString()),{act:()=>selText($('.stage .su'),'Мария','администратор')}),
  TOOL('i','Натиснете <b>I</b> – текстът ще стане наклонен (курсив).',s=>/<i>|italic/i.test(s.slides[0].sub)),
 ],
 ppt5:[
  THUMB(2,'Щракнете <b>третия</b> слайд вляво.'),
  TAB('Вмъкване'),
  TOOL('shape','Натиснете <b>Фигури</b>.',()=>!!$('.pop')),
  POPB('star','Изберете <b>Звезда</b>.',s=>s.slides[2].shapes.some(x=>x.type==='star')),
  TAB('Начало'),
  TOOL('fill','Звездата е избрана. Натиснете <b>Запълване</b>.',()=>!!$('.pop')),
  POPB('#ffc000','Изберете <b>жълто</b>.',s=>s.slides[2].shapes.some(x=>x.type==='star'&&x.fill==='#ffc000')),
 ],
 ppt6:[
  TAB('Преходи'),
  TOOL('tr-fade','Изберете <b>Избледняване</b>. Вижте как се сменя слайдът.',s=>s.slides[s.cur].trans==='fade'),
  TOOL('trall','Натиснете <b>Приложи за всички</b>.',s=>s.slides.every(x=>x.trans==='fade')),
 ],
 ppt7:[
  THUMB(1,'Щракнете <b>втория</b> слайд вляво.'),
  PF('.bo','Щракнете в текста със списъка – около него ще се появи рамка. Така избирате обекта.','body'),
  TAB('Анимации'),
  TOOL('an-fly','Изберете <b>Влитане</b>. При прожекция текстът ще влети отдолу.',s=>s.slides[1].anim.body==='fly'),
 ],
 ppt8:[
  TAB('Прожекция'),
  TOOL('start','Натиснете <b>От началото</b>. Презентацията ще се покаже на цял екран.',s=>s.showStarted),
  C('⟦Щраквайте с мишката¦Почуквайте по тъчпада⟧, за да вървите напред – докато стигнете черния екран <b>„Край на прожекцията“</b>.','.pshow',s=>s.showDone,{noScroll:true,act:async s=>{for(let i=0;i<12&&!s.showDone;i++){tap($('.pshow .hold'));await sleep(40)}}}),
  C('Щракнете още веднъж, за да излезете.','.pshow',()=>!$('.pshow'),{noScroll:true,act:()=>tap($('.pshow .hold'))}),
 ],
 ppt9:[
  THUMB(2,'Щракнете слайда <b>Чернова</b> вляво (третия).'),
  TOOL('del','Натиснете <b>Изтрий</b>.',s=>!s.slides.some(x=>pTxt(x.title)==='Чернова')),
  THUMB(2,'Щракнете слайда <b>Нашите услуги</b> (сега е трети).'),
  TOOL('up','Натиснете <b>↑</b> – слайдът ще се премести едно място нагоре.',s=>pTxt(s.slides[1].title)==='Нашите услуги'),
 ],
 ppt10:[
  TAB('Файл','Горе вляво натиснете <b>Файл</b>.'),
  TOOL('saveas','Натиснете <b>Запиши като</b>.',()=>!!$('.sdlg')),
  SELV('В „Запиши като тип“ изберете <b>PDF</b>.','#stp','pdf'),
  C('Натиснете <b>Запиши</b>.','#sok',s=>(s.saves||[]).some(x=>x.type==='pdf')),
 ],
 net1:[
  C('Това е търсачка. Щракнете в полето за търсене.','.bw .srch input',()=>document.activeElement===$('.bw .srch input'),{act:()=>$('.bw .srch input').focus()}),
  TYPE('Напишете ключови думи: <b>община примерово работно време</b>.','.bw .srch input',()=>/примерово/i.test(($('.bw .srch input')||{}).value||''),'община примерово работно време'),
  C('Натиснете <b>Търси</b>.','.bw .srch button',s=>s.queries.length>0),
  C('Най-горе е <b>Реклама</b> – не е официален сайт. Натиснете заглавието на <b>официалния сайт на общината</b>.',()=>$$('.res a').find(a=>/Център за административно/.test(a.textContent)),s=>s.opened.includes('off')),
 ],
 net2:[
  C('Това е формуляр. Натиснете <b>Подай заявлението</b>, без да попълвате – вижте какво става.','.frm .fbtn',()=>$$('.frm .err').length>0),
  TYPE('Червените полета са грешки. Щракнете в първото поле и напишете <b>Иван Петров Иванов</b>.','[name=name]',()=>(($('[name=name]')||{}).value||'').trim().split(/\s+/).length>=3,'Иван Петров Иванов'),
  TYPE('В полето <b>ЕГН</b> напишете <b>8001011234</b>.','[name=egn]',()=>($('[name=egn]')||{}).value==='8001011234','8001011234'),
 ],
 net3:[
  TYPE('Щракнете в полето <b>Име на получателя</b> и напишете <b>ЕнергоПример АД</b>.','[name=to]',()=>/енергопример/i.test(($('[name=to]')||{}).value||''),'ЕнергоПример АД'),
  TYPE('В <b>IBAN</b> напишете <b>BG80 BNBG 9661 1020 3456 78</b>. Внимавайте за всяка буква и цифра.','[name=iban]',()=>(($('[name=iban]')||{}).value||'').replace(/\s/g,'').toUpperCase()==='BG80BNBG96611020345678','BG80 BNBG 9661 1020 3456 78'),
  TYPE('В <b>Сума</b> напишете <b>64,30</b> – със запетая.','[name=sum]',()=>near(xnum((($('[name=sum]')||{}).value||'')),64.3),'64,30'),
  TYPE('В <b>Основание</b> напишете <b>Ток ноември 2026</b>.','[name=why]',()=>/ток/i.test(($('[name=why]')||{}).value||''),'Ток ноември 2026'),
  C('Натиснете <b>Продължи</b>.','.frm .fbtn',()=>!!$('[name=c]')),
  TYPE('Банката изпрати <b>SMS с код</b> (горе вдясно). Напишете кода в полето.','[name=c]',()=>(($('[name=c]')||{}).value||'').length===6,()=>((($('.sms')||{}).textContent||'').match(/\d{6}/)||[''])[0]),
  C('Проверете данните и натиснете <b>Потвърди превода</b>.','.frm .fbtn',s=>!!s.done),
 ],
 net4:[
  C('Това е пощата. Щракнете писмото <b>Задание за утре</b>, за да го прочетете.',()=>$$('.mail .it').find(i=>/Задание/.test(i.textContent)),s=>s.open===1),
  C('Натиснете <b>↩ Отговор</b>.','[data-a=rep]',s=>!!s.compose),
  C('Адресът и темата са попълнени. Отворете <b>📎 Прикачи файл…</b> и изберете <b>Заявление.docx</b>.','#addatt',s=>!!s.compose&&s.compose.att.includes('Заявление.docx'),{act:()=>{const e=$('#addatt');e.value='Заявление.docx';e.dispatchEvent(new Event('change',{bubbles:true}))}}),
  C('Натиснете <b>Изпрати</b>.','.mail form .fbtn',s=>s.sent.some(m=>m.reply===1)),
 ],
 net5:[
  TYPE('Напишете кода от поканата: <b>aod-ikt-2026</b>.','#mc',()=>($('#mc')||{}).value==='aod-ikt-2026','aod-ikt-2026'),
  TYPE('Напишете вашето <b>име и фамилия</b>.','#mn',()=>(($('#mn')||{}).value||'').trim().split(/\s+/).length>=2,'Мария Петрова'),
  C('Натиснете <b>Микрофон</b>, за да го изключите. Влиза се с изключен микрофон.','#tm',s=>!s.mic),
  C('Натиснете <b>Присъедини се</b>.','#jn',s=>s.joined),
  C('Вие сте в срещата. Натиснете <b>✋ Вдигни ръка</b> – така искате думата.','[data-a=hand]',s=>s.everHand),
  C('Натиснете <b>Напусни</b>, за да излезете.','[data-a=leave]',s=>s.left),
 ],
 net6:[
  C('Щракнете файла <b>График на курса.xlsx</b>.',()=>$$('.cl .row').find(r=>/График/.test(r.textContent)),()=>{const r=$$('.cl .row').find(r=>/График/.test(r.textContent));return !!r&&r.classList.contains('sel')}),
  C('Натиснете <b>Сподели</b>.','#shb',()=>!!$('#se')),
  TYPE('Напишете имейла <b>maria.petrova@example.com</b>.','#se',()=>($('#se')||{}).value==='maria.petrova@example.com','maria.petrova@example.com'),
  C('Правото е <b>Може да преглежда</b>. Натиснете <b>Изпрати</b>.','#sok',s=>!!s.shares['График на курса.xlsx']),
 ],
 net7:[
  C('Това е онлайн магазин. При <b>Хартия А4</b> натиснете <b>Добави в количката</b>.','[data-add=paper]',s=>s.cart.paper>=1),
  C('Горе натиснете <b>🛒 Количка</b>.','#cart',()=>!!$('#co')||/Количка/.test(($('.bw .page h3')||{}).textContent||'')),
  C('Тук се вижда какво сте избрали и сумата. С <b>+</b> увеличете хартията на <b>2</b>.','[data-p=paper]',s=>s.cart.paper===2),
  C('Натиснете <b>Към поръчката</b>.','#co',()=>!!$('[name=town]')),
 ],
 biz1:[
  C('Това е програма за клиенти. Натиснете <b>+ Нов клиент</b>.','#nw',()=>!!$('[name=eik]')),
  TYPE('Напишете <b>ЕИК</b>: <b>205551234</b> (9 цифри).','[name=eik]',()=>($('[name=eik]')||{}).value==='205551234','205551234'),
  TYPE('Напишете името на фирмата: <b>Мегатекс ООД</b>.','[name=firm]',()=>/мегатекс/i.test(($('[name=firm]')||{}).value||''),'Мегатекс ООД'),
  SELV('Изберете града <b>Рудозем</b> от списъка.','[name=city]','Рудозем'),
  C('Натиснете <b>Запиши</b>.','.frm .fbtn',s=>s.rows.some(r=>r.eik==='205551234')),
 ],
 biz2:[
  C('Това е справка. Задайте <b>От</b>: 01.11.2026 – щракнете в полето и изберете датата.','#f',()=>($('#f')||{}).value==='2026-11-01',{act:()=>setVal($('#f'),'2026-11-01')}),
  C('Задайте <b>До</b>: 30.11.2026.','#t',()=>($('#t')||{}).value==='2026-11-30',{act:()=>setVal($('#t'),'2026-11-30')}),
  SELV('Изберете град <b>Рудозем</b>.','#c','Рудозем'),
  C('Натиснете <b>Изведи справка</b>. Долу ще видите броя и сумата.','#go',s=>!!s.ran),
 ],
 biz3:[
  C('Натиснете <b>+ Регистрирай входящ документ</b>.','#nw',()=>!!$('[name=kind]')),
  SELV('Вижте първия документ на бюрото. Във <b>Вид документ</b> изберете <b>Заявление</b>.','[name=kind]','Заявление'),
  TYPE('В <b>Подател</b> напишете <b>Мария Иванова Петрова</b>.','[name=from]',()=>/петрова/i.test(($('[name=from]')||{}).value||''),'Мария Иванова Петрова'),
  TYPE('В <b>Относно</b> напишете накратко: <b>Издаване на служебна бележка</b>.','[name=about]',()=>/бележка/i.test(($('[name=about]')||{}).value||''),'Издаване на служебна бележка'),
  TYPE('<b>Брой листа</b>: <b>1</b>.','[name=pages]',()=>($('[name=pages]')||{}).value==='1','1'),
  SELV('<b>Насочи към</b>: заявленията на курсисти отиват в <b>Обучения</b>.','[name=to]','Обучения'),
  C('Натиснете <b>Регистрирай</b>. Документът получава номер.','.frm .fbtn',s=>s.rows.length>2),
 ],
 biz4:[
  C('Натиснете <b>+ Регистрирай изходящ документ</b>.','#nw',()=>!!$('[name=kind]')),
  SELV('Вижте първия документ. Във <b>Вид документ</b> изберете <b>Служебна бележка</b>.','[name=kind]','Служебна бележка'),
  TYPE('В <b>Получател</b> напишете <b>Мария Иванова Петрова</b>.','[name=to]',()=>/петрова/i.test(($('[name=to]')||{}).value||''),'Мария Иванова Петрова'),
  TYPE('В <b>Относно</b>: <b>Удостоверява, че е курсист</b>.','[name=about]',()=>/курсист/i.test(($('[name=about]')||{}).value||''),'Удостоверява, че е курсист'),
  TYPE('<b>Брой листа</b>: <b>1</b>.','[name=pages]',()=>($('[name=pages]')||{}).value==='1','1'),
  SELV('<b>Изготвил</b>: <b>Георги Илиев</b>.','[name=by]','Георги Илиев'),
  C('Натиснете <b>Регистрирай</b>.','.frm .fbtn',s=>s.rows.length>1),
 ],
};
['ikt1','ikt2','ikt3','ikt4','ikt5'].forEach(id=>TOURS[id]=[QUIZ[0]]);
const LEARN={
 base2:['как се пише с клавиатурата','как се пише <b>главна буква</b>','<b>нов ред</b> и <b>изтриване</b>'],base3:['какво е <b>превъртане</b>','как се превърта ⟦с <b>колелцето</b>¦с <b>два пръста</b>⟧'],
 win1:['работен плот и лента на задачите','менюто <b>„Старт“</b>','как се пуска и затваря програма'],win2:['как се <b>скрива</b> и връща прозорец','как става <b>на цял екран</b>','как се <b>затваря</b>'],
 win3:['как се отваря <b>File Explorer</b>','как се влиза в папка','как се връщате назад'],win4:['как се прави <b>нова папка</b>'],win5:['как се <b>преименува</b> файл'],win6:['как се <b>премества</b> файл в друга папка'],
 win7:['как се <b>изтрива</b> файл','как се <b>връща</b> от Кошчето'],win8:['как се прави <b>ZIP архив</b>','как се копира в <b>облака</b>'],win9:['как се <b>търси</b> файл'],win10:['как се <b>изключва</b> и <b>рестартира</b> компютърът'],
 word12:['как се пише в Word','<b>главни букви</b> и <b>нов ред</b>','скритите знаци <b>¶</b>'],word1:['как се <b>маркира</b> дума','<b>удебелен</b> текст','<b>размер</b> на буквите'],word2:['подравняване: <b>център</b> и <b>вдясно</b>'],word3:['<b>списък с точки</b>'],
 word4:['<b>символи</b> като №','текст в <b>две колони</b>'],word5:['<b>търсене и заместване</b>'],word6:['<b>колонтитул</b> и <b>номер на страница</b>'],word7:['<b>вмъкване на картина</b>'],word8:['<b>таблица</b> в Word'],
 word9:['как се <b>попълва</b> шаблон'],word10:['<b>сливане</b> – много писма наведнъж'],word11:['<b>надписване на плик</b>'],word13:['<b>запазване</b> на документ'],word14:['<b>печат</b> на документ'],
 excel1:['какво е <b>клетка</b>','как се <b>пише</b> в клетка'],excel2:['как се <b>маркира</b> област','<b>удебеляване</b> и <b>формат валута</b>'],excel3:['първа <b>формула</b>','<b>копиране</b> на формула надолу'],excel4:['<b>АвтоСума</b>','функцията <b>AVERAGE</b>'],
 excel5:['<b>абсолютен адрес</b> със знака $'],excel6:['<b>сортиране</b> по азбука','<b>филтър</b>'],excel7:['<b>диаграма</b>'],excel8:['<b>обобщена таблица</b>'],excel9:['<b>ориентация</b> и <b>преглед</b> преди печат'],excel10:['<b>проценти</b>'],excel11:['<b>броене</b> с COUNTA'],
 ppt1:['как се пише <b>заглавие</b>'],ppt2:['<b>нов слайд</b>','текст с <b>точки</b>'],ppt3:['<b>бележки</b> към слайд'],ppt4:['<b>тема</b> на дизайна','<b>курсив</b>'],ppt5:['<b>фигура</b> и <b>цвят</b>'],ppt6:['<b>преход</b> между слайдовете'],ppt7:['<b>анимация</b>'],ppt8:['<b>прожекция</b>'],ppt9:['<b>изтриване</b> и <b>местене</b> на слайд'],ppt10:['<b>запазване като PDF</b>'],
 net1:['<b>търсене</b> в интернет','как се познава <b>официален сайт</b>'],net2:['<b>електронен формуляр</b>'],net3:['<b>банков превод</b> онлайн'],net4:['<b>отговор</b> с прикачен файл'],net5:['<b>онлайн среща</b>'],net6:['<b>споделяне</b> от облака'],net7:['<b>онлайн пазаруване</b>'],
 biz1:['<b>въвеждане</b> на запис'],biz2:['<b>справка</b> по период и град'],biz3:['<b>регистриране</b> на входящ документ'],biz4:['<b>регистриране</b> на изходящ документ'],
 ikt1:['как се отговаря на тест'],ikt2:['как се отговаря на тест'],ikt3:['как се отговаря на тест'],ikt4:['как се отговаря на тест'],ikt5:['как се отговаря на тест'],
};
MODS.forEach(m=>m.lessons.forEach(l=>{if(TOURS[l.id]){l.tour=TOURS[l.id];l.learn=l.learn||LEARN[l.id]}}));
