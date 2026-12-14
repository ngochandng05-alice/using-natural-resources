'use strict';
const $=(id)=>document.getElementById(id);
const PAGES=[
 ['welcome','Welcome'],['overview','In this unit you will learn'],['warmup','Warm-up · Watch and Think'],['talk','Warm-up · Let’s Talk'],['slides','Pre-teach Vocabulary'],['match','Vocab Practice · Matching'],['classify','Reading · Durable / Consumable'],['quick','Reading · Quick Quiz'],['summary','Summary completion'],['tf','Reading · True or False'],['critical','Reading · Think Beyond the Bin'],['passive','Language Focus · Watch'],['passive1','Language Focus · Task 1'],['passive2','Language Focus · Task 2'],['practice','Practice · Task 1'],['speaking','Practice · Task 2: Describe the process'],['glossary','Glossary'],['progress','Learning Progress']
];
const GROUP={warmup:'warmup',talk:'warmup',slides:'vocabulary',match:'vocabulary',quick:'reading',classify:'reading',summary:'reading',tf:'reading',critical:'reading',passive:'language',passive1:'language',passive2:'language',practice:'practice',speaking:'practice'};
const WORDS=[
 ['durable','adj','strong and able to last for a long time without breaking.','bền'],
 ['consumable','adj','meant to be used up, eaten, or drunk quickly, and then replaced.','tiêu hao'],
 ['misuse','v','to use something in the wrong way or for the wrong purpose.','sử dụng sai'],
 ['use up','phr. v','to finish all of something so that nothing is left.','dùng hết'],
 ['take (something) for granted','collocation','to think something will always be there and forget to appreciate it.','xem là điều hiển nhiên'],
 ['purify','v','to clean something (such as water) by removing dirty or harmful parts.','làm sạch'],
 ['distribute','v','to share or deliver things to many different people or places.','phân phối'],
 ['desalination','n','the process of removing salt from seawater so people can drink or use it.','khử muối'],
 ['supply','n','an amount of something (like food, water, or energy) that is ready to be used.','nguồn cung']
];
const WARM=[
 'How does the video define natural resources?',
 'Which natural resources are mentioned in the clip?',
 'Can you think of any other natural resources found on Earth?'
];
const WARM_SUG=[
 'Natural resources are things that are found on Earth and can be used by people',
 'water, plants, soil',
 'wind, sunlight, wood, coal,...'
];
const CRIT=[
 'Students leave the caps off the classroom whiteboard markers after every lesson.',
 'A student leaves the bathroom tap running after washing their hands.',
 'Students draw on their wooden desks or scratch them with rulers and scissors.',
 'A family buys too much fresh fruit and vegetables at the market, and half of it goes bad in the fridge.'
];
const CRIT_SUG=[
 'As a result, the markers dry out and need to be replaced sooner, wasting money and materials.',
 'As a result, clean water and the money and energy used to provide it are wasted.',
 'As a result, the desks are damaged and the school may need to repair or replace them sooner.',
 'As a result, food, water, energy and the family’s money are wasted.'
];
const TF=[
 ['All items provided by a school are meant to be used by different people at different times.','false'],
 ['Using a durable item carefully does not ensure it will never need to be replaced.','true'],
 ['Desalination plants are used to remove salt from freshwater.','false'],
 ['Misusing a durable item causes it to wear out sooner than it should.','true'],
 ['Household food waste directly forces the government to import more food from other countries.','false']
];
const PASS_EXTRACT='Items that last a long time are described as being durable. Items that are used up are consumable. Whether an item is durable or consumable, it should be used correctly and carefully. If a durable item is misused it will not last as long as it could. If consumable items are misused they are used up more quickly or wasted. They then have to be replaced sooner than they should be.';
const PASS_EXPECT=['are described','are used up','is misused','are misused','are wasted'];
const PASS_DISPLAY='are described, are used up (appears twice), is misused, are misused, (are) wasted';
const PASSIVE2=[
 ['People use paper in every classroom.',['Paper is used in every classroom.']],
 ['Teachers share school resources with students.',['School resources are shared with students (by teachers)']],
 ['People purify water before drinking it.',['Water is purified before drinking (by people)']],
 ['Farmers use soil and sunlight to grow crops.',['Soil and sunlight are used to grow crops (by farmers)']],
 ['Workers distribute clean water to many homes.',['Clean water is distributed to many homes (by workers)']],
 ['Schools replace damaged chairs.',['Damaged chairs are replaced (by schools)']],
 ['Families waste a lot of fresh food.',['A lot of fresh food is wasted (by families)']]
];
const PRACTICE=[
 ['Dirty water','to make it clean and safe to drink.',['is purified']],
 ['After a flood, food and clean water','to people in need.',['are distributed']],
 ['Natural resources','when people use them in harmful ways.',['are misused']],
 ['Large amounts of fuel','by cars every day.',['are used up']],
 ['Clean water','when people think it will always be available.',['is taken for granted']],
 ['','materials are used to make bags that last a long time.',['durable']],
 ['Paper and ink are','items because we use them up and need to buy more.',['consumable']],
 ['','is used to remove salt from seawater.',['desalination']],
 ['The water','is checked to make sure everyone has enough water.',['supply']]
];
const PROCESS_SUG=[
 'Salt is removed from seawater.',
 'Water is purified.',
 'Clean water is distributed to homes.',
 'Water is then used to grow crops and water the cattle.'
];
const PAIR=['school desk','paint','notebook','classroom chair'];
const CLASSIFY=['durable','consumable','consumable','durable'];
const SUMMARY=['carefully','last','wasted','replaced'];
const QUICK=[
 {question:'Which natural resources are used directly to make paper?',limit:2,options:['Wood','Gold','Water','Diamonds','Crude oil','Natural gas'],correct:['Wood','Water']},
 {question:'Which natural resources do plants mainly need to grow?',limit:3,options:['Silver','Water','Coal','Soil','Sunlight','Diamonds'],correct:['Water','Soil','Sunlight']}
];
const TF_EVIDENCE=[
 'When we think about all the things we use in school, we soon realise that many of them are shared. This means that the school provides them for people to use at different times.',
 'Items that last a long time are described as being durable... If a durable item is misused it will not last as long as it could.',
 'Salt is taken out of sea water in desalination plants which can be found in many Arabian Gulf countries.',
 'If a durable item is misused it will not last as long as it could.',
 'If food is wasted in a household then that household will spend more money on food than it needs to. If food is wasted then a country has to spend money buying in more food from other countries.'
];
const ALL_ANSWER_KEYS={
 'match':WORDS.map((w,i)=>({id:'match_'+i,label:w[0],correct:w[2]})),
 'classify':PAIR.map((s,i)=>({id:'class_'+i,label:s,correct:CLASSIFY[i]})),
 'quick':QUICK.map((q,i)=>({id:'quick_'+i,label:q.question,correct:q.correct.join(', ')})),
 'summary':SUMMARY.map((s,i)=>({id:'sum_'+i,label:`Summary gap ${i+1}`,correct:s})),
 'tf':TF.map((it,i)=>({id:'tf_'+i,label:`True/False ${i+1}`,correct:it[1]})),
 'passive1':PASS_EXPECT.map((x,i)=>({id:'passive_item_'+i,label:`Present passive phrase ${i+1}: ${x}`,correct:x})),
 'passive2':PASSIVE2.slice(1).map((it,i)=>({id:'pass2_'+(i+1),label:`Active to passive ${i+2}: ${it[0]}`,correct:it[1][0]})),
 'practice':PRACTICE.map((it,i)=>({id:'prac_'+i,label:`Practice ${i+1}`,correct:it[2][0]}))
};
const STORAGE='oxford-natural-resources-independent-v1';
const fresh=()=>({profile:{name:'',className:''},answers:{},feedback:{},attempts:{},completed:{},revealed:{},matchMap:{},slide:1,submittedAt:null,submissionId:null});
let s=fresh();
try{const saved=JSON.parse(localStorage.getItem(STORAGE)||'null');if(saved&&typeof saved==='object'){s={...s,...saved,profile:{...s.profile,...saved.profile},answers:saved.answers||{},feedback:saved.feedback||{},attempts:saved.attempts||{},completed:saved.completed||{},matchMap:saved.matchMap||{},revealed:saved.revealed||{}};}}catch(e){console.warn('Saved progress could not be read',e)}
delete s.completed.project;
if(s.describeProcessVersion!==2){s.completed.speaking=false;delete s.speakingComments;s.describeProcessVersion=2;}
if(s.talkChecklistVersion!==2){s.talkComments=[false,false];s.completed.talk=false;s.talkChecklistVersion=2;}
if(s.passive7Version!==2){delete s.feedback.pass2_6;s.passive7Version=2;}
if(s.matchGradingVersion!==4){WORDS.forEach((_,i)=>delete s.feedback['match_'+i]);s.matchGradingVersion=4;}
// Summary question and key revised; clear stale grading from earlier editions once.
if(s.summaryVersion!==2){for(let i=0;i<4;i++)delete s.feedback['sum_'+i];s.summaryVersion=2;}
if(s.quizVersion!==2){for(let i=0;i<2;i++){delete s.feedback['quick_'+i];if(s.answers['quick_'+i]&&!String(s.answers['quick_'+i]).includes('|'))delete s.answers['quick_'+i];}s.quizVersion=2;}
let pageId='welcome',selectedMatch=null,readingScroll=0,currentAudio=null;
function hasProfile(){return !!s.profile.name?.trim()&&['23SPA01','23SPA02'].includes(s.profile.className);}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(s));}catch(e){console.warn('Could not save local progress',e)}}
function esc(v){return String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function norm(v){return String(v||'').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();}
function equal(val,alts){return alts.some(x=>norm(x)===norm(val));}
function val(id){return s.answers[id]??'';}
function locked(page){return !!s.revealed?.[page];}
function answerInput(id,placeholder='',kind='text'){
 const disabled=locked(pageId)?' disabled aria-disabled="true"':'';
 return kind==='textarea'?`<textarea data-answer="${id}" rows="3" placeholder="${esc(placeholder)}"${disabled}>${esc(val(id))}</textarea>`:`<input data-answer="${id}" type="text" value="${esc(val(id))}" placeholder="${esc(placeholder)}" autocomplete="off"${disabled}>`;
}
function feedback(key){
 const f=s.feedback[key];if(!f)return '';
 if(f.mode==='suggestion')return `<div class="answer neutral"><strong>Suggested answer</strong><div>${esc(f.suggested||'')}</div></div>`;
 if(f.mode!=='check')return '';
 const canShow=locked(pageId);
 return `<div class="answer ${f.correct?'':'error'}"><strong>${f.correct?'✓ Correct':'✕ Incorrect'}</strong>${canShow?`<div class="expected-value">Correct answer: <b>${esc(f.expected||'')}</b></div>`:''}</div>`;
}
function attempted(key){return s.attempts[key]||0;}
function checkRows(page,rows,reveal=false){
 if(locked(page))return;
 const feedbackMap={}; const now=new Date().toISOString();
 for(const r of rows){const entered=r.value??val(r.id);const correct=r.valid?!!r.valid(entered):equal(entered,r.options||[r.expected]);feedbackMap[r.id]={mode:'check',correct,expected:r.expected,checkedAt:now};}
 Object.assign(s.feedback,feedbackMap);
 if(reveal)s.revealed[page]=true;
 s.attempts[page]=(s.attempts[page]||0)+1;
 s.completed[page]=true;save();render();
}
function fixedControls(page){return `<div class="btnrow fixed-controls"><button class="primary" data-action="check-${page}" ${locked(page)?'disabled':''}>Check</button><button class="show-answers-btn" data-action="show-${page}" ${locked(page)?'disabled':''}>Show Answers</button><span class="small">Attempts: ${attempted(page)}</span></div><p class="grading-note" lang="vi">${locked(page)?'Đã xem đáp án. Bài tập này đã được khóa, bạn không thể chỉnh sửa nữa.':'Nút Check (xanh lá): kiểm tra đúng/sai và có thể sửa để làm lại. Nút Show Answers (đỏ): xem đáp án đúng và khóa bài tập, không thể làm lại.'}</p>`;}
function suggestions(page,arr){arr.forEach(({id,suggested})=>{s.feedback[id]={mode:'suggestion',suggested,checkedAt:new Date().toISOString()}});s.attempts[page]=(s.attempts[page]||0)+1;s.completed[page]=true;save();render();}
function closeAudio(){if(currentAudio){currentAudio.pause();currentAudio=null;}}
function setPage(next){const index=PAGES.findIndex(p=>p[0]===next);if(index<0)return;if(next!=='welcome'&&!hasProfile()){pageId='welcome';render();return;}if(['quick','classify','summary','tf','critical'].includes(pageId)&&$('reading-left'))readingScroll=$('reading-left').scrollTop;pageId=next;closeAudio();render();window.scrollTo({top:0,behavior:'instant'});}
function go(dir){let i=PAGES.findIndex(p=>p[0]===pageId);setPage(PAGES[Math.min(PAGES.length-1,Math.max(0,i+dir))][0]);}
function header(title,tag){return `<div class="sheet"><span class="pill">${tag}</span><h2>${title}</h2>`;}
function render(){if(pageId!=='welcome'&&!hasProfile())pageId='welcome';document.body.classList.toggle('on-welcome',pageId==='welcome');let i=PAGES.findIndex(p=>p[0]===pageId);$('page-title').textContent=PAGES[i]?.[1]||'Using Natural Resources';$('student-chip').textContent=s.profile.name?`${s.profile.name} · ${s.profile.className}`:'Student sign-in';$('nav').innerHTML=PAGES.filter(([id])=>id!=='welcome').map(([id,name],n)=>`<button type="button" class="nav-btn ${id===pageId?'active':''}" data-page="${id}"><span class="nav-num">${n+1}.</span> ${esc(name)} ${s.completed[id]?'<span class="nav-mark">●</span>':''}</button>`).join('');$('page-counter').textContent=pageId==='welcome'?'':`${i} / ${PAGES.length-1}`;$('prev-btn').disabled=i===0;$('next-btn').disabled=i===PAGES.length-1;
 let html='';switch(pageId){case 'welcome':html=renderWelcome();break;case 'overview':html=renderOverview();break;case 'warmup':html=renderWarmup();break;case 'talk':html=renderTalk();break;case 'slides':html=renderSlides();break;case 'match':html=renderMatch();break;case 'quick':html=renderReading(renderQuick());break;case 'classify':html=renderReading(renderClassify());break;case 'summary':html=renderReading(renderSummary());break;case 'tf':html=renderReading(renderTF());break;case 'critical':html=renderReading(renderCritical());break;case 'passive':html=renderPassiveIntro();break;case 'passive1':html=renderPassive1();break;case 'passive2':html=renderPassive2();break;case 'practice':html=renderPractice();break;case 'speaking':html=renderSpeaking();break;case 'glossary':html=renderGlossary();break;case 'progress':html=renderProgress();break;}
 $('content').innerHTML=html;bindAfterRender();}
function renderWelcome(){return `<section class="welcome-panel"><div class="welcome-leaf">🌱</div><h2>Welcome our future citizen!</h2><div class="welcome-form"><div class="field"><label for="student-name">Họ và tên</label><input id="student-name" type="text" required autocomplete="name" value="${esc(s.profile.name)}" placeholder="Nhập họ và tên của bạn"></div><div class="field"><label for="student-class">Lớp</label><select id="student-class" required><option value="">Chọn lớp của bạn</option><option value="23SPA01" ${s.profile.className==='23SPA01'?'selected':''}>23SPA01</option><option value="23SPA02" ${s.profile.className==='23SPA02'?'selected':''}>23SPA02</option></select></div><p class="welcome-guidance">Hãy làm bài trên cùng một thiết bị và trình duyệt để lưu tiến độ. Sau khi hoàn thành tất cả bài tập, nhấn <strong>Submit results to teacher</strong> ở trang cuối để nộp bài <strong>MỘT LẦN DUY NHẤT</strong>.</p><p id="welcome-error" class="welcome-error" role="alert" hidden>Vui lòng nhập họ và tên và chọn lớp trước khi tiếp tục.</p><button type="button" class="primary welcome-start" id="start-btn">Bắt đầu học →</button></div></section>`;}
function renderOverview(){return header('In this unit you will learn...','UNIT 4.3 · USING NATURAL RESOURCES')+`<div class="unit-objectives"><div class="objective">🌿 <span>why natural resources must be used carefully</span></div><div class="objective">♻️ <span>how responsible citizens prevent waste</span></div><div class="objective">📖 <span>how to form the present simple passive</span></div><div class="objective">💧 <span>how to explain consequences and propose solutions</span></div></div><div class="btnrow"><button type="button" class="primary" data-action="begin-unit">Begin Warm-up →</button></div></div>`;}

function renderWarmup(){return header('1 · Watch and Think','WARM-UP')+`<p class="instruction">Natural resources play a key role in our daily lives. Now, watch the video clip about Types of Resources carefully, then use what you learn to answer the questions below.</p><video class="media-frame" controls preload="metadata" playsinline src="assets/video/warmup-project7.mp4"></video><p class="subtitle">Types of Resources · Project 7 (video provided for this lesson)</p>${WARM.map((q,i)=>`<div class="question"><label>${'abc'[i]}. ${esc(q)}</label>${answerInput('warm_'+i,'Write your answer here','textarea')}${feedback('warm_'+i)}</div>`).join('')}<div class="btnrow"><button class="primary" data-action="suggest-warm">Submit answers · Show suggested answers</button><button class="minor retry-btn" data-retry="warmup">↻ Retry</button><span class="small">Different reasonable answers are accepted</span></div></div>`;}
function renderTalk(){return header('2 · Let’s Talk','WARM-UP · SPEAKING')+`<p class="instruction">Work individually. How does your family use natural resources every day? Share your answer with the class using the given speaking handout in Padlet.</p><ol class="bullets"><li>Open Padlet.</li><li>Use the recording feature to record your voice.</li><li>Make questions using the given words.</li><li>Say each question aloud and then answer it yourself.</li><li>Repeat this for all the questions and submit your recording.</li><li>Listen to at least two classmates’ recordings and leave a comment on each.</li></ol><p><a class="external" target="_blank" rel="noopener" href="https://padlet.com/voanhthu1022/let-s-talk-s026cai7x9t0b5mvswdk">🎙 Open Padlet · Let’s Talk ↗</a></p><div class="comment-check"><label><input type="checkbox" data-talk-comment="0" ${s.talkComments?.[0]?'checked':''}> Have you posted your recording on Padlet?</label><label><input type="checkbox" data-talk-comment="1" ${s.talkComments?.[1]?'checked':''}> Have you commented on TWO of your friends' posts?</label></div><div class="btnrow"><button class="minor" data-action="complete-talk">${s.completed.talk?'✓ Completed · click to undo':'Mark as completed'}</button></div></div>`;}
function renderSlides(){
 const n=Math.max(1,Math.min(10,s.slide||1));
 const audioPositions={2:[34.8,48.2],3:[34.8,48.2],4:[33.5,53.0],5:[34.8,48.7],6:[33.9,55.3],7:[34.8,47.8],8:[33.5,53.0],9:[34.8,48.7],10:[33.5,53.5]};
 const positions=audioPositions[n]||[35,52];
 const sounds=n>1?`<button type="button" class="slide-audio-hotspot word" style="top:${positions[0]}%" data-audio="${2*n-3}" aria-label="Play word audio" title="Play word audio">🔊</button><button type="button" class="slide-audio-hotspot example" style="top:${positions[1]}%" data-audio="${2*n-2}" aria-label="Play example audio" title="Play example audio">🔊</button>`:'';
 return header('Pre-teach Vocabulary','BEFORE READING')+`<p class="instruction">Before reading, study the key words on the slide below. Read their meanings and examples to help you understand the reading passage.</p><div class="slide-stage"><img src="assets/slides/slide-${String(n).padStart(2,'0')}.webp" alt="Vocabulary slide ${n} of 10">${sounds}</div><div class="slide-tools"><button class="minor" data-slide="prev" ${n===1?'disabled':''}>← Previous slide</button><strong>Slide ${n} / 10</strong><button class="minor" data-slide="next" ${n===10?'disabled':''}>Next slide →</button></div><div class="btnrow"><button class="minor" data-action="complete-slides">${s.completed.slides?'✓ Studied · click to undo':'Mark vocabulary slides as studied'}</button></div></div>`;
}
function shuffledMeaningOrder(){if(!Array.isArray(s.matchOrder)||s.matchOrder.length!==WORDS.length){s.matchOrder=WORDS.map((_,i)=>i);for(let j=s.matchOrder.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[s.matchOrder[j],s.matchOrder[k]]=[s.matchOrder[k],s.matchOrder[j]];}save();}return s.matchOrder;}
function renderMatch(){
 const order=shuffledMeaningOrder();
 const matchFeedback=(i)=>s.feedback['match_'+i]?.mode==='check'? (s.feedback['match_'+i].correct?'match-correct':'match-wrong') : '';
 const matchedFrom=(w)=>Object.keys(s.matchMap).find(k=>Number(s.matchMap[k])===Number(w));
 const checked=WORDS.some((_,i)=>s.feedback['match_'+i]?.mode==='check');
 const matchItems=locked('match')&&checked?WORDS.map((w,i)=>({w,i,f:s.feedback['match_'+i]})):[];
 return header('Vocab Practice · Match the words','BEFORE READING')+`<p class="instruction">Now let's review the words that we have learnt. Match the words in column A to their meanings in column B.</p><div class="match-area" id="match-area"><svg id="match-lines" class="match-lines" aria-hidden="true"></svg><div class="match-columns"><div><div class="match-head">COLUMN A · Words</div>${WORDS.map((w,i)=>`<button class="match-card ${selectedMatch===i?'selected':''} ${matchFeedback(i)}" data-match-word="${i}" ${locked('match')?'disabled':''}><b>${i+1}. ${esc(w[0])}</b>${s.matchMap[i]!==undefined?`<span class="subtitle">Connected to ${String.fromCharCode(65+order.indexOf(Number(s.matchMap[i])))}</span>`:''}</button>` ).join('')}</div><div><div class="match-head">COLUMN B · Meanings</div>${order.map((w,i)=>{const k=matchedFrom(w);return `<button class="match-card ${k!==undefined?matchFeedback(k):''}" data-match-meaning="${w}" ${locked('match')?'disabled':''}><b>${String.fromCharCode(65+i)}.</b> ${esc(WORDS[w][2])}</button>`}).join('')}</div></div></div>${fixedControls('match')}${locked('match')&&checked?`<div class="match-results"><h3>Answer feedback</h3>${matchItems.map(({w,i,f})=>`<div class="match-feedback-row ${f?.correct?'match-ok':''}"><strong>${esc(w[0])}:</strong> <span>${f?.correct?'✓':'✕'} Correct answer: ${esc(w[2])}</span></div>`).join('')}</div>`:''}</div>`;
}
function renderReading(task){return `<div class="sheet" style="padding:16px"><div class="pill">Reading</div><div class="split" id="reading-split"><article class="split-panel left reading-text" id="reading-left">${readingLeft()}</article><div class="split-handle" id="split-handle" title="Drag to resize the two panels" role="separator" aria-label="Resize reading and tasks"></div><article class="split-panel right" id="reading-right">${task}</article></div></div>`;}
function readingLeft(){return `<h2>Using natural resources</h2><h3 class="reading-subheading">Shared resources in school <button type="button" class="reading-audio-btn" data-reading-audio="1" title="Listen to Shared resources in school" aria-label="Play or pause first reading section">🔊</button></h3><div class="reading-text"><figure><img src="assets/images/paper.jpg" style="max-width:70%;max-height:260px" alt="Stack of paper and pencils"></figure><p>Items that last a long time are described as being <b>durable</b>. Items that are used up are <b>consumable</b>.</p><p>Whether an item is durable or consumable, it should be used correctly and carefully.</p><p>If a durable item is misused it will not last as long as it could. If consumable items are misused they are used up more quickly or wasted. They then have to be replaced sooner than they should be.</p><p>When we think about all the things we use in school, we soon realise that many of them are shared. This means that the school provides them for people to use at different times.</p><p>Some of these resources will last for a long time, for example chairs and tables. Other resources are used up more quickly, for example pencils, paper and paints.</p><h3 class="reading-subheading">Sharing natural resources <button type="button" class="reading-audio-btn" data-reading-audio="2" title="Listen to Sharing natural resources" aria-label="Play or pause second reading section">🔊</button></h3><p>The natural resources in a country are, in a way, shared by all the people in a population.</p><p>We can take some resources, such as water, for granted. It is easy to think that water is free, but a lot of money is spent cleaning, purifying, distributing and delivering it. Wasting water wastes the money that is spent on providing it.</p><figure><img src="assets/images/desalination.jpg" alt="Desalination plant"><figcaption>Salt is taken out of seawater in desalination plants in many Arabian Gulf countries. Some of this water can be used to grow crops for food.</figcaption></figure><p>When food is wasted, it wastes all the resources that have been used to produce it. If food is wasted in a household then that household will spend more money on food than it needs to.</p><p>If food is wasted then a country has to spend money buying in more food from other countries.</p><figure><img src="assets/images/crops.jpg" alt="Crops growing in a greenhouse"><figcaption>Growing crops in a greenhouse</figcaption></figure><p>It is important to remember that almost everything uses up resources. There are only limited supplies of some resources, so we need to use those resources especially carefully.</p></div>`;}
function renderQuick(){return `<h2>Quick Quiz</h2><p class="instruction"><b>Let’s see how well you can connect natural resources to everyday items!</b> Answer the following questions about natural resources.</p>${QUICK.map((q,i)=>`<div class="question"><label>${i+1}. ${esc(q.question)}</label><p class="small">Click on <strong>${i===0?'TWO':'THREE'}</strong> options.</p><div class="quiz-options">${q.options.map(opt=>{const selected=(val('quick_'+i)||'').split('|').includes(opt);const f=s.feedback['quick_'+i];const isCorrect=q.correct.includes(opt);const cls=f?.mode==='check'?(selected?(isCorrect?'checked-correct':'checked-wrong'):''):'';return `<label class="quiz-chip ${cls}"><input type="checkbox" data-quick="${i}" value="${esc(opt)}" ${locked('quick')?'disabled':''} ${selected?'checked':''}> ${esc(opt)}</label>`}).join('')}</div>${feedback('quick_'+i)}</div>`).join('')}${fixedControls('quick')}`;}
function renderClassify(){return `<h2>Durable or Consumable?</h2><p class="instruction">Now let’s apply what you learned from the reading! Consider these everyday school items below and decide which ones are durable and which ones are consumable.</p>${PAIR.map((p,i)=>`<div class="question"><label>${i+1}. ${esc(p)}</label><select data-answer="class_${i}" ${locked('classify')?'disabled':''}><option value="">Choose an answer</option><option value="durable" ${val('class_'+i)==='durable'?'selected':''}>Durable</option><option value="consumable" ${val('class_'+i)==='consumable'?'selected':''}>Consumable</option></select>${feedback('class_'+i)}</div>`).join('')}${fixedControls('classify')}`;}
function renderSummary(){return `<h2>Summary completion</h2><p class="instruction">Read the passage and complete the summary. Use <b>ONE WORD</b> from the text for each blank.</p><div class="summary-text">To make the best use of school resources, students should know the right way to use each item and handle it (1) ${answerInline('sum_0')}. If furniture is not looked after properly, it may not (2) ${answerInline('sum_1')} for as many years as expected. Similarly, poor habits when using school supplies can cause them to run out faster or be (3) ${answerInline('sum_2')}. As a result, new supplies are needed earlier than expected because the original items must be (4) ${answerInline('sum_3')}.</div>${SUMMARY.map((a,i)=>s.feedback['sum_'+i]?`<p class="small">Blank ${i+1}: ${feedback('sum_'+i)}</p>`:'').join('')}${fixedControls('summary')}`;}
function answerInline(id){return `<input class="inline-blank" type="text" data-answer="${id}" ${locked(pageId)?'disabled':''} value="${esc(val(id))}" aria-label="${id}">`;}
function renderTF(){return `<h2>True or False?</h2><p class="instruction">How carefully did you read the passage about natural resources? Read the statements below and decide each one as True (T) or False (F) according to the information in the text.</p>${TF.map((t,i)=>`<div class="question"><label>${i+1}. ${esc(t[0])}</label><div class="grid-radio"><label class="radio-pill"><input type="radio" name="tf_${i}" value="true" ${locked('tf')?'disabled':''} ${val('tf_'+i)==='true'?'checked':''} data-answer="tf_${i}"> True</label><label class="radio-pill"><input type="radio" name="tf_${i}" value="false" ${locked('tf')?'disabled':''} ${val('tf_'+i)==='false'?'checked':''} data-answer="tf_${i}"> False</label></div>${feedback('tf_'+i)}${locked('tf')&&s.feedback['tf_'+i]?.mode==='check'?`<div class="tf-evidence"><strong>Evidence:</strong> “${esc(TF_EVIDENCE[i])}”</div>`:''}</div>`).join('')}${fixedControls('tf')}`;}
function renderCritical(){return `<h2>Think Beyond the Bin!</h2><p class="instruction">Small daily habits can have a bigger impact on our resources and wallets than we realize. Work individually to read the situations below and write one result for each one. Start your sentence with "As a result," and use ideas from the reading passage to help you. Look at the example first.</p><div class="note"><b>Example</b><p><b>Situation:</b> A student tears out clean pages from their notebook to make paper airplanes.</p><p><b>Result:</b> As a result, the notebook is used up too quickly, and the student’s family has to spend money buying a new one sooner than they should.</p></div><h3>Your Turn</h3>${CRIT.map((q,i)=>`<div class="question"><label>Situation ${i+1}: ${esc(q)}</label><div class="small" style="margin-bottom:6px">As a result,</div>${answerInput('crit_'+i,'Complete your idea','textarea')}${feedback('crit_'+i)}</div>`).join('')}<div class="btnrow"><button class="primary" data-action="suggest-critical">Submit · Show suggested answers</button><button class="minor retry-btn" data-retry="critical">↻ Retry</button></div><p class="small">Different reasonable answers are accepted</p>`;}
function renderPassiveIntro(){return header('Language Focus: Passive Voice of Present Simple Tense','LANGUAGE FOCUS')+`<p class="instruction">In the reading, you saw sentences like <i>'The notebook is used up too quickly,'</i> which focus on the object instead of the person. Watch the video below to see how this pattern works before you practice.</p><video class="media-frame" controls preload="metadata" playsinline src="assets/video/passive-project8.mp4"></video><button class="minor" data-action="complete-passive">${s.completed.passive?'✓ Watched · click to undo':'Mark video as watched'}</button></div>`;}
function renderPassive1(){
 const graded=s.feedback['passive_phrases']?.mode==='check';
 const entered=graded?(s.feedback['passive_phrases'].entered||[]):[];
 const found=PASS_EXPECT.filter((x,i)=>s.feedback['passive_item_'+i]?.correct).length;
 const entries=graded?`<div class="passive-results-review"><h3>Your answers</h3>${entered.length?entered.map(item=>`<div class="answer ${item.correct?'':'error'}"><strong>${item.correct?'✓ Correct':'✕ Incorrect'}: ${esc(item.raw)}</strong>${item.correct?'':`<span>This phrase is not in the answer key.</span>`}</div>`).join(''):'<p class="small">No phrases entered.</p>'}${locked('passive1')?`<h3>Correct answers</h3><div class="passive-results">${PASS_EXPECT.map((x,i)=>{const f=s.feedback['passive_item_'+i];return `<span class="passive-result ${f?.correct?'found':'missing'}">${f?.correct?'✓ '+esc(x):'Missing: '+esc(x)}</span>`;}).join('')}</div>`:''}</div>`:'';
 return header('Task 1 · Find passive constructions','LANGUAGE FOCUS')+`<div class="note"><strong>Remember</strong><p>We use <b>am / is / are + past participle</b> when the action is more important than who does it.</p><p>Example: <b>Water is distributed to homes.</b></p></div><p class="instruction">It’s time to review! Read this extract carefully and find all present passive phrases. One example has been done for you.</p><div class="note"><p>${esc(PASS_EXTRACT)}</p></div><div class="question"><label>Write the passive phrases, separated by commas.</label><p class="small">Example: are described, ...</p>${answerInput('passive_phrases','are described, ...','textarea')}</div>${graded?`<div class="note"><strong>${found} / ${PASS_EXPECT.length} correctly identified</strong>${entries}</div>`:''}${fixedControls('passive1')}</div>`;
}
function renderPassive2(){return header('Task 2 · Rewrite the sentences','LANGUAGE FOCUS')+`<p class="instruction">Turn these sentences into passive voice.</p>${PASSIVE2.map(([prompt,alts],i)=>`<div class="question"><label>${i+1}. ${esc(prompt)}</label>${i===0?`<div class="note">→ ${esc(alts[0])} <span class="small">(example)</span></div>`:`<div class="sentence-row">→ ${answerInput('pass2_'+i,'Write a passive sentence','textarea')}</div>${feedback('pass2_'+i)}`}</div>`).join('')}${fixedControls('passive2')}</div>`;}
function renderPractice(){return header('Task 1 · Complete the sentences','PRACTICE')+`<p class="instruction">Now let’s see how the passive voice helps us describe how everyday things are made and used! Complete the sentences below using the words or phrases in the box. Change the verbs to the present simple passive where necessary. Use each item ONCE.</p><div class="wordbank">durable · consumable · misuse · use up · take for granted · purify · distribute · desalination · supply</div>${PRACTICE.map(([before,after],i)=>`<div class="question"><div class="sentence-row"><b>${i+1}.</b> ${esc(before)} ${answerInline('prac_'+i)} ${esc(after)}</div>${feedback('prac_'+i)}</div>`).join('')}${fixedControls('practice')}</div>`;}
function renderSpeaking(){return header('Task 2 · Describe the process','PRACTICE')+`<p class="instruction"><strong>Now let’s use the passive voice to describe a real-life process!</strong></p><p class="instruction">Look at the four stages in the picture. Use your own understanding and make four sentences describing these four stages. Remember to use simple passive sentences.</p><img class="process-img" src="assets/images/water-process-describe.webp" alt="Four stages of preparing water for use: removing salt, purifying water, distributing water and using water for crops and cattle"><h3>Write your four sentences</h3>${PROCESS_SUG.map((_,i)=>`<div class="question"><label for="process-${i}">${i+1}.</label><textarea id="process-${i}" class="process-answer" data-answer="speak_${i}" rows="2" placeholder="Write a full passive sentence...">${esc(val('speak_'+i))}</textarea>${feedback('speak_'+i)}</div>`).join('')}<div class="btnrow"><button class="primary" data-action="suggest-speaking">Submit · Show suggested answers</button></div><p class="small">Different reasonable answers are accepted</p></div>`;}
function renderGlossary(){
 const ext=[...WORDS,['resource','n','something useful found in nature.','tài nguyên']];
 const n=((Number(s.glossaryIndex)||0)%ext.length+ext.length)%ext.length;
 const w=ext[n];
 return header('Glossary · Flashcards','REVIEW')+`<p>Click the card to flip between the English word and its meaning. Use the speaker button to hear the word.</p><div class="flashcard-zone"><button type="button" class="flashcard ${s.glossaryFlip?'flipped':''}" data-flip="1" aria-label="Flip the vocabulary flashcard"><div class="flashcard-side">${s.glossaryFlip?`<b>${esc(w[2])}</b><span class="flash-trans">${esc(w[3])}</span>`:`<b>${esc(w[0])}</b><span class="flash-trans flash-pos">(${esc(w[1])})</span>`}</div><small>Tap to ${s.glossaryFlip?'see the word':'see the meaning'}</small></button><div class="flashcard-actions"><button class="minor" data-gloss="prev">← Previous</button><strong>${n+1} / ${ext.length}</strong><button class="minor" data-gloss="next">Next →</button><button class="minor" data-gloss="shuffle">⇄ Shuffle</button><button class="minor" data-speak="${esc(w[0])}">🔊 Pronunciation</button></div></div></div>`;
}
function renderProgress(){const counted=Object.values(ALL_ANSWER_KEYS).flat();const total=counted.length;const correct=counted.filter(q=>s.feedback[q.id]?.correct).length;const checked=counted.filter(q=>s.feedback[q.id]?.mode==='check').length;const completed=PAGES.filter(([p])=>!['welcome','overview'].includes(p)&&!!s.completed[p]).length;const attempts=Object.values(s.attempts).reduce((a,b)=>a+(b||0),0);let rows=PAGES.filter(([id])=>!['welcome','overview','progress','glossary'].includes(id)).map(([id,name])=>`<tr><td>${esc(name)}</td><td>${s.completed[id]?'Completed':'In progress'}</td><td>${attempted(id)}</td></tr>`).join('');return header('Learning Progress & Submit Results','YOUR LEARNING JOURNEY')+`<div class="stat-grid"><div class="stat"><b>${correct} / ${total}</b><span>Correct / available items</span></div><div class="stat"><b>${checked} / ${total}</b><span>Items checked</span></div><div class="stat"><b>${completed}</b><span>Activities completed</span></div><div class="stat"><b>${attempts}</b><span>Total attempts</span></div></div><h3>Progress by lesson activity</h3><table class="check-table"><thead><tr><th>Activity</th><th>Status</th><th>Attempts</th></tr></thead><tbody>${rows}</tbody></table><h3>Submit to Teacher Dashboard</h3><p class="note warning">If you have finished all tasks, remember to click Submit</p><div class="btnrow"><button class="primary" id="submit-btn">Submit results to teacher</button><button class="minor" id="download-btn">Download backup JSON</button></div><div id="submit-message">${s.submittedAt?`<div class="answer neutral">Last successful submission: ${esc(new Date(s.submittedAt).toLocaleString())}</div>`:''}</div></div>`;}
function decorateCheckedInputs(){
 for(const [id,f] of Object.entries(s.feedback)){
  if(f?.mode!=='check')continue;
  const klass=f.correct?'checked-correct':'checked-wrong';
  document.querySelectorAll('[data-answer]').forEach(el=>{
   if(el.dataset.answer!==id)return;
   if(el.type==='radio'&&!el.checked)return;
   el.classList.add(klass);
   if(el.type==='radio')el.closest('.radio-pill')?.classList.add(klass);
  });
 }
}
function bindAfterRender(){decorateCheckedInputs();if(pageId==='match')requestAnimationFrame(drawMatchLines);if(pageId==='quick'||pageId==='classify'||pageId==='summary'||pageId==='tf'||pageId==='critical'){$('reading-left').scrollTop=readingScroll;let split=$('reading-split');if(s.splitPct){split.style.gridTemplateColumns=`minmax(0,${s.splitPct}fr) 9px minmax(0,${100-s.splitPct}fr)`;}}}
function comparePassiveExtract(value){const parts=value.split(/[,;\n]+/).map(norm).filter(Boolean);const allowed=['are described','are used up','is misused','are misused','are wasted','wasted'];const matches=new Set(parts.map(x=>x==='wasted'?'are wasted':x));return PASS_EXPECT.every(x=>matches.has(x))&&[...matches].every(x=>allowed.includes(x))&&parts.length>=5;}
function passive2Valid(value,canonical){
 const parts=canonical.match(/^(.*) \((by [^)]+)\)$/);
 if(!parts)return equal(value,[canonical]);
 const base=parts[1],agent=parts[2];
 const variants=[base,base+' '+agent];
 // The agent is an optional final by-phrase; accept either punctuation style.
 if(base==='Water is purified before drinking')variants.push('Water is purified before drinking it','Water is purified before drinking by people','Water is purified by people before drinking','Water is purified by people before drinking it');
 if(base==='Soil and sunlight are used to grow crops')variants.push('Soil and sunlight are used by farmers to grow crops');
 if(base==='Clean water is distributed to many homes')variants.push('Clean water is distributed by workers to many homes');
 return equal(value,variants);
}
function checkPassivePhrases(reveal=false){
 if(locked('passive1'))return;
 const parts=String(val('passive_phrases')).split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
 const equivalent=x=>norm(x)==='wasted'?'are wasted':norm(x);
 const matches=new Set(parts.map(equivalent));
 const accepted=new Set(PASS_EXPECT.map(norm));
 const time=new Date().toISOString();
 PASS_EXPECT.forEach((expected,i)=>{
  s.feedback['passive_item_'+i]={mode:'check',correct:matches.has(norm(expected)),expected,checkedAt:time};
 });
 s.feedback['passive_phrases']={mode:'check',entered:parts.map(raw=>({raw,correct:accepted.has(equivalent(raw))})),checkedAt:time};
 if(reveal)s.revealed.passive1=true;
 s.attempts.passive1=(s.attempts.passive1||0)+1;
 s.completed.passive1=PASS_EXPECT.every((x,i)=>s.feedback['passive_item_'+i].correct)&&parts.every(p=>accepted.has(equivalent(p)));
 save();render();
}
window.addEventListener('resize',()=>{if(pageId==='match')drawMatchLines();});
function drawMatchLines(){
 const area=$('match-area'),svg=$('match-lines'); if(!area||!svg)return;
 const bounds=area.getBoundingClientRect();
 const w=Math.ceil(bounds.width),h=Math.ceil(bounds.height);
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 svg.setAttribute('width',w);svg.setAttribute('height',h);
 svg.innerHTML='';
 for(const [key,value] of Object.entries(s.matchMap)){
  const a=area.querySelector(`[data-match-word="${key}"]`);
  const b=area.querySelector(`[data-match-meaning="${value}"]`);
  if(!a||!b)continue;
  const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  const x1=ra.right-bounds.left+3,y1=ra.top+ra.height/2-bounds.top,x2=rb.left-bounds.left-3,y2=rb.top+rb.height/2-bounds.top;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const mid=(x1+x2)/2;
  path.setAttribute('d',`M ${x1} ${y1} C ${mid} ${y1},${mid} ${y2},${x2} ${y2}`);
  const f=s.feedback['match_'+key];const connectionColor=f?.mode==='check'?(f.correct?'#198453':'#c63c3c'):'#80968a';path.setAttribute('fill','none');path.setAttribute('stroke',connectionColor);path.setAttribute('stroke-width','3.2');path.setAttribute('stroke-linecap','round');
  svg.appendChild(path);
  for(const [cx,cy] of [[x1,y1],[x2,y2]]){const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('cx',cx);dot.setAttribute('cy',cy);dot.setAttribute('r','4');dot.setAttribute('fill',connectionColor);svg.appendChild(dot);}
 }
}
function fixedRows(page){
 switch(page){
  case 'match':return WORDS.map((w,i)=>({id:'match_'+i,value:String(s.matchMap[i]??''),expected:w[2],valid:x=>x===String(i)}));
  case 'quick':return QUICK.map((q,i)=>({id:'quick_'+i,expected:q.correct.join(', '),valid:v=>{const selected=String(v||'').split('|').filter(Boolean).map(norm);return selected.length===q.limit&&q.correct.every(x=>selected.includes(norm(x)));}}));
  case 'classify':return PAIR.map((p,i)=>({id:'class_'+i,expected:CLASSIFY[i]}));
  case 'summary':return SUMMARY.map((x,i)=>({id:'sum_'+i,expected:x}));
  case 'tf':return TF.map((x,i)=>({id:'tf_'+i,expected:x[1]}));
  case 'passive2':return PASSIVE2.slice(1).map(([q,alts],i)=>({id:'pass2_'+(i+1),expected:alts[0],valid:x=>passive2Valid(x,alts[0])}));
  case 'practice':return PRACTICE.map(([x,y,opts],i)=>({id:'prac_'+i,expected:opts[0]}));
 }
 return [];
}
function doAction(action){
 if(action==='begin-unit')return setPage('warmup');
 if(action==='suggest-warm')return suggestions('warmup',WARM_SUG.map((x,i)=>({id:'warm_'+i,suggested:x})));
 if(action==='suggest-critical')return suggestions('critical',CRIT_SUG.map((x,i)=>({id:'crit_'+i,suggested:x})));
 if(action==='suggest-speaking')return suggestions('speaking',PROCESS_SUG.map((x,i)=>({id:'speak_'+i,suggested:x})));
 if(action==='complete-talk'||action==='complete-slides'||action==='complete-passive'){
   const completed={'complete-talk':'talk','complete-slides':'slides','complete-passive':'passive'}[action];
   if(completed==='talk'&&!s.completed.talk&&(!(s.talkComments||[]).length||!s.talkComments.every(Boolean))){alert('Please tick both Padlet checklist items first.');return;}
   s.completed[completed]=!s.completed[completed];save();render();return;
 }
 const m=/^(check|show)-(match|quick|classify|summary|tf|passive1|passive2|practice)$/.exec(action);
 if(m){const reveal=m[1]==='show',page=m[2];if(locked(page))return;
   if(page==='passive1')return checkPassivePhrases(reveal);
   return checkRows(page,fixedRows(page),reveal);
 }
}

