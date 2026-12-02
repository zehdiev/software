// Настройки: първо отваряне, мишка/тъчпад, език на клавиатурата, бутона „Затвори“ в урока за мишката
const {chromium}=require('playwright');
const FILE=require('path').resolve(process.argv[2]||require('path').join(__dirname,'../out/index.html'));
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1366,height:800}})).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));const W=ms=>p.waitForTimeout(ms||100);const ok=(c,l)=>console.log((c?'OK  ':'FAIL')+' '+l);
 await p.goto('file://'+FILE);await W(600);
 ok(await p.locator('.sett').count()===1,'настройките се отварят при първо пускане');
 await p.check('input[name=pt][value=touch]');await p.check('input[name=kb][value=bds]');await p.click('#sok2');await W(300);
 // мишка/тъчпад
 await p.evaluate(()=>location.hash='base-1');await W(300);
 ok(/тъчпад/i.test(await p.textContent('.tintro')),'„Ще научите“ е за тъчпад');
 await p.click('#tgo');await W(700);ok(/тъчпада/.test(await p.textContent('.tv-bub')),'стъпката говори за тъчпад');
 ok(await p.locator('.tv-hand').count()===0,'няма ръчичка');
 // клавиатура БДС: ръчно натискане на клавиши с английска подредба
 await p.evaluate(()=>{endTour();location.hash='base-2'});await W(300);await p.click('#tskip').catch(()=>{});
 await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('aodsoft:progress')||'{}');o['tour:base2']=1;localStorage.setItem('aodsoft:progress',JSON.stringify(o));progress=o;route()});await W(300);await p.click('#tskip');
 await p.click('.kb textarea');for(const k of ['KeyD','KeyK','KeyD'])await p.keyboard.press(k);
 ok(await p.inputValue('.kb textarea')==='ана','БДС: D,K,D → „ана“ ('+await p.inputValue('.kb textarea')+')');
 ok(/Н/.test(await p.textContent('.keys [data-c=KeyK]')),'картинката на клавиатурата показва БДС букви');
 // фонетична
 await p.evaluate(()=>{kbLayout='phon';store.set('kb','phon')});await p.fill('.kb textarea','');for(const k of ['KeyM','KeyA','KeyM','KeyA'])await p.keyboard.press(k);await p.keyboard.press('Shift+KeyM');
 ok(await p.inputValue('.kb textarea')==='мамаМ','Фонетична: M,A,M,A,Shift+M → „мамаМ“');
 // латиница в поле за имейл и в Excel формула
 await p.evaluate(()=>{const x=lessonById('net6');location.hash=x.m.id+'-'+(x.i+1)});await W(300);await p.evaluate(()=>{progress['tour:net6']=1;route()});await W(200);await p.click('#tskip');
 await p.locator('.cl .row').first().click();await p.click('#shb');await p.click('#se');for(const k of ['KeyA','KeyB','KeyC'])await p.keyboard.press(k);ok(await p.inputValue('#se')==='abc','имейл полето остава на латиница');
 await p.evaluate(()=>{const x=lessonById('excel3');progress['tour:excel3']=1;location.hash=x.m.id+'-'+(x.i+1)});await W(300);await p.click('#tskip');
 await p.locator('.xg td[data-r="2"][data-c="4"]').click();await p.keyboard.press('Equal');for(const k of ['KeyB','Digit2'])await p.keyboard.press(k);
 ok(/^=b2$/i.test(await p.inputValue('.xfx .fx')),'формула в Excel на латиница ('+await p.inputValue('.xfx .fx')+')');
 await p.keyboard.press('Escape');await p.locator('.xg td[data-r="7"][data-c="1"]').click();await p.keyboard.press('KeyD');const v=await p.inputValue('.xfx .fx');ok(v==='д','текст в клетка на кирилица (фонетична D → д): '+v);
 // мишка: бутонът „Затвори“ – с истински кликове, вкл. тройно щракване
 await p.evaluate(()=>{pointer='mouse';store.set('pointer','mouse');location.hash='base-1'});await W(300);await p.click('#tgo');await W(700);
 await p.locator('.bal').click();await W(1100);await p.click('#pfold',{clickCount:3});await W(1100);
 ok(await p.locator('.win').count()===1,'отваря се само един прозорец');
 await p.click('.win button');await W(1000);ok(await p.locator('.win').count()===0,'„Затвори“ затваря прозореца');
 ok(/влачене/i.test(await p.textContent('.tv-bub')),'туториалът продължава към влаченето');
 await b.close()})();
