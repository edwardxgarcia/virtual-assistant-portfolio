// Edit this list to add or change work samples. Put the sample file in /samples.
const PROJECTS = [
 {title:"Administrative Task Tracker",file:"samples/administrative-task-tracker.csv",
  desc:"A task list with priorities, due dates, status, and follow-up dates.",
  purpose:"Keep every task visible so nothing is missed or forgotten.",tools:"Excel or Google Sheets",
  workflow:"List each task, set a priority and due date, set a follow-up date, then update the status as work moves.",
  result:"One place to see what is due, what is waiting, and what is done."},
 {title:"Project Coordination Dashboard",file:"samples/project-coordination-dashboard.csv",
  desc:"Milestones with owners, dates, progress, and the next action.",purpose:"Show project progress and risks at a glance.",tools:"Excel or Google Sheets",
  workflow:"Break the project into milestones, assign owners, record progress each week, and note the next action.",
  result:"Clear status for the team and early warning when something is at risk."},
 {title:"Spreadsheet and Data Entry Sample",file:"samples/spreadsheet-data-entry-sample.csv",
  desc:"Structured order records with formulas for line totals.",purpose:"Show clean, consistent data entry that is easy to sort and filter.",tools:"Excel or Google Sheets",
  workflow:"Use one row per record, consistent formats, unique IDs, and formulas for calculated columns. Check totals before sharing.",
  result:"Accurate records that are ready for sorting, filtering, and reporting."},
 {title:"Standard Operating Procedure (SOP)",file:"samples/sop-new-request-intake.md",
  desc:"A step-by-step procedure for handling a new request.",purpose:"Make a repeatable process easy for anyone to follow.",tools:"Any text editor, Word, or Google Docs",
  workflow:"State the purpose and scope, write short numbered steps, add a priority guide, and list common problems.",
  result:"A consistent process and less guesswork for new team members."},
 {title:"Meeting Notes and Action Items",file:"samples/meeting-notes-and-action-items.md",
  desc:"A meeting summary with decisions, owners, and deadlines.",purpose:"Turn a conversation into clear next steps.",tools:"Any text editor, Word, or Google Docs",
  workflow:"Capture the summary and decisions, list actions with an owner and due date, and share the notes the same day.",
  result:"Everyone knows who is doing what, and by when."},
 {title:"Administrative Records Tracker",file:"samples/administrative-records-tracker.csv",
  desc:"A log of documents and requests with location and status.",purpose:"Make any document or request easy to find.",tools:"Excel or Google Sheets",
  workflow:"Log each item on arrival, record where it is stored, and update the status and date when it changes.",
  result:"Fast retrieval and a clear history of each record."}
];
const $ = s => document.querySelector(s);
async function getText(f){ if(window.__SAMPLES&&window.__SAMPLES[f]) return window.__SAMPLES[f]; const r=await fetch(f); if(!r.ok) throw 0; return r.text(); }
function parseCSV(t){return t.trim().split("\n").map(l=>l.split(","));}
function esc(s){return s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));}
function table(rows){
  const h=rows[0].map(c=>`<th scope="col">${esc(c)}</th>`).join("");
  const b=rows.slice(1).map(r=>"<tr>"+r.map(c=>/^\d+%$/.test(c)?`<td><span class="bar"><i style="width:${c}"></i></span>${c}</td>`:`<td>${esc(c)}</td>`).join("")+"</tr>").join("");
  return `<table><thead><tr>${h}</tr></thead><tbody>${b}</tbody></table>`;
}
const modal=$("#modal");
$("#projects").innerHTML=PROJECTS.map((p,i)=>`<article class="card"><p class="tag">Demonstration project</p><h3>${p.title}</h3><p>${p.desc}</p><button class="btn ghost" data-i="${i}">View sample</button></article>`).join("");
const sl=$("#sampleLinks");
if(sl) sl.innerHTML=PROJECTS.map((p,i)=>`<button type="button" data-i="${i}"><span>${p.title}</span><b>${p.file.endsWith(".csv")?"CSV":"DOC"}</b></button>`).join("");
async function openSample(e){
  const b=e.target.closest("button[data-i]"); if(!b) return;
  const p=PROJECTS[b.dataset.i];
  $("#mTitle").textContent=p.title;
  $("#mInfo").innerHTML=[["Purpose",p.purpose],["Tools",p.tools],["Approach",p.workflow],["Intended benefit",p.result]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("");
  $("#mDownload").href=p.file;
  const box=$("#mPreview"); box.textContent="Loading preview...";
  modal.showModal();
  try{const t=await getText(p.file); box.innerHTML=p.file.endsWith(".csv")?table(parseCSV(t)):`<pre>${esc(t)}</pre>`;}
  catch{box.textContent="The preview needs the site to be served online (for example on GitHub Pages). You can still download the file.";}
}
$("#projects").addEventListener("click",openSample);
if(sl) sl.addEventListener("click",openSample);
modal.querySelector(".close").onclick=()=>modal.close();
modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
const menu=document.querySelector(".menu"),nav=$("#nav");
menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);};
nav.addEventListener("click",e=>{if(e.target.tagName==="A"){nav.classList.remove("open");menu.setAttribute("aria-expanded",false);}});

