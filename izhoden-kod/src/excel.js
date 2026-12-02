/* ===== Модул: Excel ===== */
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.xfx{display:flex;gap:4px;padding:6px;border-bottom:1px solid #ddd;align-items:center;background:#fff}
.xfx .nb{width:74px;font:13px Inter,sans-serif;padding:6px;border:1px solid #ccc;border-radius:4px;text-transform:uppercase}
.xfx .fx{flex:1;min-width:0;font:15px Consolas,"Courier New",monospace;padding:6px 8px;border:1px solid #ccc;border-radius:4px}
.xfx .fx:focus{border-color:#217346;outline:none;box-shadow:0 0 0 2px #21734633}
.xfx button{border:1px solid #ccc;background:#f7f7f7;border-radius:4px;height:32px;min-width:34px;cursor:pointer;font-size:14px}
.xfx button.on{background:#d7eadf;border-color:#217346}
.xfx .fxl{font:italic 600 14px Georgia,serif;color:#666;padding:0 2px}
.xgw{overflow:auto;max-height:470px;background:#fff;position:relative}
.xg{border-collapse:collapse;font:14px Calibri,Inter,sans-serif;user-select:none;-webkit-user-select:none}
.xg th{background:#f3f3f3;border:1px solid #d4d4d4;font-weight:400;color:#555;font-size:12px;padding:2px 4px;position:sticky;top:0;z-index:2}
.xg th.rh{position:sticky;left:0;z-index:1;width:32px;text-align:center}
.xg th.corner{left:0;z-index:3}
.xg th.hl{background:#d7eadf;color:#185c37;font-weight:600}
.xg td{border:1px solid #e1e1e1;height:26px;padding:0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:cell;position:relative;max-width:180px}
.xg td.num{text-align:right}
.xg td.b{font-weight:700}
.xg td.in{background:#e8f2ec}
.xg td.act{outline:2px solid #217346;outline-offset:-2px;background:#fff}
.xg td.err{color:#c00}
.xg td .fb{position:absolute;right:1px;top:3px;width:18px;height:18px;border:1px solid #aaa;background:#fff;border-radius:3px;font-size:10px;line-height:16px;text-align:center;cursor:pointer;padding:0}
.xg td .fb.f{background:#217346;color:#fff;border-color:#217346}
.xg td .hdl{position:absolute;right:-1px;bottom:-1px;width:9px;height:9px;background:#217346;border:1px solid #fff;cursor:crosshair;touch-action:none;z-index:3}
.xg tr.fh th.rh{color:#0b62c4}
.xout{padding:10px;display:grid;gap:12px;background:#fafafa;border-top:1px solid #ddd}
.xout:empty{display:none}
.xchart{background:#fff;border:1px solid #ccc;border-radius:6px;padding:8px;max-width:520px}
.xchart h6{margin:0 0 4px;font:600 13px Inter,sans-serif;text-align:center}
.xpiv{background:#fff;border:1px solid #ccc;border-radius:6px;padding:8px;max-width:420px;font-size:14px}
.xpiv table{border-collapse:collapse;width:100%}.xpiv td,.xpiv th{border:1px solid #c9d9ee;padding:3px 8px}.xpiv th{background:#dde8f6;text-align:left}.xpiv tr.tot td{font-weight:700;border-top:2px solid #6f8fbf}
.xpiv td.n{text-align:right}
.xsheets{display:flex;gap:2px;background:#f0f0f0;border-top:1px solid #ccc;padding:0 6px;font-size:12px}
.xsheets span{padding:5px 12px;background:#fff;border-bottom:3px solid #217346;color:#217346;font-weight:600}
.xprev{position:absolute;inset:0;background:rgba(60,60,60,.85);z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px}
.xprev .pp{background:#fff;box-shadow:0 2px 10px #000;padding:16px;overflow:hidden;font-size:7px}
.xprev .pp table{border-collapse:collapse}.xprev .pp td{border:1px solid #bbb;padding:1px 3px;white-space:nowrap}
.xprev .xbar{color:#fff;font-size:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}
`}));

const XC='ABCDEFGHIJKL';
const xref=(r,c)=>XC[c-1]+r;
function xparse(ref){const m=/^\$?([A-L])\$?(\d+)$/i.exec(ref.trim());return m?{c:XC.indexOf(m[1].toUpperCase())+1,r:+m[2]}:null}
function xnum(v){if(typeof v==='number')return v;const s=String(v).trim();if(/^-?\d+([.,]\d+)?%$/.test(s))return parseFloat(s.replace(',','.'))/100;if(/^-?\d+([.,]\d+)?$/.test(s))return parseFloat(s.replace(',','.'));return null}
function xfmtNum(n,f){
  const fx=(v,d)=>v.toLocaleString('bg-BG',{minimumFractionDigits:d,maximumFractionDigits:d});
  if(f==='eur')return fx(n,2)+' €';if(f==='pct')return fx(n*100,Number.isInteger(Math.round(n*10000)/100)?0:2)+'%';if(f==='n2')return fx(n,2);
  return (Math.round(n*1e9)/1e9).toLocaleString('bg-BG',{maximumFractionDigits:9,useGrouping:false});
}
// Измества относителните адреси във формула (при копиране/попълване)
function xshift(f,dr,dc){return f.replace(/(\$?)([A-L])(\$?)(\d+)(?![\d(])/gi,(m,a,c,b,r,off)=>{if(/[A-Z]/i.test(f[off-1]||''))return m;const nc=a?c:XC[XC.indexOf(c.toUpperCase())+dc]||'#',nr=b?r:(+r+dr);return a+nc+b+(nr>0?nr:'#')})}

/* ---- формули ---- */
class XErr{constructor(e){this.e=e}}
function xeval(src,get){
  const toks=[];let s=src,m;
  while(s.length){
    if(m=/^\s+/.exec(s)){s=s.slice(m[0].length);continue}
    if(m=/^"([^"]*)"/.exec(s))toks.push({t:'s',v:m[1]});
    else if(m=/^\$?[A-L]\$?\d+(:\$?[A-L]\$?\d+)?(?![\w(])/i.exec(s))toks.push({t:'ref',v:m[0].toUpperCase()});
    else if(m=/^[A-Z]+(?=\s*\()/i.exec(s))toks.push({t:'fn',v:m[0].toUpperCase()});
    else if(m=/^\d+([.,]\d+)?/.exec(s))toks.push({t:'n',v:parseFloat(m[0].replace(',','.'))});
    else if(m=/^(<=|>=|<>|[-+*/^();,%&=<>:])/.exec(s))toks.push({t:'op',v:m[0]});
    else throw new XErr('#NAME?');
    s=s.slice(m[0].length);
  }
  let i=0;const pk=()=>toks[i],nx=()=>toks[i++];
  const isOp=v=>pk()&&pk().t==='op'&&pk().v===v;
  const N=v=>{if(v instanceof XErr)throw v;if(Array.isArray(v))v=v[0];if(v===''||v==null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;const n=xnum(v);if(n==null)throw new XErr('#VALUE!');return n};
  function cmp(){let a=add();while(pk()&&pk().t==='op'&&['=','<>','<','>','<=','>='].includes(pk().v)){const o=nx().v,b=add();const x=Array.isArray(a)?a[0]:a,y=Array.isArray(b)?b[0]:b;
    a=o==='='?x==y:o==='<>'?x!=y:o==='<'?N(x)<N(y):o==='>'?N(x)>N(y):o==='<='?N(x)<=N(y):N(x)>=N(y)}return a}
  function add(){let a=mul();while(isOp('+')||isOp('-')||isOp('&')){const o=nx().v,b=mul();a=o==='&'?String(a)+String(b):o==='+'?N(a)+N(b):N(a)-N(b)}return a}
  function mul(){let a=pow();while(isOp('*')||isOp('/')){const o=nx().v,b=pow();if(o==='/'&&N(b)===0)throw new XErr('#DIV/0!');a=o==='*'?N(a)*N(b):N(a)/N(b)}return a}
  function pow(){let a=un();while(isOp('^')){nx();a=Math.pow(N(a),N(un()))}return a}
  function un(){if(isOp('-')){nx();return -N(un())}if(isOp('+')){nx();return N(un())}let v=prim();if(isOp('%')){nx();v=N(v)/100}return v}
  function prim(){const t=nx();if(!t)throw new XErr('#ГРЕШКА');
    if(t.t==='n')return t.v;if(t.t==='s')return t.v;
    if(t.t==='ref'){if(t.v.includes(':')){const [a,b]=t.v.split(':').map(xparse);const out=[];for(let r=Math.min(a.r,b.r);r<=Math.max(a.r,b.r);r++)for(let c=Math.min(a.c,b.c);c<=Math.max(a.c,b.c);c++)out.push(get(r,c));return out}const p=xparse(t.v);return get(p.r,p.c)}
    if(t.t==='op'&&t.v==='('){const v=cmp();if(!isOp(')'))throw new XErr('#ГРЕШКА');nx();return v}
    if(t.t==='fn'){nx();const args=[];if(!isOp(')')){do{args.push(cmp())}while((isOp(';')||isOp(','))&&nx())}if(!isOp(')'))throw new XErr('#ГРЕШКА');nx();return call(t.v,args)}
    throw new XErr('#ГРЕШКА')}
  function flat(args){const o=[];args.forEach(a=>{(Array.isArray(a)?a:[a]).forEach(v=>{if(v instanceof XErr)throw v;o.push(v)})});return o}
  function nums(args){return flat(args).map(v=>typeof v==='number'?v:null).filter(v=>v!=null)}
  function call(f,a){
    switch(f){
      case 'SUM':return nums(a).reduce((x,y)=>x+y,0);
      case 'AVERAGE':{const n=nums(a);if(!n.length)throw new XErr('#DIV/0!');return n.reduce((x,y)=>x+y,0)/n.length}
      case 'MAX':{const n=nums(a);return n.length?Math.max(...n):0}
      case 'MIN':{const n=nums(a);return n.length?Math.min(...n):0}
      case 'COUNT':return nums(a).length;
      case 'COUNTA':return flat(a).filter(v=>v!==''&&v!=null).length;
      case 'ROUND':{const k=Math.pow(10,N(a[1]||0));return Math.round(N(a[0])*k)/k}
      case 'IF':return a[0]?(a.length>1?a[1]:true):(a.length>2?a[2]:false);
      default:throw new XErr('#NAME?');
    }
  }
  const v=cmp();if(i<toks.length)throw new XErr('#ГРЕШКА');return Array.isArray(v)?v[0]:v;
}

/* ---- симулатор ---- */
function xlSim(host,cfg){
  const R=cfg.rows||12,C=cfg.cols||6;
  const st={cells:{},act:{r:1,c:1},sel:{r1:1,c1:1,r2:1,c2:1},filter:null,chart:null,pivot:null,pivotChart:false,orient:'portrait',previewed:false,sorted:null,cfg};
  (cfg.data||[]).forEach((row,ri)=>row.forEach((v,ci)=>{if(v!==''&&v!=null)st.cells[xref(ri+1,ci+1)]={v:String(v)}}));
  for(const k in (cfg.fmt||{}))Object.assign(st.cells[k]=st.cells[k]||{v:''},cfg.fmt[k]);
  const cell=(r,c)=>st.cells[xref(r,c)];
  const raw=(r,c)=>(cell(r,c)||{}).v||'';
  let memo={};
  function val(r,c,stack=[]){
    const k=xref(r,c);if(k in memo)return memo[k];
    const s=raw(r,c);let v;
    if(s.startsWith('=')){if(stack.includes(k))return new XErr('#ЦИКЪЛ');try{v=xeval(s.slice(1),(rr,cc)=>{const x=val(rr,cc,[...stack,k]);if(x instanceof XErr)throw x;return x})}catch(e){v=e instanceof XErr?e:new XErr('#ГРЕШКА')}}
    else{const n=xnum(s);v=n==null?s:n}
    return memo[k]=v;
  }
  st.val=(ref)=>{memo={};const p=xparse(ref);return val(p.r,p.c)};
  st.raw=ref=>{const p=xparse(ref);return raw(p.r,p.c)};
  st.cell=ref=>st.cells[ref.toUpperCase()]||{};
  function setRaw(r,c,v){const k=xref(r,c);if(!st.cells[k])st.cells[k]={v:''};st.cells[k].v=v;
    if(/^\d+([.,]\d+)?%$/.test(v.trim())&&!st.cells[k].f)st.cells[k].f='pct'}

  const app=el('<div class="app"></div>');host.appendChild(app);
  const fmtMenu=b=>{const p=popup(b,app,`<h5>Числов формат</h5><div class="grid">${[['','Общ'],['n2','Число (2 знака след запетаята)'],['eur','Валута (€)'],['pct','Процент (%)']].map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div>`);$$('button',p).forEach(x=>x.onclick=()=>{p.remove();eachSel((r,c)=>{const k=xref(r,c);st.cells[k]=st.cells[k]||{v:''};st.cells[k].f=x.dataset.k||undefined});draw()})};
  const T=new Set(cfg.tools||[]);
  const home=[{id:'b',html:'<span class="t">B</span>',title:'Удебелен (Ctrl+B)',run:()=>{const on=!(cell(st.act.r,st.act.c)||{}).b;eachSel((r,c)=>{const k=xref(r,c);st.cells[k]=st.cells[k]||{v:''};st.cells[k].b=on});draw()},active:()=>!!(cell(st.act.r,st.act.c)||{}).b},
    {id:'fmt',html:'<b>0,00</b> Формат ▾',title:'Числов формат',run:fmtMenu},'|',
    {id:'sum',html:'<b style="font-size:18px">Σ</b> АвтоСума',title:'АвтоСума',run:autoSum},
    {id:'fill',html:'⇩ Попълни',title:'Попълни надолу (Ctrl+D)',run:()=>fillDown()},'|',
    {id:'clr',html:'✕ Изчисти',title:'Изчисти съдържанието (Delete)',run:()=>{eachSel((r,c)=>{const k=xref(r,c);if(st.cells[k])st.cells[k].v=''});draw()}}];
  const ins=[];
  if(T.has('chart'))ins.push({id:'chart',html:'<svg viewBox="0 0 20 20"><rect x="3" y="9" width="3" height="8" fill="#217346"/><rect x="8.5" y="4" width="3" height="13" fill="#217346"/><rect x="14" y="11" width="3" height="6" fill="#217346"/></svg> Диаграма ▾',title:'Препоръчани диаграми',run:b=>{
    const p=popup(b,app,`<h5>Вид диаграма</h5><div class="grid">${[['bar','Стълбовидна (колони)'],['line','Линейна'],['pie','Кръгова']].map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('')}</div>`);$$('button',p).forEach(x=>x.onclick=()=>{p.remove();makeChart(x.dataset.k)})}});
  if(T.has('pivot'))ins.push({id:'pivot',html:'<svg viewBox="0 0 20 20"><rect x="2" y="2" width="16" height="16" fill="none" stroke="#217346" stroke-width="1.6"/><path d="M2 7h16M7 2v16" stroke="#217346" stroke-width="1.6"/></svg> Обобщена таблица',title:'Обобщена таблица (PivotTable)',run:b=>pivotDlg(b)});
  const data=[];
  if(T.has('sort'))data.push({id:'az',html:'А→Я',title:'Сортиране от А до Я (от най-малкото)',run:()=>sortBy(1)},{id:'za',html:'Я→А',title:'Сортиране от Я до А (от най-голямото)',run:()=>sortBy(-1)});
  if(T.has('filter'))data.push({id:'filter',html:'<svg viewBox="0 0 20 20"><path d="M2 3h16l-6 7v6l-4 2v-8z" fill="none" stroke="#333" stroke-width="1.5"/></svg> Филтър',title:'Филтър (Ctrl+Shift+L)',run:toggleFilter,active:()=>!!st.filter});
  const page=[];
  if(T.has('print'))page.push({id:'orient',html:'Ориентация ▾',title:'Ориентация на страницата',run:b=>{const p=popup(b,app,`<h5>Ориентация</h5><div class="grid"><button data-k="portrait">Книжна (вертикална)</button><button data-k="landscape">Албумна (хоризонтална)</button></div>`);$$('button',p).forEach(x=>x.onclick=()=>{p.remove();st.orient=x.dataset.k;toast('Ориентация: '+x.textContent)})}},
    {id:'prev',html:'🖶 Печат',title:'Печат и предпечатен преглед (Ctrl+P)',run:preview});
  const rb=ribbon(app,'#217346',[{name:'Файл',tools:T.has('print')?[{id:'prev2',html:'🖶 Печат',title:'Печат',run:preview}]:[]},{name:'Начало',tools:home},{name:'Вмъкване',tools:ins},{name:'Оформление на страницата',tools:page},{name:'Формули',tools:[{id:'sum2',html:'<b style="font-size:18px">Σ</b> АвтоСума',title:'АвтоСума',run:autoSum}]},{name:'Данни',tools:data}],cfg.fname||'Книга1.xlsx',1);
  const fxbar=el(`<div class="xfx"><input class="nb" aria-label="Поле за име" data-latin><button class="ext" title="Избор на област: докоснете първата и последната клетка">⬚</button><span class="fxl">fx</span><input class="fx" aria-label="Лента за формули" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="ok" title="Въвеждане">✓</button></div>`);
  app.appendChild(fxbar);
  const nb=$('.nb',fxbar),fx=$('.fx',fxbar),ext=$('.ext',fxbar);
  const gw=el('<div class="xgw" tabindex="0"></div>');app.appendChild(gw);
  const out=el('<div class="xout"></div>');app.appendChild(out);
  app.appendChild(el('<div class="xsheets"><span>Лист1</span></div>'));
  let extMode=false;ext.onclick=()=>{extMode=!extMode;ext.classList.toggle('on',extMode);toast(extMode?'Докоснете последната клетка на областта.':'Изборът на област е изключен.')};

  function eachSel(fn){const s=norm();for(let r=s.r1;r<=s.r2;r++)for(let c=s.c1;c<=s.c2;c++)fn(r,c)}
  function norm(){const s=st.sel;return {r1:Math.min(s.r1,s.r2),r2:Math.max(s.r1,s.r2),c1:Math.min(s.c1,s.c2),c2:Math.max(s.c1,s.c2)}}
  function selRef(){const s=norm();return s.r1===s.r2&&s.c1===s.c2?xref(s.r1,s.c1):xref(s.r1,s.c1)+':'+xref(s.r2,s.c2)}
  function hidden(r){if(!st.filter)return false;const f=st.filter;if(r<=f.r1||r>f.r2)return false;for(const c in f.crit){const v=val(r,+c);if(!f.crit[c].has(String(v instanceof XErr?v.e:v)))return true}return false}
  function draw(){
    memo={};const s=norm();
    let h='<table class="xg"><tr><th class="corner rh"></th>';
    for(let c=1;c<=C;c++)h+=`<th class="${c>=s.c1&&c<=s.c2?'hl':''}" style="min-width:${(cfg.w||[])[c-1]||74}px">${XC[c-1]}</th>`;h+='</tr>';
    for(let r=1;r<=R;r++){
      if(hidden(r))continue;
      h+=`<tr class="${st.filter&&r>st.filter.r1&&r<=st.filter.r2?'fh':''}"><th class="rh ${r>=s.r1&&r<=s.r2?'hl':''}">${r}</th>`;
      for(let c=1;c<=C;c++){
        const ce=cell(r,c)||{},v=val(r,c);let txt,cls=[];
        if(v instanceof XErr){txt=v.e;cls.push('err','num')}else if(typeof v==='number'){txt=xfmtNum(v,ce.f);cls.push('num')}else txt=esc(v);
        if(ce.b)cls.push('b');if(r>=s.r1&&r<=s.r2&&c>=s.c1&&c<=s.c2&&(s.r1!==s.r2||s.c1!==s.c2))cls.push('in');if(r===st.act.r&&c===st.act.c)cls.push('act');
        let extra='';
        if(st.filter&&r===st.filter.r1&&c>=st.filter.c1&&c<=st.filter.c2)extra=`<button class="fb ${st.filter.crit[c]?'f':''}" data-fc="${c}">▾</button>`;
        if(r===s.r2&&c===s.c2&&!st.filter)extra+='<span class="hdl" title="Плъзнете надолу, за да попълните"></span>';
        h+=`<td data-r="${r}" data-c="${c}" class="${cls.join(' ')}" ${extra?`style="padding-right:${st.filter&&r===st.filter.r1?22:5}px"`:''}>${txt}${extra}</td>`;
      }
      h+='</tr>';
    }
    gw.innerHTML=h+'</table>';
    nb.value=selRef();
    if(document.activeElement!==fx)fx.value=raw(st.act.r,st.act.c);
    rb.refresh();drawOut();
  }
  st.redraw=draw;
  // ---- избор с мишка/пръст ----
  let drag=null,refIns=null;
  const tdAt=(x,y)=>{const t=document.elementFromPoint(x,y);return t&&t.closest&&t.closest('.xg td')};
  const formulaMode=()=>document.activeElement===fx&&fx.value.startsWith('=');
  gw.addEventListener('mousedown',e=>{if(formulaMode()&&e.target.closest('td'))e.preventDefault()});
  gw.addEventListener('pointerdown',e=>{
    const fb=e.target.closest('.fb');if(fb){e.preventDefault();filterDlg(fb,+fb.dataset.fc);return}
    if(e.target.classList.contains('hdl')){startFill(e);return}
    const td=e.target.closest('td');if(!td)return;
    const r=+td.dataset.r,c=+td.dataset.c;
    if(formulaMode()){
      const p=fx.selectionStart;const before=fx.value.slice(0,p);
      if(refIns&&refIns.end===p){fx.value=fx.value.slice(0,refIns.start)+fx.value.slice(refIns.end);fx.setSelectionRange(refIns.start,refIns.start)}
      else if(!/[=(+\-*/^;,:<>&]$/.test(before)){commit();}
      if(formulaMode()){const st0=fx.selectionStart;const ins=xref(r,c);fx.value=fx.value.slice(0,st0)+ins+fx.value.slice(st0);refIns={start:st0,end:st0+ins.length,r,c};fx.setSelectionRange(refIns.end,refIns.end);
        st.sel={r1:r,c1:c,r2:r,c2:c};drawSelOnly();
        if(e.pointerType==='mouse'){drag={mode:'ref'};}
        return}
    }
    if(e.shiftKey||extMode){st.sel={r1:st.act.r,c1:st.act.c,r2:r,c2:c};if(extMode){extMode=false;ext.classList.remove('on')}draw();return}
    st.act={r,c};st.sel={r1:r,c1:c,r2:r,c2:c};draw();
    if(e.pointerType==='mouse')drag={mode:'sel'};
  });
  window.addEventListener('pointermove',e=>{if(!drag||drag.mode==='fill')return;const td=tdAt(e.clientX,e.clientY);if(!td||!gw.contains(td))return;const r=+td.dataset.r,c=+td.dataset.c;
    if(drag.mode==='sel'){if(st.sel.r2!==r||st.sel.c2!==c){st.sel.r2=r;st.sel.c2=c;draw()}}
    else if(drag.mode==='ref'&&refIns){const a=xref(refIns.r,refIns.c),b=xref(r,c);const ins=a===b?a:(xref(Math.min(refIns.r,r),Math.min(refIns.c,c))+':'+xref(Math.max(refIns.r,r),Math.max(refIns.c,c)));fx.value=fx.value.slice(0,refIns.start)+ins+fx.value.slice(refIns.end);refIns.end=refIns.start+ins.length;fx.setSelectionRange(refIns.end,refIns.end);st.sel={r1:refIns.r,c1:refIns.c,r2:r,c2:c};drawSelOnly()}});
  window.addEventListener('pointerup',()=>{drag=null});
  function drawSelOnly(){const s=norm();$$('td',gw).forEach(td=>{const r=+td.dataset.r,c=+td.dataset.c;td.classList.toggle('in',r>=s.r1&&r<=s.r2&&c>=s.c1&&c<=s.c2)})}
  gw.addEventListener('dblclick',e=>{if(e.target.closest('td')){fx.focus();fx.setSelectionRange(fx.value.length,fx.value.length)}});
  // ---- попълване с дръжката ----
  function startFill(e){e.preventDefault();const s=norm();let to=s.r2;
    const mv=ev=>{const td=tdAt(ev.clientX,ev.clientY);if(td){const r=+td.dataset.r;if(r>=s.r2&&r!==to){to=r;st.sel={r1:s.r1,c1:s.c1,r2:to,c2:s.c2};drawSelOnly()}}};
    const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);if(to>s.r2)fillDown({r1:s.r1,r2:to,c1:s.c1,c2:s.c2,srcRows:s.r2-s.r1+1});else draw()};
    window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up)}
  function fillDown(area){
    const s=area||norm();const n=s.srcRows||1;
    if(s.r2===s.r1){toast('Първо маркирайте клетката с формулата и клетките под нея.');return}
    for(let c=s.c1;c<=s.c2;c++)for(let r=s.r1+n;r<=s.r2;r++){const src=s.r1+((r-s.r1)%n);const sr=raw(src,c),sc=cell(src,c)||{};const k=xref(r,c);st.cells[k]={...sc,v:sr.startsWith('=')?xshift(sr,r-src,0):sr}}
    st.sel={r1:s.r1,c1:s.c1,r2:s.r2,c2:s.c2};st.filled=true;draw();
  }
  // ---- въвеждане ----
  function commit(move){
    const v=fx.value;refIns=null;
    setRaw(st.act.r,st.act.c,v);
    if(move){st.act={r:Math.min(R,st.act.r+move),c:st.act.c}}
    st.sel={r1:st.act.r,c1:st.act.c,r2:st.act.r,c2:st.act.c};
    fx.blur();draw();
  }
  fx.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit(1);gw.focus({preventScroll:true})}else if(e.key==='Escape'){fx.value=raw(st.act.r,st.act.c);fx.blur();gw.focus()}else if(e.key==='Tab'){e.preventDefault();setRaw(st.act.r,st.act.c,fx.value);st.act.c=Math.min(C,st.act.c+1);st.sel={r1:st.act.r,c1:st.act.c,r2:st.act.r,c2:st.act.c};fx.blur();draw();gw.focus()}else refIns=null});
  fx.addEventListener('input',()=>{refIns=null});
  $('.ok',fxbar).onclick=()=>commit(0);
  $('.ok',fxbar).addEventListener('mousedown',e=>e.preventDefault());
  nb.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();const [a,b]=nb.value.toUpperCase().split(':').map(xparse);if(!a){toast('Невалиден адрес. Пример: A1 или A1:C5');return}st.act={r:a.r,c:a.c};st.sel={r1:a.r,c1:a.c,r2:(b||a).r,c2:(b||a).c};nb.blur();draw()});
  gw.addEventListener('keydown',e=>{
    if(document.activeElement===fx)return;
    const k=e.key;const mv={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],Enter:[1,0],Tab:[0,1]}[k];
    if(mv){e.preventDefault();if(e.shiftKey&&k.startsWith('Arrow')){st.sel.r2=Math.max(1,Math.min(R,st.sel.r2+mv[0]));st.sel.c2=Math.max(1,Math.min(C,st.sel.c2+mv[1]))}else{st.act={r:Math.max(1,Math.min(R,st.act.r+mv[0])),c:Math.max(1,Math.min(C,st.act.c+mv[1]))};st.sel={r1:st.act.r,c1:st.act.c,r2:st.act.r,c2:st.act.c}}draw();return}
    if(k==='Delete'||k==='Backspace'){e.preventDefault();eachSel((r,c)=>{const q=xref(r,c);if(st.cells[q])st.cells[q].v=''});draw();return}
    if(k==='F2'){e.preventDefault();fx.focus();return}
    if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='b'){e.preventDefault();home[0].run();return}
    if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='d'){e.preventDefault();fillDown();return}
    if(k.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();const ch=k==='='?'=':(kbChar(e)||k);fx.value=ch;fx.focus();fx.setSelectionRange(1,1);kbInd()}
  });
  // ---- АвтоСума ----
  function autoSum(){
    const {r,c}=st.act;if(raw(r,c)){toast('Изберете празна клетка под (или вдясно от) числата.');return}
    const isN=(rr,cc)=>typeof val(rr,cc)==='number';memo={};
    let r0=r-1;while(r0>=1&&isN(r0,c))r0--;
    if(r0<r-1){setRaw(r,c,`=SUM(${xref(r0+1,c)}:${xref(r-1,c)})`)}
    else{let c0=c-1;while(c0>=1&&isN(r,c0))c0--;if(c0<c-1)setRaw(r,c,`=SUM(${xref(r,c0+1)}:${xref(r,c-1)})`);else{toast('Няма числа непосредствено над или вляво от клетката.');return}}
    draw();toast('Вмъкната е формула '+raw(r,c));
  }
  // ---- област около активната клетка ----
  function region(){
    let {r,c}=st.act;let r1=r,r2=r,c1=c,c2=c;const ne=(rr,cc)=>rr>=1&&rr<=R&&cc>=1&&cc<=C&&raw(rr,cc)!=='';
    let ch=true;while(ch){ch=false;
      for(let cc=c1-1;cc<=c2+1;cc++){if(ne(r1-1,cc)){r1--;ch=true;break}}for(let cc=c1-1;cc<=c2+1;cc++){if(ne(r2+1,cc)){r2++;ch=true;break}}
      for(let rr=r1-1;rr<=r2+1;rr++){if(ne(rr,c1-1)){c1--;ch=true;break}}for(let rr=r1-1;rr<=r2+1;rr++){if(ne(rr,c2+1)){c2++;ch=true;break}}}
    return {r1,r2,c1,c2};
  }
  st.region=region;
  // ---- сортиране ----
  function sortBy(dir){
    const g=region();if(g.r2-g.r1<1){toast('Щракнете в таблицата с данни.');return}
    const col=st.act.c;memo={};
    const rows=[];for(let r=g.r1+1;r<=g.r2;r++){const cs={};for(let c=g.c1;c<=g.c2;c++)cs[c]=cell(r,c)?{...cell(r,c)}:null;rows.push({r,cs,key:val(r,col)})}
    rows.sort((a,b)=>{const x=a.key,y=b.key;if(typeof x==='number'&&typeof y==='number')return (x-y)*dir;return String(x).localeCompare(String(y),'bg')*dir});
    rows.forEach((row,i)=>{const nr=g.r1+1+i;for(let c=g.c1;c<=g.c2;c++){const ce=row.cs[c];const k=xref(nr,c);if(!ce){delete st.cells[k];continue}if(ce.v&&ce.v.startsWith('='))ce.v=xshift(ce.v,nr-row.r,0);st.cells[k]=ce}});
    st.sorted={col,dir};draw();toast(`Сортирано по колона ${XC[col-1]} ${dir>0?'от А до Я':'от Я до А'}.`);
  }
  // ---- филтър ----
  function toggleFilter(){if(st.filter){st.filter=null;draw();return}const g=region();if(g.r2-g.r1<1){toast('Щракнете в таблицата с данни.');return}st.filter={...g,crit:{}};draw();toast('В заглавния ред се появиха бутони ▾.')}
  function filterDlg(b,c){
    const f=st.filter;memo={};const vals=[...new Set(Array.from({length:f.r2-f.r1},(_,i)=>String(val(f.r1+1+i,c))))].sort((a,b)=>a.localeCompare(b,'bg'));
    const cur=f.crit[c];
    const p=popup(b,app,`<button class="x">×</button><h5>Филтър: ${esc(String(val(f.r1,c)))}</h5><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="all" style="width:auto" ${!cur?'checked':''}> (Избери всички)</label><div style="max-height:200px;overflow:auto">${vals.map(v=>`<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" value="${esc(v)}" ${!cur||cur.has(v)?'checked':''}> ${esc(v)}</label>`).join('')}</div><div class="row"><button id="fok">OK</button><button id="fcl">Изчисти филтъра</button></div>`);
    const boxes=$$('input[value]',p);$('#all',p).onchange=e=>boxes.forEach(x=>x.checked=e.target.checked);
    $('#fok',p).onclick=()=>{const s=new Set(boxes.filter(x=>x.checked).map(x=>x.value));if(s.size===vals.length)delete f.crit[c];else f.crit[c]=s;p.remove();draw()};
    $('#fcl',p).onclick=()=>{delete f.crit[c];p.remove();draw()};
  }
  // ---- диаграми ----
  function makeChart(type){
    let s=norm();if(s.r1===s.r2&&s.c1===s.c2)s=region();memo={};
    let lc=s.c1,vc=null;for(let c=s.c1;c<=s.c2;c++){if(typeof val(s.r1+1,c)==='number'){vc=c;break}}
    if(vc==null||vc===lc){toast('Маркирайте колона с имена и колона с числа (със заглавията).');return}
    const hasHdr=typeof val(s.r1,vc)!=='number';const start=hasHdr?s.r1+1:s.r1;
    const labels=[],values=[];for(let r=start;r<=s.r2;r++){if(hidden(r))continue;const v=val(r,vc);if(typeof v!=='number')continue;labels.push(String(val(r,lc)));values.push(v)}
    st.chart={type,labels,values,title:hasHdr?String(val(s.r1,vc)):'Диаграма'};drawOut();toast('Диаграмата е вмъкната под таблицата.');
    setTimeout(()=>{const ch=$('.xchart',out);if(ch)ch.scrollIntoView({behavior:'smooth',block:'nearest'})},50);
  }
  function chartSVG(ch){
    const W=480,H=240,P=36;const max=Math.max(...ch.values,0)||1;const n=ch.values.length;const cols=['#217346','#2b6a8a','#b5501f','#7b4fb8','#c49a1a','#c43e1c','#4b8bbe','#888'];
    if(ch.type==='pie'){let a=-Math.PI/2;const tot=ch.values.reduce((x,y)=>x+y,0)||1;let s='';ch.values.forEach((v,i)=>{const a2=a+v/tot*Math.PI*2;const x1=120+90*Math.cos(a),y1=120+90*Math.sin(a),x2=120+90*Math.cos(a2),y2=120+90*Math.sin(a2);s+=`<path d="M120 120L${x1} ${y1}A90 90 0 ${a2-a>Math.PI?1:0} 1 ${x2} ${y2}z" fill="${cols[i%8]}" stroke="#fff"/>`;a=a2});
      return `<svg viewBox="0 0 ${W} ${H}" width="100%">${s}${ch.labels.map((l,i)=>`<rect x="250" y="${20+i*22}" width="12" height="12" fill="${cols[i%8]}"/><text x="268" y="${30+i*22}" font-size="12">${esc(l)} – ${xfmtNum(ch.values[i])}</text>`).join('')}</svg>`}
    const bw=(W-P-10)/n;let s=`<line x1="${P}" y1="${H-P}" x2="${W-5}" y2="${H-P}" stroke="#999"/>`;
    for(let g=0;g<=4;g++){const y=H-P-(H-P-15)*g/4;s+=`<line x1="${P}" x2="${W-5}" y1="${y}" y2="${y}" stroke="#eee"/><text x="${P-4}" y="${y+4}" font-size="10" text-anchor="end" fill="#666">${xfmtNum(Math.round(max*g/4))}</text>`}
    const pts=[];ch.values.forEach((v,i)=>{const h=(H-P-15)*v/max,x=P+i*bw;if(ch.type==='bar')s+=`<rect x="${x+bw*.18}" y="${H-P-h}" width="${bw*.64}" height="${h}" fill="#217346"/>`;pts.push([x+bw/2,H-P-h]);s+=`<text x="${x+bw/2}" y="${H-P+14}" font-size="11" text-anchor="middle">${esc(ch.labels[i].slice(0,10))}</text>`});
    if(ch.type==='line')s+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#217346" stroke-width="2.5"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#217346"/>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" width="100%">${s}</svg>`;
  }
  // ---- обобщена таблица ----
  function pivotDlg(b){
    const g=region();if(g.r2-g.r1<1){toast('Щракнете в таблицата с данни.');return}memo={};
    const hdr=[];for(let c=g.c1;c<=g.c2;c++)hdr.push({c,n:String(val(g.r1,c)),num:typeof val(g.r1+1,c)==='number'});
    const p=popup(b,app,`<button class="x">×</button><h5>Създаване на обобщена таблица</h5><div class="small">Данни: ${xref(g.r1,g.c1)}:${xref(g.r2,g.c2)}</div><label>Редове (по какво да групира):</label><select id="pr">${hdr.filter(h=>!h.num).map(h=>`<option value="${h.c}">${esc(h.n)}</option>`).join('')}</select><label>Стойности (какво да пресметне):</label><select id="pv">${hdr.filter(h=>h.num).map(h=>`<option value="${h.c}">${esc(h.n)}</option>`).join('')}</select><label>Функция:</label><select id="pf"><option value="sum">Сума</option><option value="count">Брой</option><option value="avg">Средно</option></select><div class="row"><button id="pok">OK</button></div>`);
    $('#pok',p).onclick=()=>{const rc=+$('#pr',p).value,vc=+$('#pv',p).value,fn=$('#pf',p).value;p.remove();const m=new Map();
      for(let r=g.r1+1;r<=g.r2;r++){const k=String(val(r,rc));const v=val(r,vc);if(!m.has(k))m.set(k,[]);if(typeof v==='number')m.get(k).push(v)}
      const agg=a=>fn==='sum'?a.reduce((x,y)=>x+y,0):fn==='count'?a.length:a.reduce((x,y)=>x+y,0)/(a.length||1);
      const rows=[...m.entries()].sort((a,b)=>a[0].localeCompare(b[0],'bg')).map(([k,a])=>[k,agg(a)]);
      const all=[];m.forEach(a=>all.push(...a));
      st.pivot={row:String(val(g.r1,rc)),val:String(val(g.r1,vc)),fn,rows,total:agg(all)};st.pivotChart=false;drawOut();toast('Обобщената таблица е създадена под данните.')};
  }
  function drawOut(){
    let h='';
    if(st.chart)h+=`<div class="xchart"><h6>${esc(st.chart.title)}</h6>${chartSVG(st.chart)}</div>`;
    if(st.pivot){const P=st.pivot,fnN={sum:'Сума',count:'Брой',avg:'Средно'}[P.fn];
      h+=`<div class="xpiv"><b style="font-size:13px">Обобщена таблица</b><table><tr><th>${esc(P.row)}</th><th>${fnN} от ${esc(P.val)}</th></tr>${P.rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${xfmtNum(r[1])}</td></tr>`).join('')}<tr class="tot"><td>Общ сбор</td><td class="n">${xfmtNum(P.total)}</td></tr></table>
      <div class="actions" style="margin-top:8px"><button class="btn ghost" id="pch" style="padding:6px 10px;font-size:13px">Обобщена диаграма</button></div>${st.pivotChart?`<div class="xchart" style="margin-top:8px;border:0"><h6>${fnN} от ${esc(P.val)} по ${esc(P.row)}</h6>${chartSVG({type:'bar',labels:P.rows.map(r=>r[0]),values:P.rows.map(r=>r[1])})}</div>`:''}</div>`}
    out.innerHTML=h;const pc=$('#pch',out);if(pc)pc.onclick=()=>{st.pivotChart=true;drawOut()};
  }
  // ---- печат ----
  function preview(){
    st.previewed=true;st.previewedOrient=st.orient;memo={};const land=st.orient==='landscape';
    let used=0;for(const k in st.cells)if(st.cells[k].v){const p=xparse(k);used=Math.max(used,p.c)}
    let t='<table>';for(let r=1;r<=R;r++){let row='',any=false;for(let c=1;c<=Math.max(used,1);c++){const v=val(r,c);if(v!=='')any=true;row+=`<td>${typeof v==='number'?xfmtNum(v,(cell(r,c)||{}).f):esc(v instanceof XErr?v.e:v)}</td>`}if(any)t+='<tr>'+row+'</tr>'}t+='</table>';
    const fits=land||used<=4;
    const ov=el(`<div class="xprev"><div class="xbar"><b>Предпечатен преглед</b> · ${land?'Албумна':'Книжна'} ориентация</div><div class="pp" style="width:${land?300:212}px;height:${land?212:300}px">${t}${fits?'':'<div style="color:#c00;font-size:9px;margin-top:6px">Последните колони не се побират и ще излязат на отделна страница.</div>'}</div><div class="xbar"><span>Страници: ${fits?1:2}</span><button class="btn primary" style="padding:6px 14px">Затвори</button></div></div>`);
    app.appendChild(ov);$('button',ov).onclick=()=>ov.remove();
  }
  draw();
  return st;
}
/* помощни за проверки */
const near=(a,b)=>typeof a==='number'&&Math.abs(a-b)<1e-6;
const isF=(s,ref)=>s.raw(ref).startsWith('=');

const XDATA_SHOP=[['Артикул','Количество','Ед. цена'],['Химикалка',50,'0,60'],['Папка',20,'1,50'],['Кламери (кутия)',10,'2,20']];
addModule({id:'excel',name:'Excel',sub:'Електронни таблици и изчисления',letter:'X',color:'#217346',
 intro:'Въвеждане на данни, формули и функции, сортиране и филтри, диаграми, обобщени таблици и печат.',
 lessons:[
 {id:'excel1',title:'Клетки и въвеждане на данни',plan:'Б2 2.8 – Работен прозорец, въвеждане и редактиране',
  theory:`<ul><li>Таблицата е от <b>колони</b> (A, B, C…) и <b>редове</b> (1, 2, 3…). Пресечната точка е <b>клетка</b>, напр. <b>B3</b>.</li><li>Адресът на избраната клетка е в <b>полето за име</b> горе вляво, а съдържанието – в <b>лентата за формули</b> (fx).</li><li>Текстът застава вляво, числата – вдясно. Ако число застане вляво, Excel го смята за текст.</li><li>Десетичните числа се пишат със <b>запетая</b>: 1,20.</li><li><kbd>Enter</kbd> записва и слиза надолу, <kbd>Tab</kbd> – надясно. За поправка: изберете клетката и пишете отново (или <kbd>F2</kbd>).</li></ul>`,
  goal:`<ul><li>В ред 5 въведете: <b>Тетрадка</b>, <b>30</b>, <b>1,20</b>.</li><li>Поправете цената на химикалката (C2) на <b>0,70</b>.</li><li>В A6 въведете <b>Скоч</b>, в B6 – <b>15</b>, в C6 – <b>2,50</b>.</li></ul>`,
  phone:['Докоснете клетката.','Пишете в лентата горе (fx) и натиснете ✓ или <b>Enter</b> на клавиатурата.','Две бързи докосвания отварят клетката за поправка.'],
  pc:['Щракнете клетката и пишете.','<kbd>Enter</kbd> слиза надолу, <kbd>Tab</kbd> минава вдясно.','За поправка: изберете клетката и пишете отново или натиснете <kbd>F2</kbd>.'],
  sim:h=>xlSim(h,{data:XDATA_SHOP,fname:'Канцеларски материали.xlsx',w:[130,90,80],cols:5,rows:10,fmt:{A1:{b:true},B1:{b:true},C1:{b:true}}}),
  check:s=>{const e=[];const T=(r,v)=>String(s.val(r)).trim().toLowerCase()===v.toLowerCase();
    W(e,T('A5','Тетрадка')&&near(s.val('B5'),30)&&near(s.val('C5'),1.2),'Ред 5 трябва да е: Тетрадка | 30 | 1,20 (цената със запетая).');
    W(e,near(s.val('C2'),0.7),'Цената в C2 трябва да е 0,70.');
    W(e,T('A6','Скоч')&&near(s.val('B6'),15)&&near(s.val('C6'),2.5),'Ред 6 трябва да е: Скоч | 15 | 2,50.');return e}},
 {id:'excel2',title:'Форматиране на клетки и таблици',plan:'Б2 2.9 – Форматиране на данните',
  theory:`<ul><li>Форматирането не сменя числото, а само как изглежда.</li><li><b>Валута</b> – 1,50 € · <b>Процент</b> – 20% · <b>Число</b> – 2 знака след запетаята.</li><li>Заглавният ред се удебелява, за да се различава.</li><li>За няколко клетки наведнъж: маркирайте ги (плъзнете с мишката) и тогава изберете формат.</li><li><b>Начало → Форматирай като таблица</b> дава готови цветови стилове.</li></ul>`,
  goal:`<ul><li>Удебелете заглавния ред <b>A1:D1</b>.</li><li>Цените <b>C2:C5</b> – формат <b>Валута (€)</b>.</li><li>Отстъпките <b>D2:D5</b> – формат <b>Процент</b>.</li></ul>`,
  phone:['Докоснете първата клетка. Натиснете ⬚ в симулатора (в Excel – плъзнете кръгчето в ъгъла), после докоснете последната клетка.','Отворете лентата (иконата <b>А с молив</b>) → <b>Начало</b> → <b>B</b> или <b>Числов формат</b>.'],
  pc:['Маркирайте клетките с плъзгане (или щракнете първата, <kbd>Shift</kbd>+щракнете последната).','<b>Начало</b> → <b>B</b>.','<b>Начало</b> → <b>Число</b> → списъка с формати → <b>Валута</b> / <b>Процент</b>.'],
  sim:h=>xlSim(h,{data:[['Артикул','Количество','Ед. цена','Отстъпка'],['Химикалка',50,'0,6','0,05'],['Папка',20,'1,5','0,1'],['Кламери',10,'2,2','0'],['Тетрадка',30,'1,2','0,15']],fname:'Цени.xlsx',w:[110,90,90,90],cols:5,rows:9}),
  check:s=>{const e=[];W(e,['A1','B1','C1','D1'].every(r=>s.cell(r).b),'Заглавният ред A1:D1 не е удебелен изцяло.');W(e,['C2','C3','C4','C5'].every(r=>s.cell(r).f==='eur'),'Цените C2:C5 не са във формат Валута (€).');W(e,['D2','D3','D4','D5'].every(r=>s.cell(r).f==='pct'),'Отстъпките D2:D5 не са във формат Процент.');return e}},
 {id:'excel3',title:'Формули и копиране на формули',plan:'Б2 2.10 – Формули · А3 1.3.6',
  theory:`<ul><li>Всяка формула започва със знака <b>=</b>.</li><li>Действия: <b>+</b> събиране, <b>-</b> изваждане, <b>*</b> умножение, <b>/</b> деление.</li><li>Пишете <b>адреси</b>, а не числа: <b>=B2*C2</b>. Ако числото се смени, резултатът се преизчислява сам.</li><li>Адрес може да се вмъкне и с щракване в клетката, докато пишете формулата.</li><li><b>Попълване надолу</b>: дръпнете малкото квадратче в ъгъла на клетката. Excel сам сменя адресите: B3*C3, B4*C4…</li></ul>`,
  goal:`<p>В колона <b>D „Стойност“</b> пресметнете количество × цена: в D2 напишете формула <b>=B2*C2</b> и я копирайте надолу до <b>D5</b>. В <b>D6</b> съберете стойностите с формула <b>=D2+D3+D4+D5</b>.</p>`,
  phone:['Докоснете D2, напишете <b>=B2*C2</b> в лентата fx и натиснете ✓.','Докоснете D2 → <b>Попълване</b> (в менюто) → плъзнете стрелката надолу до D5. В симулатора: маркирайте D2:D5 и натиснете <b>Попълни</b>.'],
  pc:['Щракнете D2, напишете <b>=</b>, щракнете B2, напишете <b>*</b>, щракнете C2, натиснете <kbd>Enter</kbd>.','Изберете D2 и плъзнете зеленото квадратче в долния десен ъгъл до D5 (или маркирайте D2:D5 и <kbd>Ctrl</kbd>+<kbd>D</kbd>).'],
  sim:h=>xlSim(h,{data:[['Артикул','Количество','Ед. цена','Стойност'],['Химикалка',50,'0,6'],['Папка',20,'1,5'],['Кламери',10,'2,2'],['Тетрадка',30,'1,2'],['','','Общо:']],fname:'Поръчка.xlsx',w:[110,90,80,90],cols:5,rows:9,fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true},C6:{b:true}}}),
  check:s=>{const e=[];[[2,30],[3,30],[4,22],[5,36]].forEach(([r,v])=>{const k='D'+r;if(!isF(s,k))e.push(`В ${k} няма формула (трябва да започва с =).`);else if(!near(s.val(k),v))e.push(`${k} не е B${r}*C${r}.`)});W(e,isF(s,'D6')&&near(s.val('D6'),118),'D6 трябва да е формула, която събира D2:D5 (резултат 118).');return e}},
 {id:'excel4',title:'Функции SUM, AVERAGE, MAX, MIN',plan:'Б2 2.10 – Вградени функции',
  theory:`<ul><li><b>=SUM(B2:B7)</b> – сбор. <b>B2:B7</b> е <b>област</b> – всички клетки от B2 до B7.</li><li><b>=AVERAGE(…)</b> – средна стойност.</li><li><b>=MAX(…)</b> – най-голямото число, <b>=MIN(…)</b> – най-малкото.</li><li>Бутонът <b>Σ АвтоСума</b> сам пише SUM за числата над клетката.</li><li>В българския Excel аргументите се разделят с <b>;</b>, напр. =ROUND(B8;2).</li></ul>`,
  goal:`<p>За продажбите от юни до ноември пресметнете с функции:</p><ul><li><b>B8</b> – общата сума (SUM);</li><li><b>B9</b> – средната стойност (AVERAGE);</li><li><b>B10</b> – най-големите продажби (MAX);</li><li><b>B11</b> – най-малките (MIN).</li></ul>`,
  phone:['Докоснете B8 → в лентата <b>Формули</b> → <b>Σ АвтоСума</b> (или напишете =SUM(B2:B7)).','За другите напишете функцията в лентата fx, напр. <b>=AVERAGE(B2:B7)</b>.'],
  pc:['Щракнете B8 → <b>Начало</b> → <b>Σ АвтоСума</b> → <kbd>Enter</kbd>.','В B9 напишете <b>=AVERAGE(</b>, маркирайте B2:B7 с мишката, напишете <b>)</b> и <kbd>Enter</kbd>.','Същото за MAX и MIN.'],
  sim:h=>xlSim(h,{data:[['Месец','Продажби (€)'],['Юни',1240],['Юли',1580],['Август',1920],['Септември',1310],['Октомври',1105],['Ноември',1460],['Общо'],['Средно'],['Най-много'],['Най-малко']],fname:'Продажби.xlsx',w:[110,120],cols:4,rows:12,fmt:{A1:{b:true},B1:{b:true},A8:{b:true},A9:{b:true},A10:{b:true},A11:{b:true}}}),
  check:s=>{const e=[];[['B8','SUM',8615],['B9','AVERAGE',8615/6],['B10','MAX',1920],['B11','MIN',1105]].forEach(([k,f,v])=>{const r=s.raw(k).toUpperCase();if(!r.startsWith('='))e.push(`В ${k} няма формула.`);else if(!r.includes(f))e.push(`В ${k} използвайте функцията ${f}.`);else if(!near(s.val(k),v))e.push(`${k} дава грешен резултат – проверете областта (B2:B7).`)});return e}},
 {id:'excel5',title:'Относителни и абсолютни адреси',plan:'Б2 2.10 – Видове адреси на клетки',
  theory:`<ul><li><b>Относителен адрес</b> (B2) се сменя при копиране: B2 → B3 → B4.</li><li><b>Абсолютен адрес</b> (<b>$F$1</b>) не се сменя – винаги сочи същата клетка.</li><li>Използва се за обща стойност за всички редове: ставка на ДДС, курс, процент.</li><li>Знакът <b>$</b> се добавя с <kbd>F4</kbd> след адреса или се пише ръчно.</li></ul>`,
  goal:`<p>Ставката на ДДС е в <b>F1</b> (20%).</p><ul><li>В <b>C2</b> пресметнете ДДС: <b>=B2*$F$1</b> и копирайте до C5.</li><li>В <b>D2</b> – цена с ДДС: <b>=B2+C2</b> и копирайте до D5.</li></ul>`,
  phone:['Докоснете C2, напишете <b>=B2*$F$1</b> и ✓.','Маркирайте C2:C5 и попълнете надолу. Същото за D.'],
  pc:['В C2 напишете <b>=B2*F1</b> и веднага натиснете <kbd>F4</kbd> – става <b>$F$1</b>. <kbd>Enter</kbd>.','Плъзнете квадратчето на C2 до C5.','В D2: <b>=B2+C2</b>, плъзнете до D5.'],
  sim:h=>xlSim(h,{data:[['Услуга','Цена без ДДС','ДДС','Цена с ДДС','ДДС ставка:','20%'],['Ксерокопие',10],['Подвързване',25],['Ламиниране',8],['Сканиране',12,'','','','']],fname:'ДДС.xlsx',w:[110,100,70,90,90,60],cols:6,rows:9,fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true},E1:{b:true},B2:{f:'eur'},B3:{f:'eur'},B4:{f:'eur'},B5:{f:'eur'},C2:{f:'eur'},C3:{f:'eur'},C4:{f:'eur'},C5:{f:'eur'},D2:{f:'eur'},D3:{f:'eur'},D4:{f:'eur'},D5:{f:'eur'}}}),
  check:s=>{const e=[];const B={2:10,3:25,4:8,5:12};for(const r in B){if(!isF(s,'C'+r)||!near(s.val('C'+r),B[r]*0.2))e.push(`C${r} трябва да е формула за ДДС (резултат ${xfmtNum(B[r]*0.2,'n2')}).`);if(!isF(s,'D'+r)||!near(s.val('D'+r),B[r]*1.2))e.push(`D${r} трябва да е цена с ДДС (резултат ${xfmtNum(B[r]*1.2,'n2')}).`)}
    if(!e.length)W(e,['C3','C4','C5'].every(k=>/\$F\$1/i.test(s.raw(k))),'Формулите в колона C трябва да използват абсолютния адрес $F$1.');return e}},
 {id:'excel6',title:'Сортиране и филтриране',plan:'А3 1.3.6 – Сортиране и филтриране',
  theory:`<ul><li><b>Сортиране</b> подрежда редовете: по азбука (А→Я) или по числа (от малко към голямо).</li><li>Щракнете в колоната, по която ще сортирате – Excel мести целите редове.</li><li><b>Филтър</b> скрива редовете, които не ви трябват. Данните не се трият.</li><li>Филтърът се пуска от <b>Данни → Филтър</b>; в заглавията се появяват бутони ▾. Номерата на филтрираните редове стават сини.</li></ul>`,
  goal:`<ul><li>Сортирайте участниците по <b>Име</b> от А до Я.</li><li>С филтър покажете само участниците от <b>Чепинци</b>.</li></ul>`,
  phone:['Докоснете клетка в колона „Име“.','Лентата → <b>Данни</b> (или <b>Начало</b>) → <b>Сортиране и филтриране</b> → <b>Възходящо</b>.','Пак там – <b>Покажи бутоните за филтриране</b>, после ▾ на „Населено място“.'],
  pc:['Щракнете клетка в колона „Име“ → <b>Данни</b> → <b>А→Я</b>.','<b>Данни</b> → <b>Филтър</b>.','▾ на „Населено място“ → махнете „(Избери всички)“ → отметнете <b>Чепинци</b> → OK.'],
  sim:h=>xlSim(h,{data:[['Име','Населено място','Възраст','Резултат'],['Стоян','Рудозем',24,82],['Айше','Чепинци',19,91],['Мария','Чепинци',31,76],['Георги','Елховец',22,68],['Емине','Рудозем',27,88],['Борис','Чепинци',35,73],['Даниела','Елховец',20,95],['Ахмед','Чепинци',26,80]],fname:'Участници.xlsx',w:[90,120,70,80],cols:5,rows:11,tools:['sort','filter'],fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true}}}),
  check:s=>{const e=[];const names=[2,3,4,5,6,7,8,9].map(r=>String(s.val('A'+r)));const sorted=[...names].sort((a,b)=>a.localeCompare(b,'bg'));W(e,names.join()===sorted.join(),'Имената не са подредени от А до Я.');
    const f=s.filter;W(e,f&&f.crit[2]&&f.crit[2].size===1&&f.crit[2].has('Чепинци')&&Object.keys(f.crit).length===1,'Филтърът трябва да показва само „Чепинци“ в колона „Населено място“.');return e}},
 {id:'excel7',title:'Диаграми',plan:'Б2 2.11 · А2 1.3.1 – Графично представяне на данни',
  theory:`<ul><li>Диаграмата показва числата като картина – по-лесно се сравняват.</li><li><b>Стълбовидна</b> – сравнение между неща (месеци, градове).</li><li><b>Линейна</b> – развитие във времето.</li><li><b>Кръгова</b> – части от цялото (дялове в %).</li><li>Маркирайте данните <b>заедно със заглавията</b>, после <b>Вмъкване → Диаграма</b>.</li></ul>`,
  goal:`<p>Маркирайте <b>A1:B6</b> (месеците и броя курсисти) и вмъкнете <b>стълбовидна</b> диаграма.</p>`,
  phone:['Маркирайте A1:B6.','Лентата → <b>Вмъкване</b> → <b>Диаграма</b> → <b>Колона</b>.'],
  pc:['Маркирайте A1:B6 с плъзгане.','<b>Вмъкване</b> → <b>Препоръчани диаграми</b> или иконата <b>Колонна диаграма</b>.'],
  sim:h=>xlSim(h,{data:[['Месец','Курсисти'],['Юли',12],['Август',8],['Септември',15],['Октомври',22],['Ноември',18]],fname:'Курсисти.xlsx',w:[110,90],cols:4,rows:8,tools:['chart'],fmt:{A1:{b:true},B1:{b:true}}}),
  check:s=>{const c=s.chart;if(!c)return['Още няма диаграма.'];const e=[];W(e,c.type==='bar','Диаграмата трябва да е стълбовидна.');W(e,c.values.length===5&&c.labels[0]==='Юли'&&c.labels[4]==='Ноември','Диаграмата трябва да включва и петте месеца (A1:B6).');return e}},
 {id:'excel8',title:'Обобщена таблица и диаграма',plan:'Б2 2.11 – Pivot Table, Pivot Chart',
  theory:`<ul><li><b>Обобщената таблица</b> (PivotTable) групира много редове и пресмята сборове – без формули.</li><li>Пример: 10 продажби в 3 града → таблица с по един ред за град и общата сума.</li><li>Избирате: <b>Редове</b> (по какво да групира) и <b>Стойности</b> (какво да пресметне – сума, брой, средно).</li><li><b>Обобщената диаграма</b> (PivotChart) рисува обобщената таблица.</li><li>На телефон обобщени таблици не се създават – само се преглеждат.</li></ul>`,
  goal:`<p>Създайте обобщена таблица с <b>сумата</b> на продажбите <b>по град</b> (Редове: „Град“, Стойности: „Сума“, функция „Сума“). След това натиснете <b>Обобщена диаграма</b>.</p>`,
  phone:'Обобщени таблици се създават в Excel за компютър. Упражнявайте в симулатора.',
  pc:['Щракнете в таблицата → <b>Вмъкване</b> → <b>Обобщена таблица</b> → OK.','В панела вдясно плъзнете <b>Град</b> в „Редове“, а <b>Сума</b> в „Стойности“.','<b>Анализ на обобщена таблица</b> → <b>Обобщена диаграма</b>.'],
  sim:h=>xlSim(h,{data:[['Дата','Град','Продукт','Сума'],['03.11.2026','Рудозем','Хартия',120],['04.11.2026','Смолян','Тонер',340],['05.11.2026','Чепинци','Папки',45],['06.11.2026','Рудозем','Тонер',310],['07.11.2026','Смолян','Хартия',95],['10.11.2026','Чепинци','Хартия',60],['11.11.2026','Рудозем','Папки',38],['12.11.2026','Смолян','Папки',52],['13.11.2026','Чепинци','Тонер',290],['14.11.2026','Рудозем','Хартия',130]],fname:'Продажби по градове.xlsx',w:[90,90,80,70],cols:5,rows:13,tools:['pivot'],fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true}}}),
  check:s=>{const p=s.pivot;if(!p)return['Още няма обобщена таблица.'];const e=[];W(e,p.row==='Град','В „Редове“ трябва да е „Град“.');W(e,p.val==='Сума'&&p.fn==='sum','Стойността трябва да е „Сума от Сума“ (функция Сума).');W(e,s.pivotChart,'Натиснете „Обобщена диаграма“.');return e}},
 {id:'excel9',title:'Оформяне за печат',plan:'Б2 2.11 – Настройки на страницата, предпечатен изглед',
  theory:`<ul><li>Преди печат винаги вижте <b>предпечатния преглед</b> – колко страници ще излязат.</li><li><b>Книжна</b> (вертикална) ориентация – за тесни таблици, <b>Албумна</b> (хоризонтална) – за широки.</li><li>Ако колоните не се побират, част от таблицата излиза на отделен лист.</li><li>Може и <b>Мащабиране → Побиране на всички колони на една страница</b>.</li></ul>`,
  goal:`<p>Таблицата е широка и не се побира. Сменете ориентацията на <b>Албумна</b> и отворете <b>предпечатния преглед</b>, за да проверите, че всичко е на една страница.</p>`,
  phone:['Менюто <b>⋯</b> или <b>Файл</b> → <b>Печат</b>.','В настройките изберете <b>Ориентация</b> → <b>Хоризонтална</b>.'],
  pc:['<b>Оформление на страницата</b> → <b>Ориентация</b> → <b>Албумна</b>.','<b>Файл</b> → <b>Печат</b> (<kbd>Ctrl</kbd>+<kbd>P</kbd>) – вдясно е прегледът.'],
  sim:h=>xlSim(h,{data:[['№','Име','Населено място','Телефон','Ден 1','Ден 2'],[1,'Айше Мехмед','Чепинци','0888 111 222','да','да'],[2,'Борис Илиев','Рудозем','0877 333 444','да','не'],[3,'Даниела Пеева','Елховец','0899 555 666','да','да'],[4,'Стоян Колев','Рудозем','0886 777 888','не','да']],fname:'Присъствие.xlsx',w:[30,120,110,100,50,50],cols:6,rows:8,tools:['print'],fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true},E1:{b:true},F1:{b:true}}}),
  check:s=>{const e=[];W(e,s.orient==='landscape','Ориентацията не е Албумна.');W(e,s.previewedOrient==='landscape','Отворете предпечатния преглед (Печат), след като смените ориентацията.');return e}},
 {id:'excel10',title:'Проценти',plan:'Б2 2.9, 2.10 – Формули, процентен формат · А2 10 – Статистика',
  theory:`<ul><li>Процент = част ÷ цяло. Присъствие 18 от 20 дни = 18/20 = 0,9 = <b>90%</b>.</li><li>Във формулата делението е <b>/</b>: <b>=B2/C2</b>.</li><li>Excel показва 0,9. За да стане 90%, изберете формат <b>Процент</b>.</li><li>Копирайте формулата надолу за всички хора.</li></ul>`,
  goal:`<p>В колона <b>D</b> пресметнете процента присъствие: в D2 формула <b>=B2/C2</b>, копирайте я до <b>D6</b> и сложете формат <b>Процент</b> на D2:D6.</p>`,
  pc:['Щракнете D2, напишете <b>=B2/C2</b>, <kbd>Enter</kbd>.','Маркирайте D2:D6 → <b>Попълни</b> (или плъзнете квадратчето).','С маркирани D2:D6: <b>Начало</b> → <b>%</b>.'],
  sim:h=>xlSim(h,{data:[['Име','Присъствал (дни)','Общо дни','Присъствие'],['Айше',18,20],['Борис',15,20],['Даниела',20,20],['Стоян',12,20],['Мария',19,20]],fname:'Присъствие.xlsx',w:[100,130,90,100],cols:5,rows:9,fmt:{A1:{b:true},B1:{b:true},C1:{b:true},D1:{b:true}}}),
  check:s=>{const e=[],B={2:18,3:15,4:20,5:12,6:19};for(const r in B){if(!isF(s,'D'+r)||!near(s.val('D'+r),B[r]/20))e.push(`D${r} трябва да е формула B${r}/C${r}.`)}if(!e.length)W(e,[2,3,4,5,6].every(r=>s.cell('D'+r).f==='pct'),'Сложете формат Процент на D2:D6.');return e}},
 {id:'excel11',title:'Броене: COUNT и COUNTA',plan:'Б2 2.10 – Вградени функции · А3 1.3.6',
  theory:`<ul><li><b>=COUNTA(A2:A8)</b> брои <b>всички попълнени</b> клетки (с текст или числа).</li><li><b>=COUNT(C2:C8)</b> брои само клетките с <b>числа</b>.</li><li>Празните клетки не се броят.</li><li>Пример: колко курсисти има, колко имат оценка, колко са дали телефон.</li></ul>`,
  goal:`<ul><li><b>B9</b> – брой курсисти (COUNTA на имената A2:A8);</li><li><b>B10</b> – колко имат оценка (COUNT на C2:C8);</li><li><b>B11</b> – колко са дали телефон (COUNTA на B2:B8);</li><li><b>B12</b> – средна оценка (AVERAGE на C2:C8).</li></ul>`,
  pc:['Щракнете B9 и напишете <b>=COUNTA(A2:A8)</b>, <kbd>Enter</kbd>.','Продължете с другите клетки.'],
  sim:h=>xlSim(h,{data:[['Име','Телефон','Оценка'],['Айше','0888 111 222',5],['Борис','',4],['Даниела','0899 555 666',''],['Стоян','',6],['Мария','0877 123 456',5],['Георги','',''],['Елена','0886 777 888',3],['Брой курсисти:'],['С оценка:'],['С телефон:'],['Средна оценка:']],fname:'Курсисти.xlsx',w:[120,120,70],cols:4,rows:13,fmt:{A1:{b:true},B1:{b:true},C1:{b:true},A9:{b:true},A10:{b:true},A11:{b:true},A12:{b:true}}}),
  check:s=>{const e=[];[['B9','COUNTA',7],['B10','COUNT',5],['B11','COUNTA',4],['B12','AVERAGE',4.6]].forEach(([k,f,v])=>{const r=s.raw(k).toUpperCase().replace(/\s/g,'');if(!r.startsWith('='))e.push(`В ${k} няма формула.`);else if(!new RegExp('^='+f+'\\(').test(r))e.push(`В ${k} използвайте ${f}.`);else if(!near(s.val(k),v))e.push(`${k} дава грешен резултат – проверете областта.`)});return e}},
 ]});
