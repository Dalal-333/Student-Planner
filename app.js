/* =================================
   STUDENT PLANNER
   Main JavaScript
================================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

let lang = localStorage.getItem("sp-language") || "en";

let db = JSON.parse(localStorage.getItem("sp-data") || "null") || {
  tasks: [],
  subjects: [],
  sessions: [],
  exams: []
};

let currentPage = "overview";
let currentFilter = "all";
let selectedDifficulty = "medium";
let selectedDay = new Date().getDay();
let modalType = "";
let editId = null;

const today = new Date();
today.setHours(0,0,0,0);

const translations = {
  en: {
    overview:"Overview",
    tasks:"My Tasks",
    subjects:"My Subjects",
    planner:"Study Planner",
    focus:"Focus Studio",
    pomodoro:"Pomodoro",
    welcome:"Your little universe",
    subtitle:"Grow at your own pace. Every little step matters.",
    tasksSubtitle:"Little steps make big dreams.",
    subjectsSubtitle:"Give every subject room to grow.",
    plannerSubtitle:"Your week, beautifully organized.",
    focusSubtitle:"Find your calm and focus.",
    pomodoroSubtitle:"Focus, rest, repeat.",
    date:"YOUR LITTLE SPACE TO GROW",
    gardenEyebrow:"YOUR PERSONAL GARDEN",
    bloomTitle:"Your Bloom",
    bloomDesc:"Every effort makes you blossom.",
    journeyEyebrow:"YOUR BLOOMING JOURNEY",
    completedFooterPrefix:"✿",
    completedFooterSuffix:"tasks completed",
    keepGrowing:"♡ Keep growing",
    reminderEyebrow:"A LITTLE REMINDER",
    quoteSubtext:"Your journey is yours. Make it beautiful.",
    nextStepEyebrow:"YOUR NEXT LITTLE STEP",
    suggestionHeading:"Today's gentle suggestion",
    exploreTasks:"Explore my tasks ↗",
    viewAll:"View all ↗",
    subjectsLabel:"MY SUBJECTS",
    subjectsSub:"Growing knowledge",
    pending:"PENDING TASKS",
    pendingSub:"Little steps ahead",
    exams:"UPCOMING EXAMS",
    examsSub:"Stay prepared",
    hours:"STUDY HOURS",
    hoursSub:"Planned this week",
    dontForget:"DON'T FORGET",
    upcomingExamsHeading:"Upcoming exams",
    littleWins:"LITTLE WINS",
    subjectGrowthHeading:"Subject growth",
    subjectsNote:"A little time for every subject makes a big difference.",
    plannerNote:"Plan gently. Study beautifully.",
    weeklyRhythm:"YOUR WEEKLY RHYTHM",
    studySchedule:"Study schedule",
    markDates:"MARK YOUR DATES",
    examCountdown:"Exam countdown",
    quietCorner:"YOUR QUIET CORNER",
    focusStudio:"Focus Studio",
    focusStudioSub:"Find your rhythm. Let the world slow down.",
    smartSuggestion:"SMART STUDY SUGGESTION",
    findFocus:"Let's find your focus.",
    chooseSubject:"Choose your subject",
    difficultyLabel:"How difficult is it?",
    focusEnergy:"FOCUS ENERGY",
    oneThing:"One thing at a time.",
    mentalRhythm:"YOUR MENTAL RHYTHM",
    pulseHeading:"Focus & Recovery Pulse",
    live:"LIVE",
    pulseStart:"Start",
    pulseFocus:"Focus",
    pulsePeak:"Peak",
    pulseRecovery:"Recovery",
    pulseNote:"A gentle visual guide to your focus and rest cycles.",
    ambientSounds:"AMBIENT SOUNDS",
    rainTitle:"Rain on the window",
    rainDesc:"Natural rain sounds, no music. Just a little peace.",
    volume:"Volume",
    pomoEyebrow:"A LITTLE STRUCTURE, A LOT OF PROGRESS",
    pomoHeading:"Pomodoro Room",
    pomoSub:"Focus for a while. Rest without guilt.",
    pomo25:"Focus · 25 min",
    pomo50:"Deep focus · 50 min",
    pomo5:"Short break · 5 min",
    pomoStatusDefault:"Your next little win starts now.",
    pomoCounterLabel:"✿ Completed sessions:",
    footer:"Made with ♡ · Bloom at your own pace.",
    modalKicker:"A NEW LITTLE STEP",
    modalTitleAdd:"Add something lovely",
    editTaskTitle:"Edit task",
    editSubjectTitle:"Edit subject",
    subjectGoalFallback:"A little progress every day.",
    progressLabel:"Progress",
    completed:"Completed",
    task:"Task",
    subject:"Subject",
    goal:"Your goal",
    due:"Due date",
    priority:"Priority",
    high:"High",
    medium:"Medium",
    low:"Low",
    easy:"Easy",
    hard:"Hard",
    title:"Title",
    name:"Name",
    color:"Color",
    notes:"Notes",
    exam:"Exam name",
    dateLabel:"Date",
    time:"Time",
    duration:"Duration (minutes)",
    session:"Session title",
    save:"Save",
    cancel:"Cancel",
    addTask:"Add a task",
    addSubject:"Add a subject",
    addSession:"Plan a session",
    addExam:"Add exam",
    edit:"Edit",
    delete:"Delete",
    all:"All tasks",
    done:"Completed",
    pendingFilter:"Pending",
    highFilter:"High priority",
    search:"Search your tasks...",
    noTasks:"Your list is waiting for its first little step.",
    noSubjects:"Your learning garden is waiting for you.",
    noSessions:"No study sessions planned for this day.",
    noExams:"No upcoming exams.",
    days:"days left",
    today:"Today",
    tomorrow:"Tomorrow",
    start:"Start session",
    pause:"Pause",
    resume:"Resume",
    reset:"Reset",
    focusTime:"TIME TO FOCUS",
    breakTime:"TIME TO REST",
    started:"Focus session started",
    completedSession:"Session completed! Take a little break.",
    rainOn:"Pause rain",
    rainOff:"Play rain",
    suggestion:"YOUR SUGGESTED SESSION",
    reasonEasy:"A short session to review and strengthen what you know.",
    reasonMedium:"A balanced session for steady progress.",
    reasonHard:"A deeper session with a recovery break afterwards.",
    deep:"Deep focus",
    exit:"Exit deep focus",
    smart:"Start deep focus",
    saved:"Saved successfully ✿",
    emptySubject:"No subject",
    confirmDeleteSubject:"Delete this subject? Its tasks and sessions will remain but become unassigned.",
    reminderExamToday:"Reminder: Your exam \"{name}\" is today!",
    reminderExamTomorrow:"Reminder: Your exam \"{name}\" is tomorrow!",
    reminderExamSoon:"Reminder: Your exam \"{name}\" is in {days} days.",
    reminderTaskDueToday:"Reminder: Task \"{title}\" is due today.",
    reminderTaskDueTomorrow:"Reminder: Task \"{title}\" is due tomorrow.",
    reminderPendingTask:"Reminder: You have a pending task \"{title}\".",
    flower0:"Your first little step is waiting.",
    flower1:"Your flower is beginning to wake up!",
    flower2:"You're growing beautifully. Keep going!",
    flower3:"Look how far you've bloomed!",
    bud:"A little bud",
    opening:"Beginning to bloom",
    growing:"Growing beautifully",
    full:"In full bloom",
    quote:"Be patient with yourself. Nothing blooms all year."
  },
  ar: {
    overview:"نظرة عامة",
    tasks:"مهامي",
    subjects:"موادي",
    planner:"مخطط الدراسة",
    focus:"استوديو التركيز",
    pomodoro:"بومودورو",
    welcome:"عالمك الدراسي الصغير",
    subtitle:"تقدمي على راحتك، كل خطوة صغيرة مهمة.",
    tasksSubtitle:"خطوات صغيرة تصنع أحلاماً كبيرة.",
    subjectsSubtitle:"أعطي كل مادة مساحة لتنمو.",
    plannerSubtitle:"أسبوعك منظم بجمال وهدوء.",
    focusSubtitle:"ابحثي عن هدوئك وتركيزك.",
    pomodoroSubtitle:"ركّزي قليلاً، واستريحي دون ذنب.",
    date:"مساحتك الصغيرة للنمو",
    gardenEyebrow:"حديقتك الشخصية",
    bloomTitle:"تزهيرك",
    bloomDesc:"كل جهد يجعلك تتفتحين.",
    journeyEyebrow:"رحلة التفتح",
    completedFooterPrefix:"✿",
    completedFooterSuffix:"من المهام مكتملة",
    keepGrowing:"♡ واصلي النمو",
    reminderEyebrow:"تذكير لطيف",
    quoteSubtext:"رحلتك ملكك، اجعليها جميلة.",
    nextStepEyebrow:"خطوتك الصغيرة القادمة",
    suggestionHeading:"اقتراح اليوم اللطيف",
    exploreTasks:"استكشاف مهامي ↗",
    viewAll:"عرض الكل ↗",
    subjectsLabel:"موادي",
    subjectsSub:"معرفة تنمو",
    pending:"المهام المتبقية",
    pendingSub:"خطوات صغيرة أمامك",
    exams:"الامتحانات القادمة",
    examsSub:"كوني مستعدة",
    hours:"ساعات الدراسة",
    hoursSub:"مخططة هذا الأسبوع",
    dontForget:"لا تنسي",
    upcomingExamsHeading:"الامتحانات القادمة",
    littleWins:"إنجازات صغيرة",
    subjectGrowthHeading:"نمو المواد",
    subjectsNote:"قليل من الوقت لكل مادة يصنع فرقاً كبيراً.",
    plannerNote:"خططي بهدوء، وادُرسي بجمال.",
    weeklyRhythm:"إيقاعك الأسبوعي",
    studySchedule:"جدول الدراسة",
    markDates:"حددي مواعيدك",
    examCountdown:"العد التنازلي للامتحانات",
    quietCorner:"ركنك الهادئ",
    focusStudio:"استوديو التركيز",
    focusStudioSub:"جدي إيقاعك، ودعي العالم يهدأ.",
    smartSuggestion:"اقتراح ذكي للدراسة",
    findFocus:"لنجد تركيزك.",
    chooseSubject:"اختاري المادة",
    difficultyLabel:"ما مدى صعوبتها؟",
    focusEnergy:"طاقة التركيز",
    oneThing:"شيء واحد في كل مرة.",
    mentalRhythm:"إيقاعك الذهني",
    pulseHeading:"نبض التركيز والتعافي",
    live:"مباشر",
    pulseStart:"البداية",
    pulseFocus:"تركيز",
    pulsePeak:"الذروة",
    pulseRecovery:"تعافي",
    pulseNote:"دليل بصري لطيف لدورات التركيز والراحة.",
    ambientSounds:"أصوات محيطة",
    rainTitle:"مطر على النافذة",
    rainDesc:"صوت مطر طبيعي بدون موسيقى، مجرد قليل من السكينة.",
    volume:"الصوت",
    pomoEyebrow:"قليل من التنظيم، كثير من التقدم",
    pomoHeading:"غرفة بومودورو",
    pomoSub:"ركّزي لفترة، واستريحي دون ذنب.",
    pomo25:"تركيز · 25 دقيقة",
    pomo50:"تركيز عميق · 50 دقيقة",
    pomo5:"استراحة قصيرة · 5 دقائق",
    pomoStatusDefault:"إنجازك الصغير القادم يبدأ الآن.",
    pomoCounterLabel:"✿ الجلسات المكتملة:",
    footer:"صُنع بحب ♡ · تفتحي على راحتك.",
    modalKicker:"خطوة صغيرة جديدة",
    modalTitleAdd:"أضيفي شيئاً جميلاً",
    editTaskTitle:"تعديل مهمة",
    editSubjectTitle:"تعديل مادة",
    subjectGoalFallback:"تقدم صغير كل يوم.",
    progressLabel:"التقدم",
    completed:"مكتملة",
    task:"المهمة",
    subject:"المادة",
    goal:"هدفك",
    due:"آخر أجل",
    priority:"الأولوية",
    high:"عالية",
    medium:"متوسطة",
    low:"منخفضة",
    easy:"سهلة",
    hard:"صعبة",
    title:"العنوان",
    name:"الاسم",
    color:"اللون",
    notes:"ملاحظات",
    exam:"اسم الامتحان",
    dateLabel:"التاريخ",
    time:"الوقت",
    duration:"المدة بالدقائق",
    session:"عنوان الحصة",
    save:"حفظ",
    cancel:"إلغاء",
    addTask:"إضافة مهمة",
    addSubject:"إضافة مادة",
    addSession:"برمجة حصة",
    addExam:"إضافة امتحان",
    edit:"تعديل",
    delete:"حذف",
    all:"كل المهام",
    done:"مكتملة",
    pendingFilter:"غير مكتملة",
    highFilter:"أولوية عالية",
    search:"ابحثي عن المهام...",
    noTasks:"قائمتك تنتظر أول خطوة صغيرة.",
    noSubjects:"حديقة تعلمك تنتظرك.",
    noSessions:"لا توجد حصص مراجعة لهذا اليوم.",
    noExams:"لا توجد امتحانات قادمة.",
    days:"أيام متبقية",
    today:"اليوم",
    tomorrow:"غداً",
    start:"ابدئي الجلسة",
    pause:"إيقاف مؤقت",
    resume:"استئناف",
    reset:"إعادة",
    focusTime:"وقت التركيز",
    breakTime:"وقت الراحة",
    started:"بدأت جلسة التركيز",
    completedSession:"أحسنت! انتهت الجلسة، خذي استراحة.",
    rainOn:"إيقاف المطر",
    rainOff:"تشغيل المطر",
    suggestion:"مدة المراجعة المقترحة",
    reasonEasy:"جلسة قصيرة للمراجعة وتثبيت ما تعرفينه.",
    reasonMedium:"جلسة متوازنة لتقدم ثابت.",
    reasonHard:"جلسة أعمق تتبعها استراحة للتعافي.",
    deep:"التركيز العميق",
    exit:"الخروج من التركيز",
    smart:"ابدئي التركيز",
    saved:"تم الحفظ بنجاح ✿",
    emptySubject:"بدون مادة",
    confirmDeleteSubject:"هل تريدين حذف هذه المادة؟ ستبقى مهامها وحصصها لكن بدون مادة.",
    reminderExamToday:"تذكير: امتحان «{name}» اليوم!",
    reminderExamTomorrow:"تذكير: امتحان «{name}» غداً!",
    reminderExamSoon:"تذكير: امتحان «{name}» بعد {days} أيام.",
    reminderTaskDueToday:"تذكير: واجب/مهمة «{title}» موعدها اليوم.",
    reminderTaskDueTomorrow:"تذكير: واجب/مهمة «{title}» موعدها غداً.",
    reminderPendingTask:"تذكير: لديك مهمة/واجب غير مكتمل «{title}».",
    flower0:"خطوتك الأولى تنتظرك.",
    flower1:"زهرتك بدأت تستيقظ!",
    flower2:"أنت تنمين بشكل جميل، واصلي!",
    flower3:"انظري كم قطعت من الطريق!",
    bud:"برعم صغير",
    opening:"بدأت تتفتح",
    growing:"تنمو بجمال",
    full:"متفتحة بالكامل",
    quote:"كوني صبورة مع نفسك، فليس كل شيء يزهر طوال السنة."
  }
};

const t = k => translations[lang][k] || translations.en[k] || k;
const makeId = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);

function save(){
  localStorage.setItem("sp-data",JSON.stringify(db));
}

function esc(value){
  return String(value ?? "").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function dateString(d){
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`;
}

function formatDate(d){
  return new Date(d+"T00:00:00").toLocaleDateString(
    lang==="ar"?"ar-DZ":"en-US",
    {day:"numeric",month:"short"}
  );
}

let toastTimer=null;
function showToast(message){
  const el=$("#toast");
  el.textContent=message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove("show"),3400);
}

/* =================================
   SILENT REMINDERS (NO MUSIC)
================================= */