// Apps I've built. Screenshots live in assets/projects/.
const APPS = [
 {name:"Yette's Lending App", status:"Live, in daily use", live:true,
  what:"A loan management web app for a small, family-run lending business, used daily on the owner's phone.",
  points:["Tracks borrowers, loans, payments, expenses, and cash and GCash on hand",
          "Works out installments, interest, and overdue charges, and the owner decides whether to charge each one",
          "Built from the owner's real business rules"],
  stack:["React","TypeScript","Supabase (PostgreSQL)","Cloudflare","Git & GitHub","PWA"],
  shots:[["lending-home.webp","Home: cash and GCash on hand, plus today's totals"],
         ["lending-loans.webp","Active loans with balance left and next due date"],
         ["lending-pay-grace.webp","Recording a late payment, with the overdue charge worked out"],
         ["lending-loan-detail.webp","Loan details: amount, interest, and what is left to pay"],
         ["lending-reports.webp","Reports for any period: payments, interest, loans, and expenses"],
         ["lending-borrowers.webp","Borrower list with each person's payday schedule"],
         ["lending-phone-home.webp","On a phone, it installs like an app (PWA)"],
         ["lending-phone-pay-grace.webp","Recording a payment on a phone"]],
  note:"Screenshots use made-up demo borrowers. No real customer data.",
  detail:[["The problem","The owner ran the lending business on paper and mental math. Working out installments, interest, and late charges was slow and easy to get wrong."],
   ["What it does",["Records borrowers, loans, and every payment, and keeps cash and GCash balances current",
     "Creates payment schedules automatically (1-month loan = 2 payments, 2-month loan = 4)",
     "Applies each payment in order: overdue charge, then interest, then principal. She decides whether to charge late fees",
     "Handles renewals and early or agreed full settlement",
     "Shows daily and monthly totals, plus reports for any date range",
     "Lets her fix or cancel an entry, with a history of every change",
     "Encrypted backup and restore, and a sign-in for approved people only"]],
   ["How I built it",["Gathered her business rules by working through real examples with her",
     "Left undecided rules adjustable in the app instead of guessing",
     "Tested every change on a practice database before it reached live records",
     "Deployed on Cloudflare with GitHub version control, and wrote her a simple printed guide",
     "Keep improving it based on her feedback"]]]},
 {name:"FROST", status:"In progress", live:false,
  what:"A JARVIS-inspired, voice-controlled AI assistant for Windows. It runs on my own PC with no subscription.",
  points:["Talk to it by voice or text, and it answers out loud",
          "Runs local AI models, including one that understands images",
          "Controls other apps, but asks before anything risky"],
  stack:["Electron","React","TypeScript","Python","Ollama (local AI)","faster-whisper","FFmpeg"],
  shots:[["frost-dashboard.webp","Command Center: assistant, AI status, system stats, and activity log (chat blurred for privacy)"],
         ["frost-immersive.webp","Immersive mode: an animated orb that reacts as FROST listens and speaks"],
         ["frost-permissions.webp","Permissions: FROST asks before deleting, sending, or buying"],
         ["frost-settings.webp","Appearance: modes, themes, colors, and effects"]],
  detail:[["The idea","I wanted a JARVIS-style assistant I can talk to on my own computer, private and free, with no cloud subscription."],
   ["What it does",["Voice in and out: speech-to-text (Whisper), text-to-speech, and a “Frost” wake word",
     "Local AI through Ollama (Qwen3 for chat, Qwen3-VL for images), sized for a 6 GB graphics card",
     "Chat accepts images, documents, files, and video",
     "Controls Windows apps: switching windows, typing, clicking, and reading text",
     "Several looks (Holographic, Minimal, Assistant, Command Center, Immersive) and a live system monitor"]],
   ["Safety first",["Permission modes from “Ask first” to “Full control (safe)”",
     "Always asks before Delete, Send, Buy, or Pay, before typing into a terminal, and before acting on text it just read",
     "Never types passwords, never bypasses Windows security prompts, and only deletes to the Recycle Bin",
     "Esc or the Stop button cancels any action"]],
   ["How I built it",["Built in phases, with a Windows installer for each version (0.5 to 0.7.x)",
     "Tested each release on my own PC before moving on",
     "Next: video editing and background removal (FFmpeg), coding help in a safe folder, and website tasks"]]]},
 {name:"LinkHub", status:"Completed", live:true,
  what:"A desktop app that turns 1,800+ saved links into a searchable library for job hunting and learning.",
  points:["Imports links saved in Messenger and removes duplicates",
          "Sorts them into jobs, AI resources, learning, and more",
          "Ranks job posts by how well they fit"],
  stack:["Electron","Node.js","JSON","Data cleanup"],
  shots:[["linkhub-dashboard.webp","Dashboard: 1,854 links, duplicates removed, best-fit jobs, and links by category"],
         ["linkhub-jobs.webp","Job Opportunities ranked by fit, with pay, type, and remote setup"],
         ["linkhub-all-links.webp","All Links: every unique link, searchable and filterable"],
         ["linkhub-import.webp","Import Center: load a Messenger chat and it finds and sorts every link"]],
  detail:[["The problem","I saved job posts, tutorials, and tools by sending them to myself on Messenger. Well over a thousand links, with no way to search or sort them."],
   ["What it does",["Imports a Messenger chat export and pulls out every link (1,854 in my first import)",
     "Removes duplicates and sorts links into collections: Jobs, AI & Development, Video Editing, Learning, Tools, Business & Freelancing",
     "Scores job posts by fit, shows pay, remote setup, and type, and exports to CSV",
     "Flags links for review, with favorites, archive, and trash",
     "Saves everything locally on my PC"]]]},
 {name:"CozySpace", status:"Live, in daily use", live:true,
  what:"A calm productivity app I use daily on my Windows PC and iPhone: tasks, focus timer, notes, and projects, synced automatically.",
  points:["My Day view with Top 3 priorities and a progress ribbon that fills as tasks get done",
          "Focus timer (stopwatch or Pomodoro) that tracks time per task",
          "Syncs both ways between PC and iPhone, and works offline"],
  stack:["Electron","React","TypeScript","SQLite","Supabase","PWA","GitHub Pages"],
  shots:[["cozyspace-myday.webp","My Day in the new Plum & Blush design: a date tile, a progress ribbon (one segment per task), Top 3, and the running timer"],
         ["cozyspace-phone-myday.webp","My Day on iPhone, with the running timer and quick-add"],
         ["cozyspace-phone-tasks.webp","Tasks on iPhone: added on either device, they appear on both within seconds"],
         ["cozyspace-phone-focus.webp","Focus timer on iPhone: start on one device, stop on the other"],
         ["cozyspace-phone-notes.webp","Brain Dump on iPhone: catch a thought, sort it later"],
         ["cozyspace-tasks.webp","Tasks: one list with today, upcoming, and overdue filters, plus a calendar view"],
         ["cozyspace-focus.webp","Focus: one task, one timer shaped like a little desk clock, time logged automatically"],
         ["cozyspace-notes.webp","Notes: capture thoughts fast, then turn them into tasks"],
         ["cozyspace-projects.webp","Projects: group related tasks and notes and track progress"]],
  detail:[["Why I built it","I wanted one calm place to plan my day and keep focus, on my PC and my phone."],
   ["What it does",["Tasks with priorities, due dates, checklists, and repeat rules, in list and calendar views",
     "Focus timer with stopwatch and Pomodoro modes, and time insights",
     "Detects when I step away and keeps that time “unsorted” until I decide what it was, and never pauses a running timer",
     "Brain-dump notes that turn into tasks, projects for related work, and an end-of-day review"]],
   ["The v0.6 redesign",["Redesigned it myself as a designer would: a deep plum frame (sidebar and title bar) around calm, light pages",
     "Clear color meaning: butter yellow for Top 3, mint for done, violet for the main actions",
     "A day ribbon that turns progress into something you can count, and a calmer layout with less clutter",
     "Light and dark (Midnight plum) themes, applied to the PC and iPhone apps from one set of design tokens"]],
   ["PC and iPhone in sync",["Automatic two-way sync through my own Supabase database, with each record locked to my login",
     "Both apps work offline and catch up when back online",
     "The iPhone version installs from Safari to the Home Screen and reuses the PC app's screens and logic"]],
   ["How I built it",["Built in phases with AI coding assistants, from v0.1 to v0.6",
     "87 automated tests, plus end-to-end checks of PC and phone syncing and every screen in light and dark",
     "Local-first and private: daily backups, restore, and a 30-day deleted bin"]]]},
 {name:"Claude Usage Monitor", status:"Completed", live:true,
  what:"A Windows app with a floating widget showing how much of my AI plan's usage is left, so I can plan my work.",
  points:["Live session and weekly usage, with reset times",
          "Estimates whether I'll run out before the reset",
          "24-hour chart and simple recommendations"],
  stack:["Windows desktop app","Data visualization","Local data storage"],
  shots:[["usage-overview.webp","Overview: usage left, reset times, 24-hour chart, and tips"],
         ["usage-history.webp","History: usage over time, 30-day totals, busiest hours, CSV export"],
         ["usage-insights.webp","Insights: tips from my real usage"],
         ["usage-claude-code.webp","Claude Code: reads token counts from its local logs on this PC"],
         ["usage-connection.webp","Connection: where the numbers come from. Everything stays on the PC"],
         ["usage-settings.webp","Settings: start with Windows, check interval, widget options, renewal reminders"]],
  detail:[["Why I built it","I use Claude heavily for building apps, so I wanted to see my remaining usage at a glance without opening the website."],
   ["What it does",["A small always-on-top widget showing usage left this session",
     "A dashboard with weekly usage, reset times, pace estimates, history charts, and insights",
     "Local history (exportable to CSV) and a reminder before my plan renews",
     "Designed to support other AI tools like ChatGPT and Gemini later"]]]},
 {name:"StorIQ", status:"Phase 1 complete", live:true,
  what:"A Windows app that shows where my storage goes across all my drives, and helps me clean up safely.",
  points:["Scans a whole drive and sorts every file by type: games, apps, videos, documents and more",
          "Shows the biggest folders and the top 100 biggest files",
          "Marks every big file Safe, Caution or Protected before anything can be deleted"],
  stack:["Tauri","Rust","React","TypeScript","Recharts"],
  shots:[["storiq-overview.webp","Overview: every drive's size, used and free space, and SSD or HDD type"],
         ["storiq-drive-report.webp","Drive report: breakdown by type and the largest folders"],
         ["storiq-largest-files.webp","Largest files with a safety rating for each (file names blurred for privacy)"],
         ["storiq-safety-menu.webp","Right-click menu in light theme: Cut and Delete are turned off for protected files"]],
  detail:[["Why I built it","My drives kept filling up with games and apps, and I wanted to see what was taking the space without risking deleting something important."],
   ["What it does",["Lists all drives with capacity, used and free space, and SSD or HDD type",
     "Scans a drive read-only, with live progress and a cancel button",
     "Sorts files into 12 categories. Folder rules (like a Steam library) come before file extensions",
     "Rates each large file Safe, Caution or Protected, with the reason. It detects game launchers, installed programs, Windows files, game saves, OneDrive files and files in use",
     "Deletes only to the Recycle Bin, after a confirmation. Protected files can't be selected, and every file is checked again before deleting",
     "Right-click to open, show in folder, cut, copy, copy path or see properties, like in File Explorer",
     "Dark and light modes with four color themes, and everything stays on the PC"]]]}
];

