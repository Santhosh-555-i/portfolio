"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const projectDialog = document.getElementById("project-dialog");
  const resumeDialog = document.getElementById("resume-dialog");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let previousTrigger = null;
  function openDialog(dialog, trigger) {
    if (dialog.open) return;
    previousTrigger = trigger || document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  function dismissIntro(goToProjects = false) {
    intro.close();
    try { sessionStorage.setItem("sk-opening-seen", "1"); } catch (_) {}
    if (goToProjects) document.querySelector("#projects").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    else document.querySelector("#home").scrollIntoView({ behavior: "auto" });
  }
  const shouldShowIntro = (() => { try { return !sessionStorage.getItem("sk-opening-seen") && !location.hash; } catch (_) { return !location.hash; } })();
  if (shouldShowIntro) openDialog(intro, document.querySelector(".wordmark"));
  document.getElementById("play-intro").addEventListener("click", () => dismissIntro(false));
  document.getElementById("skip-intro").addEventListener("click", () => dismissIntro(false));
  document.getElementById("replay").addEventListener("click", (e) => openDialog(intro, e.currentTarget));
  intro.addEventListener("cancel", () => { try { sessionStorage.setItem("sk-opening-seen", "1"); } catch (_) {} });
  for (const dialog of [intro, projectDialog, resumeDialog]) {
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (previousTrigger instanceof HTMLElement) previousTrigger.focus({ preventScroll: true });
      previousTrigger = null;
    });
    dialog.addEventListener("click", (e) => { if (e.target === dialog && dialog !== intro) dialog.close(); });
    dialog.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => dialog.close()));
  }
  const menu = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  menu.addEventListener("click", () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.focus(); } });
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id)); });
    }, { rootMargin: "-15% 0px -55% 0px" });
    nav.querySelectorAll("a").forEach(a => { const section = document.querySelector(a.hash); if (section) sectionObserver.observe(section); });
  }
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function selectSeason(i, focus) {
    tabs.forEach((tab, idx) => {
      const active = idx === i;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
      if (active && focus) tab.focus();
    });
  }
  tabs.forEach((t,i) => {
    t.addEventListener("click", () => selectSeason(i, false));
    t.addEventListener("keydown", e => {
      let next;
      if (e.key === "ArrowRight") next = (i+1)%tabs.length;
      else if (e.key === "ArrowLeft") next = (i+tabs.length-1)%tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length-1;
      else return;
      e.preventDefault();selectSeason(next,true);
    });
  });

  const projects = {
    eventlens: {
      label:"01 · COMPUTER VISION / FULL STACK", title:"EventLens AI", image:"assets/eventlens.jpg", alt:"Illustrative EventLens interface",
      description:"A selfie-based event photo discovery platform combining applied computer vision with a responsive gallery and backend API.",
      details:["Uses 512-dimensional FaceNet embeddings and cosine-similarity matching to group and discover photos.","FastAPI REST endpoints, Next.js and React gallery interactions, Supabase PostgreSQL/pgvector storage.","Concurrent Google Drive import, in-memory selfie processing, time-limited share links and automated API/matching tests."],
      tags:["Next.js","React","FastAPI","PyTorch","FaceNet","OpenCV","Supabase","Docker"], link:"https://github.com/Santhosh-555-i", linkText:"View GitHub profile"
    },
    edumind:{
      label:"02 · APPLIED AI / EDUCATION",title:"EduMind.AI",image:null,
      description:"An AI-powered exam question paper assessment and classification project. It organizes exam questions by cognitive level and uses course-material context to support structured evaluation.",
      details:["OCR extracts questions from scanned exam papers.","FastAPI and a React interface connect document processing to classification.","Local Phi-3 and course-material retrieval support Bloom’s taxonomy classification."],
      tags:["Python","FastAPI","React","OCR","Phi-3","Prompt Engineering"],link:"https://github.com/Santhosh-555-i/AI-Powered-Question-Paper-Assessment-Classification",linkText:"View project repository"
    },
    grades:{
      label:"03 · SOFTWARE / STUDENT TOOLS",title:"SGPA / CGPA Calculator",image:"assets/sgpa.jpg",alt:"Illustrative grade calculator interface",
      description:"A student-facing web application for semester grade point calculation and academic progress.",
      details:["Calculates SGPA and CGPA from student inputs.","Includes login and saved semester history.","Designed to make routine grade calculation easier for students."],
      tags:["Web Development","Authentication","Database","Student Tools"],link:"https://github.com/Santhosh-555-i",linkText:"View GitHub profile"
    },
    health:{
      label:"04 · RESEARCH / AI",title:"Health Buddy",image:"assets/healthbuddy.jpg",alt:"Illustrative Health Buddy research concept",
      description:"Health Buddy: An AI-Driven Chatbot for Enhancing Public Health and Disease Awareness in India.",
      details:["Co-authored academic research on AI-driven health awareness.","Orally presented at ICIES 2025.","Focuses on communicating public health and disease awareness; not a clinical diagnosis tool."],
      tags:["AI Research","Chatbots","Public Health","Academic Presentation"],link:null
    }
  };
  function element(tag, cls, text) {
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text)el.textContent=text;
    return el;
  }
  function renderProject(project) {
    document.getElementById("project-label").textContent=project.label;
    const target=document.getElementById("project-content");target.replaceChildren();
    if(project.image){const img=element("img","dialog-cover");img.src=project.image;img.alt=project.alt;target.append(img);}
    else target.append(element("div","detail-graphic","EDUMIND.AI"));
    const box=element("div","detail-content");
    const title=element("h2","",""+project.title);title.id="project-title";box.append(title,element("p","",project.description),element("h3","","What the project does"));
    const ul=element("ul");project.details.forEach(s=>ul.append(element("li","",s)));box.append(ul);
    const tagList=element("div","tag-list");project.tags.forEach(t=>tagList.append(element("span","",t)));box.append(tagList);
    if(project.link){const link=element("a","button button-light",project.linkText+" ↗");link.href=project.link;link.target="_blank";link.rel="noopener noreferrer";box.append(link);}
    target.append(box);
  }
  document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{
    const project=projects[btn.dataset.project]; if(!project)return;
    renderProject(project);openDialog(projectDialog,btn);
  }));
  const rail=document.getElementById("project-rail");
  document.querySelectorAll("[data-rail]").forEach(btn=>btn.addEventListener("click",()=>{
    const increment=rail.querySelector(".project-card").getBoundingClientRect().width+12;
    rail.scrollBy({left:increment*Number(btn.dataset.rail),behavior:reduceMotion?"auto":"smooth"});
  }));
  const filters=document.querySelectorAll("[data-filter]");
  filters.forEach(btn=>btn.addEventListener("click",()=>{
    filters.forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
    document.querySelectorAll("[data-category]").forEach(group=>group.hidden=btn.dataset.filter!=="all"&&group.dataset.category!==btn.dataset.filter);
  }));
  document.querySelectorAll("[data-resume]").forEach(btn=>btn.addEventListener("click",()=>openDialog(resumeDialog,btn)));
  document.getElementById("print-resume").addEventListener("click",()=>window.print());
  let toastTimer;
  const toast=document.getElementById("toast");
  document.getElementById("copy-email").addEventListener("click",async()=>{
    const email="santosh2005th@gmail.com";
    try{
      await navigator.clipboard.writeText(email);
      toast.textContent="Email address copied.";
    }catch(_){
      toast.textContent="Copy this address: "+email;
    }
    toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,4000);
  });
});
