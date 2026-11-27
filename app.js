const lessons=[
  {number:1,title:'Everyday English',detail:'1 video • 5/5 exercises completed'},
  {number:2,title:'Grammar Foundations',detail:'2 videos • 5/5 exercises completed'},
  {number:3,title:'Listening Practice',detail:'1 video • 3/5 exercises completed'},
  {number:4,title:'Reading Skills',detail:'1 text • 4/5 exercises completed'},
  {number:5,title:'Speaking Confidence',detail:'2 activities • 2/5 exercises completed'}
];
const assignments=[
  {subject:'V',title:'Vocabulary and skills development',detail:'Vocabulary • 100 points',deadline:'Due tomorrow'},
  {subject:'R',title:'My weekly timetable',detail:'Reading • 100 points',deadline:'Due in 2 days'},
  {subject:'G',title:'Verb + preposition & conjunctions',detail:'Grammar • 100 points',deadline:'Due Friday'},
  {subject:'W',title:'Vocabulary and writing task',detail:'Writing • 95 points',deadline:'Due Sunday'}
];
const lessonList=document.querySelector('#lessonList');
lessonList.innerHTML=lessons.map(l=>`<article class="lesson-row"><div class="lesson-number">${l.number}</div><div class="lesson-info"><strong>${l.title}</strong><span>${l.detail}</span></div><button class="open-button">Ochish</button></article>`).join('');
const assignmentList=document.querySelector('#assignmentList');
assignmentList.innerHTML=assignments.map(a=>`<article class="assignment-row"><div class="subject-badge">${a.subject}</div><div class="lesson-info"><strong>${a.title}</strong><span>${a.detail} • ${a.deadline}</span></div><span class="deadline">${a.deadline}</span><button class="open-button">Ochish</button></article>`).join('');
document.querySelectorAll('.language-switch button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.language-switch button').forEach(b=>b.classList.remove('active'));button.classList.add('active')}));
document.querySelectorAll('.nav-item').forEach(item=>item.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(i=>i.classList.remove('active'));item.classList.add('active');document.querySelector('#pageTitle').textContent=item.querySelector('b').textContent;document.querySelector('#sidebar').classList.remove('open')}));
document.querySelector('#menuButton').addEventListener('click',()=>document.querySelector('#sidebar').classList.toggle('open'));
document.querySelector('#loginForm').addEventListener('submit',event=>{event.preventEvent?.();event.preventDefault();document.querySelector('#loginModal').classList.add('hidden')});
document.querySelector('#logoutBtn').addEventListener('click',()=>document.querySelector('#loginModal').classList.remove('hidden'));
document.querySelector('#telegramButton').addEventListener('click',()=>window.open('https://telegram.org','_blank','noopener,noreferrer'));