(function(){
  const list=document.getElementById("appList"), dlg=document.getElementById("appModal");
  if(!list) return;
  const img=f=>"assets/projects/"+f;
  list.innerHTML=APPS.map((a,i)=>`<article class="card app">
    <figure class="shot" data-i="${i}"><img src="${img(a.shots[0][0])}" alt="${a.name}: ${a.shots[0][1]}" loading="lazy"></figure>
    <div><p class="status${a.live?"":" wip"}">${a.status}</p><h3>${a.name}</h3><p class="what">${a.what}</p>
    <ul>${a.points.map(p=>`<li>${p}</li>`).join("")}</ul>
    <ul class="stack">${a.stack.map(t=>`<li>${t}</li>`).join("")}</ul>
    <button class="btn ghost" data-i="${i}">See screenshots &amp; details (${a.shots.length})</button></div></article>`).join("");
  let cur=null;
  function show(k){const s=cur.shots[k];const im=document.getElementById("aImg");im.src=img(s[0]);im.alt=cur.name+": "+s[1];
    document.getElementById("aCap").textContent=s[1];
    document.querySelectorAll("#aThumbs button").forEach((b,j)=>b.setAttribute("aria-current",j===k));}
  function open(i){cur=APPS[i];
    document.getElementById("aStatus").textContent=cur.status;
    document.getElementById("aTitle").textContent=cur.name;
    document.getElementById("aSummary").textContent=cur.what+(cur.note?" "+cur.note:"");
    document.getElementById("aThumbs").innerHTML=cur.shots.map((s,j)=>`<button type="button" data-k="${j}" aria-label="Screenshot ${j+1}: ${s[1]}"><img src="${img(s[0])}" alt=""></button>`).join("");
    document.getElementById("aBody").innerHTML=cur.detail.map(([h,b])=>`<h4>${h}</h4>`+(Array.isArray(b)?`<ul>${b.map(x=>`<li>${x}</li>`).join("")}</ul>`:`<p>${b}</p>`)).join("")+
      `<h4>Tools used</h4><ul class="stack">${cur.stack.map(t=>`<li>${t}</li>`).join("")}</ul>`;
    show(0); dlg.showModal(); dlg.scrollTop=0;}
  list.addEventListener("click",e=>{const t=e.target.closest("[data-i]");if(t)open(+t.dataset.i);});
  document.getElementById("aThumbs").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b)show(+b.dataset.k);});
  dlg.querySelector(".close").onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
  dlg.addEventListener("keydown",e=>{if(!cur)return;const k=[...document.querySelectorAll("#aThumbs button")].findIndex(b=>b.getAttribute("aria-current")==="true");
    if(e.key==="ArrowRight")show((k+1)%cur.shots.length);if(e.key==="ArrowLeft")show((k-1+cur.shots.length)%cur.shots.length);});
})();

