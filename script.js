
const RESUME_LINK = "resume.pdf";
const RESUME_NAME = "Loraine-Calvo-Resume.pdf";
 
 const WORK = {
   projects: [
    { title: "Parsers Merchandise Kiosk", text: "Kiosk screens in a dark red theme: catalog, cart, payment, and order receipt.", link: "https://www.figma.com/design/48iXBk2YP9UwKjuOSBZTNL/merchandise-kios?node-id=0-1&t=ZuH8yuF0ROuqF93a-1", image: "images/proj/kiosk.png" },
    { title: "Allowance Tracker", text: "A simple app for tracking allowance and spending.", link: "https://www.figma.com/design/Cdkrkcu9JGBzA6rpTiSRjl/Allowance-tracker?node-id=0-1&t=hS40zaFoqaKvmNjL-1", image: "images/proj/allowance.png" },
    { title: "VermiApp", text: "An app for monitoring a vermicomposting system.", link: "https://www.figma.com/design/IsOz5BUGfVg1gyJcP6NMzc/vermicompost_wireframe?node-id=0-1&t=fNKZQJq5yeCMSgD2-1", image: "images/proj/vermi.png" },
    { title: "CARWASA", text: "A smart water management app: sign in, water meter, billing history, and receipts.", link: "https://www.figma.com/design/5ptYfa9gRTeMTXVmlZ8Rm0/CARWASA_APP?node-id=1-137&t=0n0zJRXnKItVFeDD-1", image: "images/proj/carwasa.png" }
  ],
  personal: [
    { title: "Personal edit 1", image: "images/personal/gehlee.png" },
    { title: "Personal edit 2", image: "images/personal/WOOZI.png" },
    { title: "Personal edit 3", image: "images/personal/lisa.png" }, { title: "Personal edit 4", image: "images/personal/jl.png" }, { title: "Personal edit 5", image: "images/personal/bloo.png" },{ title: "Personal edit 6", image: "images/personal/bloo2.png" },{ title: "Personal edit 7", image: "images/personal/fitter.png" },{ title: "Personal edit 8", image: "images/personal/backburner.png" },{ title: "Personal edit 9", image: "images/personal/Mahal mag Mahal.png" },{ title: "Personal edit 10", image: "images/personal/pride month.png" },{ title: "Personal edit 11", image: "images/personal/uno.png" },{ title: "Personal edit 12", image: "images/personal/THE BURNED TOAST THEORY.png" },
  ],

  organization: [
    { title: "Organization edit 1", image: "images/org/academic champions.png" },
    { title: "Organization edit 2", image: "images/org/ACTIVITIES.png" },
    { title: "Organization edit 3", image: "images/org/amazing race.png" },
    { title: "Organization edit 4", image: "images/org/announcement board.png" },{ title: "Organization edit 5", image: "images/org/announcement board_2.png" },{ title: "Organization edit 6", image: "images/org/bsit tarp.png" },{ title: "Organization edit 7", image: "images/org/Drill_pubmat.png" },{ title: "Organization edit 8", image: "images/org/graphics.png" },{ title: "Organization edit 9", image: "images/org/INDEPENDENCE DAY 2.png" },{ title: "Organization edit 10", image: "images/org/INDEPENDENCE DAY.png" },{ title: "Organization edit 11", image: "images/org/JAZZE.png" },{ title: "Organization edit 12", image: "images/org/kaye.png" },{ title: "Organization edit 13", image: "images/org/meeting.png" },{ title: "Organization edit 15", image: "images/org/movie.png" },{ title: "Organization edit 16", image: "images/org/pubmat.png" },{ title: "Organization edit 17", image: "images/org/sing.png" },{ title: "Organization edit 18", image: "images/org/spy.png" },{ title: "Organization edit 19", image: "images/org/ticket_pubmat.png" },{ title: "Organization edit 20", image: "images/org/beddings.png" },{ title: "Organization edit 21", image: "images/org/dos and donts.png" },{ title: "Organization edit 22", image: "images/org/foodwaste.png" },{ title: "Organization edit 23", image: "images/org/feedingsched.png" },{ title: "Organization edit 24", image: "images/org/harvest.png" }

  ],model: [
    { title: "3D ID model: front view", image: "images/ID/front.png" },
    { title: "3D ID model: back view", image: "images/ID/bak.png" },{ title: "3D ID model: bot view", image: "images/ID/bot.png" },{ title: "3D ID model: iso view", image: "images/ID/iso.png" },{ title: "3D ID model: left view", image: "images/ID/left.png" },{ title: "3D ID model: right view", image: "images/ID/right.png" },{ title: "3D ID model: top view", image: "images/ID/top.png" }
  ]
};
const LABELS = { projects: "Projects", personal: "Personal edits", organization: "Organization edits", model: "3D ID model" };

