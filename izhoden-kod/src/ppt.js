/* ===== Модул: PowerPoint ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.pw{display:grid;grid-template-columns:130px minmax(0,1fr);gap:10px;padding:10px;background:#e6e6e6}
@media(max-width:700px){.pw{grid-template-columns:minmax(0,1fr)}.pthumbs{order:2;flex-direction:row!important;overflow-x:auto;max-height:none!important}.pthumbs .th{width:110px;flex:0 0 auto}}
.pthumbs{display:flex;flex-direction:column;gap:8px;max-height:460px;overflow:auto}
.pthumbs .th{display:flex;gap:4px;align-items:flex-start;cursor:pointer;font-size:11px;color:#555;background:none;border:0;padding:0;text-align:left}
.pthumbs .th .sl{border:2px solid transparent;flex:1;pointer-events:none}
.pthumbs .th.on .sl{border-color:#c43e1c}
.pthumbs .add{border:1px dashed #999;background:#f6f6f6;border-radius:4px;padding:6px;font-size:12px;cursor:pointer}
.sl{position:relative;aspect-ratio:16/9;container-type:inline-size;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.25);background:#fff;color:#222;font-family:Inter,Arial,sans-serif}
.sl .ti,.sl .su,.sl .bo{position:absolute;outline:none;overflow:hidden;word-break:break-word}
.sl.L-title .ti{left:8%;right:8%;top:28%;height:26%;font-size:6cqw;font-weight:700;text-align:center;display:flex;align-items:flex-end;justify-content:center}
.sl.L-title .su{left:15%;right:15%;top:57%;height:16%;font-size:3cqw;text-align:center}
.sl.L-content .ti,.sl.L-only .ti{left:6%;right:6%;top:6%;height:18%;font-size:4.4cqw;font-weight:700;display:flex;align-items:center}
.sl.L-content .bo{left:6%;right:6%;top:27%;bottom:6%;font-size:2.9cqw;line-height:1.35}
.sl .bo ul{margin:0;padding-left:1.2em}.sl .bo li{margin:.2em 0}
.sl [contenteditable]{cursor:text}
.sl [contenteditable]:empty:before{content:attr(data-ph);color:currentColor;opacity:.45;font-weight:400}
.sl.ed .ti,.sl.ed .su,.sl.ed .bo{border:1px dashed rgba(127,127,127,.5)}
.sl .ti.sel,.sl .su.sel,.sl .bo.sel{border:1.5px solid #c43e1c}
.sl .sh{position:absolute;touch-action:none;cursor:move}
.sl .sh svg,.sl .sh img{width:100%;height:100%;display:block;pointer-events:none}
.sl .sh.sel{outline:1.5px solid #c43e1c;outline-offset:2px}
.sl .acc{position:absolute;left:0;right:0;bottom:0;height:3%}
.pmain{min-width:0}
.pnotes{margin-top:8px;background:#fff;border:1px solid #ccc;border-radius:4px;min-height:54px;padding:6px 10px;font-size:14px;outline:none}
.pnotes:empty:before{content:'Щракнете, за да добавите бележки към слайда';color:#999}
.pnotes:focus{border-color:#c43e1c}
.psw{display:inline-block;width:22px;height:22px;border-radius:4px;border:1px solid #999;vertical-align:middle}
.pshow{position:fixed;inset:0;background:#000;z-index:1000;display:flex;align-items:center;justify-content:center;cursor:pointer}
.pshow .sl{width:min(100vw,177.7vh);box-shadow:none}
.pshow .hint{position:fixed;bottom:10px;left:0;right:0;text-align:center;color:#aaa;font-size:13px;pointer-events:none}
.pshow .end{color:#fff;font-size:18px;text-align:center;padding:20px}
.pshow .esc{position:fixed;top:10px;right:10px;background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:6px;padding:8px 12px;cursor:pointer;z-index:2}
@keyframes t-fade{from{opacity:0}}@keyframes t-push{from{transform:translateX(100%)}}@keyframes t-cover{from{transform:translateY(-100%)}}@keyframes t-zoom{from{transform:scale(.3);opacity:0}}
@keyframes a-appear{from{opacity:0}to{opacity:1}}@keyframes a-fly{from{transform:translateY(120%);opacity:0}}
.tr-fade{animation:t-fade .7s}.tr-push{animation:t-push .6s ease-out}.tr-cover{animation:t-cover .6s ease-out}.tr-zoom{animation:t-zoom .6s}
.an-wait{visibility:hidden}.an-appear{animation:a-appear .05s}.an-fade{animation:t-fade .8s}.an-fly{animation:a-fly .7s ease-out}.an-zoom{animation:t-zoom .6s}
`}));
const PTHEMES={
  office:{name:'Office',bg:'#ffffff',fg:'#222',acc:'#c43e1c',font:'Inter,Arial,sans-serif'},
  ion:{name:'Йон',bg:'#1b5e6e',fg:'#ffffff',acc:'#f2b134',font:'Montserrat,Arial,sans-serif'},
  retro:{name:'Ретро',bg:'#f4ecd8',fg:'#5a3e2b',acc:'#b5501f',font:'Georgia,serif'},
  night:{name:'Нощ',bg:'linear-gradient(135deg,#1f2a44,#3b4d7a)',fg:'#f3f3f3',acc:'#7fd1ff',font:'Inter,Arial,sans-serif'},
};
const PSHAPES={
  rect:'<svg viewBox="0 0 100 60" preserveAspectRatio="none"><rect x="1" y="1" width="98" height="58" fill="F" stroke="#00000033"/></svg>',
  round:'<svg viewBox="0 0 100 60" preserveAspectRatio="none"><rect x="1" y="1" width="98" height="58" rx="12" fill="F" stroke="#00000033"/></svg>',
  ellipse:'<svg viewBox="0 0 100 60" preserveAspectRatio="none"><ellipse cx="50" cy="30" rx="49" ry="29" fill="F" stroke="#00000033"/></svg>',
  arrow:'<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M1 18h62V2l36 28-36 28V42H1z" fill="F" stroke="#00000033"/></svg>',
  star:'<svg viewBox="0 0 100 100"><path d="M50 3l14 30 33 4-24 23 6 33-29-16-29 16 6-33L3 37l33-4z" fill="F" stroke="#00000033"/></svg>',
};
const PSHN={rect:'Правоъгълник',round:'Заоблен правоъгълник',ellipse:'Елипса',arrow:'Стрелка',star:'Звезда'};
const PCOLORS=['#4472c4','#ed7d31','#a5a5a5','#ffc000','#5b9bd5','#70ad47','#c00000','#7030a0','#ffffff','#000000'];
const TRN={none:'Няма',fade:'Избледняване',push:'Изтласкване',cover:'Покриване',zoom:'Мащабиране'};
const ANN={none:'Няма',appear:'Появяване',fade:'Избледняване',fly:'Влитане',zoom:'Мащабиране'};

function pSlide(o){return Object.assign({layout:'content',title:'',sub:'',body:'',notes:'',shapes:[],trans:'none',anim:{}},o)}
function pptSim(host,cfg){
  const st={slides:(cfg.slides||[pSlide({layout:'title'})]).map(s=>pSlide(JSON.parse(JSON.stringify(s)))),cur:0,sel:null,theme:cfg.theme||'office',bg:null,showDone:false,showStarted:false,cfg};
  const app=el('<div class="app"></div>');host.appendChild(app);
  const S=()=>st.slides[st.cur];
  let saved=null;
  document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&app.contains(s.anchorNode)&&s.anchorNode.parentElement&&s.anchorNode.parentElement.closest('.sl [contenteditable]'))saved=s.getRangeAt(0).cloneRange()});
  function exec(c){const e=saved&&saved.startContainer.parentElement&&saved.startContainer.parentElement.closest('[contenteditable]');if(!e){toast('Първо маркирайте текст на слайда.');return}e.focus();const s=getSelection();s.removeAllRanges();s.addRange(saved);document.execCommand(c);syncFrom(e)}
  const menu=(b,title,items,fn,cols=1)=>{const p=popup(b,app,`<h5>${title}</h5><div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${items.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div>`);$$('button',p).forEach(x=>x.onclick=()=>{p.remove();fn(x.dataset.k)})};
  const LAY=[['title','Заглавен слайд'],['content','Заглавие и съдържание'],['only','Само заглавие'],['blank','Празен']];
  const home=[
    {id:'new',html:'<b>+</b> Нов слайд ▾',title:'Нов слайд',run:b=>menu(b,'Оформление на новия слайд',LAY,k=>{st.slides.splice(st.cur+1,0,pSlide({layout:k,trans:S().trans}));st.cur++;st.sel=null;draw()})},
    {id:'lay',html:'Оформление ▾',title:'Оформление на слайда',run:b=>menu(b,'Оформление',LAY,k=>{S().layout=k;draw()})},'|',
    {id:'b',html:'<span class="t">B</span>',title:'Удебелен',run:()=>exec('bold')},{id:'i',html:'<span class="t" style="font-style:italic">I</span>',title:'Курсив',run:()=>exec('italic')},{id:'u',html:'<span class="t" style="text-decoration:underline">U</span>',title:'Подчертан',run:()=>exec('underline')},'|',
    {id:'fill',html:'<span class="psw" style="background:linear-gradient(135deg,#4472c4,#ffc000)"></span> Запълване ▾',title:'Запълване на фигура',run:b=>{const sh=selShape();if(!sh){toast('Първо изберете фигура на слайда.');return}menu(b,'Запълване на фигура',PCOLORS.map(c=>[c,`<span class="psw" style="background:${c}"></span>`]),c=>{sh.fill=c;draw()},5)}},
    {id:'up',html:'↑',title:'Премести слайда нагоре',run:()=>{const i=st.cur;if(i>0){[st.slides[i-1],st.slides[i]]=[st.slides[i],st.slides[i-1]];st.cur--;draw()}}},
    {id:'down',html:'↓',title:'Премести слайда надолу',run:()=>{const i=st.cur;if(i<st.slides.length-1){[st.slides[i+1],st.slides[i]]=[st.slides[i],st.slides[i+1]];st.cur++;draw()}}},
    {id:'dup',html:'⧉ Дублирай',title:'Дублирай слайда',run:()=>{st.slides.splice(st.cur+1,0,JSON.parse(JSON.stringify(S())));st.cur++;st.sel=null;draw();toast('Слайдът е дублиран.')}},
    {id:'del',html:'✕ Изтрий',title:'Изтриване на избрания обект или слайд',run:()=>{const sh=selShape();if(sh){S().shapes=S().shapes.filter(x=>x!==sh);st.sel=null;draw()}else if(st.slides.length>1){st.slides.splice(st.cur,1);st.cur=Math.max(0,st.cur-1);draw();toast('Слайдът е изтрит.')}}}];
  const ins=[
    {id:'shape',html:'<svg viewBox="0 0 20 20"><rect x="2" y="9" width="8" height="8" fill="#4472c4"/><circle cx="13" cy="7" r="5" fill="#ed7d31"/></svg> Фигури ▾',title:'Фигури',run:b=>menu(b,'Фигури',Object.keys(PSHAPES).map(k=>[k,`<span style="display:inline-block;width:40px;height:24px">${PSHAPES[k].replace(/F/g,'#4472c4')}</span><br><small>${PSHN[k]}</small>`]),k=>addShape({type:k}),3)},
    {id:'pic',html:'<svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="8" r="1.8" fill="currentColor"/><path d="M3 16l5-5 3 3 3-4 4 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg> Картини ▾',title:'Картини',run:b=>menu(b,'Вмъкване на картина',Object.keys(WPICS).map(k=>[k,`<img src="${WPICS[k]}" style="height:34px;display:block;margin:0 auto 3px">${k}`]),k=>addShape({type:'pic',pic:k}),3)}];
  const design=Object.entries(PTHEMES).map(([k,t])=>({id:'th-'+k,html:`<span class="psw" style="background:${t.bg};border-color:${t.acc}"></span> ${t.name}`,title:'Тема '+t.name,run:()=>{st.theme=k;st.bg=null;draw();toast('Темата „'+t.name+'“ е приложена към всички слайдове.')},active:()=>st.theme===k}));
  design.push('|',{id:'bgc',html:'Формат на фона ▾',title:'Формат на фона',run:b=>menu(b,'Цвят на фона (за всички слайдове)',['#ffffff','#fdf2e3','#e8f4ea','#e6eefb','#fbe7ee','#222831','#1b3a4b','#4a1942'].map(c=>[c,`<span class="psw" style="background:${c}"></span>`]),c=>{st.bg=c;draw()},4)});
  const trans=Object.entries(TRN).map(([k,n])=>({id:'tr-'+k,html:n,title:'Преход: '+n,run:()=>{S().trans=k;draw();if(k!=='none')previewTrans()},active:()=>S().trans===k}));
  trans.push('|',{id:'trall',html:'⧉ Приложи за всички',title:'Приложи този преход към всички слайдове',run:()=>{const t=S().trans;st.slides.forEach(s=>s.trans=t);draw();toast('Преходът „'+TRN[t]+'“ е приложен за всички слайдове.')}});
  const anim=Object.entries(ANN).map(([k,n])=>({id:'an-'+k,html:n,title:'Анимация: '+n,run:()=>{if(!st.sel){toast('Първо щракнете обекта (заглавие, текст или фигура).');return}S().anim[st.sel]=k;draw();toast(k==='none'?'Анимацията е премахната.':'Анимация „'+n+'“ е добавена.')},active:()=>st.sel&&(S().anim[st.sel]||'none')===k}));
  const show=[{id:'start',html:'▶ От началото',title:'Прожекция от началото (F5)',run:()=>slideShow(0)},{id:'startc',html:'▷ От текущия слайд',title:'От текущия слайд (Shift+F5)',run:()=>slideShow(st.cur)}];
  const rb=ribbon(app,'#c43e1c',[{name:'Файл',tools:[{id:'saveas',html:'💾 Запиши като',title:'Запиши като',run:()=>saveDialog(app,st,{name:(cfg.fname||'Презентация1.pptx').replace(/\.\w+$/,''),types:[['pptx','Презентация на PowerPoint (*.pptx)'],['pdf','PDF (*.pdf)']]})},{id:'print',html:'🖶 Печат',title:'Печат',run:()=>printDialog(app,st)}]},{name:'Начало',tools:home},{name:'Вмъкване',tools:ins},{name:'Дизайн',tools:design},{name:'Преходи',tools:trans},{name:'Анимации',tools:anim},{name:'Прожекция',tools:show}],cfg.fname||'Презентация1.pptx',1);
  const pw=el('<div class="pw"><div class="pthumbs"></div><div class="pmain"><div class="stage"></div><div class="pnotes" contenteditable="true"></div><div class="small" style="margin-top:4px" id="pinfo"></div></div></div>');
  app.appendChild(pw);
  const thumbs=$('.pthumbs',pw),stage=$('.stage',pw),notes=$('.pnotes',pw);
  notes.addEventListener('input',()=>{S().notes=notes.innerText});
  function selShape(){return S().shapes.find(x=>x.id===st.sel)}
  function addShape(o){const id='s'+Math.random().toString(36).slice(2,7);S().shapes.push(Object.assign({id,x:60-(S().shapes.length%3)*22,y:55-(S().shapes.length%2)*12,w:o.type==='star'?14:22,h:o.type==='star'?25:20,fill:'#4472c4'},o));st.sel=id;draw();toast('Обектът е вмъкнат. Може да го преместите с плъзгане.')}
  function slideHTML(s,ed){
    const t=PTHEMES[st.theme];const bg=st.bg||t.bg;
    const ce=(cls,f,ph)=>`<div class="${cls} ${ed&&st.sel===f?'sel':''}" data-f="${f}" ${ed?`contenteditable="true" data-ph="${ph}"`:''}>${s[f]}</div>`;
    let h=`<div class="sl L-${s.layout} ${ed?'ed':''}" style="background:${bg};color:${t.fg};font-family:${t.font}">`;
    if(s.layout!=='blank')h+=ce('ti','title','Щракнете, за да добавите заглавие');
    if(s.layout==='title')h+=ce('su','sub','Щракнете, за да добавите подзаглавие');
    if(s.layout==='content')h+=ce('bo','body','Щракнете, за да добавите текст');
    s.shapes.forEach(x=>{const inner=x.type==='pic'?`<img src="${WPICS[x.pic]}" alt="${x.pic}">`:x.type==='text'?`<div style="font-size:2.6cqw;padding:2%;border:1px dashed currentColor;height:100%">${esc(x.text)}</div>`:PSHAPES[x.type].replace(/F/g,x.fill);
      h+=`<div class="sh ${ed&&st.sel===x.id?'sel':''}" data-id="${x.id}" style="left:${x.x}%;top:${x.y}%;width:${x.w}%;height:${x.h}%">${inner}</div>`});
    return h+`<div class="acc" style="background:${t.acc}"></div></div>`;
  }
  function draw(){
    thumbs.innerHTML='';
    st.slides.forEach((s,i)=>{const b=el(`<button class="th ${i===st.cur?'on':''}"><span>${i+1}${s.trans!=='none'?'<br>★':''}</span>${slideHTML(s,false)}</button>`);b.onclick=()=>{st.cur=i;st.sel=null;draw()};thumbs.appendChild(b)});
    const add=el('<button class="add">+ Нов слайд</button>');add.onclick=()=>{st.slides.splice(st.cur+1,0,pSlide({layout:'content',trans:S().trans}));st.cur++;st.sel=null;draw()};thumbs.appendChild(add);
    stage.innerHTML=slideHTML(S(),true);
    const sl=$('.sl',stage);
    if(S().layout==='content'){const bo=$('.bo',sl);if(!bo.innerHTML.trim())bo.innerHTML='';}
    $$('[contenteditable]',sl).forEach(e=>{
      e.addEventListener('focus',()=>{st.sel=e.dataset.f;$$('.sel',sl).forEach(x=>x!==e&&x.classList.remove('sel'));e.classList.add('sel');rb.refresh()});
      e.addEventListener('input',()=>syncFrom(e));
      if(e.dataset.f==='body')e.addEventListener('input',()=>{if(e.querySelector('ul')||!e.textContent.trim())return;const lines=[];e.childNodes.forEach(n=>{const t=n.textContent;if(t.trim())lines.push(t)});e.innerHTML='<ul>'+lines.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';const r=document.createRange();r.selectNodeContents(e.querySelector('li:last-child'));r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);syncFrom(e)});
    });
    $$('.sh',sl).forEach(d=>{
      d.addEventListener('pointerdown',ev=>{ev.preventDefault();st.sel=d.dataset.id;$$('.sel',sl).forEach(x=>x.classList.remove('sel'));d.classList.add('sel');rb.refresh();
        const sh=selShape(),r=sl.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,ox=sh.x,oy=sh.y;d.setPointerCapture(ev.pointerId);
        d.onpointermove=m=>{sh.x=Math.max(-10,Math.min(95,ox+(m.clientX-sx)/r.width*100));sh.y=Math.max(-10,Math.min(95,oy+(m.clientY-sy)/r.height*100));d.style.left=sh.x+'%';d.style.top=sh.y+'%'};
        d.onpointerup=()=>{d.onpointermove=null;drawThumbs()}});
    });
    sl.addEventListener('pointerdown',e=>{if(e.target===sl){st.sel=null;$$('.sel',sl).forEach(x=>x.classList.remove('sel'));rb.refresh()}});
    if(document.activeElement!==notes)notes.innerText=S().notes;
    const an=Object.entries(S().anim).filter(([k,v])=>v!=='none');
    $('#pinfo',pw).textContent=`Слайд ${st.cur+1} от ${st.slides.length} · Тема: ${PTHEMES[st.theme].name} · Преход: ${TRN[S().trans]}${an.length?' · Анимации: '+an.length:''}`;
    rb.refresh();
  }
  function drawThumbs(){$$('.th',thumbs).forEach((b,i)=>{const s=st.slides[i];const o=$('.sl',b);if(o)o.outerHTML=slideHTML(s,false)})}
  function syncFrom(e){S()[e.dataset.f]=e.innerHTML;clearTimeout(st._t);st._t=setTimeout(drawThumbs,300)}
  function previewTrans(){const sl=$('.sl',stage);sl.classList.add('tr-'+S().trans);setTimeout(()=>sl.classList.remove('tr-'+S().trans),800)}
  // ---- прожекция ----
  function slideShow(from){
    st.showStarted=true;let i=from,step=0;const ov=el('<div class="pshow"><button class="esc">Изход (Esc)</button><div class="hold"></div><div class="hint">Щракнете или натиснете →, за да продължите</div></div>');document.body.appendChild(ov);
    const hold=$('.hold',ov);let order=[];
    function render(withTrans){
      if(i>=st.slides.length){hold.innerHTML='<div class="end">Край на прожекцията.<br><small>Щракнете за изход.</small></div>';st.showDone=st.showDone||from===0;return}
      const s=st.slides[i];hold.innerHTML=slideHTML(s,false);const sl=$('.sl',hold);
      if(withTrans&&s.trans!=='none')sl.classList.add('tr-'+s.trans);
      order=Object.entries(s.anim).filter(([k,v])=>v!=='none');step=0;
      order.forEach(([k])=>{const t=k==='title'?$('.ti',sl):k==='sub'?$('.su',sl):k==='body'?$('.bo',sl):$(`.sh[data-id="${k}"]`,sl);if(t)t.classList.add('an-wait')});
    }
    function next(){
      if(i>=st.slides.length){close();return}
      if(step<order.length){const [k,v]=order[step++];const sl=$('.sl',hold);const t=k==='title'?$('.ti',sl):k==='sub'?$('.su',sl):k==='body'?$('.bo',sl):$(`.sh[data-id="${k}"]`,sl);if(t){t.classList.remove('an-wait');t.classList.add('an-'+v)}return}
      i++;render(true);
    }
    function close(){ov.remove();document.removeEventListener('keydown',key)}
    function key(e){if(e.key==='Escape')close();else if(['ArrowRight',' ','Enter','PageDown'].includes(e.key)){e.preventDefault();next()}else if(e.key==='ArrowLeft'&&i>0){i--;render(false)}}
    ov.onclick=e=>{if(e.target.classList.contains('esc'))return close();next()};
    document.addEventListener('keydown',key);
    render(true);
  }
  app.addEventListener('keydown',e=>{if(e.key==='F5'){e.preventDefault();slideShow(e.shiftKey?st.cur:0)}if((e.key==='Delete')&&selShape()&&!e.target.closest('[contenteditable]')){S().shapes=S().shapes.filter(x=>x.id!==st.sel);st.sel=null;draw()}});
  app.tabIndex=-1;
  draw();
  return st;
}
const pTxt=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.innerText.replace(/ /g,' ').trim()};
const pLis=h=>{const d=document.createElement('div');d.innerHTML=h||'';const li=$$('li',d).map(x=>x.textContent.trim()).filter(Boolean);return li.length?li:[...d.childNodes].map(x=>x.textContent.trim()).filter(Boolean)};
const DECK=()=>[pSlide({layout:'title',title:'Нашата фирма',sub:'Мария Петрова, офис администратор'}),pSlide({layout:'content',title:'Нашите услуги',body:'<ul><li>Ксерокопиране и сканиране</li><li>Попълване на документи</li><li>Подаване на заявления онлайн</li></ul>'}),pSlide({layout:'content',title:'Контакти',body:'<ul><li>с. Чепинци, читалището</li><li>Телефон: 0888 123 456</li></ul>'})];

addModule({id:'ppt',name:'PowerPoint',sub:'Презентации',letter:'P',color:'#c43e1c',
 intro:'Слайдове, оформления, теми, картини и фигури, преходи, анимации и прожекция.',
 lessons:[
 {id:'ppt1',title:'Първи слайд – заглавие',plan:'Б2 2.12 – Работен прозорец, въвеждане на текст',
  theory:`<ul><li>Презентацията се състои от <b>слайдове</b>. Вляво (на телефона – долу) са умалените им изгледи.</li><li>Първият слайд е <b>заглавен</b>: заглавие и подзаглавие (кой представя).</li><li>Щракнете в полето „Щракнете, за да добавите заглавие“ и пишете.</li><li>На един слайд – малко текст, едри букви. Слайдът помага на говорещия, не го замества.</li></ul>`,
  goal:`<p>На първия слайд напишете заглавие <b>Нашата фирма</b>, а в подзаглавието – <b>вашето име</b>.</p>`,
  phone:['Докоснете два пъти полето за заглавие и пишете.','Докоснете полето за подзаглавие и напишете името си.'],
  pc:['Щракнете в полето „Щракнете, за да добавите заглавие“.','Напишете заглавието, после щракнете в подзаглавието.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx'}),
  check:s=>{const e=[];W(e,/нашата фирма/i.test(pTxt(s.slides[0].title)),'Заглавието на първия слайд трябва да е „Нашата фирма“.');W(e,pTxt(s.slides[0].sub).length>=3,'Напишете името си в подзаглавието.');return e}},
 {id:'ppt2',title:'Нов слайд и оформление',plan:'Б2 2.12 – Вмъкване на слайд, схеми на слайд',
  theory:`<ul><li><b>Начало → Нов слайд</b> добавя слайд след текущия.</li><li><b>Оформлението</b> определя полетата: <i>Заглавен</i>, <i>Заглавие и съдържание</i>, <i>Само заглавие</i>, <i>Празен</i>.</li><li>В полето за съдържание всеки ред става точка от списък (<kbd>Enter</kbd> – нов ред).</li><li>Правило: до 5–6 реда на слайд, кратки фрази.</li></ul>`,
  goal:`<p>Добавете нов слайд с оформление <b>Заглавие и съдържание</b>. Заглавие: <b>Нашите услуги</b>. В съдържанието напишете поне <b>3 реда</b> (услуги).</p>`,
  phone:['Докоснете иконата <b>+</b> (нов слайд) долу или лентата → <b>Начало</b> → <b>Нов слайд</b>.','Изберете <b>Заглавие и съдържание</b>.','Докоснете полетата и пишете. Нов ред – <b>Enter</b>.'],
  pc:['<b>Начало</b> → стрелката под <b>Нов слайд</b> → <b>Заглавие и съдържание</b>.','Щракнете в полетата и пишете.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:[DECK()[0]]}),
  check:s=>{const sl=s.slides.find(x=>x.layout==='content'&&/услуги/i.test(pTxt(x.title)));if(!sl)return['Няма слайд с оформление „Заглавие и съдържание“ и заглавие „Нашите услуги“.'];return pLis(sl.body).length>=3?[]:['В съдържанието има по-малко от 3 реда.']}},
 {id:'ppt3',title:'Бележки към слайда',plan:'Б2 2.12 – Бележки към слайд',
  theory:`<ul><li><b>Бележките</b> са под слайда – там пишете какво ще кажете.</li><li>По време на прожекция публиката не ги вижда, а вие ги виждате в <b>Изглед на представящия</b>.</li><li>Така не се налага да четете от слайда.</li></ul>`,
  goal:`<p>Към слайд <b>2</b> („Нашите услуги“) добавете бележка поне от няколко думи, напр. <i>„Да кажа, че услугите са безплатни за възрастни хора.“</i></p>`,
  phone:['Отворете слайд 2.','Натиснете <b>Бележки</b> в долната лента и пишете.'],
  pc:['Изберете слайд 2 вляво.','Щракнете в полето под слайда „Щракнете, за да добавите бележки“ (ако го няма – <b>Изглед</b> → <b>Бележки</b>).'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:DECK()}),
  check:s=>s.slides[1].notes.trim().split(/\s+/).length>=3?[]:['Добавете бележка (поне 3 думи) към слайд 2.']},
 {id:'ppt4',title:'Тема на дизайна, фон и форматиране на текст',plan:'Б2 2.13 · Б2 2.16 – Шаблони за дизайн, цветови схеми, фон',
  theory:`<ul><li><b>Темата</b> (Дизайн → Теми) сменя наведнъж цветовете, шрифтовете и фона на всички слайдове.</li><li><b>Формат на фона</b> сменя само цвета на фона.</li><li>Текстът трябва да се чете: тъмен текст на светъл фон или обратно.</li><li>Текстът на слайда се форматира като в Word: маркирате → <b>B</b>, <i>I</i>, <u>U</u>.</li></ul>`,
  goal:`<ul><li>Приложете темата <b>Йон</b>.</li><li>На първия слайд направете подзаглавието <b>курсив</b>.</li></ul>`,
  phone:['Лентата → <b>Дизайн</b> → <b>Теми</b> → изберете темата.','Маркирайте подзаглавието → <b>Начало</b> → <b>I</b>.'],
  pc:['<b>Дизайн</b> → щракнете темата.','Маркирайте подзаглавието → <kbd>Ctrl</kbd>+<kbd>I</kbd>.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:DECK()}),
  check:s=>{const e=[];W(e,s.theme==='ion','Темата не е „Йон“.');W(e,/<i>|<em>|italic/i.test(s.slides[0].sub),'Подзаглавието на слайд 1 не е в курсив.');return e}},
 {id:'ppt5',title:'Графични обекти – фигури и картини',plan:'Б2 2.14 – Вмъкване и форматиране на графични обекти',
  theory:`<ul><li><b>Вмъкване → Фигури</b>: правоъгълник, кръг, стрелка, звезда…</li><li><b>Вмъкване → Картини</b>: снимка или лого.</li><li>Обектът се мести с плъзгане. Избраният обект има рамка.</li><li><b>Запълване на фигура</b> сменя цвета ѝ.</li></ul>`,
  goal:`<p>На слайд <b>3</b> („Контакти“):</p><ul><li>вмъкнете картината <b>Телефон</b>;</li><li>вмъкнете фигура <b>Стрелка</b> и я оцветете в <b>зелено</b>.</li></ul>`,
  phone:['Отворете слайд 3. Лентата → <b>Вмъкване</b> → <b>Фигури</b> / <b>Картини</b>.','Изберете фигурата → <b>Фигура</b> → <b>Запълване</b> → цвят.'],
  pc:['Изберете слайд 3. <b>Вмъкване</b> → <b>Картини</b> → <b>Това устройство</b>.','<b>Вмъкване</b> → <b>Фигури</b> → стрелка; начертайте я на слайда.','С избрана фигура: <b>Формат на фигура</b> → <b>Запълване на фигура</b> → зелено. (В симулатора: <b>Начало → Запълване</b>.)'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:DECK()}),
  check:s=>{const e=[],sh=s.slides[2].shapes;W(e,sh.some(x=>x.type==='pic'&&x.pic==='Телефон'),'На слайд 3 няма картина „Телефон“.');const a=sh.find(x=>x.type==='arrow');W(e,!!a,'На слайд 3 няма стрелка.');if(a)W(e,a.fill==='#70ad47','Стрелката не е зелена.');return e}},
 {id:'ppt6',title:'Преходи между слайдовете',plan:'Б2 2.15 – Преход на слайдовете',
  theory:`<ul><li><b>Преходът</b> е ефектът, с който се сменя един слайд с друг.</li><li>Изберете слайд → <b>Преходи</b> → ефект. Звездичка до слайда показва, че има преход.</li><li><b>Приложи за всички</b> слага същия преход на всички слайдове.</li><li>Използвайте един и същ спокоен преход – твърде много ефекти разсейват.</li></ul>`,
  goal:`<p>Сложете преход <b>Избледняване</b> на <b>всички</b> слайдове.</p>`,
  phone:['Лентата → <b>Преходи</b> → <b>Ефект на прехода</b> → <b>Избледняване</b>.','<b>Приложи към всички</b>.'],
  pc:['<b>Преходи</b> → <b>Избледняване</b>.','<b>Приложи за всички</b>.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:DECK()}),
  check:s=>s.slides.every(x=>x.trans==='fade')?[]:['Не всички слайдове са с преход „Избледняване“ (използвайте „Приложи за всички“).']},
 {id:'ppt7',title:'Анимации на обекти',plan:'Б2 2.15 – Анимационни схеми, потребителска анимация',
  theory:`<ul><li><b>Анимацията</b> е ефект за обект на слайда – заглавие, текст, картина.</li><li>Първо изберете обекта, после <b>Анимации</b> → ефект.</li><li>При прожекция анимираните обекти се появяват с щракване, един след друг.</li><li><b>Преход</b> = между слайдове; <b>анимация</b> = за обект в слайда.</li></ul>`,
  goal:`<p>На слайд <b>2</b> сложете анимация <b>Влитане</b> на текста със списъка и анимация <b>Избледняване</b> на заглавието.</p>`,
  phone:['Докоснете обекта на слайда.','Лентата → <b>Анимации</b> → <b>Ефекти при влизане</b> → ефект.'],
  pc:['Щракнете рамката на текста.','<b>Анимации</b> → <b>Влитане</b>.','Щракнете заглавието → <b>Избледняване</b>.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:DECK()}),
  check:s=>{const a=s.slides[1].anim,e=[];W(e,a.body==='fly','Текстът на слайд 2 няма анимация „Влитане“.');W(e,a.title==='fade','Заглавието на слайд 2 няма анимация „Избледняване“.');return e}},
 {id:'ppt8',title:'Прожекция на презентацията',plan:'А3 1.3.7 – Създаване на презентации',
  theory:`<ul><li><b>Прожекция → От началото</b> (<kbd>F5</kbd>) показва презентацията на цял екран.</li><li>Напред: щракване, <kbd>→</kbd> или интервал. Назад: <kbd>←</kbd>. Изход: <kbd>Esc</kbd>.</li><li>Преди представяне винаги пуснете прожекцията веднъж, за да проверите текста, преходите и анимациите.</li></ul>`,
  goal:`<p>Пуснете прожекцията <b>от началото</b> и я изгледайте <b>до края</b> (до черния екран „Край на прожекцията“).</p>`,
  phone:['Натиснете бутона ▶ горе (Прожекция).','Плъзгайте наляво за следващ слайд.'],
  pc:['<b>Прожекция</b> → <b>От началото</b> или <kbd>F5</kbd>.','Щраквайте, докато стигнете края. <kbd>Esc</kbd> – изход.'],
  sim:h=>{const d=DECK();d.forEach(s=>s.trans='fade');d[1].anim={title:'fade',body:'fly'};return pptSim(h,{fname:'Нашата фирма.pptx',slides:d,theme:'ion'})},
  check:s=>s.showDone?[]:[s.showStarted?'Прожекцията не е изгледана до края (или не е пусната от началото).':'Прожекцията още не е пусната.']},
 {id:'ppt9',title:'Подреждане, копиране и изтриване на слайдове',plan:'Б2 2.12 – Вмъкване на слайд · А3 1.3.7',
  theory:`<ul><li>Слайдовете се виждат вляво като малки картинки. Изберете слайд с щракване.</li><li><b>Премести нагоре / надолу</b> сменя мястото му. (В PowerPoint може и с влачене.)</li><li><b>Дублирай</b> прави копие – удобно, когато новият слайд прилича на стария.</li><li><b>Изтрий</b> маха избрания слайд (или клавиш <kbd>Delete</kbd>).</li></ul>`,
  goal:`<p>Подредете презентацията така: <b>1. Нашата фирма · 2. Нашите услуги · 3. Контакти · 4. Благодаря за вниманието!</b></p><ul><li>изтрийте слайда <b>Чернова</b>;</li><li>преместете <b>Нашите услуги</b> преди <b>Контакти</b>;</li><li>дублирайте <b>Контакти</b> и сменете заглавието на копието на <b>Благодаря за вниманието!</b></li></ul>`,
  pc:['Щракнете слайда вляво.','<b>Начало</b> → <b>Изтрий</b> / <b>↑</b> / <b>↓</b> / <b>Дублирай</b>.','В PowerPoint: десен бутон върху слайда → <b>Изтрий слайда</b> / <b>Дублирай слайда</b>; местене – с влачене.'],
  sim:h=>pptSim(h,{fname:'Нашата фирма.pptx',slides:[DECK()[0],DECK()[2],pSlide({layout:'content',title:'Чернова',body:'<ul><li>да се изтрие</li></ul>'}),DECK()[1]]}),
  check:s=>{const t=s.slides.map(x=>pTxt(x.title)),want=['Нашата фирма','Нашите услуги','Контакти','Благодаря за вниманието!'],e=[];W(e,!t.includes('Чернова'),'Слайдът „Чернова“ още е в презентацията.');W(e,t.join('|')===want.join('|'),'Редът трябва да е: '+want.join(' · ')+'. Сега е: '+t.join(' · '));return e}},
 {id:'ppt10',title:'Запазване на презентация и PDF',plan:'А3 1.3.7 – Създаване на презентации · А3 1.3.2',
  theory:`<ul><li><b>Файл → Запиши като</b>: папка, име и тип.</li><li><b>Презентация на PowerPoint (.pptx)</b> – за поправяне и прожекция.</li><li><b>PDF</b> – за изпращане по имейл; отваря се на всеки компютър и телефон, но без анимации.</li></ul>`,
  goal:`<ul><li>Запишете презентацията в <b>Документи</b> с име <b>Нашата фирма</b> като <b>Презентация на PowerPoint</b>.</li><li>Запишете я и като <b>PDF</b> в <b>OneDrive</b> със същото име.</li></ul>`,
  pc:['<b>Файл</b> → <b>Запиши като</b>.','Изберете папката, напишете името, изберете типа.','<b>Запиши</b>.'],
  sim:h=>pptSim(h,{fname:'Презентация1.pptx',slides:DECK()}),
  check:s=>{const sv=s.saves||[],e=[],n=x=>x.name.trim().toLowerCase()==='нашата фирма';W(e,sv.some(x=>n(x)&&x.folder==='Документи'&&x.type==='pptx'),'Няма запис „Нашата фирма“ като Презентация на PowerPoint в Документи.');W(e,sv.some(x=>n(x)&&x.folder==='OneDrive'&&x.type==='pdf'),'Няма запис „Нашата фирма“ като PDF в OneDrive.');return e}},
 ]});