// Scroll effects: reveal on scroll, progress bar, active nav link, count-up numbers
document.documentElement.classList.add("js");
(function(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets=document.querySelectorAll(".intro, .tile, .glance dl div, .panel > h2, .sub, #about p, .card, .logos li, .chips, .timeline > li, .steps li, .contact, .note");
  targets.forEach(el=>{
    el.classList.add("reveal");
    const sibs=[...el.parentNode.children].filter(c=>c.classList.contains("reveal")||c===el);
    el.style.setProperty("--d",Math.min(sibs.indexOf(el),6)*0.09+"s");
  });
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{
    const c=e.target.querySelector("[data-count]");
    if(e.isIntersecting){e.target.classList.add("in");if(c){reduce?c.textContent=c.dataset.count:count(c);}}
    else{e.target.classList.remove("in");if(c&&!reduce){cancelAnimationFrame(c._raf);c.textContent="0";}}
  });},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
  function count(el){const end=+el.dataset.count,t0=performance.now(),d=1400;
    cancelAnimationFrame(el._raf);(function f(t){const p=Math.min((t-t0)/d,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)el._raf=requestAnimationFrame(f);})(t0);}
  const bar=document.querySelector(".progress");
  function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform="scaleX("+(m>0?scrollY/m:0)+")";
    const tl=document.querySelector(".timeline");if(tl){const r=tl.getBoundingClientRect();tl.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*0.6-r.top)/r.height)));}}
  let tk=false;addEventListener("scroll",()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;onScroll();});},{passive:true});onScroll();
})();

