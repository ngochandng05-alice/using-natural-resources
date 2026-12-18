'use strict';
const $=id=>document.getElementById(id);
let rows=[];
let resultsLoaded=false;
const DASH_TITLE="Teacher Dashboard · Using Natural Resources";
const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const fmt=d=>{try{return new Date(d).toLocaleString('vi-VN')}catch{return d||''}};
const num=v=>Number(v)||0;
const PAGE_ORDER=['warmup','talk','slides','match','classify','quick','summary','tf','critical','passive','passive1','passive2','practice','speaking'];
const ACTIVITY_TOTAL=PAGE_ORDER.length;
function parseSubmission(s){let data=s.data||{};let payload={};try{payload=JSON.parse(data.payload||'{}');}catch(e){payload={_broken:true}};return {id:s.id,receivedAt:s.created_at||data.submitted_at||'',name:String(data.student_name||payload.profile?.name||'Unknown'),className:String(data.class_name||payload.profile?.className||''),payload};}
function dedup(items){let groups=new Map();items.sort((a,b)=>new Date(b.receivedAt)-new Date(a.receivedAt));for(const x of items){const key=(x.name.trim()+'|'+x.className.trim()).toLowerCase();if(!groups.has(key))groups.set(key,[]);groups.get(key).push(x);}return [...groups.values()].map(grp=>({...grp[0],submissionCount:grp.length})).sort((a,b)=>a.className.localeCompare(b.className)||a.name.localeCompare(b.name));}
function groupsOf(r){return Array.isArray(r.payload?.detailed)?[...r.payload.detailed].map(g=>{
 if(g.page!=='passive1')return g;
 const raw=(g.items||[]).find(it=>it.id==='passive_phrases');
 const parts=String(raw?.answer??'').split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
 return {...g,items:(g.items||[]).map(it=>{
  if(!/^passive_item_/.test(it.id||'')||it.feedback?.mode==='check')return it;
  const actual=parts.find(x=>cleanAnswer(x)===cleanAnswer(it.expected)||(cleanAnswer(x)==='wasted'&&cleanAnswer(it.expected)==='are wasted'));
  return actual?{...it,answer:actual}:it;
 })};
 }).sort((a,b)=>PAGE_ORDER.indexOf(a.page)-PAGE_ORDER.indexOf(b.page)):[]}
