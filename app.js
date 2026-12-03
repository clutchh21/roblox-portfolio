// Renders the portfolio from projects.json. To add work, edit projects.json only.
const SECTIONS = [
  { key: "ui",     title: "Roblox UI", sub: "In-game interfaces and Figma designs" },
  { key: "builds", title: "Builds",    sub: "Maps, environments, and models" },
  { key: "games",  title: "Games",     sub: "Full experiences" },
];

const TAG_CLASS = { "figma": "figma", "in-game": "ingame" };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function card(p) {
  const imgs = p.images || [];
  const tags = (p.tags || []).map((t) =>
    `<span class="tag ${TAG_CLASS[t.toLowerCase()] || ""}">${esc(t)}</span>`).join("");
  const thumb = imgs.length
    ? `<button class="thumb" data-id="${esc(p.id)}" aria-label="View ${esc(p.title)} screenshots">
         <img src="${esc(imgs[0])}" alt="${esc(p.title)}" loading="lazy">
         ${imgs.length > 1 ? `<span class="count">${imgs.length} shots</span>` : ""}
       </button>`
    : "";
  const link = p.link
    ? `<a class="play" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || "Play on Roblox")} →</a>`
    : "";
  return `<article class="card">${thumb}
    <div class="card-body">
      ${tags ? `<div class="tags">${tags}</div>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.caption)}</p>
      ${link}
    </div></article>`;
}

function render(projects) {
  const root = document.getElementById("sections");
  root.innerHTML = SECTIONS.map((s) => {
    const items = projects.filter((p) => p.category === s.key);
    return `<section class="section" id="${s.key}" data-section="${s.key}">
      <div class="section-head"><h2>${s.title}</h2><p>${s.sub}</p></div>
      ${items.length
        ? `<div class="grid">${items.map(card).join("")}</div>`
        : `<div class="empty">New ${s.title.toLowerCase()} work coming soon.</div>`}
    </section>`;
  }).join("");
}

// Filter tabs
function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  const apply = (f) => {
    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.filter === f));
    document.querySelectorAll(".section").forEach((s) => {
      s.hidden = f !== "all" && s.dataset.section !== f;
    });
  };
  tabs.forEach((t) => t.addEventListener("click", () => {
    apply(t.dataset.filter);
    history.replaceState(null, "", t.dataset.filter === "all" ? location.pathname : "#" + t.dataset.filter);
  }));
  const hash = location.hash.slice(1);
  if (["ui", "builds", "games"].includes(hash)) apply(hash);
}

// Lightbox
function setupLightbox(projects) {
  const lb = document.getElementById("lightbox");
  const img = lb.querySelector("img");
  const cap = lb.querySelector("figcaption");
  const prev = lb.querySelector(".lb-prev");
  const next = lb.querySelector(".lb-next");
  let cur = null, i = 0;

  const show = () => {
    img.src = cur.images[i];
    img.alt = cur.title;
    cap.textContent = cur.images.length > 1 ? `${cur.title} · ${i + 1}/${cur.images.length}` : cur.title;
    prev.hidden = next.hidden = cur.images.length < 2;
  };
  const open = (p) => { cur = p; i = 0; show(); lb.hidden = false; document.body.style.overflow = "hidden"; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const step = (d) => { i = (i + d + cur.images.length) % cur.images.length; show(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest(".thumb");
    if (t) open(projects.find((p) => p.id === t.dataset.id));
  });
  lb.querySelector(".lb-close").onclick = close;
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null || cur.images.length < 2) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

fetch("projects.json", { cache: "no-cache" })
  .then((r) => r.json())
  .then((data) => {
    const projects = data.projects || [];
    render(projects);
    setupTabs();
    setupLightbox(projects);
  })
  .catch(() => render([]));
