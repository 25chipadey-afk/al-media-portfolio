const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const ids = [
  "1OvqGeNVbgtTUQESCpCQvAsRi5ZLmLjrj",
  "1F199x5IPOqyF-mx5gcQJDQ9pzKhNnO0v",
  "1O0JzgvWnBlO4Wlip7BugPU12FcPRE409",
  "1UvrQxOfCHuBvsrFgHZL2dPn7U-Hz-hBc",
  "11GsvPoshjW1sbLZw3yE-zLKDEwTH8Etx",
  "1ZlBYJmuWrjSOtlZ5Tql_y5rYI8xxywfo",
  "1mOd674_2CaPunyQ2GCP03uA1vDvd6XbT",
  "1eGezqMoPMPKiwYtsndC3hZKNDrvnuilC",
  "1oIyIhXnb6wdC2fyJItRODXdU6TVysgfs",
  "1IibSNPCtyQQRhvptMNxiP7nQMCw2ujAp",
  "15M-3YQ1_jryDF0PpAdUATVJU7HpeKCyX",
  "1mtqSfvF6qxZo3Khaxk8hjaHlDBKQbTFn",
  "1LXtdxVUom04HWcZOpKBy0cKvkb9pXD26",
  "12pd9VVUqfL8SPOT1elMmkLLIOkZOcXXS",
  "1LrKKzjfTGjIZO3RHwTlPrpPNaYI-nn1Q",
  "1MNFfnJr1Vw1PNjStUH5VxxxjazNbi72Z",
  "1bxn6HVzqrJ2-5q8lN5PNCTNR6Mmzv0VV",
  "1wmVoZON_HelADb5VBLDhonluaus8DIBr",
  "1pjwTiSpIK-MX5UG3AGtqyS3iYUU83P3q",
  "1VgJ5XH17tHSHY95_ELCuTTCy5l_0CL1t",
  "1DbwYqZJl0Lqr-R-hLOldbsNJMhy1UKbP",
  "1RRFSAYJd2bL3M96z1yhYwnEG1p5845VP",
  "15IaahqlzzwoJYgnLOTxy1c2RfBO-BBOw",
  "19MEHs8gCLLGWlH72yjEB91OOa4UXX8PE",
  "117-csy1B95MHvbvnFjPBPnSeClDmlTYU",
  "1Lm3xWU-ZFEgl340u97iEe-AZphZAuEWL",
  "1D5pP9txk8ZUp3TL3X7WmoftqqKK3AoD8",
  "1lQsUMKkYcSckUn3D54P9x9_5Mhmlpa6-",
  "102Ov7AxNeL67llu3kwiRu2B1KtfQrbBh",
  "1y5l4bUoASfhhC5wGWx3ANpLFTfn5DXbK",
  "1KhXb8YNLWurhG6TCwDgi0qcZ1VwSyM8Q",
  "1yA80wKfM5b7bRUyWwKLFcUdCeNgyrQm3",
  "19xLrm0K_IRjIR_3kHmRmYHWRoKXAOJx7",
  "12LQeAgRFF1zinY-wHj_HtyiiH_f0mTDh",
  "1aKwBfyCI4RlNvxwjBTwA9zDUtR4JV2Dj",
  "1qW_piYe3qUIUJDbpLlj6PplqbZzUk0aQ",
  "1_11Dbjr4DrGjQ5nyEW0HlYrcH1yZNxwJ",
  "1KNACd-O4HTJQDOEd0h7otdtlZ33b9NTa",
  "1L3Ky8M3jP9QwbNqe7aDpmVM3AfMZykJa",
  "1bHY3Nf3GXdRuJ5dpX_ig6FvVuJcedXGy",
  "17xBqCFgYmnVlhgqr566c0q4Q2_3FJNbr",
  "1lt5t3ikYyDUPZcErWO8V1Ta59t6iTiX9",
  "1tXHISrIDXGL4e7CMIi-yKXuFgWmsXcZp",
  "1E11Ef3o4zGRLDt963MvW-IhybqaSvr1c",
  "10AAwb4dONQNNysJHzDxY7vkvt9pe1eNS",
  "1g3WRv8NweKG0l00wF8MYbOie4AJBzHBR",
  "1OivPP3-7WSUqfLlhUqGBsa7nlKFrkk3i",
  "1Re4k6OX5rtye0IDNF85d9NZ9n3-STC7z",
  "1HtYI8Ks0QVrRehyhIQ3F-I0aDhAUtyO1",
  "1Ayquynjt0oX8tgw8V31vh4q1e8v54NQ8",
  "1ccRgaE58tol-z6qB-3F5fIrn0L2XJxUu",
  "167JfZvAWN0lFlWoyFtB3zI3xsqDQeVcR",
  "1GvfoHC5P43jF0gN-14U9h8bEWaIH2Zgs",
  "1PTpQfP3G7Glkfgvyw5n330I5yIsqibFA",
  "1iyy1jLhiCSG1Eo8v-uAws274e-_taF2z",
  "1fKUnq-62rsomcO94KsNKGhotXR7Qosd2",
  "1DQIY1xdH2M0ifqg7IM4FxVMvyW7-bmBm",
  "1i4jpnnQoNXwDo1Ley4g205KNYJAkP6Up",
  "1mm7dyiHaoCPdHfPXmK584mFx9bavdJ6L",
];
const works = [
  3, 28, 37, 18, 33, 46, 5, 40, 32, 21, 38, 27, 14, 36, 43, 39, 30, 17, 34, 41,
  19, 48, 29, 7, 45, 31, 35, 49, 47, 42, 44, 2, 4, 13, 20, 23, 16, 11, 9, 12,
  15, 1, 0, 24, 6, 8, 10, 22, 50, 51, 52, 53, 54, 55, 56, 58,
];
const label = (i) =>
  filmTitles[i] ||
  (i === 3
    ? "Ankita & John"
    : i === 21
      ? "Dipali’s Haldi"
      : (i < 25 && i !== 2 && i !== 4 ? "Film " : "Photograph ") +
        String(works.indexOf(i) + 1).padStart(2, "0"));
