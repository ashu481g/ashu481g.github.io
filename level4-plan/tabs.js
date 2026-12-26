// Three tabs. #hindi and #english open the sound tabs; any other # link belongs to the plan
{
const TABS={plan:'home',hi:'hi',en:'en'},HASH={'#hindi':'hi','#english':'en'},KEY='level4-tab',KEYS=Object.keys(TABS);
const el=i=>document.getElementById(i);
function open(k){
 if(document.body.dataset.tab!==k)document.dispatchEvent(new Event('tabchange'));
 document.body.dataset.tab=k;
 for(const x of KEYS){el(TABS[x]).hidden=x!==k;el('tab-'+x).setAttribute('aria-selected',x===k);el('tab-'+x).tabIndex=x===k?0:-1}
 try{localStorage.setItem(KEY,k)}catch{}
}
function follow(){
 const h=location.hash;if(h.length<2)return false;
 if(HASH[h]){open(HASH[h]);scrollTo(0,0);return true}
 const t=el(h.slice(1));if(!t||!el('home').contains(t))return false;
 open('plan');t.scrollIntoView();return true;
}
for(const k of KEYS){
 el('tab-'+k).onclick=()=>{open(k);history.replaceState(null,'',k==='plan'?location.pathname+location.search:Object.keys(HASH).find(h=>HASH[h]===k));scrollTo(0,0)};
 el('tab-'+k).onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){const o=KEYS[(KEYS.indexOf(k)+d+3)%3];el('tab-'+o).click();el('tab-'+o).focus()}};
}
addEventListener('hashchange',follow);
if(!follow()){let k=null;try{k=localStorage.getItem(KEY)}catch{}open(TABS[k]?k:'plan')}
}
