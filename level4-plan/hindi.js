{
const $=i=>document.getElementById('hi-'+i),ALL=[['स्वर',''],...ROWS.flatMap(r=>r[1])];
const mem={get:k=>{try{return localStorage.getItem('barakhadi-'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('barakhadi-'+k,v)}catch{}}};
const syn=window.speechSynthesis;
let cur=1,forms=[],voices=[],run=0,play=false,quiz=null,keep,lag;

// Voices load late in some browsers, and Android writes hi_IN
function loadVoices(){
 const all=syn?syn.getVoices():[];voices=all.filter(v=>/^hi([-_]|$)/i.test(v.lang));
 $('voice').replaceChildren(...voices.map((v,i)=>new Option(v.name,i)));
 const k=voices.findIndex(v=>v.name===mem.get('voice'));if(k>=0)$('voice').value=k;
 $('vl').hidden=voices.length<2;
 const n=$('note');n.hidden=!!voices.length||!!syn&&!all.length;
 n.textContent=syn?'This browser has no Hindi voice, so it cannot speak the letters. Open the page in Chrome or Edge, or add Hindi under text-to-speech in your device settings, then reload.':'This browser cannot speak text. Open the page in Chrome, Edge or Safari.';
}
// Speaks one item and resolves when it ends; the timer covers browsers that never report the end
function speak(text){return new Promise(res=>{
 if(!syn||!voices.length&&syn.getVoices().length)return res(false);
 syn.cancel();
 const u=keep=new SpeechSynthesisUtterance(text);u.lang='hi-IN';u.rate=+$('speed').value;
 const v=voices[$('voice').value||0];if(v)u.voice=v;
 const t=setTimeout(()=>res(true),5000);
 u.onend=()=>{clearTimeout(t);res(true)};
 u.onerror=e=>{clearTimeout(t);if(!/cancel|interrupt/.test(e.error))$('msg').textContent='आवाज़ नहीं चल पाई। फिर से दबाओ।';res(false)};
 clearTimeout(lag);lag=setTimeout(()=>syn.speak(u),60);
})}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const light=i=>[...$('tiles').children].forEach((b,j)=>b.classList.toggle('on',j===i));
const big=t=>{$('big').textContent=t};
function stop(){clearTimeout(lag);run++;play=false;syn?.cancel();$('play').textContent='पूरी पंक्ति सुनो';light(-1)}

function show(i,sound){
 stop();endQuiz();cur=(i+ALL.length)%ALL.length;const [l,r]=ALL[cur];forms=formsOf(l,r);mem.set('letter',cur);
 $('tiles').innerHTML=forms.map((f,j)=>`<button type="button" data-j="${j}"><b>${f.t}</b><span lang="en">${f.r}</span></button>`).join('');
 $('pick').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===cur));
 big(forms[0].t);$('msg').textContent='';if(sound)say(0);
}
async function say(j){const me=++run;light(j);big(forms[j].t);await speak(forms[j].s);if(me===run)light(-1)}

$('play').onclick=async()=>{
 if(play){stop();return}
 stop();endQuiz();play=true;const me=run;$('play').textContent='रोको';
 for(let j=0;j<forms.length&&me===run;j++){light(j);big(forms[j].t);if(!await speak(forms[j].s)&&me===run)break;await wait(350)}
 if(me===run)stop();
};

// Listen and find: hear one form, tap it
function endQuiz(){quiz=null;$('game').textContent='सुनो और ढूँढो';[...$('tiles').children].forEach(b=>b.classList.remove('no'))}
function askQuiz(){
 let j;do j=Math.floor(Math.random()*forms.length);while(j===quiz.j);
 quiz.j=j;quiz.lock=false;[...$('tiles').children].forEach(b=>b.classList.remove('no'));light(-1);big('?');
 $('msg').textContent=`सुनो और सही अक्षर दबाओ। सही जवाब: ${quiz.ok}`;run++;speak(forms[j].s);
}
$('game').onclick=()=>{if(quiz){stop();endQuiz();big(forms[0].t);$('msg').textContent='';return}stop();quiz={ok:0,j:-1};$('game').textContent='खेल बंद करो';askQuiz()};
$('big').onclick=()=>{if(quiz)speak(forms[quiz.j].s)};
$('tiles').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;const j=+b.dataset.j;
 if(!quiz){if(play)stop();say(j);return}
 if(quiz.lock)return;
 if(j!==quiz.j){b.classList.add('no');$('msg').textContent='यह नहीं है। फिर से सुनो।';speak(forms[quiz.j].s);return}
 const q=quiz;q.lock=true;q.ok++;light(j);big(forms[j].t);$('msg').textContent=`शाबाश! सही जवाब: ${q.ok}`;await wait(1300);if(quiz===q)askQuiz();
};

let n=0;const btn=(t,c='')=>`<button type="button" data-i="${n++}" class="${c}">${t}</button>`;
$('pick').innerHTML='<div>'+btn('स्वर (अ आ इ ई …)','wide')+'</div>'+ROWS.map(([h,ls])=>`<h2>${h}</h2><div>${ls.map(x=>btn(x[0])).join('')}</div>`).join('');
$('pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;show(+b.dataset.i,true);if($('board').getBoundingClientRect().top<0)$('board').scrollIntoView()};
$('prev').onclick=()=>show(cur-1,true);$('next').onclick=()=>show(cur+1,true);
if(mem.get('speed'))$('speed').value=mem.get('speed');if(!$('speed').value)$('speed').value='.75';
$('speed').onchange=()=>mem.set('speed',$('speed').value);
$('voice').onchange=()=>{mem.set('voice',voices[$('voice').value].name);say(0)};
syn?.addEventListener?.('voiceschanged',loadVoices);
// Older Safari never fires that event, so look again a few times
for(const t of[300,1000,3000])setTimeout(()=>{if(!voices.length)loadVoices()},t);
loadVoices();
const m=mem.get('letter');show(m!==null&&ALL[+m]?+m:1);
document.addEventListener('tabchange',()=>{stop();if(quiz){endQuiz();big(forms[0].t)}$('msg').textContent=''});
}