const photo = (i) =>
    i === 58
      ? "assets/p58.png"
      : "assets/" + (filmTitles[i] ? "c" : "p") + i + ".jpg",
  reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (x) => Math.max(0, Math.min(1, x)),
  ease = (x) => x * x * (3 - 2 * x),
  range = (p, a, b) => ease(clamp((p - a) / (b - a)));
const dim = (el, x) => {
  el.style.opacity = x;
  el.style.visibility = x < 0.005 ? "hidden" : "visible";
};
const motion = $("#motion"),
  contact = $("#contact"),
  wheel = $("#wheel"),
  pause = $("#pause");
let active = 0,
  frame = 0,
  h = innerHeight,
  selection = works;
const isFilm = (i) => i < 25 && i !== 2 && i !== 4;
const featured = [
  28, 37, 33, 46, 40, 32, 38, 27, 36, 43, 39, 30, 34, 41, 48, 29, 45, 31, 35,
  47, 42, 44,
];

const panels = featured.map((id, j) => {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.dataset.project = id;
  tile.setAttribute("aria-label", label(id));
  tile.innerHTML =
    '<img decoding="async" draggable="false" src="assets/thumbs/' +
    id + '.webp' +
    '" alt=""><span>' +
    String(j + 1).padStart(2, "0") +
    "</span>";
  wheel.append(tile);
  return tile;
});
const sunset = $(".sunset"),
  flare = $(".flare"),
  sparks = $("#embers"),
  brush = sparks.getContext("2d");
const motes = Array.from({ length: 85 }, () => ({
  x: Math.random(),
  y: Math.random(),
  phase: Math.random() * 6.28,
  size: 0.4 + Math.random() * 1.4,
}));
let angle = 0.15,
  paused = reduced,
  last = 0,
  drag = null,
  ignore = false,
  raf = 0,
  radius = 0,
  speed = 0,
  px = 0,
  py = 0,
  tx = 0,
  ty = 0,
  elapsed = 0,
  width = 0,
  height = 0;