function getReminders(){
  const reminders=[];

  const upcomingExams=db.exams
    .map(e=>({
      ...e,
      diff:Math.ceil((new Date(e.date+"T00:00:00")-today)/86400000)
    }))
    .filter(e=>e.diff>=0)
    .sort((a,b)=>a.diff-b.diff);

  if(upcomingExams.length){
    const nearest=upcomingExams[0];
    if(nearest.diff===0){
      reminders.push(t("reminderExamToday").replace("{name}",nearest.name));
    }else if(nearest.diff===1){
      reminders.push(t("reminderExamTomorrow").replace("{name}",nearest.name));
    }else if(nearest.diff<=3){
      reminders.push(
        t("reminderExamSoon")
          .replace("{name}",nearest.name)
          .replace("{days}",nearest.diff)
      );
    }
  }

  const pendingTasks=db.tasks.filter(x=>!x.done);
  if(pendingTasks.length){
    const dueSoon=pendingTasks
      .filter(x=>x.due)
      .map(x=>({
        ...x,
        diff:Math.ceil((new Date(x.due+"T00:00:00")-today)/86400000)
      }))
      .sort((a,b)=>a.diff-b.diff);

    if(dueSoon.length && dueSoon[0].diff===0){
      reminders.push(t("reminderTaskDueToday").replace("{title}",dueSoon[0].title));
    }else if(dueSoon.length && dueSoon[0].diff===1){
      reminders.push(t("reminderTaskDueTomorrow").replace("{title}",dueSoon[0].title));
    }else{
      reminders.push(t("reminderPendingTask").replace("{title}",pendingTasks[0].title));
    }
  }

  return reminders;
}

