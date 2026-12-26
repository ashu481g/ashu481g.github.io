{
const $=i=>document.getElementById('en-'+i),ALL=[...LETTERS.map(g=>[...g,'l']),...SOUNDS.map(g=>[...g,'s']),...SETS.map(g=>[...g,'t'])];
const mem={get:k=>{try{return localStorage.getItem('words-'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('words-'+k,v)}catch{}}};
const syn=window.speechSynthesis;
let cur=0,words=[],voices=[],run=0,play=false,quiz=null,keep,lag;

// English voices, Indian English first, then British, then the rest
function loadVoices(){
 const all=syn?syn.getVoices():[],rank=v=>{const i=['en-in','en-gb','en-us'].indexOf(v.lang.toLowerCase().replace('_','-'));return i<0?9:i};
 voices=all.filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>rank(a)-rank(b));
 $('voice').replaceChildren(...voices.map((v,i)=>new Option(`${v.name} (${v.lang})`,i)));
 const k=voices.findIndex(v=>v.name===mem.get('voice'));if(k>=0)$('voice').value=k;
 $('vl').hidden=voices.length<2;
 const n=$('note');n.hidden=!!voices.length||!!syn&&!all.length;
 n.textContent=syn?'This browser has no English voice, so it cannot speak the words. Open the page in Chrome or Edge, or add English under text-to-speech in your device settings, then reload.':'This browser cannot speak text. Open the page in Chrome, Edge or Safari.';
}
// Speaks one item and resolves when it ends; the timer covers browsers that never report the end
function speak(text){return new Promise(res=>{
 if(!syn||!voices.length&&syn.getVoices().length)return res(false);
 syn.cancel();
 const u=keep=new SpeechSynthesisUtterance(text),v=voices[$('voice').value||0];u.lang=v?v.lang.replace('_','-'):'en-IN';if(v)u.voice=v;u.rate=+$('speed').value;
 const t=setTimeout(()=>res(true),12000);
 u.onend=()=>{clearTimeout(t);res(true)};
 u.onerror=e=>{clearTimeout(t);if(!/cancel|interrupt/.test(e.error))$('msg').textContent='The sound did not play. Tap again.';res(false)};
 clearTimeout(lag);lag=setTimeout(()=>syn.speak(u),60);
})}
const spelt=w=>$('abc').checked?`${w}. ${[...w.toUpperCase()].join(', ')}. ${w}`:w;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const light=i=>[...$('tiles').children].forEach((b,j)=>b.classList.toggle('on',j===i));
const big=(w,h='')=>{$('big').firstChild.textContent=w;$('big').lastChild.textContent=h};
const showWord=j=>big(words[j].w,words[j].h);
function stop(){clearTimeout(lag);run++;play=false;syn?.cancel();$('play').textContent='Play all';light(-1)}

function show(i,sound){
 stop();endQuiz();cur=(i+ALL.length)%ALL.length;const [k,title,list,kind]=ALL[cur];mem.set('group',cur);
 words=list.split(', ').map(x=>{const [w,h]=x.split(':');return{w,h}});$('name').textContent=title;
 const mark=w=>{if(kind==='t')return w;const p=w.toLowerCase().indexOf(k.toLowerCase());return p<0?w:w.slice(0,p)+'<em>'+w.slice(p,p+k.length)+'</em>'+w.slice(p+k.length)};
 $('tiles').innerHTML=words.map((x,j)=>`<button type="button" data-j="${j}"><b>${mark(x.w)}</b><span lang="hi">${x.h}</span></button>`).join('');
 $('pick').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===cur));
 showWord(0);$('msg').textContent='';if(sound)say(0);
}
async function say(j){const me=++run;light(j);showWord(j);await speak(spelt(words[j].w));if(me===run)light(-1)}
$('play').onclick=async()=>{
 if(play){stop();return}
 stop();endQuiz();play=true;const me=run;$('play').textContent='Stop';
 for(let j=0;j<words.length&&me===run;j++){light(j);showWord(j);if(!await speak(spelt(words[j].w))&&me===run)break;await wait(400)}
 if(me===run)stop();
};

