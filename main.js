(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Game cards
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  for (const p of window.PROJECTS) {
    const card = el("article", "game reveal" + (p.featured ? " featured" : ""));
    card.dataset.category = p.category;
    card.dataset.filters = [p.category, ...p.tags.map((t) => t.toLowerCase())].join(" ");

    const thumb = el("div", "thumb");
    const img = el("img");
    img.src = "images/" + p.slug + ".webp";
    img.alt = p.title + " screenshot";
    img.width = 960;
    img.height = 540;
    img.loading = "lazy";
    thumb.append(img);
    if (p.madeWith) thumb.append(el("span", "badge", "Made with " + p.madeWith));

    const tags = el("div", "chips");
    p.tags.forEach((t) => tags.append(el("span", "", t)));

    const body = el("div", "body");
    body.append(el("h3", "", p.title), el("p", "", p.description), tags);
    const a = el("a", "play", "▶ Play now");
    a.href = "play.html?game=" + p.slug;
    a.setAttribute("aria-label", "Play " + p.title);
    body.append(a);

    card.append(thumb, body);
    $("#games").append(card);
  }

  // Filters
  $(".filters").addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const filter = button.dataset.filter;
    $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    $$(".game").forEach((card) => {
      card.hidden = filter !== "all" && !card.dataset.filters.split(" ").includes(filter);
      card.classList.add("in");
    });
  });

  // Mobile menu
  const menu = $(".menu");
  const links = $(".nav nav");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
  };
  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", () => setMenu(false));

  // Copy email
  $("#copy").addEventListener("click", async (e) => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      button.textContent = "Copied ✓";
    } catch {
      button.textContent = button.dataset.email;
    }
  });

  $("#year").textContent = new Date().getFullYear();

  // Scroll reveal
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    $$(".reveal").forEach((n) => observer.observe(n));
  }

  // Hero: a tiny physics playground
  const canvas = $("#arena");
  const ctx = canvas.getContext("2d");
  const hero = $(".hero");
  const colors = ["#7c5cff", "#22d3ee", "#ff5c8a", "#ffb020"];
  const pointer = { x: -999, y: -999 };
  let width = 0, height = 0, shapes = [], visible = true, last = 0;

  const rand = (min, max) => min + Math.random() * (max - min);

  const spawn = (x, y, burst) => ({
    x, y,
    vx: burst ? rand(-260, 260) : rand(-25, 25),
    vy: burst ? rand(-260, 260) : rand(-25, 25),
    size: rand(5, 14),
    angle: rand(0, Math.PI * 2),
    spin: rand(-1, 1),
    sides: [0, 3, 4, 6][Math.floor(rand(0, 4))],
    color: colors[Math.floor(rand(0, colors.length))],
    life: burst ? rand(2, 4) : Infinity
  });

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const oldWidth = width;
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (width !== oldWidth) {
      const count = Math.min(55, Math.floor(width / 22));
      shapes = Array.from({ length: count }, () => spawn(rand(0, width), rand(0, height)));
    }
    if (calm) draw(0);
  }

  function draw(dt) {
    ctx.clearRect(0, 0, width, height);
    for (const s of shapes) {
      const dx = s.x - pointer.x, dy = s.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 120 && distance > 0) {
        const push = (120 - distance) * 6 * dt;
        s.vx += (dx / distance) * push;
        s.vy += (dy / distance) * push;
      }
      // Ease fast shapes back to a gentle drift
      if (Math.hypot(s.vx, s.vy) > 35) {
        const drag = Math.pow(0.4, dt);
        s.vx *= drag;
        s.vy *= drag;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.angle += s.spin * dt;
      s.life -= dt;
      if (s.x < 0 || s.x > width) { s.vx *= -1; s.x = Math.max(0, Math.min(width, s.x)); }
      if (s.y < 0 || s.y > height) { s.vy *= -1; s.y = Math.max(0, Math.min(height, s.y)); }

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = Math.min(0.55, s.life);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (s.sides) {
        for (let i = 0; i < s.sides; i++) {
          const a = (i / s.sides) * Math.PI * 2;
          ctx.lineTo(Math.cos(a) * s.size, Math.sin(a) * s.size);
        }
        ctx.closePath();
      } else {
        ctx.arc(0, 0, s.size, 0, Math.PI * 2);
      }
      ctx.stroke();
      ctx.restore();
    }
    shapes = shapes.filter((s) => s.life > 0);
  }

  function loop(time) {
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;
    if (visible) draw(dt);
    requestAnimationFrame(loop);
  }

  const toLocal = (e) => {
    const box = canvas.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  hero.addEventListener("pointermove", (e) => Object.assign(pointer, toLocal(e)));
  hero.addEventListener("pointerleave", () => Object.assign(pointer, { x: -999, y: -999 }));
  hero.addEventListener("pointerdown", (e) => {
    if (calm || e.target.closest("a")) return;
    const { x, y } = toLocal(e);
    for (let i = 0; i < 14 && shapes.length < 200; i++) shapes.push(spawn(x, y, true));
  });

  addEventListener("resize", resize);
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(hero);
  resize();
  if (!calm) requestAnimationFrame(loop);
})();