function triggerSilentReminders(){
  const list=getReminders();
  if(!list.length)return;
  showToast(list[0]);
  if(list.length>1){
    setTimeout(()=>showToast(list[1]),3800);
  }
}

/* =================================
   NAVIGATION
================================= */

function go(page){
  currentPage=page;

  $$(".page").forEach(p=>{
    p.classList.toggle("active",p.id==="page-"+page);
  });

  $$(".nav-link").forEach(b=>{
    b.classList.toggle("active",b.dataset.page===page);
  });

  const names={
    overview:[t("welcome"),t("subtitle")],
    tasks:[t("tasks"),t("tasksSubtitle")],
    subjects:[t("subjects"),t("subjectsSubtitle")],
    planner:[t("planner"),t("plannerSubtitle")],
    focus:[t("focus"),t("focusSubtitle")],
    pomodoro:[t("pomodoro"),t("pomodoroSubtitle")]
  };

  $("#pageTitle").textContent=names[page][0];
  $("#pageSubtitle").textContent=names[page][1];

  renderAll();
  window.scrollTo({top:0,behavior:"smooth"});
}

$$("[data-page]").forEach(b=>{
  b.addEventListener("click",()=>{
    go(b.dataset.page);
    hideNavbar();
  });
});

/* Navbar appears when pointer approaches top */

function hideNavbar(){
  if(!document.body.classList.contains("deep-focus")){
    document.body.classList.add("nav-hidden");
  }
}

$("#topEdge").addEventListener("mouseenter",()=>{
  document.body.classList.remove("nav-hidden");
});

$("#topbar").addEventListener("mouseleave",hideNavbar);

window.addEventListener("scroll",()=>{
  if(window.scrollY>100)hideNavbar();
});

