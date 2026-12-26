// Priorities: areas (or a single skill) whose gap to level 4 is shown
const PRIO = [
 {ids:['pe-11'],t:'Belongings and routines',w:'The only level 1 in the whole report. It was ticked under personal, social and physical education.',d:'One picture checklist by the door, the same five items daily. He checks it himself; you only ask, "What does the list say?"'},
 {a:['englang'],t:'English language skills',w:'All nine skills are at 2: listening, reading, speaking, punctuation and full sentences.',d:'Read aloud daily and ask one "why" question. He says a full sentence first, then writes it with its capital letter and full stop.'},
 {a:['geo','research','self'],t:'Explaining, researching and organising',w:'Landforms, research and self-management are all at 2. He names facts but needs help backing up ideas with examples.',d:'Use the sentence "I think … because … for example …" about places, journeys and family trips.'},
 {a:['math'],t:'Measurement, maps and data',w:'He understands why we measure, at level 3. The other 12 skills, which use units, scales, maps and charts, are at 2.',d:'Estimate first, then measure real things: dal in grams, water in millilitres, the corridor in metres.'},
 {a:['hinlang'],t:'Hindi language skills',w:'The only average that slipped, from 2.3 to 2.2. The teacher asks for more consistency when he uses his learning in sentences.',d:'Two spoken sentences in Hindi with each new word, then one written neatly. Finish with a short story told in his own words.'}
];
const TREND = [['English language skills','1.7','2'],['Maths skills','1.7','2.3'],['Hindi language skills','2.3','2.2']];
const TOPICS = [
 ['Science unit: How the world works','Push, pull, roll, slide and spin; friction and gravity; speeding up, slowing down and changing direction; measuring how far things travel.'],
 ['Geography unit: Where we are in place and time','Mountains, valleys, plains, plateaus, deserts and islands; water bodies; how land shapes homes, jobs and settlements; how people change and protect the environment.'],
 ['English','Verbs, present, past and future tense, adjectives and comparing words, prepositions, conjunctions, picture composition.'],
 ['Hindi','विशेषण, पर्यायवाची, मुहावरे, काल, विलोम; reciting poems, reading aloud, writing sentences and stories.'],
 ['Maths','Weight (g, kg), capacity (ml, l), distance (cm, m, km), simple scale, maps and keys, tally marks, pictographs and charts; numbers to 999, place value, mental sums, word problems.'],
 ['ICT','Taking photos and videos, naming folders, digital maps, searching with keywords, a simple PowerPoint poster.'],
 ['Arts','Warm and cool colours, light and dark values, foreground to background; pitch and melody; heavy and light movement, symmetry and levels in dance.'],
 ['Personal, social and physical education','Movement skills, balance and control, naming feelings, managing belongings, owning mistakes.']
];
const DAYN = ['English','Maths','Hindi','Our world','Mix and show'];
const START = [2026,11,28];
const WEEKS = [
 ['Steady start','Goal: he does Grade 2 work alone, without reminders (level 2 to 3).',['Read one page aloud. He says three action words from it, then uses each in a full sentence.','Guess, then weigh five kitchen items. Write each in g or kg.','Pick 5 विशेषण words for things in the room and say a sentence with each.','Make mountains, a valley, a plain and an island from dough. He names and describes each.','Make the picture checklist for his school bag together. He draws it.']],
 ['Say it in full','Goal: complete sentences, spoken and written.',['Write four sentences about today. Check capital letter, spaces and full stop with a coloured pencil.','Fill bottles and cups with water. Which holds more? Record in ml and l.','Match 6 पर्यायवाची pairs on cards (जल–नीर, सूर्य–रवि), then use three in sentences.','Roll a ball on tile, a mat and grass. Measure how far it goes. Which surface slows it?','He teaches you one thing from the week. Check the bag list without help.']],
 ['Words that join and place','Goal: use new words in his own sentences.',['Hide a toy and describe where it is: under, behind, between, beside. Swap roles.','Measure five things in cm, and a room in m. Estimate first every time.','Play a विलोम game: you say a word, he acts out the opposite, then says a sentence.','Compare a desert home and a mountain home. Draw both and label why they differ.','Join six short sentences with and, but, because, so. Dance break between each.']],
 ['Check and settle','Goal: four good days, then re-rate skills in the tracker.',['He reads a new short story alone and answers three questions in full sentences.','Three word problems about weight and length. He underlines what is being asked before solving.','Write 4 neat sentences in Hindi about his family. He reads them back and fixes one mistake.','Tell the story of a river from mountain to sea, using five landform words.','Run a practice round in two subjects. Update the skill tracker together.']],
 ['Use it somewhere new','Goal: the same skills in new situations (secure level 3).',['Describe a photo from an outing: who, where, what is happening, how it feels.','Draw a map of the house with a key. He guides you to a hidden object using it.','Learn 3 मुहावरे and act out each. He makes a sentence for every one.','Build a ramp from books. Change its height and record how far a toy car rolls.','Two-step instructions game: he listens once, repeats them, then does them.']],
 ['Collect and compare','Goal: gather information and say what it shows.',['Compare two animals with taller, faster, heavier and three more words.','Survey the family on favourite fruit. Tally it, draw a pictograph, say two things it shows.','Say the same event in वर्तमान, भूत and भविष्य काल.','Pick a place on a digital map. Find three facts using his own search words.','Pack for a pretend trip to a desert. He explains each item.']],
 ['Tell it well','Goal: reasons and examples in every answer.',['Write a picture story: beginning, middle, end. Aim for six sentences.','He makes up three word problems for you, and checks your answers.','Retell a कहानी in his own words, then answer "क्यों?" twice.','Why do many people live near rivers? Answer with "because" and an example.','Plan Saturday himself: three jobs, in order, with times.']],
 ['Check and settle','Goal: secure level 3 in most priority skills.',['Read a longer text. He asks you two questions about it.','Mixed round: weight, capacity, distance and a bar chart. He explains one answer aloud.','Dictation of 5 Hindi sentences. He corrects his own spelling with a different pen.','List three ways people harm a place and one way to fix each.','Run practice rounds at the next step up. Update the skill tracker.']],
 ['Explain and prove','Goal: first level 4 work, done alone and explained.',['Rewrite a dull paragraph with better verbs, adjectives and joining words.','Draw a map where 1 cm stands for 1 m. Work out two real distances from it.','Write a 6-sentence story that uses a मुहावरा, a विलोम pair and two विशेषण.','Predict, test and explain: which object rolls furthest, and why?','He teaches a younger child or grandparent one topic from start to finish.']],
 ['Create','Goal: his own ideas, not a copied model.',['Write and illustrate a two-page book. He checks the punctuation himself.','Plan a small party: how many litres of juice, how many kg of fruit, for eight people?','Write a short कविता on a season and recite it with actions.','Invent an island. Map it with a key, and explain where people should live and why.','Create a dance that shows push, pull, slow and fast. He explains the forces.']],
 ['Solve harder things','Goal: steady thinking when the answer is not obvious.',['Turn a story from present to past tense, then change its ending.','Two-step word problems to 999. He shows two ways to solve one of them.','Read a new Hindi passage. Find the main idea and explain it in two sentences.','Should a town build on a hill or by a river? He argues both sides.','Make a four-slide poster on any topic. He finds the facts and saves the file.']],
 ['Show what you know','Goal: a family showcase and a fresh rating.',['Present his book. The audience asks questions and he answers in full sentences.','Run a maths shop: weigh, price, add and give change.','Perform a Hindi story or poem with clear voice and expression.','Give a five-minute talk on forces or landforms, using something he made.','Re-rate every priority skill. Compare the chart with week 1 and celebrate.']]
];
const ROAD = [
 ['Now','Level 2 mostly','90 skills at 2, 50 at 3, one at 1.'],
 ['By end January 2027','No level 1','Belongings up to 2. English and Hindi sentences done without reminders.'],
 ['By 19 March 2027','Level 3 in priorities','Most priority skills at 3. First 4s where he is strongest: music, dance, tenses, mental maths.'],
 ['Next school year','Level 4, area by area','Bring each secure 3 up to 4: alone, every time, in new situations, with reasons.']
];
// Practice. q: question, o: options (first is right), w: why. s: say-aloud task for step 4.
const BANK = {
 English:{2:[
  {q:'Which word is an action word (verb)?',o:['jump','table','green'],w:'Jump is something you do.'},
  {q:'The cat is ___ the table. (below it)',o:['under','over','between'],w:'Under means below.'},
  {q:'Which word describes the ball? "A shiny ball"',o:['shiny','ball','a'],w:'Shiny tells us what the ball is like.'},
  {q:'I was hungry, ___ I ate a banana.',o:['so','but','or'],w:'So shows the result.'},
  {q:'Yesterday I ___ football.',o:['played','play','will play'],w:'Yesterday needs the past tense.'},
  {q:'Which sentence is written correctly?',o:['My dog is brown.','my dog is brown.','My dog is brown'],w:'It has a capital letter and a full stop.'}],
 3:[
  {q:'An elephant is ___ than a horse.',o:['bigger','biggest','big'],w:'We compare two things with -er.'},
  {q:'Tomorrow we ___ to the zoo.',o:['will go','went','go'],w:'Tomorrow needs the future tense.'},
  {q:'I like mangoes ___ I do not like papaya.',o:['but','because','so'],w:'But joins two opposite ideas.'},
  {q:'What does this need at the end? "Where are you going"',o:['?','.',','],w:'It asks something, so it needs a question mark.'},
  {q:'The school is ___ the park and the bank.',o:['between','under','into'],w:'Between is for the middle of two things.'},
  {q:'Which is the past tense of "run"?',o:['ran','runned','running'],w:'Run changes to ran.'}],
 4:[
  {s:'Tell a four-sentence story that uses "because", "suddenly" and "bigger".'},
  {s:'Say "The boy walked home" in a more exciting way. Change the verb and add two describing words.'},
  {s:'Tell me about your day in the past tense. Then say what will happen tomorrow.'},
  {s:'Look out of a window. Describe the scene so that I can draw it without looking.'},
  {s:'Make a question, a command and a statement about a tiger. What mark ends each?'}]},
 'हिन्दी':{2:[
  {q:'"दिन" का विलोम क्या है?',o:['रात','सुबह','सूरज'],w:'दिन का उल्टा रात है।'},
  {q:'"जल" का पर्यायवाची चुनो।',o:['नीर','आग','हवा'],w:'जल और नीर दोनों का अर्थ पानी है।'},
  {q:'"लाल सेब" में विशेषण कौन सा है?',o:['लाल','सेब','दोनों'],w:'लाल सेब की विशेषता बताता है।'},
  {q:'"ऊँचा" का विलोम क्या है?',o:['नीचा','लंबा','बड़ा'],w:'ऊँचा का उल्टा नीचा है।'},
  {q:'"सूर्य" का पर्यायवाची चुनो।',o:['रवि','चाँद','तारा'],w:'रवि सूर्य का दूसरा नाम है।'}],
 3:[
  {q:'"राम कल स्कूल जाएगा।" यह कौन सा काल है?',o:['भविष्य काल','भूत काल','वर्तमान काल'],w:'जाएगा आने वाले समय को बताता है।'},
  {q:'"नौ दो ग्यारह होना" का अर्थ क्या है?',o:['भाग जाना','गिनती करना','सो जाना'],w:'इसका अर्थ है भाग जाना।'},
  {q:'"मैं खाना खा रहा हूँ।" यह कौन सा काल है?',o:['वर्तमान काल','भूत काल','भविष्य काल'],w:'काम अभी हो रहा है।'},
  {q:'"आँखों का तारा" का अर्थ क्या है?',o:['बहुत प्यारा','आकाश का तारा','तेज़ रोशनी'],w:'बहुत प्यारे व्यक्ति को आँखों का तारा कहते हैं।'},
  {q:'"मित्र" का विलोम क्या है?',o:['शत्रु','साथी','भाई'],w:'मित्र का उल्टा शत्रु है।'},
  {q:'"उसने पत्र लिखा।" यह कौन सा काल है?',o:['भूत काल','वर्तमान काल','भविष्य काल'],w:'काम हो चुका है।'}],
 4:[
  {s:'"नौ दो ग्यारह होना" का प्रयोग करके तीन वाक्यों की छोटी कहानी सुनाओ।'},
  {s:'"मैं पार्क जाता हूँ।" इसे भूत काल और भविष्य काल में बोलो।'},
  {s:'अपनी माँ के बारे में चार वाक्य बोलो। हर वाक्य में एक विशेषण हो।'},
  {s:'दो विलोम शब्द चुनो और दोनों को एक ही वाक्य में बोलो।'},
  {s:'अपनी पसंद की कहानी का मुख्य विचार दो वाक्यों में बताओ।'}]},
 'Our world':{2:[
  {q:'You open a drawer towards you. What force is that?',o:['Pull','Push','Spin'],w:'Pulling moves things towards you.'},
  {q:'What makes a ball fall to the ground?',o:['Gravity','Friction','Wind'],w:'Gravity pulls things down.'},
  {q:'Land with water all around it is…',o:['an island','a valley','a plateau'],w:'An island is surrounded by water.'},
  {q:'Low land between hills or mountains is…',o:['a valley','a desert','an island'],w:'A valley lies between higher land.'},
  {q:'Which place gets very little rain?',o:['Desert','River bank','Rainforest'],w:'Deserts are very dry.'}],
 3:[
  {q:'Where will a toy car roll furthest?',o:['Smooth tile','Thick carpet','Grass'],w:'A smooth floor has less friction.'},
  {q:'Why do many people live near rivers?',o:['Water for drinking and farming','It is always cold','There are no roads'],w:'Rivers give water, food and good soil.'},
  {q:'High land with a flat top is…',o:['a plateau','a valley','a beach'],w:'A plateau is raised and mostly flat.'},
  {q:'How can you make a rolling ball change direction?',o:['Push it from the side','Leave it alone','Look at it'],w:'A sideways push changes its direction.'},
  {q:'Which one helps protect a hillside?',o:['Planting trees','Cutting all the trees','Throwing plastic'],w:'Tree roots hold the soil.'}],
 4:[
  {s:'Why are shoes with grooves safer on a wet floor? Use the word friction.'},
  {s:'Choose where to build a village: mountain, plain or desert. Give two reasons and one problem.'},
  {s:'Plan a fair test to find which toy rolls furthest. What must stay the same?'},
  {s:'Pick a sport. Name every push, pull and slide in it, and explain what each one does.'},
  {s:'How would your daily life change if we lived on a small island? Give three examples.'}]}
};
const MATHSAY = [
 {s:'Make up a two-step story problem about 3 kg of rice, then solve it.'},
 {s:'Work out 250 + 175 in two different ways. Which way do you like better, and why?'},
 {s:'A map shows 1 cm for 2 km. Two towns are 4 cm apart. How far is that? Explain. (Answer: 8 km)'},
 {s:'A jug holds 1 l and a cup holds 200 ml. How many cups fill the jug? Show how you know. (Answer: 5)'},
 {s:'Estimate the length of this room in metres. Measure it. How close were you, and why?'},
 {s:'There are 6 red, 3 blue and 9 green balls. Ask me three questions that a chart of this could answer.'}];