function paint() {
  const step = (2 * Math.PI) / panels.length;
  wheel.style.transform =
    "rotateX(" + (-10 + py * 2) + "deg) rotateY(" + px * 1.8 + "deg)";
  panels.forEach((tile, j) => {
    const a = angle + j * step,
      d = Math.cos(a),
      x = Math.sin(a);
    const visible = range(d, 0.08, 0.55);
    if (!visible && tile.style.opacity === "0") return;
    tile.style.transform =
      "translate3d(" +
      radius * x +
      "px,0," +
      radius * 0.68 * d +
      "px) rotateY(" +
      Math.atan2(0.68 * x, d) +
      "rad)";
    tile.style.opacity = visible;
    const enabled = visible > 0.4 && Math.abs(x) * radius > height * 0.11;
    tile.style.pointerEvents = enabled ? "auto" : "none";
    if (tile.tabIndex !== (enabled ? 0 : -1)) tile.tabIndex = enabled ? 0 : -1;
  });
}
const fabric = $("#wind").getContext("2d");
function windFrame(t) {
  fabric.clearRect(0, 0, 960, 1080);
  drawFabric(fabric, t);
}
windFrame(0.4);
// Two depths of backlit dust lifted from the rock beside the shoes.
const dust = document.createElement("canvas");
dust.width = dust.height = 64;
const dc = dust.getContext("2d");
const glow = dc.createRadialGradient(32,32,0,32,32,32);
glow.addColorStop(0, "#ffda95");
glow.addColorStop(.42, "#ffac524d");
glow.addColorStop(1, "#ff883300");
dc.fillStyle = glow;
dc.fillRect(0,0,64,64);
function groundDust() {
  for (let i = 0; i < 84; i++) {
    const side = i % 2 ? 1 : -1, haze = i < 22;
    const t = (elapsed * (.17 + (i % 7) * .017) + i * .618034) % 1;
    const depth = (i % 5) / 5;
    const x = width / 2 + height * (side * (.119 + .036 * Math.cos(i) + .085*t)
      + .045*t*t + .016*Math.sin(i + t*6) + px * depth * .018);
    const y = height * (.933 - (.055 + depth*.115)*t + .008*Math.sin(i*7+t*9));
    const r = height * (haze ? .035 + .055*t : .0017 + .004*depth);
    brush.globalAlpha = Math.sin(Math.PI*t) * (haze ? .145 : .72);
    const ry = haze ? r*.45 : r;
    brush.drawImage(dust, x-r, y-ry, r*2, ry*2);
  }
  brush.globalAlpha = 1;
}
function atmosphere(dt) {
  windFrame(elapsed + 0.4);
  elapsed += dt * 0.001;
  brush.clearRect(0, 0, width, height);
  brush.fillStyle = "#ffce80";
  for (const p of motes) {
    const t = elapsed * (0.023 + p.size * 0.014) + p.y,
      y = height * (1 - (t % 1));
    const x = p.x * width + Math.sin(t * 8 + p.phase) * 26 + px * p.size * 11;
    brush.globalAlpha =
      0.8 *
      Math.sin(Math.PI * (t % 1)) *
      (0.67 + 0.33 * Math.cos(elapsed * 2 + p.phase));
    brush.beginPath();
    brush.ellipse(x, y, p.size * 0.52, p.size * 1.2, 0.5, 0, Math.PI * 2);
    brush.fill();
  }
  groundDust();
  flare.style.transform =
    "translate3d(" +
    width * (0.5 + px * 0.5) +
    "px," +
    height * (0.5 + py * 0.5) +
    "px,0)";
}
sunset.onpointermove = (e) => {
  if (reduced || e.pointerType !== "mouse" || paused) return;
  const rect = sunset.getBoundingClientRect();
  tx = ((e.clientX - rect.left) * 2) / width - 1;
  ty = ((e.clientY - rect.top) * 2) / height - 1;
  flare.style.opacity = 1;
};
sunset.onpointerleave = () => {
  tx = ty = 0;
  flare.style.opacity = 0;
};
function tick(now) {
  raf = 0;
  if (
    paused ||
    drag ||
    dialog.open ||
    $("#screening").open ||
    scrollY >= h ||
    wheel.querySelector(":focus-visible")
  ) {
    last = 0;
    return;
  }
  const dt = last ? Math.min(48, now - last) : 0;
  last = now;
  const k = 1 - Math.exp(-dt / 310);
  px += (tx - px) * k;
  py += (ty - py) * k;
  // Integrate exponential easing so drag release travels the same distance at any refresh rate.
  const target = wheel.matches(":hover") ? -0.000026 : -0.000073;
  const coast = Math.abs(speed) > 0.00011 ? 285 : 550;
  const delta = (target - speed) * (1 - Math.exp(-dt / coast));
  angle += target * dt - delta * coast;
  speed += delta;
  paint();
  if (!reduced) {
    effectTime += dt;
    if (effectTime >= 32) {
      atmosphere(effectTime);
      effectTime = 0;
    }
  }
  raf = requestAnimationFrame(tick);
}
let effectTime = 0;
function start() {
  if (!raf) raf = requestAnimationFrame(tick);
}
function state() {
  if (paused) {
    flare.style.opacity = 0;
    speed = 0;
  }
  pause.textContent = paused ? "▶" : "Ⅱ";
  pause.setAttribute("aria-label", paused ? "Play carousel" : "Pause carousel");
  start();
}
pause.onclick = () => {
  paused = !paused;
  state();
};
wheel.onfocusout = start;
wheel.addEventListener("pointerleave", start);
wheel.onpointerdown = (e) => {
  drag = {
    x: e.clientX,
    a: angle,
    t: e.timeStamp,
    last: e.clientX,
    velocity: 0,
  };
  ignore = false;
};
wheel.onpointermove = (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (ignore || Math.abs(dx) > 6) {
    ignore = true;
    wheel.setPointerCapture(e.pointerId);
    const dt = Math.max(4, e.timeStamp - drag.t);
    const sample = (e.clientX - drag.last) / (radius * dt);
    drag.velocity += (sample - drag.velocity) * (1 - Math.exp(-dt / 65));
    drag.last = e.clientX;
    drag.t = e.timeStamp;
    angle = drag.a + dx / radius;
    paint();
  }
};
function release(e) {
  if (drag && ignore) {
    speed =
      paused || e.type === "pointercancel"
        ? 0
        : 0.00084 *
          Math.tanh(drag.velocity / 0.00084) *
          Math.exp(-(e.timeStamp - drag.t) / 80);
  }
  drag = null;
  start();
}
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);
wheel.addEventListener(
  "click",
  (e) => {
    if (ignore && e.detail) {
      e.stopPropagation();
      ignore = false;
    }
  },
  true,
);
const grid = $("#grid"),
  more = $("#more");