let hideTimer;
document.addEventListener("mousemove",e=>{
  if(e.clientY<12){
    document.body.classList.remove("nav-hidden");
    clearTimeout(hideTimer);
    hideTimer=setTimeout(hideNavbar,4000);
  }
});

$("#languageBtn").onclick=()=>{
  lang=lang==="en"?"ar":"en";
  localStorage.setItem("sp-language",lang);
  applyLanguage();
};

/* =================================
   LANGUAGE
================================= */

function applyLanguage(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.body.classList.toggle("rtl",lang==="ar");
  $("#languageBtn").textContent=lang==="en"?"ع":"EN";

  $$(".nav-link").forEach(b=>{
    b.textContent=t(b.dataset.page);
  });

  $("#dateText").textContent=new Date().toLocaleDateString(
    lang==="ar"?"ar-DZ":"en-US",
    {weekday:"long",day:"numeric",month:"long"}
  );

  $("#pageTitle").textContent=({
    overview:t("welcome"),
    tasks:t("tasks"),
    subjects:t("subjects"),
    planner:t("planner"),
    focus:t("focus"),
    pomodoro:t("pomodoro")
  })[currentPage];

  $("#pageSubtitle").textContent=({
    overview:t("subtitle"),
    tasks:t("tasksSubtitle"),
    subjects:t("subjectsSubtitle"),
    planner:t("plannerSubtitle"),
    focus:t("focusSubtitle"),
    pomodoro:t("pomodoroSubtitle")
  })[currentPage];

  $("#gardenEyebrow").textContent=t("gardenEyebrow");
  $("#bloomTitle").textContent=t("bloomTitle");
  $("#bloomDesc").textContent=t("bloomDesc");
  $("#journeyEyebrow").textContent=t("journeyEyebrow");
  $("#keepGrowingText").textContent=t("keepGrowing");

  $("#reminderEyebrow").textContent=t("reminderEyebrow");
  $("#quoteHeading").textContent=t("quote");
  $("#quoteSubtext").textContent=t("quoteSubtext");

  $("#nextStepEyebrow").textContent=t("nextStepEyebrow");
  $("#suggestionHeading").textContent=t("suggestionHeading");
  $("#exploreTasksBtn").textContent=t("exploreTasks");

  $("#statSubjectsLabel").textContent=t("subjectsLabel");
  $("#statSubjectsSub").textContent=t("subjectsSub");
  $("#statPendingLabel").textContent=t("pending");
  $("#statPendingSub").textContent=t("pendingSub");
  $("#statExamsLabel").textContent=t("exams");
  $("#statExamsSub").textContent=t("examsSub");
  $("#statHoursLabel").textContent=t("hours");
  $("#statHoursSub").textContent=t("hoursSub");

  $("#dontForgetEyebrow").textContent=t("dontForget");
  $("#upcomingExamsHeading").textContent=t("upcomingExamsHeading");
  $("#littleWinsEyebrow").textContent=t("littleWins");
  $("#subjectGrowthHeading").textContent=t("subjectGrowthHeading");
  $$(".view-all-btn").forEach(b=>{b.textContent=t("viewAll");});

  $("#taskSearch").placeholder=t("search");
  $("#addTaskBtn").textContent="＋ "+t("addTask");
  const filterBtns=$$(".filter-btn");
  if(filterBtns[0])filterBtns[0].textContent=t("all");
  if(filterBtns[1])filterBtns[1].textContent=t("pendingFilter");
  if(filterBtns[2])filterBtns[2].textContent=t("done");
  if(filterBtns[3])filterBtns[3].textContent=t("highFilter");

  $("#subjectsNote").textContent=t("subjectsNote");
  $("#addSubjectBtn").textContent="＋ "+t("addSubject");

  $("#plannerNote").textContent=t("plannerNote");
  $("#addSessionBtn").textContent="＋ "+t("addSession");
  $("#weeklyRhythmEyebrow").textContent=t("weeklyRhythm");
  $("#studyScheduleHeading").textContent=t("studySchedule");
  $("#markDatesEyebrow").textContent=t("markDates");
  $("#examCountdownHeading").textContent=t("examCountdown");
  $("#addExamBtn").textContent="＋ "+t("addExam");

  $("#quietCornerEyebrow").textContent=t("quietCorner");
  $("#focusStudioHeading").innerHTML=t("focusStudio")+" <span>☁</span>";
  $("#focusStudioSub").textContent=t("focusStudioSub");
  $("#smartSuggestionEyebrow").textContent=t("smartSuggestion");
  $("#findFocusHeading").textContent=t("findFocus");
  $("#chooseSubjectLabel").textContent=t("chooseSubject");
  $("#difficultyLabel").textContent=t("difficultyLabel");
  const diffBtns=$$("[data-difficulty]");
  if(diffBtns[0])diffBtns[0].textContent=t("easy");
  if(diffBtns[1])diffBtns[1].textContent=t("medium");
  if(diffBtns[2])diffBtns[2].textContent=t("hard");
  $("#suggestedSessionLabel").textContent="✧ "+t("suggestion");
  $("#startSmartFocus").textContent=t("smart")+" ↗";
  $("#focusEnergyLabel").textContent=t("focusEnergy");
  $("#oneThingText").textContent=t("oneThing");
  $("#mentalRhythmEyebrow").textContent=t("mentalRhythm");
  $("#pulseHeading").textContent=t("pulseHeading");
  $("#liveLabel").innerHTML="<i></i> "+t("live");
  $("#pulseStart").textContent=t("pulseStart");
  $("#pulseFocus1").textContent=t("pulseFocus");
  $("#pulsePeak").textContent=t("pulsePeak");
  $("#pulseRecovery").textContent=t("pulseRecovery");
  $("#pulseFocus2").textContent=t("pulseFocus");
  $("#pulseNote").textContent=t("pulseNote");
  $("#ambientSoundsEyebrow").textContent=t("ambientSounds");
  $("#rainTitle").textContent=t("rainTitle");
  $("#rainDesc").textContent=t("rainDesc");
  $("#rainBtn").textContent=rainPlaying?t("rainOn"):t("rainOff");
  $("#volumeLabel").textContent=t("volume");
  $("#exitFocus").textContent=t("exit");

  $("#pomoEyebrow").textContent=t("pomoEyebrow");
  $("#pomoHeading").innerHTML=t("pomoHeading")+" <span>♡</span>";
  $("#pomoSub").textContent=t("pomoSub");
  const pomoTabs=$$("[data-pomo]");
  if(pomoTabs[0])pomoTabs[0].textContent=t("pomo25");
  if(pomoTabs[1])pomoTabs[1].textContent=t("pomo50");
  if(pomoTabs[2])pomoTabs[2].textContent=t("pomo5");
  const activeMinutes=Number($(".pomo-tabs button.active")?.dataset.pomo||25);
  $("#pomoMode").textContent=activeMinutes===5?t("breakTime"):t("focusTime");
  if(!pomoRunning){
    $("#pomoStart").textContent=pomoRemaining<pomoDuration?t("resume"):t("start");
  }else{
    $("#pomoStart").textContent=t("pause");
  }
  $("#pomoReset").textContent=t("reset");
  $("#pomoCounterLabel").textContent=t("pomoCounterLabel");

  $("#siteFooter").textContent=t("footer");
  $("#modalKicker").textContent=t("modalKicker");
  $("#cancelModal").textContent=t("cancel");
  $("#saveModalBtn").textContent=t("save");

  smartSuggestion();
  renderAll();
}