/* Fill the folders */
document.querySelectorAll(".files").forEach(box => {
  const g = box.dataset.group, items = WORK[g] || [];
  const tab = document.getElementById("count-" + g);
  if (tab) tab.textContent = items.length + (g === "projects" ? " projects" : " pictures");
  if (g === "projects") {
    box.innerHTML = items.map(it => {
      const hasLink = it.link && it.link.trim();
      const hasImg = it.image && it.image.trim();
      const inner = hasImg
        ? `<img src="${it.image}" alt="Preview of ${it.title}" loading="lazy">`
        : `<span>Add preview</span>`;
      const thumb = hasLink
        ? `<a class="thumb${hasImg ? "" : " empty"}" href="${it.link}" target="_blank" rel="noopener" aria-label="Open ${it.title} in Figma">${inner}</a>`
        : `<div class="thumb${hasImg ? "" : " empty"}">${inner}</div>`;
      const btn = hasLink
        ? `<a class="btn" href="${it.link}" target="_blank" rel="noopener">Open in Figma</a>`
        : `<span class="btn" aria-disabled="true">Link coming soon</span>`;
      return `<article class="file">${thumb}<h3>${it.title}</h3><p>${it.text}</p>${btn}</article>`;
    }).join("");
  } else {
    box.classList.add("pics");
    box.innerHTML = items.map(it => it.image && it.image.trim()
      ? `<button class="pic" type="button" data-src="${it.image}" data-title="${it.title}" aria-label="View ${it.title}"><img src="${it.image}" alt="${it.title}" loading="lazy"></button>`
      : `<div class="pic empty"><span>${it.title}</span><small>Add picture</small></div>`).join("");
  }
});

/* Click a picture to see it bigger */
const lb = document.getElementById("lightbox");
document.querySelectorAll(".pic[data-src]").forEach(p => p.addEventListener("click", () => {
  document.getElementById("lb-img").src = p.dataset.src;
  document.getElementById("lb-img").alt = p.dataset.title;
  document.getElementById("lb-cap").textContent = p.dataset.title;
  lb.showModal();
}));
document.getElementById("lb-close").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });

/* Resume button: downloads the file. A web link (like Google Drive) opens in a new tab instead. */
const rbtn = document.getElementById("resume-btn");
const rlink = RESUME_LINK.trim();
if (rlink) {
  rbtn.href = rlink;
  if (/^https?:\/\//i.test(rlink)) {
    rbtn.target = "_blank";
    rbtn.rel = "noopener";
    rbtn.textContent = "Open resume";
  } else {
    rbtn.setAttribute("download", RESUME_NAME);
  }
} else {
  rbtn.removeAttribute("href");
  rbtn.setAttribute("aria-disabled", "true");
  rbtn.textContent = "Resume link coming soon";
}

