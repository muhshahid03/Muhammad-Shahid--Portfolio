// Theme toggle: follows the system by default, remembers a manual choice when storage allows.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}
  btn.addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    if (!current) current = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

// Screenshot switcher for each project.
document.querySelectorAll("[data-gallery]").forEach(function (project) {
  var shot = project.querySelector(".main-shot");
  var thumbs = project.querySelectorAll(".thumb");
  thumbs.forEach(function (t) {
    t.addEventListener("click", function () {
      shot.src = t.dataset.src;
      shot.alt = t.dataset.alt;
      if (shot.animate) shot.animate([{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" });
      thumbs.forEach(function (o) { o.classList.toggle("is-on", o === t); });
    });
  });
});

// Copy buttons in the contact list.
document.querySelectorAll(".copy").forEach(function (b) {
  b.addEventListener("click", function () {
    var text = b.dataset.copy;
    var done = function () {
      b.textContent = "Copied";
      setTimeout(function () { b.textContent = "Copy"; }, 1500);
    };
    try {
      navigator.clipboard.writeText(text).then(done, function () { b.textContent = "Select text"; });
    } catch (e) { b.textContent = "Select text"; }
  });
});

// Gallery to detail transition: a full-screen dark view with a loading ring, then the project fades in.
(function () {
  var box = document.getElementById("detail");
  if (!box || !box.showModal) return;
  var q = function (id) { return document.getElementById(id); };
  document.querySelectorAll("[data-gallery]").forEach(function (project) {
    var shot = project.querySelector(".main-shot");
    shot.addEventListener("click", function () {
      q("d-title").textContent = project.querySelector(".project-body h3").textContent;
      q("d-tags").innerHTML = project.querySelector(".tag-line").innerHTML;
      q("d-text").textContent = project.querySelector(".project-body p:not(.tag-line)").textContent;
      q("d-link").href = project.querySelector(".text-link").href;
      q("d-img").src = shot.src;
      q("d-img").alt = shot.alt;
      box.showModal();
      box.scrollTop = 0;
    });
  });
  q("d-back").addEventListener("click", function () { box.close(); });
})();

// Low-poly colour facets behind the hero. Slowly shifting, nudged by the pointer.
(function () {
  var cv = document.getElementById("facets");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var palette = [[10, 24, 46], [16, 38, 74], [24, 56, 108], [36, 78, 142], [18, 46, 90]];
  var cols = 16, rows = 7, pts = [], tris = [], W = 0, H = 0, mx = 0, my = 0, running = true;
  function seed() {
    pts = [];
    for (var r = 0; r <= rows; r++) for (var c = 0; c <= cols; c++) {
      pts.push({ x: (c + (Math.random() - .5) * .7) / cols, y: (r + (Math.random() - .5) * .7) / rows, z: Math.random() });
    }
    tris = [];
    for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) {
      var i = r2 * (cols + 1) + c2, k = i + cols + 1;
      tris.push([i, i + 1, k, Math.random()], [i + 1, k + 1, k, Math.random()]);
    }
  }
  function size() {
    var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function mix(t, v) {
    var f = t * (palette.length - 1), i = Math.floor(f), u = f - i, a = palette[i], b = palette[Math.min(i + 1, palette.length - 1)];
    return "rgb(" + [0, 1, 2].map(function (n) { return Math.round((a[n] + (b[n] - a[n]) * u) * v); }).join(",") + ")";
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    tris.forEach(function (tr) {
      var p = [pts[tr[0]], pts[tr[1]], pts[tr[2]]];
      var cx = (p[0].x + p[1].x + p[2].x) / 3, cy = (p[0].y + p[1].y + p[2].y) / 3;
      var phase = (Math.sin(t * .0004 + cx * 5 + cy * 3 + tr[3] * 2) + 1) / 2;
      var shade = .7 + tr[3] * .5;
      ctx.fillStyle = mix(phase, shade);
      ctx.beginPath();
      p.forEach(function (q, n) {
        var x = (q.x + mx * q.z * .02) * W, y = (q.y + my * q.z * .02) * H;
        n ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.closePath(); ctx.fill();
    });
  }
  function loop(t) { if (running) draw(t); requestAnimationFrame(loop); }
  seed(); size(); draw(0);
  addEventListener("resize", function () { size(); draw(0); });
  if (reduce) return;
  addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { running = en[0].isIntersecting; }).observe(cv);
  requestAnimationFrame(loop);
})();

// Highlight the current section in the top bar.
(function () {
  var links = document.querySelectorAll(".topbar nav a");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (a) {
        a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "experience", "projects", "skills", "services", "contact"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
})();

// Pointer effects (fine pointers only, skipped when the visitor prefers reduced motion).
(function () {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // 3D tilt on project screenshots.
  document.querySelectorAll(".main-shot").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 7).toFixed(2) + "deg) scale(1.015)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  });

  // Magnetic buttons: they lean toward the cursor.
  document.querySelectorAll(".hero .btn, .topbar .theme-toggle").forEach(function (b) {
    b.addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) * 0.25;
      var y = (e.clientY - (r.top + r.height / 2)) * 0.35;
      b.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    });
    b.addEventListener("pointerleave", function () { b.style.transform = ""; });
  });
})();

// Filters: highlight roles by tool, and filter projects by tool.
(function () {
  function tagsOf(el) {
    return Array.prototype.map.call(el.querySelectorAll(".tag-line span"), function (t) { return t.textContent.toLowerCase(); });
  }
  function matches(el, f) {
    if (!f) return true;
    f = f.toLowerCase();
    return tagsOf(el).some(function (t) { return t.indexOf(f) !== -1; });
  }
  document.querySelectorAll(".filters").forEach(function (bar) {
    var target = bar.getAttribute("data-filter-target");
    var chips = bar.querySelectorAll(".fchip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-f");
        chips.forEach(function (c) { c.classList.toggle("is-on", c === chip); });
        if (target === "jobs") {
          document.querySelectorAll(".job").forEach(function (job) {
            job.classList.toggle("is-dim", !matches(job, f));
            job.querySelectorAll(".tag-line span").forEach(function (t) {
              t.classList.toggle("is-hit", !!f && t.textContent.toLowerCase().indexOf(f.toLowerCase()) !== -1);
            });
          });
        } else {
          var items = document.querySelectorAll("#projects .project, #projects .card");
          var shown = 0;
          items.forEach(function (it) {
            var ok = matches(it, f);
            it.hidden = !ok;
            if (ok) { shown++; if (it.animate) it.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" }); }
          });
          var pair = document.querySelector("#projects .pair");
          if (pair) pair.hidden = !Array.prototype.some.call(pair.children, function (c) { return !c.hidden; });
          var count = document.getElementById("proj-count");
          if (count) count.textContent = f ? "Showing " + shown + " of " + items.length : "";
        }
      });
    });
  });
})();