/* =================================
   FLOWER AND PROGRESS
================================= */

function getProgress(){
  if(!db.tasks.length)return 0;
  return Math.round(db.tasks.filter(x=>x.done).length/db.tasks.length*100);
}

let previousLevel=0;

function updateFlower(){
  const progress=getProgress();
  const level=progress===0?0:progress<=30?1:progress<=60?2:3;
  const openRatio=progress/100;
  const glowRatio=Math.min(1,0.15+openRatio*0.85);

  const stage=$("#flowerStage");
  stage.dataset.level=level;
  stage.style.setProperty("--open",openRatio.toFixed(3));
  stage.style.setProperty("--glow",glowRatio.toFixed(3));

  $("#progressPercent").textContent=progress+"%";
  $("#progressBar").style.width=progress+"%";

  const names=["bud","opening","growing","full"];
  const messages=["flower0","flower1","flower2","flower3"];

  $("#bloomStage").textContent=t(names[level]);
  $("#bloomMessage").textContent=t(messages[level]);

  const doneCount=db.tasks.filter(x=>x.done).length;
  const totalCount=db.tasks.length;
  $("#completedFooterText").innerHTML=
    `${t("completedFooterPrefix")} <b id="completedCount">${doneCount} / ${totalCount}</b> ${t("completedFooterSuffix")}`;

  if(level>previousLevel){
    playBloomSound();
  }

  previousLevel=level;
}

/* =================================
   SOUND EFFECTS
================================= */

let audioContext=null;

function getAudio(){
  if(!audioContext){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(Audio)audioContext=new Audio();
  }
  if(audioContext?.state==="suspended")audioContext.resume();
  return audioContext;
}

function playBloomSound(){
  const ctx=getAudio();
  if(!ctx)return;

  [523.25,659.25,783.99,1046.5].forEach((freq,i)=>{
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    osc.type="sine";
    osc.frequency.value=freq;
    gain.gain.setValueAtTime(.0001,ctx.currentTime+i*.13);
    gain.gain.exponentialRampToValueAtTime(.09,ctx.currentTime+i*.13+.05);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+i*.13+.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime+i*.13);
    osc.stop(ctx.currentTime+i*.13+.6);
  });
}

function playAlarm(){
  const ctx=getAudio();
  if(!ctx)return;
  const notes=[523.25,659.25,783.99,659.25];
  notes.forEach((f,i)=>{
    const start=ctx.currentTime+i*.28;
    const o=ctx.createOscillator();
    const g=ctx.createGain();
    o.type="sine";
    o.frequency.setValueAtTime(f,start);
    g.gain.setValueAtTime(.0001,start);
    g.gain.exponentialRampToValueAtTime(.11,start+.04);
    g.gain.exponentialRampToValueAtTime(.0001,start+.26);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(start);
    o.stop(start+.27);
  });
}

/* =================================
   OVERVIEW
================================= */

function renderOverview(){
  updateFlower();

  const pending=db.tasks.filter(x=>!x.done);
  const exams=db.exams.filter(x=>new Date(x.date+"T00:00:00")>=today);
  const hours=db.sessions.reduce((sum,x)=>{
    const d=new Date(x.date+"T00:00:00");
    const weekStart=new Date(today);
    weekStart.setDate(today.getDate()-today.getDay());
    return d>=weekStart?sum+Number(x.duration||0)/60:sum;
  },0);

  $("#subjectCount").textContent=db.subjects.length;
  $("#pendingCount").textContent=pending.length;
  $("#examCount").textContent=exams.length;
  $("#studyHours").textContent=hours.toFixed(1);

  const sorted=pending.sort((a,b)=>{
    const p={high:0,medium:1,low:2};
    return p[a.priority]-p[b.priority] ||
      (a.due||"9999").localeCompare(b.due||"9999");
  });

  const next=sorted[0];
  const coach=$("#coachSuggestion");

  if(next){
    const subject=db.subjects.find(s=>s.id===next.subject);
    coach.innerHTML=`
      <span class="suggestion-icon">☼</span>
      <div><b>${esc(next.title)}</b>
      <small>${esc(subject?.name||t("emptySubject"))}</small></div>`;
  }else{
    coach.innerHTML=`
      <span class="suggestion-icon">✿</span>
      <div><b>${t("noTasks")}</b><small>${t("subtitle")}</small></div>`;
  }

  const upcoming=exams.sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
  $("#overviewExams").innerHTML=upcoming.length?
    upcoming.map(examHTML).join(""):`<div class="empty-state">✿<br>${t("noExams")}</div>`;

  $("#subjectGrowth").innerHTML=db.subjects.length?
    db.subjects.slice(0,5).map(s=>{
      const tasks=db.tasks.filter(x=>x.subject===s.id);
      const pct=tasks.length?Math.round(tasks.filter(x=>x.done).length/tasks.length*100):0;
      return `<div class="growth-item">
        <div class="growth-item-head">
        <i class="subject-dot" style="background:${s.color}"></i>
        ${esc(s.name)}<small>${pct}%</small>
        </div>
        <div class="mini-track"><span style="width:${pct}%;background:${s.color}"></span></div>
      </div>`;
    }).join(""):`<div class="empty-state">❀<br>${t("noSubjects")}</div>`;
}

function examHTML(e){
  const diff=Math.ceil((new Date(e.date+"T00:00:00")-today)/86400000);
  const sub=db.subjects.find(s=>s.id===e.subject);
  return `<div class="exam-row">
    <div class="exam-date"><b>${new Date(e.date+"T00:00:00").getDate()}</b>
    <small>${formatDate(e.date).split(" ")[1]||""}</small></div>
    <div class="exam-info"><b>${esc(e.name)}</b>
    <small>${esc(sub?.name||t("emptySubject"))} ${e.time||""}</small></div>
    <div class="exam-countdown">${diff===0?t("today"):diff===1?t("tomorrow"):diff+" "+t("days")}</div>
    <button class="exam-delete" data-delete-exam="${e.id}">×</button>
  </div>`;
}

