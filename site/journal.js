const screening = $("#screening"),
  video = screening.querySelector("video");
const quality = $("#quality");
function loadQuality() {
  const position = video.currentTime;
  const playing = !video.paused;
  video.preload = "metadata";
  video.src = quality.value === "1080" ? "assets/showreel.mp4" :
    "assets/reel-" + quality.value + ".mp4";
  video.onloadedmetadata = () => {
    if (screening.open && position) video.currentTime = position;
  };
  if (playing) video.play().catch(() => {});
}
quality.onchange = loadQuality;
$("#watch").onclick = () => {
  if (!video.getAttribute("src")) {
    const net = navigator.connection;
    const slow = net?.saveData || /2g|3g/.test(net?.effectiveType) || net?.downlink < 2;
    quality.value = slow ? "360" : innerWidth <= 800 || net?.downlink < 7 ? "540" : "1080";
    loadQuality();
  }
  screening.showModal();
  document.body.style.overflow = "hidden";
  video.play().catch(() => {});
};
screening.querySelector("button").onclick = () => screening.close();
screening.onclick = (e) => {
  if (e.target === screening) screening.close();
};
screening.onclose = () => {
  start();
  video.pause();
  video.currentTime = 0;
  document.body.style.overflow = "";
};
const compare = $(".compare");
compare.querySelector("input").oninput = (e) =>
  compare.style.setProperty("--split", e.target.value + "%");
const dateField = $("#enquiry input[type=date]");
function localDate() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
dateField.min = localDate();
for (const form of all(".journal form")) {
  form.onsubmit = (e) => {
    e.preventDefault();
    if (form.id === "enquiry") dateField.min = localDate();
    for (const field of form.querySelectorAll("input[required],textarea")) {
      field.setCustomValidity(
        field.value.trim() ? "" : "Please enter a value.",
      );
      field.oninput = () => field.setCustomValidity("");
    }
    if (!form.reportValidity()) return;
    const v = Object.fromEntries(new FormData(form));
    let message =
      form.id === "review"
        ? [
            "AL Media review from " + v.name,
            v.message,
            v.permission
              ? "You can publish my name and review."
              : "Private feedback only.",
          ]
        : [
            "Hi Ayush, I’m " + v.name + ". Are you available?",
            "Date: " + v.date,
            "Venue: " + v.location,
            "Coverage: " + v.service,
            "Budget: " + (v.budget ? "₹" + v.budget : "To be discussed"),
          ];
    window.open(
      "https://wa.me/919302711129?text=" +
        encodeURIComponent(message.join("\n")),
      "_blank",
      "noopener",
    );
  };
}
for (const { name, quote } of approvedReviews) {
  const block = document.createElement("blockquote"),
    cite = document.createElement("cite");
  block.textContent = quote;
  cite.textContent = name;
  block.append(cite);
  $("#quotes").append(block);
}
const expand = $("#allStories");
for (const [index, entry] of stories.entries()) {
  const a = document.createElement("a");
  a.href = "stories/" + entry.slug + ".html";
  a.innerHTML =
    '<img loading="lazy" src="assets/' +
    entry.images[0] +
    '" alt=""><small>' +
    String(index + 1).padStart(2, "0") +
    " / " +
    entry.type +
    "</small><span>" +
    entry.title +
    " ↗</span>";
  $(".chapters").append(a);
  a.firstElementChild.style.viewTransitionName = "cover-" + entry.slug;
}
expand.onclick = () => {
  const open = $(".chapters").classList.toggle("expanded");
  expand.textContent = open ? "Fewer stories ↑" : "More stories ↓";
  expand.setAttribute("aria-expanded", open);
  if (!open) $("#stories").scrollIntoView();
};
if (location.hash === "#stories" || location.hash === "#booking")
  $(location.hash).scrollIntoView();