// Backup for visitors whose email app does not open: copy the address or open Gmail.
(function(){
  const box=document.getElementById("mailnote"),copy=document.getElementById("copyMail"),gm=document.getElementById("gmailLink"),addr="edwardmoncera2026@gmail.com";let t;
  document.addEventListener("click",e=>{
    const a=e.target.closest('a[href^="mailto:"]'); if(!a) return;
    const u=new URL(a.href),q=u.searchParams;
    gm.href="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(addr)+"&su="+encodeURIComponent(q.get("subject")||"")+"&body="+encodeURIComponent(q.get("body")||"");
    copy.textContent="Copy email address";box.hidden=false;clearTimeout(t);t=setTimeout(()=>box.hidden=true,20000);
  });
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(addr);copy.textContent="Copied";}
    catch{const r=document.createRange();r.selectNodeContents(document.getElementById("mailaddr"));const s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent="Selected: press Ctrl+C";}
  };
  document.getElementById("closeNote").onclick=()=>box.hidden=true;
})();

// Scroll-linked photo ring: one element, one frame at a time, only while the hero is on screen.
(function(){
  const ph=document.getElementById("photo");if(!ph)return;
  let tk=false;
  function s(){tk=false;if(scrollY<1100)ph.style.setProperty("--rot",(scrollY*0.35)%360+"deg");}
  addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(s);}},{passive:true});s();
})();