function retryActivity(page){
 const prefixes={warmup:['warm_'],match:['match_'],classify:['class_'],quick:['quick_'],summary:['sum_'],tf:['tf_'],critical:['crit_'],passive1:['passive_phrases','passive_item_'],passive2:['pass2_'],practice:['prac_']};
 const pfx=prefixes[page];if(!pfx)return;
 for(const key of Object.keys(s.answers)){if(pfx.some(prefix=>key.startsWith(prefix)))delete s.answers[key];}
 for(const key of Object.keys(s.feedback)){if(pfx.some(prefix=>key.startsWith(prefix)))delete s.feedback[key];}
 if(page==='match'){s.matchMap={};selectedMatch=null;}
 s.completed[page]=false; // Attempts are intentionally retained for the teacher.
 save();render();
}
document.addEventListener('click',e=>{const retry=e.target.closest('[data-retry]');if(retry){retryActivity(retry.dataset.retry);return;}const page=e.target.closest('[data-page]');if(page){setPage(page.dataset.page);return;}const action=e.target.closest('[data-action]');if(action){doAction(action.dataset.action);return;}const slide=e.target.closest('[data-slide]');if(slide){s.slide=Math.max(1,Math.min(10,(s.slide||1)+(slide.dataset.slide==='next'?1:-1)));save();closeAudio();render();return;}const readingAudio=e.target.closest('[data-reading-audio]');if(readingAudio){const path='assets/audio/reading-section-'+readingAudio.dataset.readingAudio+'.mp3';if(currentAudio){const playingPath=currentAudio.getAttribute('src');currentAudio.pause();if(playingPath===path){currentAudio=null;return;}}currentAudio=new Audio(path);currentAudio.play().catch(()=>{});return;}const audio=e.target.closest('[data-audio]');if(audio){const no=Number(audio.dataset.audio);if(currentAudio){currentAudio.pause()}currentAudio=new Audio('assets/audio/slide-audio-'+String(no).padStart(2,'0')+'.mp3');currentAudio.play().catch(()=>{});return;}const matchA=e.target.closest('[data-match-word]');if(matchA){if(locked('match'))return;const n=Number(matchA.dataset.matchWord);selectedMatch=selectedMatch===n?null:n;render();return;}const matchB=e.target.closest('[data-match-meaning]');if(matchB){if(locked('match'))return;if(selectedMatch!==null){const number=Number(matchB.dataset.matchMeaning);for(const [k,v] of Object.entries(s.matchMap)){if(Number(v)===number){delete s.matchMap[k];}}s.matchMap[selectedMatch]=number;WORDS.forEach((_,i)=>delete s.feedback['match_'+i]);s.completed.match=false;selectedMatch=null;save();render();}return;}const gloss=e.target.closest('[data-gloss]');if(gloss){const max=WORDS.length+1;const a=gloss.dataset.gloss;s.glossaryIndex=a==='prev'?((Number(s.glossaryIndex)||0)+max-1)%max:a==='next'?((Number(s.glossaryIndex)||0)+1)%max:Math.floor(Math.random()*max);s.glossaryFlip=false;save();render();return;}const flip=e.target.closest('[data-flip]');if(flip){s.glossaryFlip=!s.glossaryFlip;save();render();return;}const speak=e.target.closest('[data-speak]');if(speak){if('speechSynthesis'in window){speechSynthesis.cancel();const msg=new SpeechSynthesisUtterance(speak.dataset.speak);msg.lang='en-GB';msg.rate=.85;speechSynthesis.speak(msg);}return;}
 if(e.target.id==='prev-btn'){go(-1);return}if(e.target.id==='next-btn'){go(1);return}if(e.target.id==='save-btn'){save();alert('Saved on this device. Use Learning Progress to submit to the teacher.');return}if(e.target.id==='start-btn'){let name=($('student-name')?.value||'').trim();let cl=$('student-class')?.value||'';if(!name||!['23SPA01','23SPA02'].includes(cl)){const err=$('welcome-error');if(err)err.hidden=false;return;}s.profile={name,className:cl};save();setPage('overview');return;}if(e.target.id==='submit-btn'){submitToTeacher();return;}if(e.target.id==='download-btn'){let blob=new Blob([JSON.stringify({...s,downloadedAt:new Date().toISOString()},null,2)],{type:'application/json'});let link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='natural-resources-'+(s.profile.name||'student').replace(/[^a-z0-9_-]/gi,'_')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);return;}});