let count = 0,
  filter = "Highlights";
const highlights = [3, 37, 28, 33, 21, 46, 5, 32, 38, 18, 40, 27];
function fill() {
  const items =
    filter === "Highlights"
      ? highlights
      : works.filter((i) => isFilm(i) === (filter === "Films"));
  items.slice(count, count + 6).forEach((id) => {
    const b = document.createElement("button");
    b.dataset.project = id;
    b.innerHTML =
      '<img loading="lazy" src="' +
      photo(id) +
      '" alt=""><span>' +
      (isFilm(id) ? "▶ &nbsp; " : "") +
      label(id) +
      " <b>↗</b></span>";
    grid.append(b);
  });
  count += 6;
  more.hidden = count >= items.length;
  requestDraw();
}
all("#filters button").forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.textContent;
      count = 0;
      grid.replaceChildren();
      all("#filters button").forEach((el) =>
        el.setAttribute("aria-pressed", el === b),
      );
      fill();
    }),
);
more.onclick = fill;
const ring = $("#ring"),
  card = $(".card"),
  shade = $(".shade");
works.slice(0, 8).forEach((n, i) => {
  const b = ring.appendChild(document.createElement("button"));
  b.dataset.project = n;
  b.dataset.src = photo(n);
  b.setAttribute("aria-label", label(n));
});
const ringLoader = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  for (const b of ring.children) b.style.backgroundImage = "url(" + b.dataset.src + ")";
  observer.disconnect();
}, {rootMargin:"700px"});
ringLoader.observe(contact);
function overlay(el) {
  for (let item of [ring, card, shade]) {
    let show = item === el || (item === shade && !!el);
    item.classList.toggle("visible", show);
    item.inert = !show;
  }
}
overlay();
for (let [trigger, el] of [
  [$("#gallery"), ring],
  [$("#profile"), card],
]) {
  trigger.onclick = (e) =>
    overlay(el.inert || e.pointerType === "mouse" ? el : null);
  trigger.onpointerenter = (e) => {
    if (e.pointerType === "mouse") overlay(el);
  };
}
shade.onclick = () => overlay();
document.onkeydown = (e) => {
  if (e.key === "Escape") overlay();
};
const dialog = $("dialog");
function project(id, featuredFilm = false) {
  active = selection.indexOf(id);
  const link = "https://drive.google.com/file/d/" + ids[id];
  $("dialog a").href = link + "/view";
  $("dialog span").textContent = label(id);
  const story = stories.find(
    (item) =>
      item.films.includes(id) ||
      item.images.includes(photo(id).split("/").pop()),
  );
  const related = $("#related");
  related.hidden = !story;
  if (story) related.href = "stories/" + story.slug + ".html";
  $("#media").innerHTML =
    featuredFilm && id === 3
      ? '<video controls playsinline poster="assets/c3.jpg" src="assets/ankita-john.mp4"></video>'
      : id < 25 && id !== 2 && id !== 4
      ? '<iframe title="AL Media film" src="' +
        link +
        '/preview" allow="fullscreen; autoplay" allowfullscreen></iframe>'
      : '<img src="' + photo(id) + '" alt="' + label(id) + '">';
  if (!dialog.open) dialog.showModal();
  $("#media video")?.play().catch(() => {});
  document.body.style.overflow = "hidden";
}
dialog.onclose = () => {
  $("#media").replaceChildren();
  start();
  document.body.style.overflow = "";
};
$("dialog button").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
$(".back").onclick = () =>
  project(selection[(active + selection.length - 1) % selection.length]);
