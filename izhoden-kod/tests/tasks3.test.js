// Задачи на новите уроци: node tests/tasks3.test.js [път до index.html]
const {chromium}=require('playwright');
const FILE=require('path').resolve(process.argv[2]||require('path').join(__dirname,'../out/index.html'));
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1366,height:850}})).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+FILE);await p.evaluate(()=>{localStorage.setItem('aodsoft:setup','true')});await p.reload();await p.waitForTimeout(200);
 const W=ms=>p.waitForTimeout(ms||80);
 const goId=async id=>{await p.evaluate(id=>{const o=JSON.parse(localStorage.getItem('aodsoft:progress')||'{}');MODS.forEach(m=>m.lessons.forEach(l=>o['tour:'+l.id]=1));localStorage.setItem('aodsoft:progress',JSON.stringify(o));progress=o;const x=lessonById(id);location.hash=x.m.id+'-'+(x.i+1)},id);await W(150);if(await p.locator('#tskip').count())await p.click('#tskip');await W(60)};
 const check=async l=>{await p.click('#check');await W(80);const t=await p.textContent('#fb');console.log((t.includes('изпълнена')?'OK  ':'FAIL')+' '+l+(t.includes('изпълнена')?'':' :: '+t))};
 const tool=async id=>{await p.locator(`.tbar [data-tool="${id}"]`).click();await W()};
 const tab=async n=>{await p.locator('.rtabs button',{hasText:n}).first().click();await W()};
 // base1
 await goId('base1');for(let i=0;i<5;i++){await p.locator('.bal').first().click();await W(800)}await p.dblclick('#pfold');await W();await p.click('.win button');
 for(let i=0;i<2;i++){const f=await p.locator('.pfile').first().boundingBox(),bn=await p.locator('#pbin').boundingBox();await p.mouse.move(f.x+40,f.y+30);await p.mouse.down();await p.mouse.move(bn.x+40,bn.y+30,{steps:8});await p.mouse.up();await W()}
 await check('base1');
 // base2
 await goId('base2');await p.click('.kb textarea');await p.keyboard.type('Казвам се Мария Петрова.');await p.keyboard.press('Enter');await p.keyboard.type('Живея в Чепинци.');await check('base2');
 // base3
 await goId('base3');await p.evaluate(()=>{const b=document.querySelector('.scr');b.scrollTop=600});await p.locator('.boxn',{hasText:'7'}).click();await p.evaluate(()=>{const b=document.querySelector('.scr');b.scrollTop=99999});await W();await p.click('#sfin');await check('base3');
 // win10
 await goId('win10');const pw=async k=>{await p.click('.taskbar .tb');await W();await p.click('.startm .pwr');await W();await p.click(`.pmenu [data-p=${k}]`);await W(1500)};
 await pw('shutdown');await p.click('.pov button');await W();await pw('lock');await check('win10');
 // word12
 await goId('word12');await p.click('.wed');for(const [i,l] of ['Уважаема госпожо Петрова,','Каним Ви на среща на 15 декември от 10 ч.','С уважение,','Мария'].entries()){if(i)await p.keyboard.press('Enter');await p.keyboard.type(l)}await check('word12');
 // word13
 await goId('word13');const save=async(f,n,t)=>{await tab('Файл');await tool('saveas');await p.click(`.sdlg [data-f="${f}"]`);await p.fill('#sn',n);await p.selectOption('#stp',t);await p.click('#sok');await W()};
 await save('Документи','Покана за среща','docx');await save('Работен плот','Покана за среща','pdf');await check('word13');
 // word14
 await goId('word14');await tab('Файл');await tool('print');await p.fill('#pcp','3');await p.selectOption('#ppg','cur');await p.click('#pok');await check('word14');
 // excel10/11
 const put=async(r,v)=>{await p.fill('.xfx .nb',r);await p.press('.xfx .nb','Enter');await W(30);await p.fill('.xfx .fx',v);await p.click('.xfx .ok');await W(30)};
 const rng=async a=>{await p.fill('.xfx .nb',a);await p.press('.xfx .nb','Enter');await W(30)};
 await goId('excel10');await put('D2','=B2/C2');await rng('D2:D6');await tool('fill');await tool('fmt');await p.locator('.pop button[data-k=pct]').click();await check('excel10');
 await goId('excel11');await put('B9','=COUNTA(A2:A8)');await put('B10','=COUNT(C2:C8)');await put('B11','=COUNTA(B2:B8)');await put('B12','=AVERAGE(C2:C8)');await check('excel11');
 // ppt9
 await goId('ppt9');const th=async i=>{await p.locator('.pthumbs .th').nth(i).click();await W()};
 await th(2);await tool('del');await th(2);await tool('up');await th(2);await tool('dup');await th(3);await p.click('.stage .ti');await p.keyboard.press('Control+A');await p.keyboard.type('Благодаря за вниманието!');await W(400);await check('ppt9');
 // ppt10
 await goId('ppt10');const psave=async(f,t)=>{await tab('Файл');await tool('saveas');await p.click(`.sdlg [data-f="${f}"]`);await p.fill('#sn','Нашата фирма');await p.selectOption('#stp',t);await p.click('#sok');await W()};
 await psave('Документи','pptx');await psave('OneDrive','pdf');await check('ppt10');
 // net7
 await goId('net7');await p.click('[data-add=paper]');await p.click('[data-add=paper]');await p.click('[data-add=fold]');await p.click('#cart');await p.click('#co');
 await p.fill('[name=name]','Мария Петрова');await p.fill('[name=phone]','0888 123 456');await p.check('[name=del][value=office]');await p.fill('[name=town]','Рудозем');await p.check('[name=pay][value=cod]');await p.check('[name=terms]');await p.click('.frm .fbtn');await check('net7');
 // biz4
 await goId('biz4');const reg=async(k,t,a,n,by)=>{await p.click('#nw');await p.selectOption('[name=kind]',k);await p.fill('[name=to]',t);await p.fill('[name=about]',a);await p.fill('[name=pages]',n);await p.selectOption('[name=by]',by);await p.click('.frm .fbtn');await W()};
 await reg('Служебна бележка','Мария Иванова Петрова','Удостоверява, че е курсист','1','Георги Илиев');await reg('Покана','Община Примерово','Церемония по връчване на удостоверенията','1','Директор');await check('biz4');
 // ikt5
 await goId('ikt5');for(const [i,a] of [1,0,2,1,0,1].entries())await p.check(`[name=q${i}][value="${a}"]`);await check('ikt5');
 await b.close()})();
