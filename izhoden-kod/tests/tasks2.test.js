const {chromium,devices}=require('playwright');
const DEV='pc';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext(DEV==='pc'?{viewport:{width:1280,height:900}}:devices['Pixel 7'])).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+require('path').resolve(process.argv[3]||require('path').join(__dirname,'../out/index.html')));await p.evaluate(()=>{localStorage.setItem('aodsoft:setup','true')});await p.reload();await p.waitForTimeout(200);
 const W=ms=>p.waitForTimeout(ms||60);const go=async h=>{await p.evaluate(h=>location.hash=h,h);await W(150)};
const goId=async id=>{await p.evaluate(id=>{const o=JSON.parse(localStorage.getItem('aodsoft:progress')||'{}');MODS.forEach(m=>m.lessons.forEach(l=>o['tour:'+l.id]=1));localStorage.setItem('aodsoft:progress',JSON.stringify(o));progress=o;const x=lessonById(id);location.hash=x.m.id+'-'+(x.i+1)},id);await p.waitForTimeout(150);if(await p.locator('#tskip').count())await p.click('#tskip');await p.waitForTimeout(50)};
 const check=async(l)=>{await p.click('#check');await W(80);const t=await p.textContent('#fb');console.log((t.includes('изпълнена')?'OK  ':'FAIL')+' '+l+(t.includes('изпълнена')?'':' :: '+t))};
 const fill=async(n,v)=>{await p.fill(`[name="${n}"]`,v)};
 // net1
 await goId('net1');await p.fill('.bw .srch input','община примерово работно време');await p.click('.bw .srch button');await W();
 await p.locator('.res a',{hasText:'Център за административно'}).click();await W();await p.fill('.ans input','8:30 – 17:00');await check('net1');
 // net2
 await goId('net2');await p.click('.frm .fbtn');await W();console.log('  errors shown:',await p.locator('.frm .err').count());
 await fill('name','Иван Петров Иванов');await fill('egn','8001011234');await fill('phone','0888 123 456');await fill('email','ivan.petrov@example.com');await fill('addr','с. Примерово, ул. „Липа“ 7');await p.check('[name=recv][value=email]');await p.selectOption('[name=file]','лична_карта.pdf');await p.check('[name=gdpr]');await p.click('.frm .fbtn');await W();await check('net2');
 // net3
 await goId('net3');await fill('to','ЕнергоПример АД');await fill('iban','BG80 BNBG 9661 1020 3456 78');await fill('sum','64,30');await fill('why','Ток ноември 2026');await p.click('.frm .fbtn');await W(900);
 const code=(await p.textContent('.sms')).match(/\d{6}/)[0];await fill('c',code);await p.click('.frm .fbtn');await W();await check('net3');
 // net4
 await goId('net4');await p.locator('.mail .it',{hasText:'Задание'}).click();await W();await p.click('[data-a=rep]');await W();await p.selectOption('#addatt','Заявление.docx');await W();await p.click('.mail form .fbtn');await W();
 await p.locator('.mail .side button',{hasText:'Входящи'}).click();await p.locator('.mail .it',{hasText:'Покана'}).click();await p.click('[data-a=fwd]');await W();await fill('to','maria.petrova@example.com');await p.click('.mail form .fbtn');await W();
 await p.locator('.mail .side button',{hasText:'Входящи'}).click();await p.locator('.mail .it',{hasText:'СПЕШНО'}).click();await p.click('[data-a=spam]');await W();await check('net4');
 // net5
 await goId('net5');await p.fill('#mc','aod-ikt-2026');await p.fill('#mn','Мария Петрова');await p.click('#tm');await p.click('#jn');await W();
 await p.click('[data-a=chat]');await p.fill('.chat input','Здравейте!');await p.click('.chat .fbtn');await W();await p.click('[data-a=hand]');await p.click('[data-a=share]');await p.click('[data-a=leave]');await W();await check('net5');
 // net6
 await goId('net6');await p.click('#up');await W();await p.locator('.cl .row',{hasText:'График'}).click();await p.click('#shb');await p.fill('#se','maria.petrova@example.com');await p.click('#sok');await W();
 await p.locator('.cl .row',{hasText:'Протокол'}).click();await p.click('#shb');await p.fill('#se','elena.dimova@example.com');await p.selectOption('#sp','edit');await p.click('#sok');await W();await check('net6');
 // biz1
 await goId('biz1');const add=async(e,f,c,ph)=>{await p.click('#nw');await fill('eik',e);await fill('firm',f);await p.selectOption('[name=city]',c);if(ph)await fill('phone',ph);await p.click('.frm .fbtn');await W()};
 await add('2055512','Мегатекс ООД','Рудозем','0888 111 222');console.log('  eik err:',await p.locator('.err').count());await fill('eik','205551234');await p.click('.frm .fbtn');await W();
 await add('000612345','Читалище „Светлина“','Чепинци');await p.locator('tr',{hasText:'Зелена'}).click();await p.click('#ed');await fill('phone','0888 765 400');await p.click('.frm .fbtn');await W();await check('biz1');
 // biz2
 await goId('biz2');await p.fill('#f','2026-11-01');await p.fill('#t','2026-11-30');await p.selectOption('#c','Рудозем');await p.click('#go');await W();console.log('  ',await p.textContent('.sum'));await p.fill('.ans input','735,00 €');await check('biz2');
 // biz3
 await goId('biz3');const reg=async(k,f,a,n,t)=>{await p.click('#nw');await p.selectOption('[name=kind]',k);await fill('from',f);await fill('about',a);await fill('pages',n);await p.selectOption('[name=to]',t);await p.click('.frm .fbtn');await W()};
 await reg('Заявление','Мария Иванова Петрова','Издаване на служебна бележка','1','Обучения');await reg('Фактура','Офис Снаб ООД','Доставка на канцеларски материали','2','Счетоводство');await check('biz3');
 // ikt
 const ans={ikt1:[0,1,2,0,1,1],ikt2:[2,1,3,2,1],ikt3:[1,1,1,1,0],ikt4:[1,1,1,1,2]};
 for(const [k,a] of Object.entries(ans)){await goId(k);await p.check(`[name=q0][value="${(a[0]+1)%a.length%2}"]`).catch(()=>{});await check(k+' (wrong expected)');for(let i=0;i<a.length;i++)await p.check(`[name=q${i}][value="${a[i]}"]`);await check(k)}
 // sched
 await go('grafik');await W(200);console.log('  days:',await p.locator('.day').count(),' open:',await p.locator('.day[open] .dt b').first().textContent());
 await p.screenshot({path:`/tmp/g-${DEV}.png`});
 await go('');await W(200);await p.screenshot({path:`/tmp/h-${DEV}.png`});
 await goId('net1');console.log('  chip:',await p.locator('.pd').textContent());
 await b.close()})();