$(".forward").onclick = () =>
  project(selection[(active + 1) % selection.length]);
function go(name) {
  const pos = {
    home: 0,
    work: $("#work").offsetTop,
    stories: $("#stories").offsetTop,
    motion: motion.offsetTop + 0.68 * (motion.offsetHeight - h),
    contact: contact.offsetTop,
  };
  scrollTo({ top: pos[name], behavior: reduced ? "instant" : "smooth" });
  $("nav").classList.remove("show");
  overlay();
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  if (b?.dataset.go) go(b.dataset.go);
  if (b?.dataset.project) {
    selection = b.closest("#grid")
      ? filter === "Highlights"
        ? highlights
        : works.filter((i) => isFilm(i) === (filter === "Films"))
      : b.closest("#wheel")
        ? featured
        : works;
    project(+b.dataset.project, !!b.closest(".beam"));
  }
});
const cursor = $("#cursor");
let cx,
  cy,
  mx,
  my,
  follow = 0;
function trackPointer() {
  cx += (mx - cx) * 0.29;
  cy += (my - cy) * 0.29;
  cursor.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
  follow =
    Math.abs(mx - cx) + Math.abs(my - cy) > 0.3
      ? requestAnimationFrame(trackPointer)
      : 0;
}
document.onpointermove = (e) => {
  if (e.pointerType !== "mouse") return;
  let v = e.target.closest(".tile,#grid button");
  cursor.style.visibility = "visible";
  mx = e.clientX;
  my = e.clientY;
  if (cx === undefined || reduced) {
    cx = mx;
    cy = my;
  }
  if (!follow) trackPointer();
  cursor.classList.toggle("view", !!v);
  cursor.textContent = v ? "VIEW" : "";
};
document.documentElement.onmouseleave = () =>
  (cursor.style.visibility = "hidden");
function requestDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}
function draw() {
  frame = 0;
  const y = scrollY;
  if (y < h) start();
  const q = reduced
    ? 0.65
    : clamp((y - motion.offsetTop) / (motion.offsetHeight - h));
  let cone = range(q, 0.14, 0.49),
    full = range(q, 0.82, 1),
    left = 33 * (1 - full),
    right = 33 + 67 * cone,
    top = 45 * (1 - cone);
  $(".beam").style.clipPath =
    "polygon(" +
    left +
    "% " +
    45 * (1 - full) +
    "%," +
    right +
    "% " +
    top +
    "%," +
    right +
    "% " +
    (100 - top) +
    "%," +
    left +
    "% " +
    (100 - 45 * (1 - full)) +
    "%)";
  for (let el of all(".beam>*"))
    dim(el, range(q, 0.42, 0.57) * (1 - range(q, 0.8, 0.93)));
  $("time").textContent =
    "00:00:0" +
    Math.floor(q * 9) +
    ":" +
    String(Math.floor(q * 216) % 24).padStart(2, "0");
  const section =
    y > $("#booking").offsetTop - h * 0.4
      ? "contact"
      : y >= $("#stories").offsetTop - h * 0.3
        ? "stories"
        : y > h * 0.65
          ? "work"
          : "home";
  all("nav button").forEach((el) =>
    el.classList.toggle("active", el.dataset.go === section),
  );
  if (section !== "contact") overlay();
}
function resize() {
  h = $("#opening").offsetHeight;
  radius = wheel.clientWidth / 2;
  width = sunset.clientWidth;
  height = sunset.clientHeight;
  sparks.width = width;
  sparks.height = height;
  paint();
  all("#ring button").forEach(
    (b, i) =>
      (b.style.transform =
        "rotateY(" +
        i * 45 +
        "deg) translateZ(" +
        b.offsetWidth * 1.22 +
        "px)"),
  );
  requestDraw();
}
addEventListener("resize", resize);
addEventListener("scroll", requestDraw, { passive: true });
fill();
state();
resize();
