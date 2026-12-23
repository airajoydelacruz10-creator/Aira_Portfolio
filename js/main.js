/* Builds the page from js/content.js and runs the interactions. */
(() => {
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const ICONS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    layers: '<path d="m12.830 2.180a2 2 0 0 0-1.660 0L2.600 6.080a1 1 0 0 0 0 1.830l8.580 3.910a2 2 0 0 0 1.660 0l8.580-3.900a1 1 0 0 0 0-1.830Z"/><path d="m22 17.650-9.170 4.160a2 2 0 0 1-1.660 0L2 17.650"/><path d="m22 12.650-9.170 4.160a2 2 0 0 1-1.660 0L2 12.650"/>',
    folder: '<path d="m6 14 1.500-2.900A2 2 0 0 1 9.240 10H20a2 2 0 0 1 1.940 2.500l-1.540 6a2 2 0 0 1-1.950 1.500H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.900a2 2 0 0 1 1.690.9l.81 1.200a2 2 0 0 0 1.670.9H18a2 2 0 0 1 2 2v2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.970 5.700a1.940 1.940 0 0 1-2.060 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.800 4.800 0 0 0-1-3.500c3 0 6-2 6-5.500.08-1.250-.27-2.480-1-3.500.28-1.150.28-2.350 0-3.500 0 0-1 0-3 1.500-2.640-.5-5.360-.5-8 0C6 2 5 2 5 2c-.3 1.150-.3 2.350 0 3.500A5.403 5.403 0 0 0 4 9c0 3.500 3 5.500 6 5.500-.39.49-.68 1.050-.85 1.650-.17.6-.22 1.230-.15 1.850v4"/><path d="M9 18c-4.510 2-5-2-7-2"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.370A4 4 0 1 1 12.630 8 4 4 0 0 1 16 11.370z"/><path d="M17.500 6.500h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.500 14.500 0 0 0 0 20 14.500 14.500 0 0 0 0-20"/><path d="M2 12h20"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.globe}</svg>`;
  const safe = (text) => String(text ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rich = (text) => safe(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  /* ---------- Fill in the text ---------- */
  const { hero, badge, about, contact, projects } = CONTENT;
  document.title = `${hero.name} | Portfolio`;
  document.querySelector('meta[name="description"]').content = `${hero.title} ${hero.description}`;
  $("name").textContent = hero.greetingName || hero.name;
  $("role").textContent = hero.title;
  $("description").textContent = hero.description;

  $("badge-photo").src = badge.photo;
  $("badge-photo").alt = `Portrait of ${hero.name}`;
  $("badge-hello").textContent = badge.greeting;
  $("badge-name").textContent = badge.name;
  $("badge-back").textContent = hero.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 4);
  $("strap-text").textContent = `${badge.strapText}\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0`.repeat(14);

  $("about-body").innerHTML =
    (about.photo ? `<img src="${safe(about.photo)}" alt="${safe(hero.name)}">` : "") +
    about.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("");

  const rows = (list, key) => list.map((r, i) => `
    <div data-reveal>
      <button class="row-button" type="button" aria-expanded="false" aria-controls="${key}-${i}">
        <img src="${safe(r.logo)}" alt="">
        <span><span class="row-place">${safe(r.place)}${icon("chevron")}</span><span class="row-role">${safe(r.role)}</span></span>
        <span class="row-date">${safe(r.date)}</span>
      </button>
      <div class="row-details" id="${key}-${i}"><p>${rich(r.details)}</p></div>
    </div>`).join("");
  $("experience-rows").innerHTML = rows(CONTENT.experience, "experience");
  $("education-rows").innerHTML = rows(CONTENT.education, "education");
  document.querySelectorAll(".row-button").forEach((b) =>
    b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true")));

  $("skills-body").innerHTML = CONTENT.skills.map((s) => `
    <div data-reveal><h3>${safe(s.group)}</h3><ul>${s.items.map((x) => `<li>${safe(x)}</li>`).join("")}</ul></div>`).join("");

  $("contact-heading").textContent = contact.heading;
  $("contact-email-link").href = `mailto:${contact.email}`;
  $("contacts").innerHTML = [
    { icon: "mail", name: "Email", username: contact.email, url: `mailto:${contact.email}` }, ...contact.socials,
  ].map((c) => `
    <li data-reveal><a href="${safe(c.url)}"${c.icon === "mail" ? "" : ' target="_blank" rel="noopener noreferrer"'}>
      <span class="contact-icon">${icon(c.icon)}</span>
      <span><span class="contact-name">${safe(c.name)}</span><span class="contact-value">${safe(c.username)}</span></span>
      ${icon("arrow")}
    </a></li>`).join("");

  /* ---------- Blur-in as things scroll into view ---------- */
  const watcher = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty("--delay", `${Math.min(i * 0.06, 0.5)}s`);
      e.target.classList.add("in");
      watcher.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  const reveal = (root) => root.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => watcher.observe(el));

  /* ---------- Projects: tabs, cards, details window ---------- */
  $("projects-heading").textContent = CONTENT.projectsHeading;
  $("projects-intro").textContent = CONTENT.projectsIntro;
  const categories = [...new Set(projects.map((p) => p.category))];
  const tabs = $("tabs"), cards = $("cards"), modal = $("modal");

  tabs.hidden = categories.length < 2;
  tabs.innerHTML = categories.map((c, i) =>
    `<button type="button" role="tab" id="tab-${i}" aria-controls="cards">${safe(c)}</button>`).join("");

  function showCategory(index) {
    [...tabs.children].forEach((t, i) => {
      t.setAttribute("aria-selected", i === index);
      t.tabIndex = i === index ? 0 : -1;
    });
    cards.setAttribute("aria-labelledby", `tab-${index}`);
    cards.innerHTML = projects.map((p, i) => p.category !== categories[index] ? "" : `
      <article class="card" data-reveal>
        <div class="card-image"><img src="${safe(p.image)}" alt="${safe(p.title)} preview"></div>
        <div class="card-body">
          <h3>${safe(p.title)}</h3>
          <p class="card-date">${safe(p.date)}</p>
          <p class="card-summary">${rich(p.summary)}</p>
          <ul class="tags">${p.tags.map((t) => `<li>${safe(t)}</li>`).join("")}</ul>
          <button class="button" type="button" data-project="${i}" aria-label="View details of ${safe(p.title)}">View details</button>
        </div>
      </article>`).join("");
    reveal(cards);
  }
  tabs.addEventListener("click", (e) => {
    const i = [...tabs.children].indexOf(e.target.closest("button"));
    if (i >= 0) showCategory(i);
  });
  tabs.addEventListener("keydown", (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    const i = ([...tabs.children].indexOf(document.activeElement) + move + categories.length) % categories.length;
    showCategory(i);
    tabs.children[i].focus();
  });

  cards.addEventListener("click", (e) => {
    const button = e.target.closest("[data-project]");
    if (!button) return;
    const p = projects[button.dataset.project];
    const out = (url, name, label) => url
      ? `<a class="button${name === "github" ? " button-light" : ""}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${icon(name)}${label}</a>` : "";
    $("modal-body").innerHTML = `
      <img src="${safe(p.image)}" alt="">
      <div class="modal-text">
        <h2 id="modal-title">${safe(p.title)}</h2>
        <p class="modal-date">${safe(p.date)}</p>
        <p class="modal-details">${rich(p.details)}</p>
        ${p.highlights?.length ? `<h3>Highlights</h3><ul class="modal-list">${p.highlights.map((h) => `<li>${rich(h)}</li>`).join("")}</ul>` : ""}
        <ul class="tags">${p.tags.map((t) => `<li>${safe(t)}</li>`).join("")}</ul>
        <div class="actions">${out(p.website, "globe", "Website")}${out(p.source, "github", "Source")}</div>
      </div>`;
    modal.showModal();
    $("modal-body").scrollTop = 0;
    document.documentElement.classList.add("locked");
  });
  $("modal-close").innerHTML = icon("close");
  $("modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => document.documentElement.classList.remove("locked"));

  /* ---------- Dock ---------- */
  const dock = $("dock");
  dock.innerHTML = [
    ["home", "home", "Home"], ["about", "user", "About"], ["experience", "briefcase", "Experience"],
    ["skills", "layers", "Skills"], ["projects", "folder", "Projects"], ["contact", "mail", "Contact"],
  ].map(([id, i, name]) => `<a href="#${id}" aria-label="${name}">${icon(i)}<span>${name}</span></a>`).join("") +
    (contact.socials.length ? "<hr>" : "") +
    contact.socials.map((s) => `<a class="dock-social" href="${safe(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${safe(s.name)}">${icon(s.icon)}<span>${safe(s.name)}</span></a>`).join("");

  const links = [...dock.querySelectorAll("a")];
  const sections = [...document.querySelectorAll("[data-section]")];
  let queued = false;
  function markCurrent() {
    queued = false;
    let current = "home";
    if (scrollY > 80) for (const s of sections) if (s.getBoundingClientRect().top < 140) current = s.id;
    if (scrollY > 80 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
    links.forEach((a) => a.getAttribute("href") === `#${current}`
      ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(markCurrent); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);

  // Icons grow gently as the mouse gets close.
  if (matchMedia("(hover: hover)").matches && !calm.matches) {
    const size = (x) => links.forEach((a) => {
      const r = a.getBoundingClientRect();
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - r.left - r.width / 2) / 90);
      a.style.setProperty("--grow", (1 + near * 0.3).toFixed(3));
      a.style.width = `${44 + near * 8}px`;
    });
    dock.addEventListener("pointermove", (e) => size(e.clientX));
    dock.addEventListener("pointerleave", () => size(null));
  }

  /* ---------- Photo stack: drag or click to flip through ---------- */
  const stack = $("stack");
  let pile = hero.photos.map((src) => {
    const img = new Image();
    img.src = src; img.alt = ""; img.draggable = false;
    stack.append(img);
    return img;
  });
  const rest = (i) => `translate(${i * 7}px, ${i * 1.5}px) rotate(${i ? 1 + i * 4.5 : -1}deg) scale(${1 - i * 0.035})`;
  const arrange = () => pile.forEach((img, i) => { img.style.zIndex = pile.length - i; img.style.transform = rest(i); });
  let grab = null, busy = false, dragged = false;

  function flip(dx, dy) {
    if (busy || pile.length < 2) return arrange();
    busy = true;
    const top = pile[0];
    top.classList.remove("held");
    const far = Math.hypot(dx, dy) || 1, throwTo = Math.max(far, 120);
    top.style.transform = `translate(${dx / far * throwTo}px, ${dy / far * throwTo}px) rotate(${dx * 0.08 - 8}deg)`;
    setTimeout(() => { pile = [...pile.slice(1), top]; arrange(); busy = false; }, calm.matches ? 0 : 210);
  }
  stack.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (e.button || busy) return;
    grab = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
    stack.setPointerCapture(e.pointerId);
  });
  stack.addEventListener("pointermove", (e) => {
    if (!grab) return;
    grab.dx = e.clientX - grab.x; grab.dy = e.clientY - grab.y;
    if (Math.hypot(grab.dx, grab.dy) > 5) dragged = true;
    if (!dragged) return;
    pile[0].classList.add("held");
    pile[0].style.transform = `translate(${grab.dx}px, ${grab.dy}px) rotate(${grab.dx * 0.06 - 1}deg)`;
  });
  const letGo = (e) => {
    if (!grab) return;
    const { dx, dy } = grab;
    grab = null;
    pile[0].classList.remove("held");
    if (dragged && e.type === "pointerup" && Math.hypot(dx, dy) > 60) flip(dx, dy); else if (dragged) arrange();
  };
  stack.addEventListener("pointerup", letGo);
  stack.addEventListener("pointercancel", letGo);
  stack.addEventListener("click", () => { if (!dragged) flip(-70, 90); dragged = false; });

  /* ---------- Start ---------- */
  // Shrink the badge name if it is long, so any name fits its strip.
  function fitBadge() {
    for (const el of [$("badge-hello"), $("badge-name")]) {
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize);
      while (el.scrollWidth > el.clientWidth && size > 9) el.style.fontSize = `${--size}px`;
    }
  }
  if (!calm.matches) document.documentElement.classList.add("motion");
  arrange();
  showCategory(0);
  reveal(document);
  markCurrent();
  fitBadge();
  document.fonts?.ready.then(fitBadge);
  addEventListener("resize", fitBadge);
  startLanyard();
})();