function usefulItems(group){return (group.items||[]).filter(it=>it.id!=='passive_phrases'&&it.answer!=='[Provided example]'&&it.id!=='talk-comments'&&it.id!=='speaking_completion');}
function studentCounts(r){const gr=groupsOf(r);const parts=gr.flatMap(usefulItems);const answered=parts.filter(it=>String(it.answer||'').trim()!==''&&it.answer!=='Not marked completed').length;const correct=parts.filter(it=>itemStatus(it)==='correct').length;const checked=parts.filter(it=>it.feedback?.mode==='check').length;const completed=PAGE_ORDER.filter(page=>r.payload?.completed?.[page]).length;return {answered,total:parts.length,correct,checked,completed,totalActivities:ACTIVITY_TOTAL,attempts:Object.values(r.payload?.attempts||{}).reduce((a,b)=>a+num(b),0)};}
// Fixed-answer items can be reviewed even if the learner did not press Check.
const isSuggested=it=>it.feedback?.mode==='suggestion'||/^(warm_|crit_|speak_)/.test(it.id||'');
const isChecklist=it=>/^talk-/.test(it.id||'')||it.id==='speaking_completion';
const isExample=it=>it.answer==='[Provided example]';
const cleanAnswer=v=>String(v??'').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();
function passiveAnswerValid(answer,expected){
 const parts=String(expected??'').match(/^(.*) \((by [^)]+)\)$/);
 const variants=parts?[parts[1],parts[1]+' '+parts[2]]:[expected];
 const base=parts?.[1];
 if(base==='Water is purified before drinking')variants.push('Water is purified before drinking it','Water is purified before drinking by people','Water is purified by people before drinking','Water is purified by people before drinking it');
 if(base==='Soil and sunlight are used to grow crops')variants.push('Soil and sunlight are used by farmers to grow crops');
 if(base==='Clean water is distributed to many homes')variants.push('Clean water is distributed by workers to many homes');
 return variants.some(x=>cleanAnswer(x)===cleanAnswer(answer));
}
function itemStatus(it){
 const f=it.feedback||{}, answer=String(it.answer??'').trim(), id=it.id||'';
 if(isExample(it))return 'example';
 if(!answer||answer==='Not marked completed'||(isChecklist(it)&&answer.toLowerCase()==='no'))return 'unanswered';
 if(isSuggested(it))return 'open';
 if(isChecklist(it))return 'open';
 if(id==='passive_phrases'){
  // Check the individual phrase rows separately; avoid treating the whole response as wrong merely because it has no boolean score.
  return Array.isArray(f.entered)&&f.entered.some(x=>x.correct===false)?'incorrect':'open';
 }
 if(f.mode==='check'&&(f.correct===true||f.correct===false))return f.correct?'correct':'incorrect';
 if(!it.expected)return 'open';
 if(/^quick_/.test(id)){
  const list=x=>String(x).split(/[,|]/).map(cleanAnswer).filter(Boolean).sort();
  return JSON.stringify(list(answer))===JSON.stringify(list(it.expected))?'correct':'incorrect';
 }
 if(/^passive_item_/.test(id)&&cleanAnswer(answer)==='wasted'&&cleanAnswer(it.expected)==='are wasted')return 'correct';
 if(/^pass2_/.test(id))return passiveAnswerValid(answer,it.expected)?'correct':'incorrect';
 if(/^(match_|class_|sum_|tf_|prac_|passive_item_)/.test(id))return cleanAnswer(answer)===cleanAnswer(it.expected)?'correct':'incorrect';
 return 'open';
}
const isNeedsAttention=category=>category==='incorrect'||category==='unanswered';
const COMMENT_PREFIX='natural-resources-teacher-comment-v1:';
function commentKey(r,group,it){return COMMENT_PREFIX+JSON.stringify([r.id||r.payload?.submissionId||[r.name,r.className,r.receivedAt],group.page,it.id]);}
function readComment(key){try{return localStorage.getItem(key)||'';}catch{return '';}}
function commentHTML(r,group,it){
 if(!isSuggested(it))return '';
 const key=commentKey(r,group,it);
 return `<div class="teacher-comment"><label>Teacher comment<textarea data-comment-key="${esc(key)}" rows="2" placeholder="Write feedback for this response...">${esc(readComment(key))}</textarea></label><div class="comment-actions"><button type="button" class="minor save-comment">Save comment</button><span class="comment-status" role="status">${readComment(key)?'Saved on this device':''}</span></div></div>`;
}
function detailCard(r,group,it){
 const f=it.feedback||{}, category=itemStatus(it);
 const type=category==='unanswered'?'Not answered':category==='incorrect'?'✕ Incorrect':category==='correct'?'✓ Correct':category==='example'?'Provided example':isSuggested(it)?'Open-ended · Teacher review':'Not checked / review';
 const tag=category==='correct'?'tagok':isNeedsAttention(category)?'tagbad':'tagopen';
 const answer=String(it.answer??'').trim()||'Not answered';
 return `<div class="detail-card ${isNeedsAttention(category)?'needs-attention':''}" data-result="${category}"><div class="label">${esc(it.label)}</div><div class="meta-line ${tag}">${type}${f.mode!=='check'&&(category==='correct'||category==='incorrect')?' · Dashboard review':''}</div><div class="response-pair"><div class="response-box ${isNeedsAttention(category)?'wrong':''}"><strong>Student answer</strong><div class="value">${esc(answer)}</div></div><div class="response-box"><strong>${isSuggested(it)?'Suggested answer':'Expected answer'}</strong><div class="value">${esc(f.suggested||it.expected||'Open-ended')}</div></div></div>${it.evidence?`<p class="dash-evidence"><b>Evidence:</b> “${esc(it.evidence)}”</p>`:''}${commentHTML(r,group,it)}</div>`;
}
// List rows contain summaries only. A separate route renders one student's details.
function studentKey(r){return String(r.id||r.payload?.submissionId||'row-'+rows.indexOf(r));}
function studentHTML(r){
 const counts=studentCounts(r);
 return `<article class="student-summary student-list-row"><div class="student-summary-main"><strong>${esc(r.name)}</strong><span class="sm">${esc(r.className)} · ${fmt(r.receivedAt)}</span><span class="sm">Answers: <b>${counts.answered}/${counts.total}</b> · Activities: <b>${counts.completed}/${counts.totalActivities}</b> · Submits: <b>${r.submissionCount||1}</b></span></div><div class="student-summary-end"><span class="sm">Correct (review): ${counts.correct}/${counts.total} · Attempts: ${counts.attempts}</span><button type="button" class="inspect-btn" data-inspect="${esc(studentKey(r))}">Grade / Inspect</button></div></article>`;
}
function inspectorHTML(r){
 const groups=groupsOf(r),counts=studentCounts(r),id='inspector-details';
 return `<div class="inspect-toolbar"><button type="button" class="minor" data-back-to-list>← Back to student list</button></div><header class="inspect-heading"><h1>${esc(r.name)}</h1><p>${esc(r.className)} · Submitted: ${fmt(r.receivedAt)}</p><p class="small">Answers: <b>${counts.answered}/${counts.total}</b> · Activities: <b>${counts.completed}/${counts.totalActivities}</b> · Attempts: <b>${counts.attempts}</b></p></header><div id="${id}" class="inspect-content">${r.payload?._broken?'<div class="answer error">Detailed-answer payload could not be decoded.</div>':''}<h3>Performance by activity</h3><div class="activity-table-wrap"><table class="check-table activity-table"><thead><tr><th>Activity</th><th>Correct / Total</th><th>Attempts</th><th>Status</th></tr></thead><tbody>${PAGE_ORDER.map(page=>{const g=groups.find(g=>g.page===page);const its=g?usefulItems(g):[];const n=its.filter(x=>itemStatus(x)==='correct').length;return `<tr><td>${esc(g?.name||page)}</td><td>${n} / ${its.length||'—'}</td><td>${num(g?.attempts||r.payload?.attempts?.[page])}</td><td>${g?.completed?'Completed':'In progress'}</td></tr>`;}).join('')}</tbody></table></div><h3>Detailed student answers</h3><div class="answer-filter" role="group" aria-label="Filter answers for ${esc(r.name)}"><label><input type="radio" name="answer-filter-inspect" data-filter-for="${id}" value="all" checked> All answers</label><label><input type="radio" name="answer-filter-inspect" data-filter-for="${id}" value="correct"> Correct answers only</label><label><input type="radio" name="answer-filter-inspect" data-filter-for="${id}" value="incorrect"> Incorrect answers only</label></div><p class="small filter-help">Incorrect answers only includes incorrect and unanswered items. Open-ended responses with an answer are left for teacher review. Comments are stored in this browser and included in the detailed CSV.</p><div class="filtered-answer-list">${groups.map(group=>`<section class="detail-section"><h3>${esc(group.name)}</h3><div class="meta-line">Correct: ${usefulItems(group).filter(it=>itemStatus(it)==='correct').length}/${usefulItems(group).length} · Attempts: ${num(group.attempts)} · ${group.completed?'Completed':'In progress'}</div>${(group.items||[]).length?group.items.map(it=>detailCard(r,group,it)).join(''):'<div class="small">This activity has no written answers.</div>'}</section>`).join('')||'<div class="note">No detailed-answer data in this submission.</div>'}<p class="filter-empty" hidden>No answers match this filter. Answered open-ended responses are available under All answers.</p></div></div>`;
}
// Class-wide open-response review. Comments share the per-submission keys used in Inspect.
function openEntries(){
 return rows.flatMap(r=>groupsOf(r).flatMap(group=>(group.items||[]).filter(isSuggested).map(it=>({r,group,it}))));
}
function groupOpenEntries(entries){
 const map=new Map();
 for(const entry of entries){
  const {group,it}=entry, key=JSON.stringify([group.page,it.id,it.label]);
  if(!map.has(key))map.set(key,{page:group.page,name:group.name,label:it.label,id:it.id,entries:[]});
  map.get(key).entries.push(entry);
 }
 return [...map.values()].sort((a,b)=>PAGE_ORDER.indexOf(a.page)-PAGE_ORDER.indexOf(b.page)||String(a.id).localeCompare(String(b.id),undefined,{numeric:true}));
}
function groupOpenByStudent(entries){
 const map=new Map();
 for(const e of entries){
  const key=studentKey(e.r);
  if(!map.has(key))map.set(key,{r:e.r,entries:[]});
  map.get(key).entries.push(e);
 }
 return [...map.values()].sort((a,b)=>a.r.className.localeCompare(b.r.className)||a.r.name.localeCompare(b.r.name,'vi'))
  .map(g=>({...g,entries:g.entries.sort((a,b)=>PAGE_ORDER.indexOf(a.group.page)-PAGE_ORDER.indexOf(b.group.page)||String(a.it.id).localeCompare(String(b.it.id),undefined,{numeric:true}))}));
}
function openModel(e){return String(e.it.feedback?.suggested||e.it.expected||'');}
function openResponseRow({r,group,it},suggested,mode='activity'){
 const answer=String(it.answer??'').trim(),missing=!answer;
 const alternative=String(it.feedback?.suggested||it.expected||'');
 const first=mode==='student'?`<div class="open-student"><span class="open-column-label">Question</span><span class="small open-activity-name">${esc(group.name)}</span><strong>${esc(it.label)}</strong>${alternative?`<div class="small open-question-model">Suggested answer: ${esc(alternative)}</div>`:''}</div>`:`<div class="open-student"><strong>${esc(r.name)}</strong><span class="small">${esc(r.className)}</span><button type="button" class="open-inspect-link" data-inspect="${esc(studentKey(r))}">Inspect student ↗</button></div>`;
 return `<article class="open-response-row ${missing?'open-missing':''}" data-open-class="${esc(r.className)}" data-open-activity="${esc(group.page)}">${first}<div class="open-student-response"><span class="open-column-label">Student answer</span><div class="open-answer-value">${esc(answer||'Not answered')}</div>${mode==='activity'&&alternative&&alternative!==suggested?`<div class="small">Suggested answer: ${esc(alternative)}</div>`:''}</div>${commentHTML(r,group,it)}</article>`;
}
function openGroupsHTML(entries,mode='activity'){
 if(mode==='student'){
  return groupOpenByStudent(entries).map(g=>`<section class="open-question open-student-group"><div class="open-question-header"><div class="open-student-heading"><div><h2>${esc(g.r.name)}</h2><span class="small">${esc(g.r.className)}</span></div><button type="button" class="minor" data-inspect="${esc(studentKey(g.r))}">Grade / Inspect</button></div></div><div class="open-column-head"><span>Activity / Question</span><span>Student answer</span><span>Teacher comment</span></div>${g.entries.map(e=>openResponseRow(e,'','student')).join('')}</section>`).join('');
 }
 return groupOpenEntries(entries).map(q=>{
  const suggested=openModel(q.entries[0]);
  return `<section class="open-question"><div class="open-question-header"><span class="pill">${esc(q.name)}</span><h2>${esc(q.label)}</h2>${suggested?`<div class="open-model-answer"><strong>Suggested answer:</strong> ${esc(suggested)}</div>`:''}</div><div class="open-column-head"><span>Student</span><span>Student answer</span><span>Teacher comment</span></div>${q.entries.map(e=>openResponseRow(e,suggested)).join('')}</section>`;
 }).join('');
}
function openReviewHTML(mode='activity'){
 const entries=openEntries(),questions=groupOpenEntries(entries);
 const classes=[...new Set(rows.map(r=>r.className).filter(Boolean))].sort();
 const activities=[...new Map(questions.map(q=>[q.page,q.name])).entries()];
 return `<div class="inspect-toolbar"><button type="button" class="minor" data-back-to-list>← Back to student list</button></div><header class="inspect-heading"><h1>All open-ended answers</h1><p>Review students’ written responses and teacher comments by activity or student.</p><p class="small">Latest verified submission per student. Comments are saved in this browser and shared with each student’s Inspect page.</p></header><div class="open-review-controls"><div class="field"><label for="open-sort">Sort by</label><select id="open-sort"><option value="activity" ${mode==='activity'?'selected':''}>Activity</option><option value="student" ${mode==='student'?'selected':''}>Student</option></select></div><div class="field"><label for="open-class-filter">Class</label><select id="open-class-filter"><option value="all">All classes</option>${classes.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></div><div class="field"><label for="open-activity-filter">Activity filter</label><select id="open-activity-filter"><option value="all">All activities</option>${activities.map(([id,name])=>`<option value="${esc(id)}">${esc(name)}</option>`).join('')}</select></div><button type="button" class="minor" data-export-open>Export open answers CSV</button></div><p id="open-review-count" class="small" role="status"></p><div class="open-questions">${openGroupsHTML(entries,mode)}</div><p class="filter-empty" id="open-review-empty" hidden>No open-ended responses match these filters.</p>`;
}
function switchOpenSort(mode){
 const container=$('student-inspector'),root=container.querySelector('.open-questions');
 if(!root)return;
 // Preserve unsaved drafts while rearranging the same responses.
 const drafts=new Map([...root.querySelectorAll('[data-comment-key]')].filter(t=>t.value!==readComment(t.dataset.commentKey)).map(t=>[t.dataset.commentKey,t.value]));
 root.innerHTML=openGroupsHTML(openEntries(),mode);
 root.querySelectorAll('[data-comment-key]').forEach(t=>{if(drafts.has(t.dataset.commentKey)){t.value=drafts.get(t.dataset.commentKey);t.closest('.teacher-comment').querySelector('.comment-status').textContent='Unsaved changes';}});
}
function filteredOpenEntries(){
 const c=$('open-class-filter')?.value||'all',a=$('open-activity-filter')?.value||'all';
 return openEntries().filter(e=>(c==='all'||e.r.className===c)&&(a==='all'||e.group.page===a));
}
function refreshOpenFilters(){
 const c=$('open-class-filter').value,a=$('open-activity-filter').value,container=$('student-inspector');
 let count=0,answered=0,commented=0;
 container.querySelectorAll('.open-response-row').forEach(row=>{
  const visible=(c==='all'||row.dataset.openClass===c)&&(a==='all'||row.dataset.openActivity===a);
  row.hidden=!visible;
  if(visible){count++;if(!row.classList.contains('open-missing'))answered++;if(readComment(row.querySelector('textarea').dataset.commentKey).trim())commented++;}
 });
 container.querySelectorAll('.open-question').forEach(q=>q.hidden=![...q.querySelectorAll('.open-response-row')].some(row=>!row.hidden));
 $('open-review-count').textContent=`${count} response entries · ${answered} answered · ${commented} teacher comments saved`;
 $('open-review-empty').hidden=count!==0;
 const exportButton=container.querySelector('[data-export-open]');if(exportButton)exportButton.disabled=count===0;
}
function openCsvGrid(){
 const entries=filteredOpenEntries();
 return [['Student','Class','Submitted','Activity','Question','Student answer','Suggested answer','Teacher comment'],...($('open-sort')?.value==='student'?groupOpenByStudent(entries):groupOpenEntries(entries)).flatMap(q=>q.entries.map(({r,group,it})=>[r.name,r.className,r.receivedAt,group.name,it.label,it.answer,it.feedback?.suggested||it.expected||'',readComment(commentKey(r,group,it))]))];
}
function inspectRoute(){return new URL(window.location.href).searchParams.get('inspect');}
function openReviewRoute(){return new URL(window.location.href).searchParams.get('review')==='open';}
function routeUrl(key){const url=new URL(window.location.href);url.searchParams.delete('review');if(key===null)url.searchParams.delete('inspect');else url.searchParams.set('inspect',key);return url.pathname+url.search+url.hash;}
function openReviewUrl(){const url=new URL(window.location.href);url.searchParams.delete('inspect');url.searchParams.set('review','open');return url.pathname+url.search+url.hash;}
function showRoute(){
 const key=inspectRoute(),open=openReviewRoute();
 const inspector=$('student-inspector'),list=$('dashboard-list');
 if((key===null&&!open)||!resultsLoaded){
  list.hidden=false;inspector.hidden=true;inspector.innerHTML='';document.title=DASH_TITLE;
  if((key!==null||open)&&!resultsLoaded)status('Connect to submissions to review the detailed answers.');
  if(resultsLoaded)viewList();
  return;
 }
 list.hidden=true;inspector.hidden=false;
 if(open){
  inspector.innerHTML=openReviewHTML(history.state?.openSort==='student'?'student':'activity');
  if(history.state?.openClass)$('open-class-filter').value=history.state.openClass;
  if(history.state?.openActivity)$('open-activity-filter').value=history.state.openActivity;
  refreshOpenFilters();document.title='Open-ended answers · Using Natural Resources';
 }else{
  const current=rows.find(r=>studentKey(r)===key);
  inspector.innerHTML=current?inspectorHTML(current):'<div class="inspect-toolbar"><button type="button" class="minor" data-back-to-list>← Back to student list</button></div><h2>Submission not available</h2><p>The selected submission is not in the current results. Return to the list and select the latest submission.</p>';
  document.title=current?'Student details · Using Natural Resources':DASH_TITLE;
  if(history.state?.fromOpenReview){const button=inspector.querySelector('[data-back-to-list]');if(button)button.textContent='← Back to open-ended answers';}
 }
 window.scrollTo(0,0);
}
function openInspector(key){
 if(!resultsLoaded||!rows.some(r=>studentKey(r)===key))return;
 // Links from the open-answer overview preserve its filters via browser Back.
 const fromOpen=openReviewRoute();
 history.replaceState({...history.state, listScroll:window.scrollY},'',window.location.href);
 history.pushState({fromStudentList:!fromOpen,fromOpenReview:fromOpen},'',routeUrl(key));
 showRoute();
 if(fromOpen){
  const button=$('student-inspector').querySelector('[data-back-to-list]');
  if(button)button.textContent='← Back to open-ended answers';
 }
}
function showOpenReview(){
 if(!resultsLoaded){status('Connect to submissions first.',true);return;}
 history.replaceState({...history.state,listScroll:window.scrollY},'',window.location.href);
 history.pushState({fromStudentList:true},'',openReviewUrl());showRoute();
}
function returnToList(){
 if(history.state?.fromStudentList||history.state?.fromOpenReview){history.back();return;}
 history.replaceState({},'',routeUrl(null));showRoute();window.scrollTo(0,0);
}
window.addEventListener('popstate',()=>{showRoute();if(inspectRoute()===null)window.scrollTo(0,history.state?.listScroll||0);});
document.addEventListener('click',e=>{
 const inspect=e.target.closest('[data-inspect]');
 if(inspect){openInspector(inspect.dataset.inspect);return;}
 if(e.target.closest('[data-open-review]')){showOpenReview();return;}
 if(e.target.closest('[data-export-open]')){exportCSV('natural-resources-open-answers-and-comments.csv',openCsvGrid());return;}
 if(e.target.closest('[data-back-to-list]'))returnToList();
});
document.addEventListener('change',e=>{
 if(!['open-class-filter','open-activity-filter','open-sort'].includes(e.target.id))return;
 history.replaceState({...history.state,openClass:$('open-class-filter').value,openActivity:$('open-activity-filter').value,openSort:$('open-sort').value},'',window.location.href);
 if(e.target.id==='open-sort')switchOpenSort(e.target.value);
 refreshOpenFilters();
});
function viewList(){const select=$('class-filter').value;const filtered=rows.filter(r=>select==='all'||r.className===select);$('statistics').classList.remove('is-hidden');$('students').classList.remove('is-hidden');const totals=filtered.map(studentCounts);const correct=filtered.reduce((a,x)=>a+num(x.payload?.score),0);const possible=filtered.reduce((a,x)=>a+num(x.payload?.total),0);const completed=totals.reduce((a,x)=>a+x.completed,0);const submissions=filtered.reduce((a,x)=>a+(x.submissionCount||1),0);const pct=possible?Math.round(correct/possible*100):0;
 $('statistics').innerHTML=`<h2>Class overview</h2><div class="stat-grid"><div class="stat"><b>${filtered.length}</b><span>Students submitted</span></div><div class="stat"><b>${pct}%</b><span>Overall correct rate · saved scores</span></div><div class="stat"><b>${submissions}</b><span>Total submissions</span></div><div class="stat"><b>${completed}</b><span>Activities completed</span></div></div><p class="small">Overall correct rate uses saved student Check scores. Detailed review also compares unchecked fixed-answer items with the answer key; open-ended responses are not automatically graded.</p>`;
 $('students').innerHTML=`<div class="student-list-heading"><h2>Students · Grade / Inspect</h2><button type="button" class="primary" data-open-review>All open-ended answers</button></div><p class="small">One row per student and class. The most recent verified submission is displayed. Click Grade / Inspect to review activity scores, attempts and answers in lesson order.</p>${filtered.length?filtered.map(studentHTML).join(''):'<div class="note">No verified student submissions found for this class.</div>'}`;
}
// Filter only within the chosen student's inspection panel; open-ended items remain in All answers.
document.addEventListener('change',e=>{const control=e.target.closest('[data-filter-for]');if(!control)return;const container=document.getElementById(control.dataset.filterFor);if(!container)return;const value=control.value;let shown=0;container.querySelectorAll('.detail-card').forEach(card=>{const status=card.dataset.result;const ok=value==='all'||(value==='incorrect'?isNeedsAttention(status):status===value);card.hidden=!ok;if(ok)shown++;});container.querySelectorAll('.detail-section').forEach(section=>{section.hidden=![...section.querySelectorAll('.detail-card')].some(card=>!card.hidden)});container.querySelector('.filter-empty').hidden=shown!==0;});
document.addEventListener('click',e=>{
 const btn=e.target.closest('.save-comment');if(!btn)return;
 const box=btn.closest('.teacher-comment'),input=box.querySelector('textarea'),msg=box.querySelector('.comment-status');
 try{
  const key=input.dataset.commentKey;
  if(input.value.trim())localStorage.setItem(key,input.value);else localStorage.removeItem(key);
  msg.textContent=input.value.trim()?'Saved on this device':'Comment cleared';msg.classList.remove('tagbad');
  if(openReviewRoute())refreshOpenFilters();
 }catch(err){msg.textContent='Could not save. Browser storage may be unavailable.';msg.classList.add('tagbad');}
});
document.addEventListener('input',e=>{
 if(e.target.matches('[data-comment-key]'))e.target.closest('.teacher-comment').querySelector('.comment-status').textContent='Unsaved changes';
});
function status(t,error=false){$('status').innerHTML=(error?'<span class="tagbad">':'<span>')+esc(t)+'</span>';}
$('refresh').addEventListener('click',async()=>{let user=$('tuser').value.trim(),pass=$('tpass').value;if(!user||!pass){status('Please enter both teacher username and password.',true);return;}status('Connecting to Netlify submissions...');$('refresh').disabled=true;try{let auth=btoa(unescape(encodeURIComponent(user+':'+pass)));let r=await fetch('/api/teacher-results',{headers:{Authorization:'Basic '+auth},cache:'no-store'});let body=await r.json();if(!r.ok)throw new Error(body.error||'Server error '+r.status);rows=dedup((body.submissions||[]).map(parseSubmission));resultsLoaded=true;showRoute();status(body.formFound?`${rows.length} unique students loaded. ${body.truncated?'Warning: the 1000-submission cap was reached.':''}`:(body.notice||'Form not found yet.'));}catch(e){status(e.message,true)}finally{$('refresh').disabled=false;}});
$('class-filter').addEventListener('change',()=>{if(!resultsLoaded)return;viewList()});
function csvCell(v){return '"'+String(v??'').replace(/"/g,'""')+'"';}
function exportCSV(name,grid){if(!rows.length){status('Refresh results before exporting.',true);return;}let s='\ufeff'+grid.map(r=>r.map(csvCell).join(',')).join('\r\n');let file=new Blob([s],{type:'text/csv;charset=utf-8'});let link=document.createElement('a');link.href=URL.createObjectURL(file);link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);}
$('csv').addEventListener('click',()=>{let selected=rows.filter(r=>$('class-filter').value==='all'||r.className===$('class-filter').value);exportCSV('natural-resources-students.csv',[['Student','Class','Received','Score','Total','Completed','Attempts'],...selected.map(r=>[r.name,r.className,r.receivedAt,r.payload.score,r.payload.total,Object.values(r.payload.completed||{}).filter(Boolean).length,Object.values(r.payload.attempts||{}).reduce((a,b)=>a+num(b),0)])]);});
$('details-csv').addEventListener('click',()=>{let selected=rows.filter(r=>$('class-filter').value==='all'||r.className===$('class-filter').value);let out=[['Student','Class','Received','Lesson','Question','Student answer','Expected or suggested','Checked','Correct','Attempts','Review status','Teacher comment']];for(const r of selected){let groups=groupsOf(r);for(const grp of groups){for(const it of grp.items||[])out.push([r.name,r.className,r.receivedAt,grp.name,it.label,it.answer,it.feedback?.suggested||it.expected,it.feedback?.mode||'none',it.feedback?.correct??'',grp.attempts,itemStatus(it),isSuggested(it)?readComment(commentKey(r,grp,it)):'']);}}exportCSV('natural-resources-detailed-answers.csv',out);});

showRoute();