// Theme toggle: light by default, dark optional. The choice is remembered.
(function(){
  const root=document.documentElement,btn=document.getElementById("themeBtn");
  const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>';
  const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function label(){const dark=root.getAttribute("data-theme")==="dark";if(btn){btn.innerHTML=dark?sun:moon;btn.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");btn.title=dark?"Light mode":"Dark mode";}}
  if(btn){btn.addEventListener("click",()=>{const next=root.getAttribute("data-theme")==="dark"?"light":"dark";root.setAttribute("data-theme",next);try{localStorage.setItem("theme",next)}catch(e){}label();});}
  label();
})();

// One section at a time: the menu and tile links switch the view instantly instead of scrolling.
(function(){
  const views=[...document.querySelectorAll("main > section[id]")];
  const ids=views.map(v=>v.id);
  const links=[...document.querySelectorAll("nav a")];
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if("scrollRestoration" in history) history.scrollRestoration="manual";
  function show(id,focus){
    if(!ids.includes(id)) id="home";
    views.forEach(v=>{const on=v.id===id||(v.id==="contact"&&id!=="contact"&&id!=="home");v.hidden=!on;});
    const cur=document.getElementById(id);
    if(!reduce){cur.classList.remove("view-in");void cur.offsetWidth;cur.classList.add("view-in");}
    links.forEach(a=>a.setAttribute("aria-current",a.getAttribute("href")==="#"+id));
    window.scrollTo(0,0);requestAnimationFrame(()=>window.scrollTo(0,0));
    if(focus){const h=cur.querySelector("h1,h2");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
    dispatchEvent(new Event("scroll"));
  }
  document.addEventListener("click",e=>{
    const a=e.target.closest('a[href^="#"]');if(!a)return;
    const id=a.getAttribute("href").slice(1);if(!ids.includes(id))return;
    e.preventDefault();
    if(location.hash!=="#"+id) history.pushState(null,"","#"+id);
    show(id,true);
  });
  addEventListener("popstate",()=>show(location.hash.slice(1),false));
  show(location.hash.slice(1),false);
  addEventListener("load",()=>setTimeout(()=>window.scrollTo(0,0),0));
})();

// Creative work: image viewer with previous/next, and one video playing at a time.
(function(){
  const lb=document.getElementById("lightbox");if(!lb)return;
  const img=document.getElementById("lbImg"),cap=document.getElementById("lbCap");
  let items=[],k=0;
  function show(i){k=(i+items.length)%items.length;const b=items[k];img.src=b.dataset.zoom;img.alt=b.dataset.cap;cap.textContent=b.dataset.cap;}
  document.getElementById("creative").addEventListener("click",e=>{
    const b=e.target.closest("[data-zoom]");if(!b)return;
    items=[...document.querySelectorAll('#creative [data-group="'+b.dataset.group+'"]')];
    show(items.indexOf(b));lb.showModal();});
  document.getElementById("lbPrev").onclick=()=>show(k-1);
  document.getElementById("lbNext").onclick=()=>show(k+1);
  lb.querySelector(".close").onclick=()=>lb.close();
  lb.addEventListener("click",e=>{if(e.target===lb)lb.close();});
  lb.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(k+1);if(e.key==="ArrowLeft")show(k-1);});
  const vids=[...document.querySelectorAll("#creative video")];
  vids.forEach(v=>v.addEventListener("play",()=>vids.forEach(o=>{if(o!==v)o.pause();})));
  document.addEventListener("click",e=>{if(e.target.closest('#nav a, a[href^="#"]'))vids.forEach(v=>v.pause());});
  addEventListener("popstate",()=>vids.forEach(v=>v.pause()));
})();
