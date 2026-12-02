// Тест на всички туториали: node tests/tours.test.js [път до index.html]
const {chromium}=require('playwright');
const FILE=require('path').resolve(process.argv[2]||require('path').join(__dirname,'../out/index.html'));
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1366,height:800}})).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+FILE);await p.evaluate(()=>{localStorage.setItem('aodsoft:setup','true')});await p.reload();await p.waitForTimeout(200);await p.waitForTimeout(300);
 const ids=await p.evaluate(()=>MODS.flatMap(m=>m.lessons.map((l,i)=>l.tour?[m.id,i+1,l.id,l.tour.length]:null)).filter(Boolean));
 let ok=0,bad=0;
 for(const [m,i,id,n] of ids){
  await p.evaluate(h=>location.hash=h,`${m}-${i}`);await p.waitForTimeout(250);
  await p.click('#tgo');await p.waitForTimeout(500);
  let last=-1,stuck=0,res='';
  for(let guard=0;guard<40;guard++){
   const st=await p.evaluate(()=>TV?{k:TV.k,t:(TV.step.text||'').replace(/<[^>]+>/g,'').slice(0,60),has:TV.els().length}:null);
   if(!st){res=(await p.locator('.tdone').count())?'OK':'ENDED?';break}
   if(st.k===last){stuck++;if(stuck>3){res=`STUCK step ${st.k+1}/${n}: ${st.t} (target ${st.has})`;break}}else{stuck=0;last=st.k}
   await p.waitForTimeout(600);const cov=await p.evaluate(()=>{const e=TV.els()[0];if(!e||TV.step.noScroll)return null;const r=e.getBoundingClientRect();if(r.width<2)return null;const x=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return x&&x.closest('.tv-bub')?'балонът закрива целта':null});
   if(cov)console.log('WARN',id,'стъпка',st.k+1,cov);
   await p.evaluate(async()=>{const s=TV.step,api=current.api;if(s.act)await s.act(api);else{const e=TV.els()[0];if(e)tap(e)}});
   await p.waitForTimeout(950);
  }
  if(res==='OK')ok++;else{bad++;console.log('FAIL',id,res)}
 }
 console.log(`Туториали: ${ok} OK, ${bad} грешни от ${ids.length}`);await b.close()})();
