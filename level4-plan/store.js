// Keeps progress in this browser (localStorage), with a code to move it between devices
const KEY='level4-plan', GROUPS=['skills','done','rounds'];
const readStore=()=>{let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 return Object.fromEntries(GROUPS.map(g=>[g,d[g]&&typeof d[g]==='object'?d[g]:{}]))};
function openStore(){
 try{localStorage.setItem(KEY+'-test','1');localStorage.removeItem(KEY+'-test')}catch{return null}
 const subs={};
 const tell=()=>{const d=readStore();for(const g in subs){const docs=Object.entries(d[g]).map(([id,v])=>({id,data:()=>v}));subs[g].forEach(f=>f({docs}))}};
 const change=async(path,v)=>{const[g,id]=path.split('/'),d=readStore();if(v)d[g][id]=v;else delete d[g][id];localStorage.setItem(KEY,JSON.stringify(d));tell()};
 addEventListener('storage',e=>{if(e.key===KEY)tell()});
 return{doc:p=>({set:v=>change(p,v),delete:()=>change(p)}),
  collection:g=>({onSnapshot:f=>{(subs[g]=subs[g]||[]).push(f);const d=readStore();f({docs:Object.entries(d[g]).map(([id,v])=>({id,data:()=>v}))})}})};
}
{
 const $=i=>document.getElementById(i),msg=t=>{$('bmsg').textContent=t};
 $('copy').onclick=async()=>{$('code').value=btoa(unescape(encodeURIComponent(JSON.stringify(readStore()))));
  try{await navigator.clipboard.writeText($('code').value);msg('Copied. Paste it on the other device.')}catch{$('code').select();msg('Select the code and copy it.')}};
 $('load').onclick=()=>{
  try{
   const raw=JSON.parse(decodeURIComponent(escape(atob($('code').value.trim())))),old=readStore(),out={skills:{},done:{},rounds:{}};
   for(const[k,v]of Object.entries(raw.skills||{}))if(/^[a-z0-9-]+$/.test(k)&&[1,2,3,4].includes(v?.level))out.skills[k]={level:v.level,at:String(v.at)};
   for(const k of Object.keys(raw.done||{}))if(/^w([1-9]|1[0-2])d[1-5]$/.test(k))out.done[k]={at:String(raw.done[k]?.at)};
   for(const[k,v]of Object.entries(raw.rounds||{}))if(/^r\d+$/.test(k)&&!isNaN(Date.parse(v?.at)))out.rounds[k]={sub:String(v.sub),step:+v.step,ok:+v.ok,of:+v.of,at:v.at};
   if(!GROUPS.some(g=>raw[g]))throw 0;
   // Merge, so progress already on this device is kept
   localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(GROUPS.map(g=>[g,{...old[g],...out[g]}]))));
   location.reload();
  }catch{msg('That code did not work. Copy the whole code again and retry.')}};
}