// Back to top button.
(function () {
  var b = document.getElementById("to-top");
  if (!b) return;
  addEventListener("scroll", function () { b.classList.toggle("is-shown", scrollY > 700); }, { passive: true });
  b.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
})();

document.getElementById("year").textContent = new Date().getFullYear();

// Project filter chips.
(function () {
  var chips = document.querySelectorAll(".chipf");
  var items = document.querySelectorAll("#projects [data-cat]");
  var pair = document.getElementById("pair");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.dataset.filter;
      chips.forEach(function (o) { o.classList.toggle("is-on", o === c); });
      items.forEach(function (it) { it.hidden = !(f === "all" || it.dataset.cat === f); });
      if (pair) pair.hidden = !pair.querySelector("[data-cat]:not([hidden])");
    });
  });
})();

// Collapsible experience cards (all open by default).
(function () {
  document.querySelectorAll(".job-body").forEach(function (body) {
    var title = body.querySelector("h3"), where = body.querySelector(".where");
    if (!title || !where) return;
    var head = document.createElement("div");
    head.className = "job-head";
    title.parentNode.insertBefore(head, title);
    head.appendChild(title);
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "job-toggle"; btn.textContent = "Hide details"; btn.setAttribute("aria-expanded", "true");
    head.appendChild(btn);
    var more = document.createElement("div"), inner = document.createElement("div");
    more.className = "job-more"; inner.className = "job-inner"; more.appendChild(inner);
    while (where.nextSibling) inner.appendChild(where.nextSibling);
    where.parentNode.insertBefore(more, where.nextSibling);
    btn.addEventListener("click", function () {
      var closed = more.classList.toggle("is-closed");
      btn.textContent = closed ? "Show details" : "Hide details";
      btn.setAttribute("aria-expanded", String(!closed));
    });
  });
})();

// Back to top button.
(function () {
  var b = document.createElement("button");
  b.type = "button"; b.className = "to-top"; b.setAttribute("aria-label", "Back to top"); b.textContent = "↑";
  document.body.appendChild(b);
  b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  addEventListener("scroll", function () { b.classList.toggle("show", scrollY > 700); }, { passive: true });
})();


// Typing effect for the role line under the name.
(function () {
  var el = document.getElementById("typed");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var roles = ["Data Analyst", "Power BI Dashboards", "SQL and Python Analysis", "E-commerce Data Management"];
  var r = 0, c = roles[0].length, del = true;
  function tick() {
    var word = roles[r];
    if (del) { c--; el.textContent = word.slice(0, c); if (c === 0) { del = false; r = (r + 1) % roles.length; } setTimeout(tick, 38); }
    else { c++; el.textContent = roles[r].slice(0, c); if (c === roles[r].length) { del = true; setTimeout(tick, 1600); } else setTimeout(tick, 75); }
  }
  setTimeout(tick, 2600);
})();

// Contact form: builds an email in the visitor's own mail app (no server needed).
(function () {
  var f = document.getElementById("cform");
  if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var note = document.getElementById("fnote");
    if (!v("cf-msg")) { note.textContent = "Please write a message first."; return; }
    var body = v("cf-msg") + "\n\n" + (v("cf-name") ? "From: " + v("cf-name") + "\n" : "") + (v("cf-email") ? "Reply to: " + v("cf-email") : "");
    var url = "mailto:muhshahid03@gmail.com?subject=" + encodeURIComponent(v("cf-subject") || "Portfolio enquiry") + "&body=" + encodeURIComponent(body);
    note.textContent = "Opening your email app. If nothing opens, write to muhshahid03@gmail.com.";
    window.location.href = url;
  });
})();
