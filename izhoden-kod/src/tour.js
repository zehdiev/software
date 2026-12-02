/* ===== Урок стъпка по стъпка (туториал) ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.tv-spot{position:fixed;z-index:3000;border-radius:10px;pointer-events:none;box-shadow:0 0 0 4000px rgba(20,28,36,.62);transition:all .25s ease;outline:4px solid #ffd54a;outline-offset:2px}
.tv-spot:after{content:'';position:absolute;inset:-10px;border-radius:14px;border:4px solid #ffd54a;animation:tvp 1.2s infinite}
@keyframes tvp{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}
.tv-hand{position:fixed;z-index:3002;width:58px;height:58px;pointer-events:none;transition:left .25s,top .25s;animation:tvh 1s infinite;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}
@keyframes tvh{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-6px)}}
.tv-bub{position:fixed;z-index:3003;background:#fff;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.4);padding:18px 20px;width:min(460px,calc(100vw - 24px));font-size:19px;line-height:1.45;transition:top .25s,left .25s}
.tv-bub .st{font:700 14px Montserrat,sans-serif;color:#b5501f;text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center}
.tv-bub .dots{display:flex;gap:5px}.tv-bub .dots i{width:10px;height:10px;border-radius:50%;background:#ddd}.tv-bub .dots i.on{background:#2b6a8a}.tv-bub .dots i.ok{background:#2e7d4f}
.tv-bub .tx b{background:#fff3b0;padding:0 3px;border-radius:3px}
.tv-bub .bt{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.tv-bub .bt button{border:0;border-radius:10px;padding:10px 14px;font:600 15px Inter,sans-serif;cursor:pointer;background:#f0ece3;color:#1f2a35}
.tv-bub .bt .ex{margin-left:auto;background:none;color:#888;font-weight:400}
.tv-bub.shake{animation:tvs .4s}
@keyframes tvs{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.tv-bub .warn{margin-top:10px;color:#b5501f;font-size:16px;font-weight:600;display:none}
.tv-bub.shake .warn{display:block}
.tv-ok{position:fixed;z-index:3004;left:50%;top:40%;transform:translate(-50%,-50%) scale(.6);background:#2e7d4f;color:#fff;font:700 30px Montserrat,sans-serif;padding:18px 34px;border-radius:18px;opacity:0;transition:all .2s;pointer-events:none}
.tv-ok.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.tintro{background:#fff;border:2px solid var(--blue);border-radius:16px;padding:22px;margin-bottom:16px;display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.tintro .ic{width:86px;height:86px;border-radius:20px;display:grid;place-items:center;color:#fff;font:700 40px Montserrat,sans-serif;flex:0 0 auto}
.tintro .bd{flex:1;min-width:240px}
.tintro h2{margin:0 0 6px;font-size:24px}
.tintro p{margin:0 0 4px;font-size:18px}
.tintro ul{margin:8px 0 0;padding-left:22px;font-size:17px}
.tintro .bt{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.tintro .big{font-size:20px;padding:14px 26px;border-radius:12px}
.tourmode .taskcol{display:none}
.tourmode .layout{grid-template-columns:minmax(0,1fr)!important}
.tdone{background:#e5f3ea;border:2px solid #7bc596;border-radius:16px;padding:18px 20px;margin-bottom:16px;font-size:18px}
.tdone h2{margin:0 0 6px;font-size:22px;color:#1d5a37}
`}));
const HAND='<svg viewBox="0 0 64 64"><path d="M22 4c3 0 5 2 5 5v17l2-1c3-1 5 0 6 2l1 1c3-1 5 0 6 2 3-1 6 1 6 4v12c0 9-6 16-15 16h-4c-6 0-10-3-13-8L8 39c-2-3-1-6 2-7s5 0 7 2l0-25c0-3 2-5 5-5z" fill="#fff" stroke="#1f2a35" stroke-width="3" stroke-linejoin="round"/></svg>';
let TV=null;
// Блокира кликове извън осветеното място
['pointerdown','mousedown','click','dblclick','touchstart'].forEach(ev=>document.addEventListener(ev,e=>{
  if(!TV||!TV.cur)return;const t=e.target;
  if(t.closest&&(t.closest('.tv-bub')||t.closest('.toast')))return;
  const els=TV.els();if(els.some(x=>x&&x.contains(t))){if(ev==='click')TV.clicked=true;return}
  if(TV.step.free&&TV.step.free().some(x=>x&&x.contains(t)))return;
  e.preventDefault();e.stopPropagation();
  if(ev==='pointerdown'){const b=$('.tv-bub');if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}}
},true));
const TT={can:'speechSynthesis' in window,say(t){if(!this.can)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='bg-BG';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>/^bg/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}};
function startTour(steps,api,onEnd){
  endTour();
  const spot=el('<div class="tv-spot"></div>'),bub=el('<div class="tv-bub"></div>'),ok=el('<div class="tv-ok">✓ Браво!</div>');
  document.body.append(spot,bub,ok);
  let k=0,raf,busy=false;
  TV={cur:true,step:steps[0],els:()=>{const r=TV.step.target(api);return (Array.isArray(r)?r:[r]).filter(Boolean)}};
  const isDone=()=>TV.step.done?TV.step.done(api):TV.clicked;
  function show(){
    TV.step=steps[k];busy=false;TV.clicked=false;TV.k=k;
    while(TV.step.done&&TV.step.done(api)&&k<steps.length-1){k++;TV.step=steps[k];TV.k=k}
    bub.innerHTML=`<div class="st"><span>Стъпка ${k+1} от ${steps.length}</span><span class="dots">${steps.map((_,j)=>`<i class="${j<k?'ok':j===k?'on':''}"></i>`).join('')}</span></div><div class="tx">${dv(TV.step.text)}</div><div class="warn">Натиснете там, където свети жълтата рамка.</div><div class="bt">${TT.can?'<button data-a="say">🔊 Прочети на глас</button>':''}<button class="ex" data-a="exit">Спри урока</button></div>`;
    $$('[data-a]',bub).forEach(b=>b.onclick=()=>{if(b.dataset.a==='say')TT.say(dv(TV.step.text));else{endTour();onEnd&&onEnd(false)}});
    const els=TV.els();if(els[0]&&!TV.step.noScroll)els[0].scrollIntoView({block:'center',behavior:'smooth'});
    if(store.get('voice',false))TT.say(dv(TV.step.text));
  }
  function place(){
    if(!TV)return;const els=TV.els();
    if(els.length){const rs=els.map(e=>e.getBoundingClientRect());const L=Math.min(...rs.map(r=>r.left))-6,T=Math.min(...rs.map(r=>r.top))-6,R=Math.max(...rs.map(r=>r.right))+6,B=Math.max(...rs.map(r=>r.bottom))+6;
      Object.assign(spot.style,{left:L+'px',top:T+'px',width:(R-L)+'px',height:(B-T)+'px',display:'block'});
      const bh=bub.offsetHeight,bw=bub.offsetWidth,vh=innerHeight,vw=innerWidth,G=16,cx=(L+R)/2,cy=(T+B)/2;
      const clampX=x=>Math.max(12,Math.min(vw-bw-12,x)),clampY=y=>Math.max(64,Math.min(vh-bh-10,y));
      const cand=[[clampX(cx-bw/2),B+G],[clampX(cx-bw/2),T-bh-G],[R+G,clampY(cy-bh/2)],[L-bw-G,clampY(cy-bh/2)],[12,vh-bh-10],[vw-bw-12,vh-bh-10],[12,64],[vw-bw-12,64]];
      const fits=([x,y])=>x>=8&&y>=60&&x+bw<=vw-8&&y+bh<=vh-6;
      const over=([x,y])=>x<R&&x+bw>L&&y<B&&y+bh>T;
      const hitC=([x,y])=>cx>=x&&cx<=x+bw&&cy>=y&&cy<=y+bh;
      let pos=cand.find(c=>fits(c)&&!over(c))||cand.find(c=>fits(c)&&!hitC(c))||cand[4];
      let left=pos[0],top=pos[1];
      bub.style.top=top+'px';bub.style.left=left+'px';
    }else{spot.style.display='none';bub.style.top=(innerHeight-bub.offsetHeight)/2+'px';bub.style.left=(innerWidth-bub.offsetWidth)/2+'px'}
    if(!busy&&isDone()){busy=true;ok.classList.add('on');setTimeout(()=>{ok.classList.remove('on');k++;if(k>=steps.length){endTour();onEnd&&onEnd(true)}else show()},750)}
    raf=requestAnimationFrame(place);
  }
  TV.stop=()=>{cancelAnimationFrame(raf);spot.remove();bub.remove();ok.remove();try{speechSynthesis.cancel()}catch(e){}};
  show();place();
}
function endTour(){if(TV){TV.stop();TV=null}}
window.addEventListener('hashchange',endTour);

/* ----- Модул „Първи стъпки“: мишка ----- */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.play{position:relative;height:430px;background:linear-gradient(160deg,#dff0ff,#f7fbff);border-radius:12px;border:1px solid var(--line);overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
.play .bal{position:absolute;width:70px;height:86px;cursor:pointer;transition:transform .15s}
.play .bal:hover{transform:scale(1.08)}
.play .bal svg{width:100%;height:100%}
.play .pop{position:absolute;font:700 22px Montserrat;color:#b5501f;pointer-events:none;animation:popf .6s forwards}
@keyframes popf{to{opacity:0;transform:translateY(-30px)}}
.play .ico{position:absolute;width:96px;text-align:center;font-size:15px;cursor:pointer;padding:6px;border-radius:8px}
.play .ico:hover{background:rgba(43,106,138,.12)}
.play .ico svg{width:64px;height:64px;display:block;margin:0 auto 4px}
.play .ico.drag{opacity:.85;z-index:5;cursor:grabbing}
.play .ico.hot{background:rgba(46,125,79,.18);outline:2px dashed #2e7d4f}
.play .win{position:absolute;left:30%;top:22%;width:40%;background:#fff;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.3);padding:14px;font-size:16px;z-index:4}
.play .cnt{position:absolute;right:12px;top:10px;background:#fff;border-radius:10px;padding:6px 12px;font-weight:600;box-shadow:0 1px 4px rgba(0,0,0,.15)}
`}));

/* --- клавиатура --- */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.kb{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px}
.kb textarea{width:100%;min-height:120px;font:22px/1.5 Inter,sans-serif;padding:10px;border:2px solid #9fb6c8;border-radius:10px;resize:vertical}
.kb textarea:focus{outline:none;border-color:#2b6a8a;box-shadow:0 0 0 3px #2b6a8a33}
.keys{margin-top:12px;display:grid;gap:5px;user-select:none}
.keys .r{display:flex;gap:5px}
.keys span{flex:1;height:38px;border:1px solid #c9c2b1;border-bottom-width:3px;border-radius:7px;background:#faf8f3;display:grid;place-items:center;font-size:12px;color:#555;transition:background .1s}
.keys span.w2{flex:2}.keys span.w3{flex:3}.keys span.w6{flex:7}
.keys span.lab{font-weight:700;color:#1f2a35;background:#fff3cf}
.keys span.on{background:#2b6a8a;color:#fff}
.kb .lang{font-size:13px;color:var(--muted);margin-top:6px}
.scr{height:380px;overflow-y:auto;background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px 20px;font-size:17px;line-height:1.6}
.scr .boxn{display:inline-block;width:48px;height:48px;border:2px solid #9fb6c8;border-radius:8px;margin:4px;text-align:center;line-height:44px;font-weight:700;cursor:pointer;background:#f6f9fc}
.scr .boxn.hit{background:#2e7d4f;color:#fff;border-color:#2e7d4f}
`}));
function keyboardSim(host){
  const st={max:''};
  const EN={Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/'};
  const lab=c=>{if(/^Digit/.test(c))return c.slice(5);const m=kbLayout!=='en'&&KBMAP[kbLayout][c];if(m)return m.toUpperCase();if(/^Key/.test(c))return c.slice(3);return EN[c]||''};
  const R=[['Backquote','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Minus','Equal',['⌫ Backspace','w3 lab','Backspace']],
   [['Tab','w2','Tab'],'KeyQ','KeyW','KeyE','KeyR','KeyT','KeyY','KeyU','KeyI','KeyO','KeyP','BracketLeft','BracketRight','Backslash'],
   [['Caps Lock','w2','CapsLock'],'KeyA','KeyS','KeyD','KeyF','KeyG','KeyH','KeyJ','KeyK','KeyL','Semicolon','Quote',['Enter ↵','w2 lab','Enter']],
   [['⇧ Shift','w3 lab','ShiftLeft'],'KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM','Comma','Period','Slash',['⇧ Shift','w3 lab','ShiftRight']],
   [['Ctrl','w2','ControlLeft'],['Alt','w2','AltLeft'],['Интервал','w6 lab','Space'],['Alt','w2','AltRight'],['Ctrl','w2','ControlRight']]];
  const b=el(`<div class="kb"><textarea spellcheck="false" placeholder="Щракнете тук и пишете…"></textarea><div class="lang">Клавиатура: <b>${KBN[kbLayout]}</b> – буквите на картинката са според тази настройка. Смяна: бутона <b>⚙ Настройки</b> горе.${kbLayout==='bds'?' В БДС точката е на клавиша <b>=</b>, а запетаята – на <b>Q</b>.':''}</div><div class="keys">${R.map(r=>`<div class="r">${r.map(k=>Array.isArray(k)?`<span class="${k[1]}" data-c="${k[2]}">${k[0]}</span>`:`<span data-c="${k}">${esc(lab(k))}</span>`).join('')}</div>`).join('')}</div></div>`);
  host.appendChild(b);const ta=$('textarea',b);st.ta=ta;
  ta.addEventListener('input',()=>{if(ta.value.length>st.max.length||ta.value.includes('грешкаа'))st.max=ta.value;if(/грешкаа/.test(ta.value))st.extra=true});
  const lit=(c,on)=>{const k=$(`[data-c="${c}"]`,b);if(k)k.classList.toggle('on',on)};
  ta.addEventListener('keydown',e=>{lit(e.code,true);if(e.key==='Backspace')st.bs=(st.bs||0)+1;if(e.key==='Enter')st.enter=true});ta.addEventListener('keyup',e=>lit(e.code,false));
  return st;
}
function scrollSim(host){
  const st={found:false,hit:false,maxTop:0};
  let html='<h3 style="margin-top:0">Дълга страница</h3><p>Тази страница е по-дълга от екрана. За да видите долната част, <b>превъртете</b> ⟦с колелцето на мишката¦с два пръста по тъчпада⟧ или с плъзгача вдясно.</p>';
  for(let i=1;i<=12;i++){html+=`<p>Абзац ${i}. Читалището в с. Чепинци организира курсове, срещи и празници. Тук младежите се учат да работят с компютър, документи и интернет.</p>`;if(i===6)html+=`<p><b>Намерете квадратчето с числото 7 и щракнете върху него:</b><br>${[3,9,1,4,7,2,8].map(n=>`<span class="boxn" data-n="${n}">${n}</span>`).join('')}</p>`}
  html+='<p style="text-align:center;margin-top:30px"><button class="btn primary" id="sfin">Намерих края!</button></p>';
  const b=el(`<div class="scr">${html}</div>`);host.appendChild(b);st.box=b;
  b.addEventListener('scroll',()=>{st.maxTop=Math.max(st.maxTop,b.scrollTop);if(st.found&&b.scrollTop<30)st.backTop=true});
  $('#sfin',b).onclick=()=>{st.found=true;toast('Браво! Стигнахте края на страницата.')};
  $$('.boxn',b).forEach(x=>x.onclick=()=>{$$('.boxn',b).forEach(y=>y.classList.remove('hit'));x.classList.add('hit');st.box7=x.dataset.n==='7';st.picked=x.dataset.n});
  return st;
}
const BALC=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa'];
function mouseSim(host){
  const st={pops:0,opened:false,binned:0};
  const P=el(`<div class="play"><div class="cnt">Спукани балони: <span id="pc">0</span></div></div>`);host.appendChild(P);
  function balloon(x,y,c){const b=el(`<div class="bal" style="left:${x}%;top:${y}%"><svg viewBox="0 0 70 86"><ellipse cx="35" cy="33" rx="28" ry="32" fill="${c}"/><path d="M35 65l-5 7h10z" fill="${c}"/><path d="M35 72q-6 8 0 14" stroke="#555" fill="none"/><ellipse cx="25" cy="22" rx="6" ry="9" fill="#fff" opacity=".4"/></svg></div>`);
    b.onclick=()=>{st.pops++;$('#pc',P).textContent=st.pops;const p=el(`<div class="pop" style="left:${x}%;top:${y}%">Пук!</div>`);P.appendChild(p);setTimeout(()=>p.remove(),600);b.remove();setTimeout(()=>{if(P.isConnected)balloon(8+Math.random()*30,8+Math.random()*45,BALC[st.pops%5])},700)};
    P.appendChild(b);return b}
  balloon(14,14,'#e53935');
  const folder=el(`<div class="ico" id="pfold" style="left:58%;top:8%">${WICON.dir}Снимки</div>`);P.appendChild(folder);
  let last=0;folder.addEventListener('click',()=>{const t=Date.now();if(t-last<500&&!$('.win',P)){last=0;st.opened=true;const w=el('<div class="win"><b>Папка „Снимки“</b><p style="margin:8px 0">Папката е отворена! Отворихте я с двойно щракване.</p><button class="btn primary">Затвори</button></div>');P.appendChild(w);$('button',w).onclick=e=>{e.stopPropagation();w.remove()};return}last=t});
  folder.addEventListener('dblclick',e=>e.preventDefault());
  const bin=el(`<div class="ico" id="pbin" style="left:76%;top:62%">${WICON.bin}Кошче</div>`);P.appendChild(bin);
  ['стар файл.docx','чернова.docx'].forEach((n,i)=>{const f=el(`<div class="ico pfile" style="left:${12+i*18}%;top:64%">${iconFor({t:'docx'})}${n}</div>`);P.appendChild(f);
    f.addEventListener('pointerdown',e=>{e.preventDefault();try{f.setPointerCapture(e.pointerId)}catch(_){}const pr=P.getBoundingClientRect(),fr=f.getBoundingClientRect(),dx=e.clientX-fr.left,dy=e.clientY-fr.top;f.classList.add('drag');
      const over=ev=>{const br=bin.getBoundingClientRect();return ev.clientX>br.left-10&&ev.clientX<br.right+10&&ev.clientY>br.top-10&&ev.clientY<br.bottom+10};
      f.onpointermove=ev=>{f.style.left=(ev.clientX-pr.left-dx)+'px';f.style.top=(ev.clientY-pr.top-dy)+'px';bin.classList.toggle('hot',over(ev))};
      f.onpointerup=ev=>{f.onpointermove=null;f.classList.remove('drag');bin.classList.remove('hot');if(over(ev)){f.remove();st.binned++;toast('Файлът е в кошчето.')}}})});
  st.P=P;return st;
}
addModule({id:'base',name:'Първи стъпки',sub:'Мишка или тъчпад, клавиатура, превъртане',letter:'●',color:'#2e7d4f',
 intro:'За съвсем начинаещи: мишка или тъчпад, клавиатура и превъртане.',
 lessons:[
 {id:'base1',title:'Мишка и тъчпад: щракване, двойно щракване, влачене',plan:'Б2 1.1 – Работно пространство в Windows',
  learn:['какво е <b>щракване</b>','какво е <b>двойно щракване</b>','как се <b>влачи</b> нещо с ⟦мишката¦тъчпада⟧'],
  theory:`⟦<ul><li><b>Мишката</b> се държи с дясната ръка; показалецът е на левия бутон.</li><li><b>Щракване</b> – натискате веднъж левия бутон. Така избирате нещо.</li><li><b>Двойно щракване</b> – два бързи натискания. Така отваряте папка или файл.</li><li><b>Влачене</b> – натискате, задържате, местите и пускате. Така премествате нещо.</li></ul>¦<ul><li><b>Тъчпадът</b> е гладкото квадратче под клавиатурата на лаптопа. Плъзгате пръст по него – стрелката се мести.</li><li><b>Щракване</b> – почуквате веднъж с пръст по тъчпада (или натискате долния ляв ъгъл, докато щракне).</li><li><b>Двойно щракване</b> – почуквате два пъти бързо. Така отваряте папка или файл.</li><li><b>Влачене</b> – натискате долния ляв ъгъл и не пускате, а с друг пръст плъзгате. Или: почуквате два пъти и при второто почукване не вдигате пръста, а плъзгате.</li></ul>⟧`,
  goal:`<ul><li>Спукайте <b>5 балона</b>.</li><li>Отворете папката <b>Снимки</b>.</li><li>Преместете <b>двата файла</b> в <b>Кошчето</b>.</li></ul>`,
  pc:['⟦Щракване: ляв бутон веднъж.¦Щракване: почукване веднъж по тъчпада.⟧','⟦Двойно щракване: ляв бутон два пъти бързо.¦Двойно щракване: почукване два пъти бързо.⟧','⟦Влачене: натиснете, задръжте, преместете, пуснете.¦Влачене: натиснете долния ляв ъгъл, задръжте и плъзнете с друг пръст.⟧'],
  sim:h=>mouseSim(h),
  tour:[
   {text:'⟦Хванете мишката с дясната ръка. Когато я местите по масата, стрелката на екрана също се мести.<br><br>Преместете стрелката върху <b>балона</b> и натиснете веднъж <b>левия бутон</b>. Това се казва <b>щракване</b>.¦Плъзнете пръст по <b>тъчпада</b> (гладкото квадратче под клавиатурата) – стрелката на екрана се мести.<br><br>Преместете стрелката върху <b>балона</b> и <b>почукайте веднъж</b> с пръст по тъчпада. Това се казва <b>щракване</b>.⟧',target:s=>$('.bal',s.P),done:s=>s.pops>=1},
   {text:'Браво! Сега <b>двойно щракване</b>: ⟦натиснете левия бутон <b>два пъти бързо</b>¦почукайте <b>два пъти бързо</b> по тъчпада⟧ върху папката <b>Снимки</b>. Така се отварят папки и файлове.',target:s=>$('#pfold',s.P),done:s=>s.opened,act:async s=>{tap($('#pfold',s.P));await sleep(60);tap($('#pfold',s.P))}},
   {text:'Затворете папката с бутона <b>Затвори</b>.',target:s=>$('.win button',s.P),done:s=>!$('.win',s.P)},
   {text:'Сега <b>влачене</b>. ⟦Натиснете върху файла <b>стар файл.docx</b> и <b>задръжте</b> бутона. Без да пускате, преместете мишката до <b>Кошчето</b> и пуснете.¦Поставете стрелката върху файла <b>стар файл.docx</b>. Натиснете <b>долния ляв ъгъл</b> на тъчпада и <b>не пускайте</b>. С друг пръст плъзнете стрелката до <b>Кошчето</b> и пуснете.⟧',target:s=>[$('.pfile',s.P),$('#pbin',s.P)],done:s=>s.binned>=1,act:s=>{const f=$('.pfile',s.P),b=$('#pbin',s.P).getBoundingClientRect(),r=f.getBoundingClientRect(),o=(x,y)=>({bubbles:true,clientX:x,clientY:y,pointerId:1});f.dispatchEvent(new PointerEvent('pointerdown',o(r.left+10,r.top+10)));f.dispatchEvent(new PointerEvent('pointermove',o(b.left+20,b.top+20)));f.dispatchEvent(new PointerEvent('pointerup',o(b.left+20,b.top+20)))}},
  ],
  check:s=>{const e=[];W(e,s.pops>=5,`Спукани са ${s.pops} от 5 балона.`);W(e,s.opened,'Папката „Снимки“ не е отворена (двойно щракване).');W(e,s.binned>=2,'Не двата файла са в Кошчето.');return e}},
 {id:'base2',title:'Клавиатурата: писане, главни букви, поправяне',plan:'Б1 1.1 – Писане на клавиатура · Б2 2.1 – Въвеждане на текст',
  learn:['как се пише с клавиатурата','как се пише <b>главна буква</b>','как се минава на <b>нов ред</b> и как се <b>изтрива</b>'],
  theory:`<ul><li>Щракнете в полето – появява се мигаща черта (<b>курсор</b>). Там се появяват буквите.</li><li><kbd>Shift</kbd> + буква – <b>главна буква</b>.</li><li><b>Интервал</b> – дългият клавиш долу; разделя думите.</li><li><kbd>Enter</kbd> – нов ред. <kbd>Backspace</kbd> – изтрива последната буква.</li><li>Ако излизат латински букви, сменете езика от <b>⚙ Настройки</b> горе (или на компютъра с <kbd>Alt</kbd>+<kbd>Shift</kbd>).</li></ul>`,
  goal:`<p>Изтрийте всичко в полето и напишете точно, на 2 реда:</p><div class="paper" style="font-size:16px">Казвам се Мария Петрова.<br>Живея в Чепинци.</div>`,
  pc:['Щракнете в полето.','Главна буква: <kbd>Shift</kbd> + буквата.','Нов ред: <kbd>Enter</kbd>. Грешка: <kbd>Backspace</kbd>.'],
  sim:h=>keyboardSim(h),
  check:s=>{const v=s.ta.value.replace(/\r/g,'').split('\n').map(x=>x.trim()).filter(Boolean),e=[];W(e,v[0]==='Казвам се Мария Петрова.',`Първият ред трябва да е „Казвам се Мария Петрова.“${v[0]?` (сега: „${esc(v[0])}“)`:''}`);W(e,v[1]==='Живея в Чепинци.',`Вторият ред трябва да е „Живея в Чепинци.“${v[1]?` (сега: „${esc(v[1])}“)`:''}`);W(e,v.length<=2,'Има повече от 2 реда – изтрийте излишното.');return e}},
 {id:'base3',title:'Превъртане на страница',plan:'Б2 1.1 – Работно пространство · Б2 1.2 – Работа в интернет',
  learn:['какво е <b>превъртане</b>','как се превърта ⟦с <b>колелцето</b> на мишката¦с <b>два пръста</b> по тъчпада⟧'],
  theory:`<ul><li>Когато страницата е по-дълга от екрана, долната част е скрита.</li><li>⟦<b>Колелцето</b> на мишката: към себе си – страницата слиза надолу; от себе си – качва се нагоре.¦<b>Тъчпад</b>: сложете <b>два пръста</b> един до друг и ги плъзнете нагоре или надолу – страницата се мести.⟧</li><li>Може и с плъзгача вдясно или с клавишите <kbd>↓</kbd> <kbd>↑</kbd>.</li></ul>`,
  goal:`<ul><li>Намерете квадратчето с числото <b>7</b> и щракнете върху него.</li><li>Стигнете края на страницата и натиснете <b>Намерих края!</b></li></ul>`,
  pc:['Поставете стрелката върху текста.','⟦Въртете колелцето на мишката.¦Плъзнете два пръста по тъчпада.⟧'],
  sim:h=>scrollSim(h),
  check:s=>{const e=[];W(e,s.box7,s.picked?`Щракнахте ${s.picked}, а трябва 7.`:'Не сте щракнали квадратчето със 7.');W(e,s.found,'Не сте натиснали „Намерих края!“.');return e}},
 ]});
MODS.unshift(MODS.pop());

