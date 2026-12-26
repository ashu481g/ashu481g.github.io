{
const $=i=>document.getElementById(i), avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
const byId=Object.fromEntries(SKILLS.map(s=>[s.id,s]));
let db=null, home={}, done={}, rounds=[];
const lvl=s=>home[s.id]||s.l, areaAvg=a=>avg(SKILLS.filter(s=>s.a===a).map(lvl));
const say=t=>{$('status').textContent=t};
const steps=v=>'<span class="st">'+[0,1,2,3].map(i=>`<i style="--w:${Math.max(0,Math.min(1,v-i))*100}%"></i>`).join('')+'</span>';

// Writes run one at a time; a failure is shown, never hidden
let chain=Promise.resolve();
const write=f=>{ if(!db){say('Not saved: this browser is blocking storage.');return}
 chain=chain.then(f).then(()=>say('Saved.')).catch(()=>say('That change could not be saved. This browser may be blocking storage.')) };

function chart(){
 const rows=Object.keys(AREAS).map(a=>[a,areaAvg(a)]).sort((x,y)=>x[1]-y[1]);
 $('chart').innerHTML=rows.map(([a,v])=>`<div class="bar${v<2.2?' low':''}"><span>${AREAS[a]}</span>${steps(v)}<b>${v.toFixed(1)}</b></div>`).join('');
 const n=[1,2,3,4].map(l=>SKILLS.filter(s=>lvl(s)===l).length);
 $('counts').innerHTML=n.map((c,i)=>`<div><b>${c}</b>at level ${i+1}</div>`).join('');
 $('prio').innerHTML=PRIO.map(p=>{const v=avg(SKILLS.filter(s=>p.ids?p.ids.includes(s.id):p.a.includes(s.a)).map(lvl));
  return `<div class="pr"><div>${(4-v).toFixed(1)}<span>levels to go</span></div><div><h3>${p.t}</h3><p>${p.w}</p></div><p><b>At home: </b>${p.d}</p></div>`}).join('');
}
$('trend').innerHTML=TREND.map(([n,a,b])=>`<div class="tr"><span>${n}</span><b class="${b<a?'dn':''}">${a} to ${b}</b></div>`).join('');
$('topics').innerHTML=TOPICS.map(([h,t])=>`<div><h3>${h}</h3><p>${t}</p></div>`).join('');
$('roadmap').innerHTML=ROAD.map(([w,h,t])=>`<div><span>${w}</span><h3>${h}</h3><p>${t}</p></div>`).join('');

// Plan
const date=n=>new Date(START[0],START[1],START[2]+n), fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
let wk=Math.max(0,Math.min(11,Math.floor((Date.now()-date(0))/6048e5)));
function plan(){
 const [n,g,d]=WEEKS[wk];
 $('wkname').textContent=`Week ${wk+1}: ${n}`;$('wkdate').textContent=`${fmt(date(wk*7))} to ${fmt(date(wk*7+4))}`;$('wkgoal').textContent=g;
 $('prev').disabled=wk===0;$('next').disabled=wk===11;
 $('days').innerHTML=d.map((t,i)=>`<label class="day" for="d${i}"><input type="checkbox" id="d${i}" data-k="w${wk+1}d${i+1}"><span><b>${DAYN[i]}</b><i>${date(wk*7+i).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</i></span><p>${t}</p></label>`).join('');
 ticks();
}
function ticks(){
 document.querySelectorAll('#days input').forEach(e=>{e.checked=!!done[e.dataset.k]});
 $('plansum').textContent=`${Object.keys(done).length} of 60 days done.`;
}
$('prev').onclick=()=>{wk--;plan()};$('next').onclick=()=>{wk++;plan()};
$('days').onchange=e=>{const k=e.target.dataset.k,on=e.target.checked;
 if(on)done[k]=1;else delete done[k];ticks();
 write(()=>on?db.doc('done/'+k).set({at:new Date().toISOString()}):db.doc('done/'+k).delete())};

// Skill tracker
$('fa').innerHTML='<option value="">All areas</option>'+Object.entries(AREAS).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
$('fa').value='englang';
function list(){
 const a=$('fa').value,low=$('fl').checked;let h='',last='';
 for(const s of SKILLS){ if(a&&s.a!==a||low&&lvl(s)>2)continue;
  if(s.a!==last){h+=`<h3>${AREAS[s.a]}</h3>`;last=s.a}
  h+=`<div class="sk"><span>${s.t}</span><div class="lv" role="group" aria-label="Level">${[1,2,3,4].map(l=>`<button type="button" data-s="${s.id}" data-l="${l}" class="${s.l===l?'sch':''}" aria-label="Level ${l}${s.l===l?', school mark':''}">${l}</button>`).join('')}</div></div>`}
 $('list').innerHTML=h||'<p>Nothing here is below level 3. Choose another area.</p>';marks();
}
function marks(){document.querySelectorAll('#list button').forEach(b=>b.setAttribute('aria-pressed',home[b.dataset.s]===+b.dataset.l))}
$('fa').onchange=$('fl').onchange=list;
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.s,l=+b.dataset.l,off=home[id]===l;
 if(off)delete home[id];else home[id]=l;marks();chart();
 write(()=>off?db.doc('skills/'+id).delete():db.doc('skills/'+id).set({level:l,at:new Date().toISOString()}))};

