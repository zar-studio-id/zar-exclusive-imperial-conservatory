(() => {
  "use strict";
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;
  const $ = (id) => document.getElementById(id);

  function esc(v) {
    return String(v || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function copyText(val, label) {
    navigator.clipboard?.writeText(val).then(
      () => showToast(`${label} disalin`),
      () => showToast(val)
    );
  }

  // Fallback .png -> .webp
  document.querySelectorAll("img.layer-img").forEach((img) => {
    img.addEventListener("error", function onErr() {
      if (this.dataset.triedFallback) return;
      this.dataset.triedFallback = "1";
      const src = this.getAttribute("src") || "";
      if (/\.png(\?.*)?$/i.test(src)) this.src = src.replace(/\.png(\?.*)?$/i, ".webp$1");
    });
  });

  if (cfg.noPhotoMode) document.body.classList.add("no-photo");

  // Tamu dari URL
  const toParam = new URLSearchParams(window.location.search).get("to") || new URLSearchParams(window.location.search).get("kepada");
  $("guestName").textContent = toParam ? toParam.trim() : "Nama Tamu";

  // Identitas
  document.title = `${cfg.couple.nickname} — ${cfg.themeName} | ${cfg.brand}`;
  $("coverMonogram").textContent = cfg.couple.monogram;
  $("heroMonogram").textContent = cfg.couple.monogram;
  if ($("waxLabel")) $("waxLabel").textContent = cfg.couple.monogram;
  $("coverHeadline").textContent = cfg.couple.headline;
  $("coverTitle").textContent = cfg.couple.nickname;
  $("heroNames").textContent = cfg.couple.nickname;
  $("closingTitle").textContent = cfg.couple.nickname;
  $("heroDate").textContent = cfg.couple.displayDate;

  // 2 foto bergantian otomatis di dalam sampul
  const coverPhotos = Array.isArray(cfg.couple.coverPhotos) ? cfg.couple.coverPhotos : [];
  const cSlideA = $("coverSlideA");
  const cSlideB = $("coverSlideB");
  if (cSlideA && cSlideB && coverPhotos.length) {
    let cIdx = 0;
    let cShowA = true;
    cSlideA.src = coverPhotos[0];
    cSlideA.classList.add("active");
    if (coverPhotos.length > 1) {
      cSlideB.src = coverPhotos[1];
      setInterval(() => {
        if ($("cover").classList.contains("opened")) return;
        cIdx = (cIdx + 1) % coverPhotos.length;
        const incoming = cShowA ? cSlideB : cSlideA;
        const outgoing = cShowA ? cSlideA : cSlideB;
        incoming.src = coverPhotos[cIdx];
        incoming.classList.add("active");
        outgoing.classList.remove("active");
        cShowA = !cShowA;
      }, 3800);
    }
  }

  $("closingPhoto").src = cfg.couple.closingPhoto || "";
  $("saveDateSection").style.backgroundImage = `url('${cfg.couple.saveDatePhoto || "assets/bg.webp"}')`;

  // Ayat suci resmi
  const v = cfg.verse || {};
  const vAr = $("verseArabic");
  if (vAr) {
    if (v.arabic) vAr.textContent = v.arabic;
    else vAr.classList.add("hidden");
  }
  $("quoteText").textContent = v.translation ? `“${v.translation}”` : "";
  $("quoteSource").textContent = v.source || "";

  // Mempelai
  $("bridePhoto").src = cfg.couple.bride.photo;
  $("brideNick").textContent = cfg.couple.bride.nick;
  $("brideName").textContent = cfg.couple.bride.fullName;
  $("brideParent").textContent = cfg.couple.bride.parents;
  $("brideIg").textContent = cfg.couple.bride.instagram;
  $("brideIg").href = "https://instagram.com/" + cfg.couple.bride.instagram.replace(/^@/, "");

  $("groomPhoto").src = cfg.couple.groom.photo;
  $("groomNick").textContent = cfg.couple.groom.nick;
  $("groomName").textContent = cfg.couple.groom.fullName;
  $("groomParent").textContent = cfg.couple.groom.parents;
  $("groomIg").textContent = cfg.couple.groom.instagram;
  $("groomIg").href = "https://instagram.com/" + cfg.couple.groom.instagram.replace(/^@/, "");

  // Acara
  $("eventsStack").innerHTML = (cfg.events || []).map((ev, i) => `
    <div class="ev-card filigree-card anim reveal-arch" style="transition-delay:${i * 120}ms">
      <img src="assets/layer-7-frame-corner.png" class="layer-img fc fc-tl" alt="" aria-hidden="true" />
      <img src="assets/layer-7-frame-corner.png" class="layer-img fc fc-tr" alt="" aria-hidden="true" />
      <img src="assets/layer-7-frame-corner.png" class="layer-img fc fc-bl" alt="" aria-hidden="true" />
      <img src="assets/layer-7-frame-corner.png" class="layer-img fc fc-br" alt="" aria-hidden="true" />
      <span class="border-shimmer" aria-hidden="true"></span>
      <h3>${esc(ev.title)}</h3>
      <p class="ev-day">${esc(ev.day)}</p>
      <p class="ev-num">${esc(ev.dateNum)}</p>
      <p class="ev-my">${esc(ev.monthYear)}</p>
      <p class="ev-time">${esc(ev.time)}</p>
      <p class="ev-venue"><strong>${esc(ev.venue)}</strong></p>
      <p class="ev-addr">${esc(ev.address)}</p>
      <a class="btn-main btn-shimmer" href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
    </div>
  `).join("");

  // Live Streaming
  const ls = cfg.liveStream || {};
  if (!ls.enabled) {
    $("liveStreamSection").classList.add("hidden");
  } else {
    $("lsDate").textContent = ls.date;
    $("lsTime").textContent = ls.time;
    $("lsPlat").textContent = ls.platform;
    $("lsBtn").textContent = ls.label;
    $("lsBtn").href = ls.url;
  }

  // Dresscode (opsional)
  const dc = cfg.dresscode || {};
  if (!dc.enabled) {
    $("dresscodeSection").classList.add("hidden");
  } else {
    $("dcTitle").textContent = dc.title;
    $("dcDesc").textContent = dc.description;
    $("dcNote").textContent = dc.note;
    $("dcSwatches").innerHTML = (dc.swatches || []).map((s) => `
      <div class="swatch-item">
        <span class="swatch-dot" style="background:${esc(s.hex)}"></span>
        <span class="swatch-name">${esc(s.name)}</span>
      </div>
    `).join("");
  }

  // Love Story
  $("storyWrap").innerHTML = (cfg.story || []).map((s, i) => `
    <div class="s-item cons-mini-anim anim ${i % 2 === 0 ? "reveal-right" : "reveal-rise"}" style="transition-delay:${i * 90}ms">
      <span>${esc(s.year)}</span>
      <h4>${esc(s.stage)}</h4>
      <p>${esc(s.text)}</p>
    </div>
  `).join("");

  // Video Landscape 16:9 di paling atas Galeri
  $("videoCaption").textContent = cfg.videoCaption || "";
  const vUrl = (cfg.videoLandscapeUrl || "").trim();
  if (vUrl && /youtube|youtu\.be/i.test(vUrl)) {
    $("videoStage").innerHTML = `<iframe src="${esc(vUrl)}" allowfullscreen loading="lazy" title="Video Pre-Wedding"></iframe>`;
  } else if (vUrl && /\.mp4/i.test(vUrl)) {
    $("videoStage").innerHTML = `<video src="${esc(vUrl)}" poster="${esc(cfg.videoPoster || "")}" controls playsinline></video>`;
  } else {
    $("videoStage").innerHTML = `
      <img src="${esc(cfg.videoPoster || "")}" alt="Pre-Wedding Film" loading="lazy" />
      <div class="video-overlay"><span class="video-pill">Slot Video Landscape 16:9</span></div>
    `;
  }

  // Galeri Kolase
  $("galleryGrid").innerHTML = (cfg.gallery || []).map((g, idx) => `
    <div class="g-frame cons-photo-anim ${esc(g.frame || "rect")} anim ${idx % 2 === 0 ? "reveal-left" : "reveal-right"}" data-idx="${idx}" style="transition-delay:${(idx % 2) * 80}ms">
      <img src="${esc(g.src)}" alt="${esc(g.caption || `Galeri ${idx + 1}`)}" loading="lazy" />
    </div>
  `).join("");

  const lb = $("lb");
  function openLB(idx) {
    const item = cfg.gallery[Number(idx)];
    if (!item) return;
    $("lbImg").src = item.src;
    $("lbCap").textContent = item.caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }
  $("galleryGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".g-frame");
    if (card) openLB(card.dataset.idx);
  });
  $("lbX").addEventListener("click", () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); });
  lb.addEventListener("click", (e) => { if (e.target === lb) { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); } });

  // Sampul Photo Album Koleksi (auto berganti) + Lightbox blur kiri/kanan
  const albumList = Array.isArray(cfg.album) ? cfg.album : [];
  if (albumList.length) {
    $("albumCoverCount").textContent = `${albumList.length} FOTO`;
    const imgA = $("albumCoverImgA");
    const imgB = $("albumCoverImgB");
    let coverIdx = 0;
    let showA = true;
    imgA.src = albumList[0].src;
    imgA.classList.add("active");
    setInterval(() => {
      if (!$("gallerySection").classList.contains("is-visible")) return;
      coverIdx = (coverIdx + 1) % albumList.length;
      const incoming = showA ? imgB : imgA;
      const outgoing = showA ? imgA : imgB;
      incoming.src = albumList[coverIdx].src;
      incoming.classList.add("active");
      outgoing.classList.remove("active");
      showA = !showA;
    }, 3200);

    const albumLb = $("albumLb");
    let albIdx = 0;
    function showAlbumPhoto(i) {
      albIdx = (i + albumList.length) % albumList.length;
      $("albImg").src = albumList[albIdx].src;
      $("albCap").textContent = albumList[albIdx].caption || "";
      $("albCounter").textContent = `${albIdx + 1} / ${albumList.length}`;
    }
    function openAlbum() { showAlbumPhoto(coverIdx); albumLb.classList.add("open"); albumLb.setAttribute("aria-hidden", "false"); }
    function closeAlbum() { albumLb.classList.remove("open"); albumLb.setAttribute("aria-hidden", "true"); }
    $("albumCoverBtn").addEventListener("click", openAlbum);
    $("albumCoverBtn").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAlbum(); } });
    $("albClose").addEventListener("click", closeAlbum);
    $("albPrev").addEventListener("click", (e) => { e.stopPropagation(); showAlbumPhoto(albIdx - 1); });
    $("albNext").addEventListener("click", (e) => { e.stopPropagation(); showAlbumPhoto(albIdx + 1); });
    albumLb.addEventListener("click", (e) => { if (e.target === albumLb) closeAlbum(); });
    let tx = 0;
    albumLb.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].clientX; }, { passive: true });
    albumLb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 45) showAlbumPhoto(albIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  // Gift (tanpa nomor WA/telepon klien)
  $("giftList").innerHTML = (cfg.gifts || []).map((g) => `
    <div class="gift-card cons-mini-anim">
      <div class="gc-top">
        <strong>${esc(g.bank)}</strong>
        <button class="copy-btn" type="button" data-copy="${esc(g.accountNumber.replace(/\s+/g, ""))}" data-label="${esc(g.bank)}">Copy</button>
      </div>
      <div style="font-size:15px;font-weight:700;letter-spacing:0.06em;">${esc(g.accountNumber)}</div>
      <div style="font-size:12px;color:#5c6d65;">a.n. ${esc(g.accountName)}</div>
    </div>
  `).join("");
  $("shipCard").innerHTML = `
    <div class="gc-top">
      <strong>Kirim Hadiah</strong>
      <button class="copy-btn" type="button" data-copy="${esc(cfg.shippingGift.address)}" data-label="Alamat">Copy</button>
    </div>
    <div style="font-size:12.5px;"><strong>${esc(cfg.shippingGift.recipient)}</strong></div>
    <div style="font-size:12px;color:#5c6d65;margin-top:4px;">${esc(cfg.shippingGift.address)}</div>
  `;
  $("giftBtn").addEventListener("click", () => $("giftDrawer").classList.toggle("open"));
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".copy-btn");
    if (b) copyText(b.dataset.copy, b.dataset.label);
  });

  $("heroSaveBtn").addEventListener("click", () => $("saveDateSection").scrollIntoView({ behavior: "smooth" }));

  // Auto-detect MP3 & synchronous play
  const audio = $("bgAudio");
  const musicBtn = $("musicBtn");
  let playing = false;

  function detectGitHubRepo() {
    if (cfg.audioRepo) return cfg.audioRepo;
    const host = window.location.hostname || "";
    const parts = window.location.pathname.split("/").filter(Boolean);
    if (host.endsWith(".github.io") && parts.length >= 1) return `${host.replace(/\.github\.io$/, "")}/${parts[0]}`;
    return "";
  }

  async function preloadCachedMp3() {
    let url = cfg.audioUrl || "";
    if (!url) {
      const repo = detectGitHubRepo();
      if (repo) {
        try {
          const r = await fetch(`https://api.github.com/repos/${repo}/contents/assets`, { cache: "no-store" });
          const files = await r.json();
          const mp3 = Array.isArray(files) ? files.find((f) => f && /\.mp3$/i.test(f.name || "")) : null;
          if (mp3) url = `assets/${encodeURIComponent(mp3.name)}`;
        } catch (_) {}
      }
    }
    if (!url) return;
    audio.src = url;
    try {
      const rr = await fetch(url, { cache: "force-cache" });
      if (rr.ok) audio.src = URL.createObjectURL(await rr.blob());
    } catch (_) {}
  }

  function attemptPlayNow() {
    if (!audio || !audio.src) return;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        playing = true;
        musicBtn.classList.add("playing");
        musicBtn.textContent = "\u266B";
      }).catch(() => {});
    }
  }

  musicBtn.addEventListener("click", () => {
    if (!audio.src) return;
    if (playing) {
      audio.pause();
      playing = false;
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "\u2715";
    } else {
      attemptPlayNow();
    }
  });

  // Opening gate trigger: Wax Seal crack -> double curtain open (double rAF)
  let gateStarted = false;
  $("openBtn").addEventListener("click", () => {
    if (gateStarted) return;
    gateStarted = true;
    attemptPlayNow();
    $("openBtn").classList.add("breaking");
    setTimeout(() => {
      $("cover").classList.add("opened");
      document.body.classList.remove("locked");
      requestAnimationFrame(() => requestAnimationFrame(() => $("heroStage").classList.add("play")));
      musicBtn.classList.add("visible");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 560);
  });

  // Parallax Scroll ringan (GPU translate3d)
  const heroWraps = Array.from(document.querySelectorAll("#heroStage .parallax-wrap")).map((el) => ({
    el, d: parseFloat(el.dataset.depth || "0.2")
  }));
  let heroH = window.innerHeight;
  window.addEventListener("resize", () => { heroH = window.innerHeight; }, { passive: true });
  let tick = false;
  let lastY = -1;
  window.addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y !== lastY && y <= heroH * 1.1) {
        lastY = y;
        for (let i = 0; i < heroWraps.length; i++) {
          heroWraps[i].el.style.transform = `translate3d(0, ${(y * heroWraps[i].d).toFixed(1)}px, 0)`;
        }
      }
      tick = false;
    });
  }, { passive: true });

  // Strict Offscreen Animation Pause (60fps Android)
  const bandIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.target.classList.toggle("is-visible", en.isIntersecting)),
    { threshold: 0.01 }
  );
  document.querySelectorAll(".band").forEach((b) => bandIO.observe(b));

  const heroIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.target.classList.toggle("offscreen", !en.isIntersecting)),
    { threshold: 0.01 }
  );
  heroIO.observe($("heroStage"));

  // Repeat-on-Scroll Reveal Observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => en.target.classList.toggle("in", en.isIntersecting));
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );
  document.querySelectorAll(".anim").forEach((el) => io.observe(el));

  // Countdown
  const targetMs = new Date(cfg.couple.eventDateIso).getTime();
  function cdTick() {
    const diff = Math.max(0, targetMs - Date.now());
    $("cdD").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("cdH").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("cdM").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("cdS").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  cdTick();
  setInterval(cdTick, 1000);

  // RSVP & Ucapan Live Google Apps Script
  const STORE = `zar_rsvp_${cfg.clientId || "DEMO-EXC-IC"}`;
  let wishes = [];

  function renderWishes() {
    $("cHadir").textContent = wishes.filter((w) => w.kehadiran === "Hadir").length;
    $("cTidak").textContent = wishes.filter((w) => w.kehadiran === "Tidak Hadir").length;
    $("cRagu").textContent = wishes.filter((w) => w.kehadiran === "Masih Ragu").length;
    if (!wishes.length) {
      $("wList").innerHTML = `<p style="font-size:12px;color:#5c6d65;text-align:center;">Belum ada ucapan. Jadilah yang pertama mendoakan kedua mempelai.</p>`;
      return;
    }
    $("wList").innerHTML = wishes.map((w) => `
      <div class="w-item">
        <div class="w-top"><strong>${esc(w.nama)}</strong><span class="w-badge">${esc(w.kehadiran)}</span></div>
        <p>${esc(w.ucapan)}</p>
        <small>${esc(w.time || "Baru saja")}</small>
      </div>
    `).join("");
  }

  async function fetchWishes() {
    const endpoint = (cfg.rsvpEndpoint || "").trim();
    if (!endpoint) {
      try { wishes = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (_) { wishes = []; }
      renderWishes();
      return;
    }
    try {
      const r = await fetch(`${endpoint}?tema=${encodeURIComponent(cfg.themeName)}&klien=${encodeURIComponent(cfg.clientId)}&t=${Date.now()}`, { cache: "no-store" });
      const data = await r.json();
      const rows = Array.isArray(data) ? data : (data.rows || data.data || []);
      wishes = rows.map((row) => ({
        nama: row.Nama || row.nama || "Tamu",
        kehadiran: row.Kehadiran || row.kehadiran || "Hadir",
        ucapan: row.Ucapan || row.ucapan || "",
        time: row.Timestamp || row.time || "Baru saja"
      })).filter((w) => w.ucapan);
      try { localStorage.setItem(STORE, JSON.stringify(wishes)); } catch (_) {}
      renderWishes();
    } catch (_) {
      try { wishes = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (__) { wishes = []; }
      renderWishes();
    }
  }

  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entry = {
      tema: cfg.themeName,
      klien: cfg.clientId,
      nama: $("rName").value.trim(),
      ucapan: $("rMsg").value.trim(),
      kehadiran: $("rAtt").value,
      time: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    };
    if (!entry.nama || !entry.ucapan) return;
    $("rSubmitBtn").disabled = true;
    wishes.unshift(entry);
    try { localStorage.setItem(STORE, JSON.stringify(wishes)); } catch (_) {}
    renderWishes();
    e.target.reset();
    showToast("Ucapan terkirim");
    if (cfg.rsvpEndpoint) {
      try {
        await fetch(cfg.rsvpEndpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(entry)
        });
        setTimeout(fetchWishes, 1200);
      } catch (_) {}
    }
    $("rSubmitBtn").disabled = false;
  });

  
  // ===== v4 EXCLUSIVE: SCROLL PROGRESS + SCROLL-LINKED TEXT REVEAL =====
  const spBar = $("scrollProgressBar");
  const slTargets = Array.from(document.querySelectorAll(".serif-title, .quote-txt, .arabic-txt, .closing-names"));
  slTargets.forEach((el) => {
    el.classList.add(el.classList.contains("serif-title") || el.classList.contains("closing-names") ? "scroll-link-title" : "scroll-link-text");
    el.style.setProperty("--slp", "0.3");
  });
  let slTick = false;
  function updateScrollLinked() {
    const vh = window.innerHeight || 720;
    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    if (spBar) spBar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / docH) * 100)).toFixed(2)}%`;
    for (let i = 0; i < slTargets.length; i++) {
      const r = slTargets[i].getBoundingClientRect();
      // 0 when below fold (92% vh), 1 when comfortably in view (48% vh)
      const p = Math.min(1, Math.max(0, (vh * 0.94 - r.top) / (vh * 0.46)));
      slTargets[i].style.setProperty("--slp", p.toFixed(3));
    }
    slTick = false;
  }
  window.addEventListener("scroll", () => {
    if (!slTick) { slTick = true; requestAnimationFrame(updateScrollLinked); }
  }, { passive: true });
  requestAnimationFrame(updateScrollLinked);

  preloadCachedMp3();
  fetchWishes();
})();
