const {chromium,devices}=require('playwright');
const DEV='pc';
(async()=>{
 const b=await chromium.launch();
 const opts=DEV==='pc'?{viewport:{width:1280,height:900}}:devices['Pixel 7'];
 const p=await (await b.newContext(opts)).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+require('path').resolve(process.argv[3]||require('path').join(__dirname,'../out/index.html')));await p.evaluate(()=>{localStorage.setItem('aodsoft:setup','true')});await p.reload();await p.waitForTimeout(200);
 const W=ms=>p.waitForTimeout(ms||60);
 const go=async h=>{await p.evaluate(h=>location.hash=h,h);await W(120)};
const goId=async id=>{await p.evaluate(id=>{const o=JSON.parse(localStorage.getItem('aodsoft:progress')||'{}');MODS.forEach(m=>m.lessons.forEach(l=>o['tour:'+l.id]=1));localStorage.setItem('aodsoft:progress',JSON.stringify(o));progress=o;const x=lessonById(id);location.hash=x.m.id+'-'+(x.i+1)},id);await p.waitForTimeout(150);if(await p.locator('#tskip').count())await p.click('#tskip');await p.waitForTimeout(50)};
 const tab=async n=>{await p.locator('.rtabs button',{hasText:n}).first().click();await W()};
 const tool=async id=>{await p.locator(`.tbar [data-tool="${id}"]`).click();await W()};
 const popBtn=async t=>{await p.locator('.pop button',{hasText:t}).first().click();await W()};
 const sel=async(a,bb,root='.wed')=>{await p.evaluate(([a,bb,root])=>{const ed=document.querySelector(root);const w=document.createTreeWalker(ed,4);let n,s=null,e=null;while(n=w.nextNode()){if(!s&&n.nodeValue.includes(a))s=[n,n.nodeValue.indexOf(a)];if(s&&!e&&n.nodeValue.includes(bb,n===s[0]?s[1]:0))e=[n,n.nodeValue.indexOf(bb,n===s[0]?s[1]:0)+bb.length]}ed.focus();const r=document.createRange();r.setStart(...s);r.setEnd(...e);getSelection().removeAllRanges();getSelection().addRange(r)},[a,bb,root]);await W()};
 const check=async(label)=>{await p.click('#check');await W(80);const t=await p.textContent('#fb');console.log((t.includes('изпълнена')?'OK  ':'FAIL')+' '+label+(t.includes('изпълнена')?'':' :: '+t))};
 // --- Windows ---
 const desk=p.locator('.desk');
 const row=n=>p.locator('.wwin:not(.min) .row',{hasText:n}).last();
 const cmd=c=>p.locator(`.wwin:not(.min) .cmd [data-c="${c}"]`).last();
 const navTo=async r=>{const nv=p.locator('.wwin:not(.min) .navp button',{hasText:r});if(await nv.isVisible())await nv.click();else await p.locator('.wwin:not(.min) .navchips button',{hasText:r}).click();await W()};
 const open=async n=>{await row(n).click();await W(30);await cmd('open').click();await W()};
 await goId('win1');await desk.locator('.taskbar .tb').first().click();await W();await p.locator('.startm button',{hasText:'Word'}).click();await desk.locator('.taskbar .tb').first().click();await p.fill('.startm input','excel');await p.locator('.startm button',{hasText:'Excel'}).click();await check('win1');
 await goId('win2');await p.click('.wwin [data-a=min]');await W();await desk.locator('.taskbar .tb[title=Word]').click();await W();
 if(DEV==='pc'){await p.click('.wwin [data-a=max]');}else{await p.click('.wwin [data-a=max]');await W();await p.click('.wwin [data-a=max]');}
 await W();await p.click('.wwin [data-a=close]');await check('win2');
 await goId('win3');await desk.locator('.taskbar .tb[title="File Explorer"]').click();await W();await open('Курс АОД');await open('Графици');await open('График на курса.xlsx');await check('win3');
 await goId('win4');await cmd('new').click();await popBtn('Папка');await p.fill('.ren','Курс АОД 2026');await p.press('.ren','Enter');await W();await open('Курс АОД 2026');await cmd('new').click();await popBtn('Папка');await p.fill('.ren','Заявления');await p.press('.ren','Enter');await check('win4');
 await goId('win5');await row('Документ1').click();await cmd('ren').click();await W();await p.fill('.ren','Заявление_Мария_Петрова');await p.press('.ren','Enter');await W();
   await row('Книга1').click();await cmd('ren').click();await W();await p.fill('.ren','Присъствие_ноември.xlsx');await p.press('.ren','Enter');await check('win5');
 await goId('win6');for(const i of [1,2,3])await row('Заявление_'+i).locator('input').click();await cmd('cut').click();await navTo('Документи');await open('Заявления');await cmd('paste').click();await W();
   await navTo('Изтегляния');await row('Инструкция').click();await cmd('copy').click();await navTo('Документи');await open('Заявления');await cmd('paste').click();await check('win6');
 await goId('win7');await row('стар_списък').click();await cmd('del').click();await navTo('Кошче');await row('Важен_договор').click();await cmd('restore').click();await check('win7');
 await goId('win8');await row('Снимки от курса').click();await cmd('zip').click();await W();await row('Снимки от курса.zip').click();await cmd('copy').click();await navTo('OneDrive');await cmd('paste').click();await check('win8');
 await goId('win9');await p.fill('.wwin .search','протокол');await W();await open('Протокол_12.11');await check('win9');
 // --- Word ---
 await goId('word1');await sel('ЗАЯВЛЕНИЕ','ЗАЯВЛЕНИЕ');await tool('b');await tool('size');await popBtn('16');await sel('Мария Иванова Петрова','Мария Иванова Петрова');await tool('i');await sel('служебна бележка','служебна бележка');await tool('u');await check('word1');
 await goId('word2');await sel('До Кмета','Рудозем');await tool('right');await sel('ДОКЛАД','ДОКЛАД');await tool('center');await sel('През месец','година.');await tool('justify');await sel('Дата:','..........');await tool('right');await check('word2');
 await goId('word3');await sel('Копие','свидетелство');await tool('ul');await sel('Попълнете','деловодството');await tool('ol');await check('word3');
 await goId('word4');await p.evaluate(()=>{const ed=document.querySelector('.wed');const w=document.createTreeWalker(ed,4);let n;while(n=w.nextNode()){let i=n.nodeValue.indexOf('15 /');if(i>=0){const r=document.createRange();r.setStart(n,i);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r);return}}});await W();
   await tab('Вмъкване');await tool('symbol');await popBtn('№');await p.keyboard.type(' ');
   await p.evaluate(()=>{const ed=document.querySelector('.wed');const w=document.createTreeWalker(ed,4);let n;while(n=w.nextNode()){let i=n.nodeValue.indexOf('Цена: 25');if(i>=0){const r=document.createRange();r.setStart(n,i+8);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r);return}}});await W();
   await p.keyboard.type(' ');await tool('symbol');await popBtn('€');await tab('Оформление');await tool('cols');await popBtn('Две');await check('word4');
 await goId('word5');await tool('find');await p.fill('#ff','2025');await p.fill('#fr','2026');await p.click('#fa');await p.fill('#ff','Иванова');await p.fill('#fr','Георгиева');await p.click('#fa');await check('word5');
 await goId('word6');await tab('Вмъкване');await tool('hdr');await p.keyboard.type('Младежи за развитие и вдъхновение');await tool('pnum');await check('word6');
 await goId('word7');await p.evaluate(()=>{const ed=document.querySelector('.wed');const d=ed.firstChild;const r=document.createRange();r.setStart(d,0);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r)});await W();
   await tab('Вмъкване');await tool('pic');await p.locator('.pop button',{hasText:'Лого'}).click();await W();
   await p.evaluate(()=>{const ed=document.querySelector('.wed');const w=document.createTreeWalker(ed,4);let n;while(n=w.nextNode()){let i=n.nodeValue.indexOf('0888');if(i>=0){const r=document.createRange();r.setStart(n,i);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r);return}}});await W();
   await tool('pic');await p.locator('.pop button',{hasText:'Телефон'}).click();await tab('Начало');await sel('Мария Петрова','Мария Петрова');await tool('b');await tool('center');await tool('size');await popBtn('18');await check('word7');
 await goId('word8');await p.evaluate(()=>{const ed=document.querySelector('.wed');const r=document.createRange();r.selectNodeContents(ed.lastChild);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r)});await W();
   await tab('Вмъкване');await tool('table');await p.click('#ti');await W();
   await p.evaluate(()=>{const tds=[...document.querySelectorAll('.wed td')];['№','Име','Телефон','1','Айше','0888'].forEach((t,i)=>tds[i].textContent=t)});
   await sel('№','Телефон');await tab('Начало');await tool('b');await check('word8');
 await goId('word9');for(const [a,v] of [['[Име, презиме','Елена Димова Стоянова'],['[Име на курса','Административни и офис дейности'],['[Населено','с. Чепинци'],['[дд','16.11.2026']]){await sel(a,']');await p.keyboard.type(v);}await check('word9');
 await goId('word10');const put=async(txt,after)=>{await p.evaluate(([txt,after])=>{const ed=document.querySelector('.wed');const w=document.createTreeWalker(ed,4);let n;while(n=w.nextNode()){let i=n.nodeValue.indexOf(txt);if(i>=0){const r=document.createRange();r.setStart(n,i+txt.length);r.collapse(true);ed.focus();getSelection().removeAllRanges();getSelection().addRange(r);return}}},[txt,after]);await W()};
   await tab('Пощенски списъци');await put('Адрес:');await tool('field');await popBtn('Адрес');await put('Уважаем(а)');await tool('field');await popBtn('Обръщение');await tool('field');await popBtn('Име');await tool('prev');await tool('nx');await tool('fin');await check('word10');
 await goId('word11');await p.fill('#to','Община Рудозем\nпл. „Възраждане“ 1\n4960 Рудозем');await p.fill('#fr','Младежи за развитие и вдъхновение\nс. Чепинци\n4964 Чепинци');await p.click('#add');await check('word11');
 // --- Excel ---
 const cell=r=>p.locator(`.xg td[data-r="${r.slice(1)}"][data-c="${'ABCDEF'.indexOf(r[0])+1}"]`);
 const put2=async(r,v)=>{await cell(r).click();await W(20);await p.fill('.xfx .fx',v);await p.click('.xfx .ok');await W(30)};
 const rng=async(a)=>{await p.fill('.xfx .nb',a);await p.press('.xfx .nb','Enter');await W(30)};
 await goId('excel1');await put2('A5','Тетрадка');await put2('B5','30');await put2('C5','1,20');await put2('C2','0,70');await put2('A6','Скоч');await put2('B6','15');await put2('C6','2,50');await check('excel1');
 await goId('excel2');await rng('A1:D1');await tool('b');await rng('C2:C5');await tool('fmt');await popBtn('Валута');await rng('D2:D5');await tool('fmt');await popBtn('Процент');await check('excel2');
 await goId('excel3');
   if(DEV==='pc'){await cell('D2').click();await p.keyboard.type('=');await cell('B2').click();await p.keyboard.type('*');await cell('C2').click();await p.keyboard.press('Enter');await W();
     await cell('D2').click();const h=p.locator('.xg .hdl');const hb=await h.boundingBox();const tb=await cell('D5').boundingBox();await p.mouse.move(hb.x+4,hb.y+4);await p.mouse.down();await p.mouse.move(tb.x+20,tb.y+10,{steps:5});await p.mouse.up();await W()}
   else{await put2('D2','=B2*C2');await rng('D2:D5');await tool('fill')}
   await put2('D6','=D2+D3+D4+D5');console.log('  D3 formula:',await p.evaluate(()=>current.api.raw('D3')));await check('excel3');
 await goId('excel4');await cell('B8').click();await tool('sum');await put2('B9','=AVERAGE(B2:B7)');await put2('B10','=MAX(B2:B7)');await put2('B11','=min(B2:B7)');await check('excel4');
 await goId('excel5');await put2('C2','=B2*$F$1');await rng('C2:C5');await tool('fill');await put2('D2','=B2+C2');await rng('D2:D5');await tool('fill');await check('excel5');
 await goId('excel6');await cell('A3').click();await tab('Данни');await tool('az');await tool('filter');await p.locator('.xg .fb[data-fc="2"]').click();await W();await p.uncheck('.pop #all');await p.check('.pop input[value="Чепинци"]');await p.click('#fok');await W();await check('excel6');
 await goId('excel7');await rng('A1:B6');await tab('Вмъкване');await tool('chart');await popBtn('Стълбовидна');await check('excel7');
 await goId('excel8');await cell('B3').click();await tab('Вмъкване');await tool('pivot');await p.selectOption('#pr',{label:'Град'});await p.selectOption('#pv',{label:'Сума'});await p.click('#pok');await W();await p.click('#pch');await check('excel8');
 await goId('excel9');await tab('Оформление на страницата');await tool('orient');await popBtn('Албумна');await tool('prev');await p.screenshot({path:`/tmp/f-${DEV}-print.png`});await p.click('.xprev button');await check('excel9');
 // --- PowerPoint ---
 const typeIn=async(sel2,t)=>{await p.click('.stage '+sel2);await p.keyboard.type(t);await W()};
 await goId('ppt1');await typeIn('.ti','Нашата фирма');await typeIn('.su','Мария Петрова');await check('ppt1');
 await goId('ppt2');await tool('new');await popBtn('Заглавие и съдържание');await typeIn('.ti','Нашите услуги');await typeIn('.bo','Ксерокопия');await p.keyboard.press('Enter');await p.keyboard.type('Сканиране');await p.keyboard.press('Enter');await p.keyboard.type('Попълване на документи');await W(400);await check('ppt2');
 await goId('ppt3');await p.locator('.pthumbs .th').nth(1).click();await W();await p.click('.pnotes');await p.keyboard.type('Да кажа, че услугите са безплатни');await check('ppt3');
 await goId('ppt4');await tab('Дизайн');await tool('th-ion');await sel('Мария','администратор','.stage .su');await tab('Начало');await tool('i');await check('ppt4');
 await goId('ppt5');await p.locator('.pthumbs .th').nth(2).click();await W();await tab('Вмъкване');await tool('pic');await p.locator('.pop button',{hasText:'Телефон'}).click();await W();await tool('shape');await popBtn('Стрелка');await tab('Начало');await tool('fill');await p.locator('.pop button[data-k="#70ad47"]').click();await W();await p.screenshot({path:`/tmp/f-${DEV}-ppt5.png`});await check('ppt5');
 await goId('ppt6');await tab('Преходи');await tool('tr-fade');await tool('trall');await check('ppt6');
 await goId('ppt7');await p.locator('.pthumbs .th').nth(1).click();await W();await p.click('.stage .bo');await tab('Анимации');await tool('an-fly');await p.click('.stage .ti');await tool('an-fade');await check('ppt7');
 await goId('ppt8');await tab('Прожекция');await tool('start');for(let i=0;i<8;i++){await p.click('.pshow .hold',{force:true}).catch(()=>{});await W(150)}await check('ppt8');
 await p.evaluate(()=>location.hash='');await W(100);await p.screenshot({path:`/tmp/f-${DEV}-home.png`});
 await b.close();
})();