/* Landing carousel: 5 featured works, moves by itself */
const slides = document.getElementById("slides");
const dots = document.getElementById("dots");
/* The 5 works shown in the carousel. Use the exact titles from WORK above. */
const FEATURED = [
  "Parsers Merchandise Kiosk",
  "D.A.T.A Dalaguete Tourist App",
  "Personal edit 1",
  "Organization edit 1",
  "3D ID model: front view"
];
const flat = Object.entries(WORK).flatMap(([g, items]) => items.map(it => ({ ...it, group: g })));
const all = FEATURED.map(t => flat.find(it => it.title === t)).filter(Boolean).slice(0, 5);
slides.innerHTML = all.map((it, i) => {
  const img = it.image && it.image.trim() ? `<img src="${it.image}" alt="${it.title}">` : "";
  return `<div class="slide${img ? " has-img" : ""}" role="group" aria-label="${i + 1} of ${all.length}">${img}<span>${LABELS[it.group]}</span><strong>${it.title}</strong></div>`;
}).join("");
dots.innerHTML = all.map(() => "<i></i>").join("");
function updateDots() {
  const i = Math.min(Math.round(slides.scrollLeft / (slides.clientWidth + 12)), all.length - 1);
  [...dots.children].forEach((d, n) => d.classList.toggle("on", n === i));
}
updateDots();
slides.addEventListener("scroll", updateDots, { passive: true });
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = null;
function go() {
  const atEnd = slides.scrollLeft >= slides.scrollWidth - slides.clientWidth - 4;
  if (atEnd) slides.scrollTo({ left: 0, behavior: "smooth" });
  else slides.scrollBy({ left: slides.clientWidth + 12, behavior: "smooth" });
}
function stop() { clearInterval(timer); timer = null; }
function start() { stop(); if (!reduceMotion) timer = setInterval(go, 4000); }
const box = document.querySelector(".preview");
box.addEventListener("mouseenter", stop);
box.addEventListener("mouseleave", start);
box.addEventListener("focusin", stop);
box.addEventListener("focusout", start);
box.addEventListener("touchstart", stop, { passive: true });
box.addEventListener("touchend", () => setTimeout(start, 5000), { passive: true });
start();

/* Social media and email: paste your links between the quotes. Empty ones show dimmed. */
const CONTACT = {
  email: "llorainecalvo@gmail.com",      /* your email address, like name@gmail.com */
  facebook: "https://web.facebook.com/loraine.calvo",
  instagram: "https://www.instagram.com/_lorenipsum/",
  linkedin: "https://www.linkedin.com/in/loraine-calvo-5a58a0422/",
  github: "https://github.com/llorinee"
};
const ICONS = {
  email: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
};
const NAMES = { email: "Email", facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", github: "GitHub" };
document.getElementById("socials").innerHTML = Object.keys(ICONS).map(k => {
  const v = (CONTACT[k] || "").trim();
  const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  if (!v) return `<li><span title="${NAMES[k]}: link coming soon" aria-label="${NAMES[k]}, link coming soon">${svg}</span></li>`;
  const href = k === "email" ? "mailto:" + v : v;
  const ext = k === "email" ? "" : ' target="_blank" rel="noopener"';
  return `<li><a href="${href}"${ext} aria-label="${NAMES[k]}" title="${NAMES[k]}">${svg}</a></li>`;
}).join("");

/* Highlight the link of the section on screen */
const navLinks = [...document.querySelectorAll(".links a")];
const watch = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id)));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) watch.observe(s); });

/* Scroll progress bar */
const bar = document.getElementById("progress");
function progress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
}
window.addEventListener("scroll", progress, { passive: true });
progress();

/* Reveal sections as you scroll */
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".hero-text, .preview, .work h2, .intro, .folder, .resume > *, .about > *, .skills h2, .skill-grid li, .contact > *, .socials li").forEach((el, i) => {
  el.classList.add("reveal");
  if (el.matches(".skill-grid li, .socials li")) el.style.transitionDelay = (i % 6) * 70 + "ms";
  reveal.observe(el);
});