document.addEventListener("DOMContentLoaded", function () {
  function siteAssetUrl(path) {
    const script = document.querySelector('script[src$="eye-mode.js"]');
    const base = script ? script.src : window.location.href;
    return new URL(path, base).href;
  }
  /* =========================
     ACASA
     ========================= */
  const homeButton = document.createElement("button");
  homeButton.className = "home-btn";
  homeButton.id = "homeBtn";
  homeButton.textContent = "🏠";
  document.body.appendChild(homeButton);

  homeButton.addEventListener("click", function () {
    window.location.href = siteAssetUrl("index.html");
  });

  /* =========================
     SUS / JOS PAGINA
     ========================= */
  const scrollTopButton = document.createElement("button");
  scrollTopButton.className = "scroll-nav-btn scroll-top-btn";
  scrollTopButton.id = "scrollTopBtn";
  scrollTopButton.type = "button";
  scrollTopButton.textContent = "↑";
  scrollTopButton.title = "Sus";
  document.body.appendChild(scrollTopButton);

  const scrollBottomButton = document.createElement("button");
  scrollBottomButton.className = "scroll-nav-btn scroll-bottom-btn";
  scrollBottomButton.id = "scrollBottomBtn";
  scrollBottomButton.type = "button";
  scrollBottomButton.textContent = "↓";
  scrollBottomButton.title = "Jos";
  document.body.appendChild(scrollBottomButton);

  scrollTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  scrollBottomButton.addEventListener("click", function () {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  });

  /* =========================
     MOD PRINCIPAL
     0 normal / 1 misty / 2 shader
     ========================= */
  const mainModeButton = document.createElement("button");
  mainModeButton.className = "main-mode-btn";
  mainModeButton.id = "mainModeBtn";
  // Butonul principal Normal/Misty/Shader este mutat in panoul Personalizare mai jos.

  const MAIN_MODES = ["normal", "misty", "shader"];
  let currentMainMode = localStorage.getItem("mainMode") || "normal";
  if (!MAIN_MODES.includes(currentMainMode)) currentMainMode = "normal";

  function updateMainModeButtonLabel() {
    if (currentMainMode === "normal") mainModeButton.textContent = "Normal";
    if (currentMainMode === "misty") mainModeButton.textContent = "Misty";
    if (currentMainMode === "shader") mainModeButton.textContent = "Shader";
  }

  /* =========================
     PERSONALIZARE / CONTAINER BUTOANE DREAPTA
     ========================= */
  const personalizationButton = document.createElement("button");
  personalizationButton.className = "personalization-toggle-btn";
  personalizationButton.id = "personalizationToggleBtn";
  personalizationButton.type = "button";
  personalizationButton.textContent = "Personalizare";
  personalizationButton.setAttribute("aria-controls", "topRightControls");
  document.body.appendChild(personalizationButton);

  const topRightControls = document.createElement("div");
  topRightControls.className = "top-right-controls is-hidden";
  topRightControls.id = "topRightControls";
  topRightControls.setAttribute("aria-hidden", "true");
  document.body.appendChild(topRightControls);
  topRightControls.appendChild(mainModeButton);

  let personalizationOpen = localStorage.getItem("personalizationOpen") === "true";

  function applyPersonalizationVisibility() {
    topRightControls.classList.toggle("is-hidden", !personalizationOpen);
    personalizationButton.classList.toggle("is-open", personalizationOpen);
    personalizationButton.setAttribute("aria-expanded", personalizationOpen.toString());
    topRightControls.setAttribute("aria-hidden", (!personalizationOpen).toString());
  }

  personalizationButton.addEventListener("click", function () {
    personalizationOpen = !personalizationOpen;
    localStorage.setItem("personalizationOpen", personalizationOpen.toString());
    applyPersonalizationVisibility();
  });

  applyPersonalizationVisibility();

  /* =========================
     VIDEO BACKGROUND
     ========================= */
  const videos = [
    siteAssetUrl("Video-uri/background1.mp4"),
    siteAssetUrl("Video-uri/background2.mp4"),
    siteAssetUrl("Video-uri/background3.mp4"),
    siteAssetUrl("Video-uri/background4.mp4"),
    siteAssetUrl("Video-uri/background5.mp4")
  ];

  const shaderBackgroundVideo = siteAssetUrl("Video-uri/Shaderbackground.mp4");
  const mistyBackgroundVideo = siteAssetUrl("Video-uri/Mistybackground.mp4");

  let currentVideo = parseInt(localStorage.getItem("bgVideoMode") || "0", 10);
  if (currentVideo < 0 || currentVideo >= videos.length) currentVideo = 0;

  let video = document.getElementById("global-bg-video");

  if (!video) {
    video = document.createElement("video");
    video.id = "global-bg-video";
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    document.body.prepend(video);
  }

  let source = video.querySelector("source");
  if (!source) {
    source = document.createElement("source");
    source.type = "video/mp4";
    video.appendChild(source);
  }

  const bgButton = document.createElement("button");
  bgButton.className = "bg-toggle-btn";
  bgButton.id = "bgToggleBtn";
  bgButton.textContent = "🖼️";
  topRightControls.appendChild(bgButton);

  function setVideoSource(src) {
    const currentSrc = source.getAttribute("src");
    if (currentSrc !== src) {
      source.setAttribute("src", src);
      video.load();
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  function applyBackgroundVideo(index) {
    currentVideo = index;
    localStorage.setItem("bgVideoMode", String(currentVideo));

    if (currentMainMode === "shader") {
      setVideoSource(shaderBackgroundVideo);
      return;
    }

    if (currentMainMode === "misty") {
      setVideoSource(mistyBackgroundVideo);
      return;
    }

    setVideoSource(videos[currentVideo]);
  }

  bgButton.addEventListener("click", function () {
    if (currentMainMode !== "normal") return;
    let next = currentVideo + 1;
    if (next >= videos.length) next = 0;
    applyBackgroundVideo(next);
  });

  /* =========================
     EYE MODE
     ========================= */
  const EYE_MODES = [
    { cls: "eye-mode-1" },
    { cls: "eye-mode-2" },
    { cls: "eye-mode-3" }
  ];

  const allEyeClasses = EYE_MODES.map(m => m.cls);

  const eyeButton = document.createElement("button");
  eyeButton.className = "eye-toggle-btn";
  eyeButton.id = "eyeToggleBtn";
  eyeButton.textContent = "👁️";
  topRightControls.appendChild(eyeButton);

  let currentEyeMode = parseInt(localStorage.getItem("eyeMode") || "1", 10);
  if (currentEyeMode < 1 || currentEyeMode > 3) currentEyeMode = 1;

  function applyEyeMode(mode) {
    currentEyeMode = mode;
    localStorage.setItem("eyeMode", String(mode));

    if (currentMainMode !== "normal") return;

    document.body.classList.remove(...allEyeClasses);
    document.body.classList.add(EYE_MODES[mode - 1].cls);
  }

  eyeButton.addEventListener("click", function () {
    if (currentMainMode !== "normal") return;
    currentEyeMode++;
    if (currentEyeMode > 3) currentEyeMode = 1;
    applyEyeMode(currentEyeMode);
  });

  /* =========================
     MUZICA CU CONTINUARE REALA
     ========================= */
  const tracks = [
    null,
    siteAssetUrl("Sunete/pian.mp3"),
    siteAssetUrl("Sunete/scifi.mp3"),
    siteAssetUrl("Sunete/horror.mp3"),
    siteAssetUrl("Sunete/happy.mp3")
  ];

  const shaderMusicTrack = siteAssetUrl("Sunete/Shadermusic.mp3");
  const mistyMusicTrack = siteAssetUrl("Sunete/Mistymusic.mp3");

  let currentTrack = parseInt(localStorage.getItem("musicMode") || "1", 10);
  if (currentTrack < 0 || currentTrack > 4) currentTrack = 1;

  const audio = document.createElement("audio");
  audio.id = "globalBgMusic";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.18;
  document.body.appendChild(audio);

  const musicButton = document.createElement("button");
  musicButton.className = "music-toggle-btn";
  musicButton.id = "musicToggleBtn";
  topRightControls.appendChild(musicButton);

  function updateMusicButtonLabel() {
    musicButton.textContent = "🎵:" + currentTrack;
  }

  function getWantedMusicSrc() {
    if (currentMainMode === "shader") return shaderMusicTrack;
    if (currentMainMode === "misty") return mistyMusicTrack;
    if (currentTrack === 0) return null;
    return tracks[currentTrack];
  }

  function getMusicStorageKeyForSrc(src) {
    if (!src) return null;
    return "music_pos::" + src;
  }

  function saveCurrentMusicState() {
    try {
      const src = audio.getAttribute("src");
      if (src) {
        const key = getMusicStorageKeyForSrc(src);
        if (key && Number.isFinite(audio.currentTime)) {
          localStorage.setItem(key, String(audio.currentTime));
        }
        localStorage.setItem("music_last_src", src);
      }

      localStorage.setItem("music_was_playing", (!audio.paused).toString());
      localStorage.setItem("musicMode", String(currentTrack));
      localStorage.setItem("mainMode", currentMainMode);
    } catch (e) {}
  }

  function getSavedTimeForSrc(src) {
    try {
      const key = getMusicStorageKeyForSrc(src);
      if (!key) return 0;
      const raw = localStorage.getItem(key);
      if (!raw) return 0;
      const num = parseFloat(raw);
      return Number.isFinite(num) ? num : 0;
    } catch (e) {
      return 0;
    }
  }

  async function setAudioSource(src, shouldTryPlay = true) {
    if (!src) {
      saveCurrentMusicState();
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      return;
    }

    const previousSrc = audio.getAttribute("src");
    const srcChanged = previousSrc !== src;
    const savedTime = getSavedTimeForSrc(src);

    if (srcChanged) {
      audio.pause();
      audio.src = src;
      audio.load();

      await new Promise((resolve) => {
        const done = () => resolve();
        audio.addEventListener("loadedmetadata", done, { once: true });
        audio.addEventListener("canplay", done, { once: true });
      });

      try {
        if (savedTime > 0 && savedTime < (audio.duration || Infinity)) {
          audio.currentTime = savedTime;
        }
      } catch (e) {}
    } else {
      try {
        if (savedTime > 0 && Math.abs(audio.currentTime - savedTime) > 1.5) {
          audio.currentTime = savedTime;
        }
      } catch (e) {}
    }

    if (shouldTryPlay) {
      try {
        await audio.play();
      } catch (e) {}
    }
  }

  async function applyMusicMode(trackIndex, shouldTryPlay = true) {
    currentTrack = trackIndex;
    localStorage.setItem("musicMode", String(currentTrack));
    const src = getWantedMusicSrc();

    if (!src) {
      await setAudioSource(null, false);
      updateMusicButtonLabel();
      return;
    }

    await setAudioSource(src, shouldTryPlay);
    updateMusicButtonLabel();
  }

  musicButton.addEventListener("click", async function () {
    if (currentMainMode !== "normal") return;
    saveCurrentMusicState();
    let next = currentTrack + 1;
    if (next > 4) next = 0;
    await applyMusicMode(next, true);
  });

  updateMusicButtonLabel();

  let firstInteractionDone = sessionStorage.getItem("musicUnlocked") === "1";
  const wasMusicPlayingBefore = localStorage.getItem("music_was_playing") === "true";

  async function unlockOrResumeMusic() {
    firstInteractionDone = true;
    sessionStorage.setItem("musicUnlocked", "1");
    const wantedSrc = getWantedMusicSrc();
    if (wantedSrc && audio.paused) {
      await refreshMainModeState(true);
    }
  }

  document.addEventListener("click", unlockOrResumeMusic);
  document.addEventListener("keydown", unlockOrResumeMusic);
  document.addEventListener("touchstart", unlockOrResumeMusic, { passive: true });

  setInterval(saveCurrentMusicState, 1000);
  audio.addEventListener("timeupdate", saveCurrentMusicState);
  window.addEventListener("beforeunload", saveCurrentMusicState);
  window.addEventListener("pagehide", saveCurrentMusicState);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) saveCurrentMusicState();
  });

  /* =========================
     MOUSE EFFECT
     0 off
     1 note
     2 sparkle
     3 firework
     4 laser
     ========================= */
  const mouseButton = document.createElement("button");
  mouseButton.className = "mouse-toggle-btn";
  mouseButton.id = "mouseToggleBtn";
  mouseButton.textContent = "🔥";
  topRightControls.appendChild(mouseButton);

  let currentMouseEffect = parseInt(localStorage.getItem("mouseEffectMode") || "1", 10);
  if (currentMouseEffect < 0 || currentMouseEffect > 4) currentMouseEffect = 1;

  function setMouseEffect(mode) {
    currentMouseEffect = mode;
    localStorage.setItem("mouseEffectMode", String(mode));
  }

  mouseButton.addEventListener("click", function () {
    if (currentMainMode !== "normal") return;
    let next = currentMouseEffect + 1;
    if (next > 4) next = 0;
    setMouseEffect(next);
  });

  setMouseEffect(currentMouseEffect);

  let lastEffectTime = 0;
  let lastLaserX = null;
  let lastLaserY = null;

  function spawnSparkle(x, y) {
    const el = document.createElement("div");
    el.className = "mouse-effect sparkle-dot";
    const size = 6 + Math.random() * 8;
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function spawnFirework(x, y) {
    for (let i = 0; i < 7; i++) {
      const piece = document.createElement("div");
      piece.className = "mouse-effect firework-piece";
      piece.style.left = x + "px";
      piece.style.top = y + "px";
      const angle = (Math.PI * 2 * i) / 7;
      const dist = 18 + Math.random() * 24;
      piece.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      piece.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 800);
    }
  }

  function spawnMusic(x, y) {
    const el = document.createElement("div");
    el.className = "mouse-effect music-note";
    const notes = ["♪", "♫", "♩", "♬"];
    el.textContent = notes[Math.floor(Math.random() * notes.length)];
    el.style.fontSize = 18 + Math.random() * 14 + "px";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function spawnLaser(x, y) {
    if (lastLaserX === null || lastLaserY === null) {
      lastLaserX = x;
      lastLaserY = y;
      return;
    }

    const dx = x - lastLaserX;
    const dy = y - lastLaserY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 8) return;

    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    const el = document.createElement("div");
    el.className = "mouse-effect laser-trail";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.width = Math.min(distance, 46) + "px";
    el.style.setProperty("--laser-angle", angle + "deg");
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 1200);

    lastLaserX = x;
    lastLaserY = y;
  }

  function spawnShaderDot(x, y) {
    const el = document.createElement("div");
    el.className = "mouse-effect shader-red-dot";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function spawnShaderBurst(x, y) {
    for (let i = 0; i < 8; i++) {
      const piece = document.createElement("div");
      piece.className = "mouse-effect shader-red-fire";
      piece.style.left = x + "px";
      piece.style.top = y + "px";
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 16 + Math.random() * 26;
      piece.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      piece.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 900);
    }
  }

  function spawnMistyDot(x, y) {
    const el = document.createElement("div");
    el.className = "mouse-effect misty-dot";
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function spawnMistyBurst(x, y) {
    for (let i = 0; i < 8; i++) {
      const piece = document.createElement("div");
      piece.className = "mouse-effect misty-bloom";
      piece.style.left = x + "px";
      piece.style.top = y + "px";
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 16 + Math.random() * 26;
      piece.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      piece.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 900);
    }
  }

  function createMouseEffect(x, y) {
    const now = Date.now();
    if (now - lastEffectTime < 28) return;
    lastEffectTime = now;

    if (currentMainMode === "shader") {
      spawnShaderDot(x, y);
      if (Math.random() < 0.24) spawnShaderBurst(x, y);
      return;
    }

    if (currentMainMode === "misty") {
      spawnMistyDot(x, y);
      if (Math.random() < 0.24) spawnMistyBurst(x, y);
      return;
    }

    if (currentMouseEffect === 0) return;
    if (currentMouseEffect === 1) spawnMusic(x, y);
    if (currentMouseEffect === 2) spawnSparkle(x, y);
    if (currentMouseEffect === 3) spawnFirework(x, y);
    if (currentMouseEffect === 4) spawnLaser(x, y);
  }

  document.addEventListener("mousemove", function (e) {
    createMouseEffect(e.clientX, e.clientY);
  });

  document.addEventListener("touchmove", function (e) {
    if (!e.touches || !e.touches[0]) return;
    createMouseEffect(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  /* =========================
     CURSOR
     0 off
     1 round
     2 plus
     3 diamond
     4 star
     ========================= */
  const cursorButton = document.createElement("button");
  cursorButton.className = "cursor-toggle-btn";
  cursorButton.id = "cursorToggleBtn";
  cursorButton.textContent = "🖱️";
  topRightControls.appendChild(cursorButton);

  let currentCursorMode = parseInt(localStorage.getItem("cursorMode") || "1", 10);
  if (currentCursorMode < 0 || currentCursorMode > 4) currentCursorMode = 1;

  const cursorDot = document.createElement("div");
  cursorDot.className = "custom-cursor-dot";
  document.body.appendChild(cursorDot);

  const cursorRing = document.createElement("div");
  cursorRing.className = "custom-cursor-ring";
  document.body.appendChild(cursorRing);

  const cursorShape = document.createElement("div");
  cursorShape.className = "custom-cursor-shape";
  document.body.appendChild(cursorShape);

  function clearCursorClasses() {
    document.body.classList.remove("cursor-mode-1", "cursor-mode-2", "cursor-mode-3", "cursor-mode-4");
  }

  function applyCursorMode(mode) {
    currentCursorMode = mode;
    localStorage.setItem("cursorMode", String(mode));

    clearCursorClasses();
    cursorShape.textContent = "";

    if (currentMainMode === "shader" || currentMainMode === "misty") return;

    if (mode === 1) {
      document.body.classList.add("cursor-mode-1");
    }

    if (mode === 2) {
      document.body.classList.add("cursor-mode-2");
      cursorShape.textContent = "✛";
    }

    if (mode === 3) {
      document.body.classList.add("cursor-mode-3");
      cursorShape.textContent = "◆";
    }

    if (mode === 4) {
      document.body.classList.add("cursor-mode-4");
      cursorShape.textContent = "✦";
    }
  }

  cursorButton.addEventListener("click", function () {
    if (currentMainMode !== "normal") return;
    let next = currentCursorMode + 1;
    if (next > 4) next = 0;
    applyCursorMode(next);
  });

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let shapeX = mouseX;
  let shapeY = mouseY;

  document.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    shapeX += (mouseX - shapeX) * 0.28;
    shapeY += (mouseY - shapeY) * 0.28;

    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";
    cursorShape.style.left = shapeX + "px";
    cursorShape.style.top = shapeY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const hoverTargets = "a, button, input, label, .link-box, .exam-card, .eval-card, .option";

  document.addEventListener("mouseover", function (e) {
    if (e.target.closest(hoverTargets)) {
      cursorRing.classList.add("cursor-grow");
      cursorShape.classList.add("cursor-grow");
    }
  });

  document.addEventListener("mouseout", function (e) {
    if (e.target.closest(hoverTargets)) {
      cursorRing.classList.remove("cursor-grow");
      cursorShape.classList.remove("cursor-grow");
    }
  });

  /* =========================
     APPLY MOD PRINCIPAL
     ========================= */
  async function refreshMainModeState(shouldTryPlay = true) {
    document.body.classList.remove("main-mode-normal", "main-mode-misty", "main-mode-shader");

    if (currentMainMode === "normal") {
      document.body.classList.add("main-mode-normal");
      document.body.classList.remove(...allEyeClasses);
      document.body.classList.add(EYE_MODES[currentEyeMode - 1].cls);
      clearCursorClasses();
      applyCursorMode(currentCursorMode);
      applyBackgroundVideo(currentVideo);
      await applyMusicMode(currentTrack, shouldTryPlay);
    }

    if (currentMainMode === "misty") {
      document.body.classList.add("main-mode-misty");
      document.body.classList.remove(...allEyeClasses);
      clearCursorClasses();
      setVideoSource(mistyBackgroundVideo);
      await setAudioSource(mistyMusicTrack, shouldTryPlay);
    }

    if (currentMainMode === "shader") {
      document.body.classList.add("main-mode-shader");
      document.body.classList.remove(...allEyeClasses);
      clearCursorClasses();
      setVideoSource(shaderBackgroundVideo);
      await setAudioSource(shaderMusicTrack, shouldTryPlay);
    }

    updateMainModeButtonLabel();
    updateMusicButtonLabel();
  }

  mainModeButton.addEventListener("click", async function () {
    saveCurrentMusicState();
    const idx = MAIN_MODES.indexOf(currentMainMode);
    currentMainMode = MAIN_MODES[(idx + 1) % MAIN_MODES.length];

    if (currentMainMode === "normal") {
      currentEyeMode = 1;
      currentVideo = 3;
      currentTrack = 4;
      localStorage.setItem("eyeMode", "1");
      localStorage.setItem("bgVideoMode", "3");
      localStorage.setItem("musicMode", "4");
    }

    localStorage.setItem("mainMode", currentMainMode);
    await refreshMainModeState(true);
  });

  /* =========================
     MESAJE
     ========================= */
  const reminderMessages = [
    "Sistem stabil. Continua executia.",
    "Progresul mare vine din cicluri mici si constante.",
    "Optimizare activa. Mentine ritmul.",
    "O singura sarcina terminata valoreaza mai mult decat zece incepute.",
    "Eficienta maxima: concentrare pe urmatorul pas clar.",
    "Construieste lin, nu haotic.",
    "Productivitatea reala inseamna continuitate, nu graba.",
    "Pastreaza fluxul de lucru curat.",
    "Resursele mintii trebuie dirijate inteligent.",
    "Fiecare repetare iti creste randamentul.",
    "Executie buna detectata. Continua.",
    "Mai putin zgomot. Mai mult progres.",
    "Fixeaza baza. Viteza vine dupa claritate.",
    "Un sistem bun elimina pierderea de timp.",
    "Mentine productia de atentie activa.",
    "Rezultatul mare se face din multe unitati mici.",
    "Nu forta. Optimizeaza.",
    "Consecventa bate impulsul de moment.",
    "Ai nevoie de ritm, nu de stres.",
    "Recapitularea este upgrade de eficienta."
  ];

  let reminderPopup = document.getElementById("reminderPopup");

  if (!reminderPopup) {
    reminderPopup = document.createElement("div");
    reminderPopup.id = "reminderPopup";
    reminderPopup.className = "reminder-popup";
    document.body.appendChild(reminderPopup);
  }

  function showReminderMessage() {
    const randomIndex = Math.floor(Math.random() * reminderMessages.length);
    reminderPopup.textContent = reminderMessages[randomIndex];
    reminderPopup.classList.add("show");

    setTimeout(() => {
      reminderPopup.classList.remove("show");
    }, 13500);
  }

  setTimeout(showReminderMessage, 5000);
  setInterval(showReminderMessage, 10 * 60 * 1000);

  /* =========================
     INIT
     ========================= */
  updateMainModeButtonLabel();
  applyEyeMode(currentEyeMode);
  applyCursorMode(currentCursorMode);
  refreshMainModeState(firstInteractionDone || wasMusicPlayingBefore);
});