/* =================================
   TASKS
================================= */

function renderTasks(){
  const q=$("#taskSearch").value.toLowerCase();

  const list=db.tasks.filter(x=>{
    const match=x.title.toLowerCase().includes(q);
    const filter=currentFilter==="all"||
      (currentFilter==="done"&&x.done)||
      (currentFilter==="pending"&&!x.done)||
      (currentFilter==="high"&&x.priority==="high");
    return match&&filter;
  });

  $("#taskList").innerHTML=list.length?list.map(x=>{
    const sub=db.subjects.find(s=>s.id===x.subject);
    return `<div class="task-row ${x.done?"done":""}">
      <input type="checkbox" class="task-check" data-toggle="${x.id}" ${x.done?"checked":""}>
      <div class="task-main">
        <b>${esc(x.title)}</b>
        <small>${esc(sub?.name||t("emptySubject"))} ${x.due?"· "+formatDate(x.due):""}</small>
      </div>
      <span class="priority ${x.priority}">${t(x.priority)}</span>
      <div class="row-actions">
        <button data-edit-task="${x.id}">✎</button>
        <button data-delete-task="${x.id}">×</button>
      </div>
    </div>`;
  }).join(""):`<div class="panel empty-state">✿<br>${t("noTasks")}</div>`;
}

$("#taskSearch").addEventListener("input",renderTasks);

$$(".filter-btn").forEach(b=>{
  b.onclick=()=>{
    currentFilter=b.dataset.filter;
    $$(".filter-btn").forEach(x=>x.classList.toggle("active",x===b));
    renderTasks();
  };
});

/* =================================
   SUBJECTS
================================= */

function renderSubjects(){
  $("#subjectGrid").innerHTML=db.subjects.length?
    db.subjects.map(s=>{
      const tasks=db.tasks.filter(x=>x.subject===s.id);
      const done=tasks.filter(x=>x.done).length;
      const pct=tasks.length?Math.round(done/tasks.length*100):0;
      return `<article class="subject-card" style="--tint:${s.color}22;--bar:${s.color}">
        <div class="subject-card-top">
          <span class="subject-symbol">✿</span>
          <div class="subject-actions">
            <button data-edit-subject="${s.id}">✎</button>
            <button data-delete-subject="${s.id}">×</button>
          </div>
        </div>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.goal||t("subjectGoalFallback"))}</p>
        <div class="subject-progress-head"><span>${t("completed")}</span><b>${done}/${tasks.length}</b></div>
        <div class="subject-progress"><span style="width:${pct}%"></span></div>
        <div class="subject-meta"><span>${t("progressLabel")}</span><b>${pct}%</b></div>
      </article>`;
    }).join(""):`<div class="panel empty-state">❀<br>${t("noSubjects")}</div>`;
}

/* =================================
   PLANNER
================================= */

function weekDates(){
  const start=new Date(today);
  start.setDate(today.getDate()-today.getDay());
  return Array.from({length:7},(_,i)=>{
    const d=new Date(start);
    d.setDate(start.getDate()+i);
    return d;
  });
}

function renderPlanner(){
  const days=weekDates();
  const labels=lang==="ar"?
    ["أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"]:
    ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  $("#weekLabel").textContent=
    formatDate(dateString(days[0]))+" — "+formatDate(dateString(days[6]));

  $("#weekDays").innerHTML=days.map((d,i)=>{
    const key=dateString(d);
    const has=db.sessions.some(s=>s.date===key);
    return `<button class="day-btn ${selectedDay===i?"selected":""} ${has?"has-session":""}" data-day="${i}">
      <small>${labels[i]}</small><b>${d.getDate()}</b>
    </button>`;
  }).join("");

  const key=dateString(days[selectedDay]);
  const sessions=db.sessions.filter(s=>s.date===key).sort((a,b)=>a.time.localeCompare(b.time));

  $("#daySessions").innerHTML=sessions.length?sessions.map(s=>{
    const sub=db.subjects.find(x=>x.id===s.subject);
    return `<div class="session-row">
      <span class="session-time">${s.time}</span>
      <i class="session-color"></i>
      <div class="session-info"><b>${esc(s.title)}</b>
      <small>${esc(sub?.name||t("emptySubject"))}</small></div>
      <span class="session-duration">${s.duration} min</span>
      <button class="session-delete" data-delete-session="${s.id}">×</button>
    </div>`;
  }).join(""):`<div class="empty-state">☼<br>${t("noSessions")}</div>`;

  const exams=db.exams.filter(e=>new Date(e.date+"T00:00:00")>=today)
    .sort((a,b)=>a.date.localeCompare(b.date));

  $("#examList").innerHTML=exams.length?exams.map(examHTML).join(""):`<div class="empty-state">✿<br>${t("noExams")}</div>`;
}

$("#weekDays").addEventListener("click",e=>{
  const b=e.target.closest("[data-day]");
  if(!b)return;
  selectedDay=Number(b.dataset.day);
  renderPlanner();
});

/* =================================
   MODALS AND FORMS
================================= */

function subjectOptions(){
  return `<option value="">${t("emptySubject")}</option>`+
    db.subjects.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join("");
}

function field(name,label,type="text",value="",required=false){
  return `<div class="field">
    <label>${label}</label>
    <input name="${name}" type="${type}" value="${esc(value)}" ${required?"required":""}>
  </div>`;
}

function selectField(name,label,options,value=""){
  return `<div class="field">
    <label>${label}</label>
    <select name="${name}">
      ${options.map(o=>`<option value="${o.value}" ${o.value===value?"selected":""}>${o.label}</option>`).join("")}
    </select>
  </div>`;
}