// Practice
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), mix=a=>{a=[...a];for(let i=a.length-1;i;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(q,x,u,w,d)=>({q,o:[x,x+d,x-d>0?x-d:x+2*d].map(v=>v+(u?' '+u:'')),w});
const MATH={2:[
 ()=>({q:'What would you use to weigh a bag of rice?',o:['kg','ml','cm'],w:'Heavy things are weighed in kilograms.'}),
 ()=>({q:'What would you use to measure water in a small cup?',o:['ml','km','kg'],w:'Small amounts of liquid are measured in millilitres.'}),
 ()=>({q:'What would you use to measure the length of a pencil?',o:['cm','km','l'],w:'Short lengths are measured in centimetres.'}),
 ()=>{const a=R(12,45),b=R(11,44);return num(`${a} + ${b} = ?`,a+b,'',`${a} + ${b} makes ${a+b}.`,10)},
 ()=>{const h=R(6,9),t=R(1,4);return{q:`In ${h}${t}5, what is the value of ${t}?`,o:[t*10+'',t+'',t*100+''],w:`It is in the tens place, so it is ${t*10}.`}}],
3:[
 ()=>{const k=R(2,8);return{q:`${k} kg is how many grams?`,o:[k*1000+' g',k*100+' g',k*10+' g'],w:`1 kg is 1000 g, so ${k} kg is ${k*1000} g.`}},
 ()=>{const a=R(3,8)*100,b=R(1,2)*100+50;return num(`A bottle has ${a} ml. You drink ${b} ml. How much is left?`,a-b,'ml',`${a} take away ${b} leaves ${a-b}.`,100)},
 ()=>{const a=R(25,60),b=R(15,24);return num(`One ribbon is ${a} cm and another is ${b} cm. How much longer is the first?`,a-b,'cm','To find how much longer, subtract.',5)},
 ()=>{const c=R(3,7),s=R(2,5);return num(`On a map, 1 cm stands for ${s} m. How far is ${c} cm on the map?`,c*s,'m',`${c} times ${s} is ${c*s}.`,s)},
 ()=>{const p=R(3,8),v=R(2,5);return num(`In a pictograph, each star means ${v} books. There are ${p} stars. How many books?`,p*v,'books',`${p} stars of ${v} books make ${p*v}.`,v)},
 ()=>{const a=R(3,6),b=R(3,9),c=R(2,5);return num(`${a} bags hold ${b} apples each. ${c} apples are eaten. How many are left?`,a*b-c,'apples',`First ${a} × ${b} = ${a*b}. Then take away ${c}.`,2)}]};
let sub='English',step=2,g=null;
const LAB={2:'Step 2: know it',3:'Step 3: use it alone',4:'Step 4: explain and create'};
function picks(){
 $('subs').innerHTML=['English','Maths','हिन्दी','Our world'].map(s=>`<button type="button" data-v="${s}" aria-pressed="${s===sub}">${s}</button>`).join('');
 $('steps').innerHTML=[2,3,4].map(s=>`<button type="button" data-v="${s}" aria-pressed="${s===step}">${LAB[s]}</button>`).join('');
}
function start(){
 const pool=sub==='Maths'?(step===4?MATHSAY:MATH[step].map(f=>f())):BANK[sub][step];
 g={qs:mix(pool).slice(0,5),i:0,ok:0,sub,step};ask();
}
function ask(){
 const q=g.qs[g.i];g.lock=false;
 $('game').innerHTML=`<div class="small">Question ${g.i+1} of ${g.qs.length}</div><p class="q"></p><div class="opts"></div><p class="fb" role="status"></p><button type="button" class="go" hidden>Next</button>`;
 document.querySelector('.q').textContent=q.s||q.q;
 const o=document.querySelector('.opts');
 for(const t of q.s?['He did it alone','He needed some help']:mix(q.o)){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>answer(b,t);o.append(b)}
 if(q.s)document.querySelector('.fb').textContent='He answers aloud. A grown-up then taps the button that fits.';
 document.querySelector('.go').onclick=()=>{g.i++;g.i<g.qs.length?ask():finish()};
}
function answer(b,t){
 if(g.lock)return;g.lock=true;const q=g.qs[g.i],good=q.s?t==='He did it alone':t===q.o[0];if(good)g.ok++;
 document.querySelectorAll('.opts button').forEach(x=>{if(q.s?x===b:x.textContent===q.o[0])x.className='ok';else if(x===b)x.className='no';x.disabled=true});
 document.querySelector('.fb').textContent=q.s?(good?'Well done. That is level 4 thinking.':'Good try. Talk it through together, then ask again another day.'):(good?'Yes! ':'Not quite. ')+q.w;
 const n=document.querySelector('.go');n.hidden=false;n.textContent=g.i<g.qs.length-1?'Next':'See result';n.focus();
}
function finish(){
 const r={sub:g.sub,step:g.step,ok:g.ok,of:g.qs.length,at:new Date().toISOString()};
 $('game').innerHTML=`<p class="q">${r.ok} out of ${r.of}</p><p>${r.ok>=4?'Strong round. Do one more on another day before moving up.':'Good effort. Talk through the missed ones, then try this step again tomorrow.'}</p><button type="button" class="go">Play another round</button>`;
 document.querySelector('.go').onclick=start;rounds.push(r);hist();
 write(()=>db.doc('rounds/r'+Date.now()).set(r));
}
function hist(){
 const l=[...rounds].sort((a,b)=>a.at<b.at?1:-1).slice(0,5),el=$('rounds');el.textContent='';
 const h=document.createElement('h3');h.textContent=l.length?'Latest rounds':'No rounds played yet';el.append(h);
 for(const r of l){const d=document.createElement('div');d.className='tr';const a=document.createElement('span'),b=document.createElement('b');a.textContent=`${fmt(new Date(r.at))}, ${r.sub}, step ${r.step}`;b.textContent=`${r.ok} of ${r.of}`;d.append(a,b);el.append(d)}
}
$('subs').onclick=e=>{const b=e.target.closest('button');if(b){sub=b.dataset.v;picks();start()}};
$('steps').onclick=e=>{const b=e.target.closest('button');if(b){step=+b.dataset.v;picks();start()}};

chart();plan();list();picks();start();hist();

(async()=>{
 const late=setTimeout(()=>say('Saved progress is slow to load. Changes may not be kept yet.'),10000);
 try{ db=openStore() }catch{ db=null }
 if(!db){clearTimeout(late);say('Progress cannot be saved because this browser is blocking storage. Try a normal window, not a private one.');return}
 let left=3;const ready=()=>{if(--left===0){clearTimeout(late);say('')}};
 const watch=(c,f)=>{let first=true;db.collection(c).onSnapshot(s=>{f(s.docs);if(first){first=false;ready()}},()=>{clearTimeout(late);say('Saved progress could not be loaded. Reload the page to try again.')})};
 watch('skills',ds=>{home={};for(const d of ds){const l=+d.data().level;if(byId[d.id]&&l>=1&&l<=4)home[d.id]=l}marks();chart()});
 watch('done',ds=>{done={};for(const d of ds)done[d.id]=1;ticks()});
 watch('rounds',ds=>{rounds=ds.map(d=>d.data());hist()});
})();
}
