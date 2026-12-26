// Vowels: [letter, roman]
const VOWELS=[['अ','a'],['आ','aa'],['इ','i'],['ई','ee'],['उ','u'],['ऊ','oo'],['ऋ','ri'],['ए','e'],['ऐ','ai'],['ओ','o'],['औ','au'],['अं','an'],['अः','ah']];
// Consonants by row: [letter, roman without the final a]
const ROWS=[
 ['क वर्ग',[['क','k'],['ख','kh'],['ग','g'],['घ','gh'],['ङ','ng']]],
 ['च वर्ग',[['च','ch'],['छ','chh'],['ज','j'],['झ','jh'],['ञ','ny']]],
 ['ट वर्ग',[['ट','t'],['ठ','th'],['ड','d'],['ढ','dh'],['ण','n']]],
 ['त वर्ग',[['त','t'],['थ','th'],['द','d'],['ध','dh'],['न','n']]],
 ['प वर्ग',[['प','p'],['फ','ph'],['ब','b'],['भ','bh'],['म','m']]],
 ['अंतःस्थ और ऊष्म',[['य','y'],['र','r'],['ल','l'],['व','v'],['श','sh'],['ष','sh'],['स','s'],['ह','h']]],
 ['संयुक्त अक्षर',[['क्ष','ksh'],['त्र','tr'],['ज्ञ','gy'],['श्र','shr']]],
 ['नुक़्ते वाले अक्षर',[['ड\u093c','r'],['ढ\u093c','rh'],['क\u093c','q'],['ख\u093c','kh'],['ग\u093c','gh'],['ज\u093c','z'],['फ\u093c','f']]]
];
// Matra forms in teaching order: [sign, roman ending]
const FORMS=[['','a'],['ा','aa'],['ि','i'],['ी','ee'],['ु','u'],['ू','oo'],['े','e'],['ै','ai'],['ो','o'],['ौ','au'],['ं','an'],['ः','ah'],['ृ','ri']];
const PLAIN=ROWS.slice(0,6).flatMap(r=>r[1].map(x=>x[0]));
// Each form: t = shown, s = spoken, r = roman
function formsOf(letter,roman){
 if(letter==='स्वर')return VOWELS.map(([t,r])=>({t,s:t,r}));
 const out=FORMS.map(([m,e])=>({t:letter+m,s:letter+m,r:roman+e}));
 if(PLAIN.includes(letter)){
  // Joined र: below the letter (क्र), then above it (र्क). For र both look the same.
  if(letter!=='र')out.push({t:letter+'्र',s:letter+'्र',r:roman+'ra'});
  // र् cannot be said alone at the start, so it is spoken with a light अ: अर्क
  out.push({t:'र्'+letter,s:'अर्'+letter,r:'(a)r'+roman+'a'});
 }
 return out;
}