function openModal(type,record=null){
  modalType=type;
  editId=record?.id||null;

  let title=t("modalTitleAdd"),fields="";

  if(type==="task"){
    title=record?t("editTaskTitle"):t("addTask");
    fields=`<div class="form-grid">
      ${field("title",t("task"),"text",record?.title||"",true)}
      ${selectField("subject",t("subject"),[
        {value:"",label:t("emptySubject")},
        ...db.subjects.map(s=>({value:s.id,label:esc(s.name)}))
      ],record?.subject||"")}
      ${field("due",t("due"),"date",record?.due||"")}
      ${selectField("priority",t("priority"),[
        {value:"high",label:t("high")},
        {value:"medium",label:t("medium")},
        {value:"low",label:t("low")}
      ],record?.priority||"medium")}
      <div class="field full">
        <label>${t("notes")}</label>
        <textarea name="notes">${esc(record?.notes||"")}</textarea>
      </div>
    </div>`;
  }

  if(type==="subject"){
    title=record?t("editSubjectTitle"):t("addSubject");
    fields=`<div class="form-grid">
      ${field("name",t("name"),"text",record?.name||"",true)}
      ${field("goal",t("goal"),"text",record?.goal||"")}
      <div class="field full">
        <label>${t("color")}</label>
        <input name="color" type="color" value="${record?.color||"#e9a9bf"}">
      </div>
    </div>`;
  }

  if(type==="session"){
    title=t("addSession");
    const d=weekDates()[selectedDay];
    fields=`<div class="form-grid">
      ${field("title",t("session"),"text","",true)}
      ${selectField("subject",t("subject"),[
        {value:"",label:t("emptySubject")},
        ...db.subjects.map(s=>({value:s.id,label:esc(s.name)}))
      ])}
      ${field("date",t("dateLabel"),"date",dateString(d),true)}
      ${field("time",t("time"),"time","09:00",true)}
      ${field("duration",t("duration"),"number","60",true)}
    </div>`;
  }

  if(type==="exam"){
    title=t("addExam");
    fields=`<div class="form-grid">
      ${field("name",t("exam"),"text","",true)}
      ${selectField("subject",t("subject"),[
        {value:"",label:t("emptySubject")},
        ...db.subjects.map(s=>({value:s.id,label:esc(s.name)}))
      ])}
      ${field("date",t("dateLabel"),"date",dateString(today),true)}
      ${field("time",t("time"),"time","09:00")}
    </div>`;
  }

  $("#modalTitle").textContent=title;
  $("#formFields").innerHTML=fields;
  $("#modalBackdrop").classList.add("show");
}

function closeModal(){
  $("#modalBackdrop").classList.remove("show");
  editId=null;
}

$("#modalClose").onclick=$("#cancelModal").onclick=closeModal;
$("#modalBackdrop").addEventListener("click",e=>{
  if(e.target.id==="modalBackdrop")closeModal();
});

$("#entryForm").onsubmit=e=>{
  e.preventDefault();
  const v=Object.fromEntries(new FormData(e.target).entries());

  if(modalType==="task"){
    const old=db.tasks.find(x=>x.id===editId);
    const item={...v,id:editId||makeId(),done:old?.done||false};
    if(editId)db.tasks=db.tasks.map(x=>x.id===editId?item:x);
    else db.tasks.push(item);
  }

  if(modalType==="subject"){
    const item={...v,id:editId||makeId()};
    if(editId)db.subjects=db.subjects.map(x=>x.id===editId?item:x);
    else db.subjects.push(item);
  }

  if(modalType==="session"){
    db.sessions.push({...v,id:makeId(),duration:Number(v.duration)});
  }

  if(modalType==="exam"){
    db.exams.push({...v,id:makeId()});
  }

  save();
  closeModal();
  renderAll();
  showToast(t("saved"));
};

/* Add buttons */

$("#addTaskBtn").onclick=()=>openModal("task");
$("#addSubjectBtn").onclick=()=>openModal("subject");
$("#addSessionBtn").onclick=()=>openModal("session");
$("#addExamBtn").onclick=()=>openModal("exam");

/* =================================
   LIST ACTIONS
================================= */

document.addEventListener("click",e=>{
  let b=e.target.closest("[data-toggle]");
  if(b){
    const item=db.tasks.find(x=>x.id===b.dataset.toggle);
    if(item)item.done=b.checked;
    save();renderAll();return;
  }

  b=e.target.closest("[data-edit-task]");
  if(b){openModal("task",db.tasks.find(x=>x.id===b.dataset.editTask));return;}

  b=e.target.closest("[data-delete-task]");
  if(b){
    db.tasks=db.tasks.filter(x=>x.id!==b.dataset.deleteTask);
    save();renderAll();return;
  }

  b=e.target.closest("[data-edit-subject]");
  if(b){openModal("subject",db.subjects.find(x=>x.id===b.dataset.editSubject));return;}

  b=e.target.closest("[data-delete-subject]");
  if(b){
    const id=b.dataset.deleteSubject;
    if(confirm(t("confirmDeleteSubject"))){
      db.subjects=db.subjects.filter(x=>x.id!==id);
      db.tasks.forEach(x=>{if(x.subject===id)x.subject="";});
      db.sessions.forEach(x=>{if(x.subject===id)x.subject="";});
      db.exams.forEach(x=>{if(x.subject===id)x.subject="";});
      save();renderAll();
    }
    return;
  }

  b=e.target.closest("[data-delete-session]");
  if(b){
    db.sessions=db.sessions.filter(x=>x.id!==b.dataset.deleteSession);
    save();renderAll();return;
  }

  b=e.target.closest("[data-delete-exam]");
  if(b){
    db.exams=db.exams.filter(x=>x.id!==b.dataset.deleteExam);
    save();renderAll();return;
  }
});

/* =================================
   SMART FOCUS
================================= */

function updateSubjectSelect(){
  $("#focusSubject").innerHTML=subjectOptions();
}

function smartSuggestion(){
  const difficulty=selectedDifficulty;
  const minutes={easy:25,medium:40,hard:50}[difficulty];

  $("#smartDuration").textContent=minutes+" min";
  $("#smartReason").textContent=
    difficulty==="easy"?t("reasonEasy"):
    difficulty==="medium"?t("reasonMedium"):
    t("reasonHard");

  return minutes;
}

$$("[data-difficulty]").forEach(b=>{
  b.onclick=()=>{
    selectedDifficulty=b.dataset.difficulty;
    $$("[data-difficulty]").forEach(x=>x.classList.toggle("selected",x===b));
    smartSuggestion();
  };
});

function startDeepFocus(){
  const minutes=smartSuggestion();
  const subject=$("#focusSubject").value;
  document.body.classList.add("deep-focus");
  $("#focusEnergy").textContent="100%";
  go("focus");
  document.body.classList.add("deep-focus");
  startFocusTimer(minutes*60);
  showToast(t("started"));
}

$("#startSmartFocus").onclick=startDeepFocus;
$("#exitFocus").onclick=()=>{
  stopFocusTimer();
  document.body.classList.remove("deep-focus");
};

/* Focus timer */

let focusInterval=null;
let focusRemaining=0;
let focusTotal=0;