document.addEventListener('input',e=>{let target=e.target.closest('[data-answer]');if(target){if(locked(pageId))return;s.answers[target.dataset.answer]=target.value;delete s.feedback[target.dataset.answer];if(target.dataset.answer==='passive_phrases'){PASS_EXPECT.forEach((_,i)=>delete s.feedback['passive_item_'+i]);s.completed.passive1=false;}target.classList.remove('checked-correct','checked-wrong');save();}});
document.addEventListener('change',e=>{const cc=e.target.closest('[data-talk-comment], [data-speaking-comment]');if(cc){const isSpeaking=cc.hasAttribute('data-speaking-comment');const prop=isSpeaking?'speakingComments':'talkComments';const activity=isSpeaking?'speaking':'talk';s[prop]=s[prop]||[false,false];s[prop][Number(isSpeaking?cc.dataset.speakingComment:cc.dataset.talkComment)]=cc.checked;if(!s[prop].every(Boolean))s.completed[activity]=false;save();return;}const q=e.target.closest('[data-quick]');if(q){if(locked('quick'))return;let idx=Number(q.dataset.quick);let checked=[...document.querySelectorAll('[data-quick="'+idx+'"]:checked')].map(el=>el.value);if(checked.length>QUICK[idx].limit){q.checked=false;return;}s.answers['quick_'+idx]=checked.join('|');delete s.feedback['quick_'+idx];save();return;}});
document.addEventListener('change',e=>{let target=e.target.closest('[data-answer]');if(target){if(locked(pageId))return;s.answers[target.dataset.answer]=target.value;delete s.feedback[target.dataset.answer];if(target.dataset.answer==='passive_phrases'){PASS_EXPECT.forEach((_,i)=>delete s.feedback['passive_item_'+i]);s.completed.passive1=false;}target.classList.remove('checked-correct','checked-wrong');save();}});
let dragging=false;document.addEventListener('pointerdown',e=>{if(e.target.id==='split-handle'){dragging=true;e.target.setPointerCapture(e.pointerId)}});document.addEventListener('pointermove',e=>{if(!dragging)return;let split=$('reading-split');if(!split)return;const rect=split.getBoundingClientRect();let x=Math.round(Math.max(28,Math.min(72,(e.clientX-rect.left)/rect.width*100)));s.splitPct=x;split.style.gridTemplateColumns=`minmax(0,${x}fr) 9px minmax(0,${100-x}fr)`;});document.addEventListener('pointerup',()=>{if(dragging){dragging=false;save();}});
function collectSubmission(){let detailed=[];PAGES.forEach(([page,name])=>{if(page==='welcome'||page==='overview'||page==='glossary'||page==='progress')return;let items=[];if(page==='match'){items=WORDS.map((w,i)=>({id:'match_'+i,label:w[0],answer:typeof s.matchMap[i]==='number'?WORDS[s.matchMap[i]][2]:'',expected:w[2]}));}
 else if(page==='warmup')items=WARM.map((q,i)=>({id:'warm_'+i,label:q,answer:val('warm_'+i),expected:WARM_SUG[i]}));
 else if(page==='talk')items=[{id:'talk-recorded',label:'Posted a recording on Padlet',answer:s.talkComments?.[0]?'Yes':'No',expected:'Yes'},{id:'talk-comments',label:'Commented on TWO classmates’ posts',answer:s.talkComments?.[1]?'Yes':'No',expected:'Yes'}];
 else if(page==='quick')items=QUICK.map((q,i)=>({id:'quick_'+i,label:q.question,answer:val('quick_'+i).split('|').join(', '),expected:q.correct.join(', ')}));
 else if(page==='classify')items=PAIR.map((x,i)=>({id:'class_'+i,label:x,answer:val('class_'+i),expected:CLASSIFY[i]}));
 else if(page==='summary')items=SUMMARY.map((x,i)=>({id:'sum_'+i,label:`Summary blank ${i+1}`,answer:val('sum_'+i),expected:x}));
 else if(page==='tf')items=TF.map((x,i)=>({id:'tf_'+i,label:x[0],answer:val('tf_'+i),expected:x[1],evidence:TF_EVIDENCE[i]}));
 else if(page==='critical')items=CRIT.map((x,i)=>({id:'crit_'+i,label:x,answer:val('crit_'+i),expected:CRIT_SUG[i]}));
 else if(page==='passive1')items=[{id:'passive_phrases',label:'Student comma-separated response',answer:val('passive_phrases'),expected:PASS_DISPLAY},...PASS_EXPECT.map((x,i)=>({id:'passive_item_'+i,label:'Present passive phrase: '+x,answer:s.feedback['passive_item_'+i]?.correct?x:'',expected:x}))];
 else if(page==='passive2')items=PASSIVE2.map((x,i)=>({id:'pass2_'+i,label:`${i+1}. ${x[0]}`,answer:i===0?'[Provided example]':val('pass2_'+i),expected:x[1][0]}));
 else if(page==='practice')items=PRACTICE.map((x,i)=>({id:'prac_'+i,label:`Practice sentence ${i+1}`,answer:val('prac_'+i),expected:x[2][0]}));
 else if(page==='speaking')items=PROCESS_SUG.map((x,i)=>({id:'speak_'+i,label:`Water preparation step ${i+1}`,answer:val('speak_'+i),expected:x}));
 detailed.push({page,name,completed:!!s.completed[page],attempts:attempted(page),items:items.map(it=>({...it,feedback:s.feedback[it.id]||null}))});});return detailed;}