// Two games: find the tile, or type the word
function endQuiz(){quiz=null;$('find').textContent='Listen and find';$('spell').textContent='Listen and spell';$('form').hidden=true;$('tiles').hidden=false;[...$('tiles').children].forEach(b=>b.classList.remove('no'))}
function ask(){
 let j;do j=Math.floor(Math.random()*words.length);while(j===quiz.j);
 quiz.j=j;quiz.lock=false;[...$('tiles').children].forEach(b=>b.classList.remove('no'));light(-1);run++;
 big('?',quiz.kind==='spell'?words[j].h:'');$('msg').textContent=`${quiz.kind==='spell'?'Listen, then type the word.':'Listen, then tap the word.'} Score: ${quiz.ok}`;
 $('word').value='';if(quiz.kind==='spell')$('word').focus();speak(words[j].w);
}
function begin(kind){
 const same=quiz?.kind===kind;stop();endQuiz();$('msg').textContent='';if(same){showWord(0);return}
 quiz={kind,ok:0,j:-1};$(kind).textContent='End game';if(kind==='spell'){$('form').hidden=false;$('tiles').hidden=true}ask();
}
$('find').onclick=()=>begin('find');$('spell').onclick=()=>begin('spell');
async function right(){const q=quiz;q.lock=true;q.ok++;showWord(q.j);$('msg').textContent=`Well done! Score: ${q.ok}`;await wait(1500);if(quiz===q)ask()}
$('tiles').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;
 if(!quiz){if(play)stop();say(j);return}
 if(quiz.lock)return;
 if(j===quiz.j){light(j);right();return}
 b.classList.add('no');$('msg').textContent='Not that one. Listen again.';speak(words[quiz.j].w);
};
$('form').onsubmit=e=>{e.preventDefault();if(!quiz||quiz.lock)return;
 const a=$('word').value.trim().toLowerCase();if(!a)return;
 if(a===words[quiz.j].w.toLowerCase()){right();return}
 $('msg').textContent='Not yet. Listen again and check each letter.';speak(words[quiz.j].w);$('word').focus();$('word').select()};
$('again').onclick=()=>{if(quiz)speak(words[quiz.j].w)};
$('skip').onclick=async()=>{const q=quiz;if(!q||q.lock)return;q.lock=true;const w=words[q.j].w;showWord(q.j);$('msg').textContent=`It is spelt ${[...w].join(' ')}.`;await speak(`${[...w.toUpperCase()].join(', ')}. ${w}`);await wait(1500);if(quiz===q)ask()};

let n=0;const part=(h,gs,c)=>`<h2>${h}</h2><div class="${c}">${gs.map(g=>`<button type="button" data-i="${n++}">${g[0]}</button>`).join('')}</div>`;
$('pick').innerHTML=part('Letters',LETTERS,'')+part('Sounds',SOUNDS,'snd')+part('Word sets',SETS,'sets');
$('pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;show(+b.dataset.i,true);if($('board').getBoundingClientRect().top<0)$('board').scrollIntoView()};
$('prev').onclick=()=>show(cur-1,true);$('next').onclick=()=>show(cur+1,true);
if(mem.get('speed'))$('speed').value=mem.get('speed');if(!$('speed').value)$('speed').value='.75';
$('speed').onchange=()=>mem.set('speed',$('speed').value);
$('voice').onchange=()=>{mem.set('voice',voices[$('voice').value].name);if(!quiz)say(0)};
syn?.addEventListener?.('voiceschanged',loadVoices);
// Older Safari never fires that event, so look again a few times
for(const t of[300,1000,3000])setTimeout(()=>{if(!voices.length)loadVoices()},t);
loadVoices();
const m=mem.get('group');show(m!==null&&ALL[+m]?+m:0);
document.addEventListener('tabchange',()=>{stop();if(quiz){endQuiz();showWord(0)}$('msg').textContent=''});
}
