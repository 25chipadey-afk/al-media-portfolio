(() => {
  const intro = $("#intro");
  if (!intro.hidden) {
    const startTime = performance.now();
    const images = ["solar.webp", "ayush-face.webp", "clean-suit.webp"].map(src => {
      const image = new Image();
      image.src = "assets/" + src;
      return image.decode();
    });
    const tasks = [...images, document.fonts.ready,
      ...panels.filter(tile => tile.style.opacity !== "0").map(tile => tile.querySelector("img").decode())];
    let ready = 0;
    const advance = () => ready++;
    tasks.forEach(p => p.then(advance, advance));
    const skip = () => { intro.hidden = true; };
    function progress(now) {
      if (intro.hidden) return;
      const elapsed = now - startTime;
      const value = Math.floor(100 * Math.min(1, elapsed / 800, ready / tasks.length));
      intro.querySelector("output").value = String(value).padStart(2, "0") + "%";
      intro.style.setProperty("--progress", value + "%");
      if (value < 100 && elapsed < 2500) requestAnimationFrame(progress);
      else intro.animate([{opacity:1}, {opacity:0}], {duration:420, fill:"both"}).finished.then(skip);
    }
    requestAnimationFrame(progress);
    for (const event of ["pointerdown","keydown","scroll"])
      addEventListener(event, skip, {once:true, passive:true});
  }

  // Schedule a sparse original pad and bell motif only after explicit opt-in.
  const button = $("#sound");
  let audio, master, timer, suspend, on = false, bar = 0, next = 0;
  const chords = [[50,57,61,66],[45,52,59,64],[47,54,57,62],[43,50,57,59]];
  function tone(key, time, length, level, attack) {
    const source = audio.createOscillator(), envelope = audio.createGain();
    source.frequency.value = 440 * 2 ** ((key-69)/12);
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(level, time + attack);
    envelope.gain.exponentialRampToValueAtTime(.0001, time + length);
    source.connect(envelope).connect(master);
    source.start(time);
    source.stop(time + length);
  }
  function schedule() {
    if (next > audio.currentTime + .45) return;
    next = Math.max(next, audio.currentTime + .02);
    const chord = chords[bar++ % chords.length];
    chord.forEach((key, i) => tone(key, next + i*.14, 9, .048, 1.7));
    tone(chord[2]+12, next+.1, 4, .022, .04);
    tone(chord[3]+12, next+2.4, 3.7, .014, .05);
    next += 4.8;
  }
  function sync() {
    if (!audio) return;
    clearTimeout(suspend);
    clearInterval(timer);
    const audible = on && !document.hidden && !screening.open && !dialog.open;
    master.gain.cancelScheduledValues(audio.currentTime);
    master.gain.setTargetAtTime(audible ? .65 : 0, audio.currentTime, audible ? .25 : .045);
    if (audible) {
      audio.resume().catch(() => { on = false; update(); });
      schedule();
      timer = setInterval(schedule, 220);
    } else suspend = setTimeout(() => audio.suspend(), 320);
  }
  function place() {
    const target = on && scrollY > h*.65 ? document.body : $("#opening");
    if (target !== button.parentNode) target.append(button);
  }
  function update() {
    button.setAttribute("aria-pressed", String(on));
    place();
    sync();
  }
  button.onclick = () => {
    if (!audio) {
      audio = new AudioContext();
      master = audio.createGain();
      master.gain.value = 0;
      master.connect(audio.destination);
    }
    on = !on;
    update();
  };
  document.addEventListener("click", e => {
    if (on && !dialog.open && !screening.open && e.target.closest("nav button,#filters button,#allStories"))
      tone(81, audio.currentTime, .42, .022, .012);
  });
  const observer = new MutationObserver(sync);
  for (const modal of [screening,dialog]) observer.observe(modal, {attributes:true,attributeFilter:["open"]});
  document.addEventListener("visibilitychange", sync);
  addEventListener("scroll", place, {passive:true});
  addEventListener("resize", place);
})();