function startFocusTimer(seconds){
  stopFocusTimer();
  focusTotal=seconds;
  focusRemaining=seconds;
  updateFocusEnergy();

  focusInterval=setInterval(()=>{
    focusRemaining--;
    updateFocusEnergy();

    if(focusRemaining<=0){
      stopFocusTimer();
      playAlarm();
      showToast(t("completedSession"));
    }
  },1000);
}

function updateFocusEnergy(){
  const pct=focusTotal?Math.max(0,Math.round(focusRemaining/focusTotal*100)):100;
  $("#focusEnergy").textContent=pct+"%";
}

function stopFocusTimer(){
  clearInterval(focusInterval);
  focusInterval=null;
}

/* =================================
   RAIN SOUND GENERATOR
   Slow, gentle filtered rain
================================= */

let rainContext=null;
let rainSource=null;
let rainGain=null;
let rainFilter=null;
let rainWarmFilter=null;
let rainSwellOsc=null;
let rainSwellGain=null;
let rainPlaying=false;

function makeRain(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;

  rainContext=new Audio();
  const length=rainContext.sampleRate*6;
  const buffer=rainContext.createBuffer(1,length,rainContext.sampleRate);
  const channel=buffer.getChannelData(0);

  let b0=0,b1=0,b2=0;
  for(let i=0;i<length;i++){
    const white=Math.random()*2-1;
    b0=.99765*b0+white*.099046;
    b1=.96300*b1+white*.2965164;
    b2=.57000*b2+white*1.0526913;
    const slowDrop=Math.random()<.0008?(Math.random()*2-1)*.35:0;
    channel[i]=(b0+b1+b2+white*.08)*.08+slowDrop;
  }

  rainSource=rainContext.createBufferSource();
  rainSource.buffer=buffer;
  rainSource.loop=true;

  rainFilter=rainContext.createBiquadFilter();
  rainFilter.type="lowpass";
  rainFilter.frequency.value=460;
  rainFilter.Q.value=.5;

  rainWarmFilter=rainContext.createBiquadFilter();
  rainWarmFilter.type="highpass";
  rainWarmFilter.frequency.value=95;

  rainGain=rainContext.createGain();
  rainGain.gain.value=Number($("#rainVolume").value)/100*.16;

  rainSwellOsc=rainContext.createOscillator();
  rainSwellOsc.type="sine";
  rainSwellOsc.frequency.value=0.09;

  rainSwellGain=rainContext.createGain();
  rainSwellGain.gain.value=Number($("#rainVolume").value)/100*.03;

  rainSwellOsc.connect(rainSwellGain);
  rainSwellGain.connect(rainGain.gain);

  rainSource.connect(rainWarmFilter);
  rainWarmFilter.connect(rainFilter);
  rainFilter.connect(rainGain);
  rainGain.connect(rainContext.destination);

  rainSource.start();
  rainSwellOsc.start();
}

$("#rainBtn").onclick=async()=>{
  if(!rainPlaying){
    if(!rainContext)makeRain();
    if(!rainContext)return;
    await rainContext.resume();
    rainPlaying=true;
    $("#rainBtn").textContent=t("rainOn");
  }else{
    rainSwellOsc?.stop();
    rainSource?.stop();
    rainContext?.close();
    rainContext=null;
    rainSwellOsc=null;
    rainPlaying=false;
    $("#rainBtn").textContent=t("rainOff");
  }
};

$("#rainVolume").oninput=()=>{
  const v=Number($("#rainVolume").value)/100;
  if(rainGain&&rainContext){
    rainGain.gain.setTargetAtTime(v*.16,rainContext.currentTime,.12);
  }
  if(rainSwellGain&&rainContext){
    rainSwellGain.gain.setTargetAtTime(v*.03,rainContext.currentTime,.12);
  }
};

/* =================================
   POMODORO TIMER
================================= */

let pomoDuration=25*60;
let pomoRemaining=pomoDuration;
let pomoInterval=null;
let pomoRunning=false;
let pomoCompleted=Number(localStorage.getItem("sp-pomo-count")||0);

const circumference=2*Math.PI*105;
$("#clockProgress").style.strokeDasharray=circumference;
$("#pomoCount").textContent=pomoCompleted;

function displayPomodoro(){
  const mins=Math.floor(pomoRemaining/60);
  const secs=pomoRemaining%60;

  $("#pomoTime").textContent=
    String(mins).padStart(2,"0")+":"+String(secs).padStart(2,"0");

  const pct=pomoDuration?pomoRemaining/pomoDuration:1;
  $("#clockProgress").style.strokeDashoffset=circumference*(1-pct);
}

function setPomodoro(minutes){
  clearInterval(pomoInterval);
  pomoRunning=false;
  pomoDuration=minutes*60;
  pomoRemaining=pomoDuration;

  $("#pomoStart").textContent=t("start");
  $("#pomoMode").textContent=minutes===5?t("breakTime"):t("focusTime");
  $("#pomoStatus").textContent=t("pomoStatusDefault");

  displayPomodoro();
}

$$("[data-pomo]").forEach(b=>{
  b.onclick=()=>{
    $$(".pomo-tabs button").forEach(x=>x.classList.toggle("active",x===b));
    setPomodoro(Number(b.dataset.pomo));
  };
});

$("#pomoStart").onclick=()=>{
  if(pomoRunning){
    clearInterval(pomoInterval);
    pomoRunning=false;
    $("#pomoStart").textContent=t("resume");
    return;
  }

  pomoRunning=true;
  $("#pomoStart").textContent=t("pause");

  pomoInterval=setInterval(()=>{
    pomoRemaining--;
    displayPomodoro();

    if(pomoRemaining<=0){
      clearInterval(pomoInterval);
      pomoRunning=false;
      playAlarm();

      if(pomoDuration!==5*60){
        pomoCompleted++;
        localStorage.setItem("sp-pomo-count",pomoCompleted);
        $("#pomoCount").textContent=pomoCompleted;
      }

      $("#pomoStart").textContent=t("start");
      $("#pomoStatus").textContent=t("completedSession");
      showToast(t("completedSession"));
    }
  },1000);
};

$("#pomoReset").onclick=()=>setPomodoro(pomoDuration/60);

/* =================================
   RENDER EVERYTHING
================================= */

function renderAll(){
  renderOverview();
  renderTasks();
  renderSubjects();
  renderPlanner();
  updateSubjectSelect();
}

function initialize(){
  const days=weekDates();
  $("#weekLabel").textContent=formatDate(dateString(days[0]))+" — "+formatDate(dateString(days[6]));

  applyLanguage();
  smartSuggestion();
  displayPomodoro();
  renderAll();
  triggerSilentReminders();

  setTimeout(hideNavbar,5000);
}

initialize();