async function submitToTeacher(){const msg=$('submit-message'),btn=$('submit-btn');if(!s.profile.name||!['23SPA01','23SPA02'].includes(s.profile.className)){msg.innerHTML='<div class="answer error">Enter your full name and class on the Welcome page before submitting.</div>';return;}btn.disabled=true;btn.textContent='Submitting...';const checked=Object.values(ALL_ANSWER_KEYS).flat();const score=checked.filter(q=>s.feedback[q.id]?.correct).length;const attemptedChecks=checked.filter(q=>s.feedback[q.id]?.mode==='check').length;const created=new Date().toISOString();const submissionId='NR-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);const payload={schema:1,profile:s.profile,answers:s.answers,feedback:s.feedback,attempts:s.attempts,completed:s.completed,detailed:collectSubmission(),checked:attemptedChecks,score,total:checked.length,submittedAt:created,submissionId};const body=new URLSearchParams({'form-name':'natural-resources-v1',student_name:s.profile.name,class_name:s.profile.className,submitted_at:created,submission_id:submissionId,payload:JSON.stringify(payload),score:String(score),completed:String(Object.values(s.completed).filter(Boolean).length),attempts:JSON.stringify(s.attempts)});
 try{const resp=await fetch('/__forms.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:body.toString()});if(!resp.ok)throw new Error(`Netlify returned HTTP ${resp.status}`);s.submittedAt=created;s.submissionId=submissionId;save();msg.innerHTML='<div class="answer"><strong>Submission sent.</strong> Your results were sent to the website’s form endpoint. Ask your teacher to confirm the entry appears on the Dashboard.</div>';}catch(err){msg.innerHTML=`<div class="answer error"><strong>Submission could not be confirmed.</strong> ${esc(err.message)}. Your answers are still saved on this device. Download a backup JSON. If this is HTTP 404, ask your teacher to enable Netlify Forms detection and deploy the website again before retrying.</div>`;}finally{btn.disabled=false;btn.textContent='Submit results to teacher';}}
render();
