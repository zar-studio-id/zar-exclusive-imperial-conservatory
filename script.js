(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG || {};
  const audioEl = document.getElementById("bgMusic");
  const audioToggle = document.getElementById("audioToggle");
  const audioIcon = document.getElementById("audioIcon");
  const coverGate = document.getElementById("coverGate");
  const openBtn = document.getElementById("openInvitationBtn");

  let isPlaying = false;
  let audioSrcResolved = "";
  let cachedBlobUrl = "";
  let currentGalleryIndex = 0;
  let currentAlbumIndex = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label + " disalin")).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(label + " disalin"); } catch (_) {}
    document.body.removeChild(ta);
  }

  // ===== .png -> .webp FALLBACK ON LAYER IMAGES =====
  document.querySelectorAll("img.layer-img").forEach((img) => {
    img.addEventListener("error", function onErr() {
      if (this.dataset.triedFallback) return;
      this.dataset.triedFallback = "1";
      const src = this.getAttribute("src") || "";
      if (/\.png(\?.*)?$/i.test(src)) {
        this.src = src.replace(/\.png(\?.*)?$/i, ".webp$1");
      }
    });
  });

  // ===== GUEST NAME FROM URL =====
  function applyGuestName() {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to") || params.get("kepada") || "";
    const guestEl = document.getElementById("guestName");
    if (guestEl && to.trim()) guestEl.textContent = to.trim();
  }

  // ===== NO PHOTO MODE =====
  if (cfg.noPhotoMode) {
    document.body.classList.add("no-photo");
  }

  // ===== POPULATE CONTENT =====
  function populateContent() {
    const c = cfg.couple || {};
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || ""; };

    setText("coverHeadline", c.headline);
    setText("coverNames", c.nickname);
    setText("coverDate", c.displayDate);
    setText("heroHeadline", c.headline);
    setText("heroNames", c.nickname);
    setText("heroDate", c.displayDate);
    setText("heroSubheadline", c.subheadline);
    setText("footerNames", c.nickname);

    // Verse (Arabic hidden cleanly if empty)
    const v = cfg.verse || {};
    const vSec = document.getElementById("verseSection");
    const vAr = document.getElementById("verseArabic");
    if (!v.arabic && !v.translation) {
      if (vSec) vSec.classList.add("hidden");
    } else {
      if (vAr) {
        if (v.arabic) vAr.textContent = v.arabic;
        else vAr.classList.add("hidden");
      }
      setText("verseTranslation", v.translation ? `“${v.translation}”` : "");
      setText("verseSource", v.source);
    }

    // Bride & Groom
    const b = c.bride || {};
    const g = c.groom || {};
    setText("brideFullName", b.fullName);
    setText("brideParents", b.parents);
    const bIg = document.getElementById("brideIg");
    if (bIg && b.instagram) {
      bIg.textContent = b.instagram;
      bIg.href = "https://instagram.com/" + b.instagram.replace(/^@/, "");
    }
    const bImg = document.getElementById("bridePhoto");
    if (bImg && b.photo) bImg.src = b.photo;

    setText("groomFullName", g.fullName);
    setText("groomParents", g.parents);
    const gIg = document.getElementById("groomIg");
    if (gIg && g.instagram) {
      gIg.textContent = g.instagram;
      gIg.href = "https://instagram.com/" + g.instagram.replace(/^@/, "");
    }
    const gImg = document.getElementById("groomPhoto");
    if (gImg && g.photo) gImg.src = g.photo;

    // Events
    const evWrap = document.getElementById("eventsContainer");
    if (evWrap && Array.isArray(cfg.events)) {
      evWrap.innerHTML = cfg.events.map((ev, idx) => `
        <article class="glass-panel event-card reveal-hyper ${idx ? "reveal-d1" : ""}">
          <h4 class="event-label">${esc(ev.label)}</h4>
          <p class="event-meta">${esc(ev.date)}</p>
          <p class="event-meta">${esc(ev.time)}</p>
          <p class="event-venue">${esc(ev.venue)}</p>
          <p class="event-addr">${esc(ev.address)}</p>
          ${ev.mapUrl ? `<a class="btn-outline-gold btn-sm" href="${esc(ev.mapUrl)}" target="_blank" rel="noopener">Petunjuk Lokasi</a>` : ""}
        </article>
      `).join("");
    }

    // Live Streaming
    const ls = cfg.liveStream || {};
    const lsSec = document.getElementById("liveStreamSection");
    if (!ls.enabled && lsSec) {
      lsSec.classList.add("hidden");
    } else {
      setText("livePlatform", ls.platform);
      setText("liveSchedule", ls.schedule);
      setText("liveNote", ls.note);
      const lsLink = document.getElementById("liveLink");
      if (lsLink && ls.url) lsLink.href = ls.url;
    }

    // Dresscode (optional)
    const dc = cfg.dresscode || {};
    const dcSec = document.getElementById("dresscodeSection");
    if (!dc.enabled && dcSec) {
      dcSec.classList.add("hidden");
    } else {
      setText("dresscodeTitle", dc.title);
      setText("dresscodeDesc", dc.description);
      setText("dresscodeNote", dc.note);
      const swWrap = document.getElementById("dresscodeSwatches");
      if (swWrap && Array.isArray(dc.swatches)) {
        swWrap.innerHTML = dc.swatches.map((s) => `
          <div class="swatch-item">
            <span class="swatch-dot" style="background:${esc(s.hex)}"></span>
            <span class="swatch-name">${esc(s.name)}</span>
          </div>
        `).join("");
      }
    }

    // Story
    const stWrap = document.getElementById("storyContainer");
    if (stWrap && Array.isArray(cfg.story)) {
      stWrap.innerHTML = cfg.story.map((s, idx) => `
        <article class="story-card reveal-hyper reveal-d${Math.min(idx % 3 + 1, 3)}">
          <div class="story-year">${esc(s.year)}</div>
          <h4 class="story-title">${esc(s.title)}</h4>
          <p class="story-text">${esc(s.text)}</p>
        </article>
      `).join("");
    }

    // Video Landscape Border (very top of Gallery)
    const videoStage = document.getElementById("videoStage");
    setText("videoCaption", cfg.videoCaption || "");
    if (videoStage) {
      const vUrl = (cfg.videoLandscapeUrl || "").trim();
      if (vUrl && /youtube|youtu\.be/i.test(vUrl)) {
        videoStage.innerHTML = `<iframe src="${esc(vUrl)}" allowfullscreen loading="lazy" title="Video Pre-Wedding"></iframe>`;
      } else if (vUrl && /\.mp4/i.test(vUrl)) {
        videoStage.innerHTML = `<video src="${esc(vUrl)}" poster="${esc(cfg.videoPoster || "")}" controls playsinline></video>`;
      } else if (cfg.videoPoster) {
        videoStage.innerHTML = `
          <img src="${esc(cfg.videoPoster)}" alt="Pre-Wedding Film Poster" loading="lazy" />
          <div class="video-poster-overlay">
            <span class="video-poster-pill">Slot Video Landscape 16:9</span>
          </div>
        `;
      }
    }

    // Asymmetric Bento Collage
    const colWrap = document.getElementById("galleryCollage");
    if (colWrap && Array.isArray(cfg.gallery)) {
      colWrap.innerHTML = cfg.gallery.map((item, idx) => {
        const isWide = idx === 0 || idx === 5;
        return `
          <button type="button" class="bento-item ${isWide ? "wide" : ""} reveal-hyper" data-gidx="${idx}" aria-label="${esc(item.caption || "Foto Galeri")}">
            <img src="${esc(item.src)}" alt="${esc(item.caption || "")}" loading="lazy" />
          </button>
        `;
      }).join("");
      colWrap.querySelectorAll("[data-gidx]").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(Number(btn.dataset.gidx)));
      });
    }

    // Minimalist Album
    renderAlbum(0);

    // Gifts
    const gfWrap = document.getElementById("giftsContainer");
    if (gfWrap && Array.isArray(cfg.gifts)) {
      gfWrap.innerHTML = cfg.gifts.map((g, idx) => `
        <article class="glass-panel gift-card reveal-hyper ${idx ? "reveal-d1" : ""}">
          <p class="gift-bank">${esc(g.bank)}</p>
          <p class="gift-num">${esc(g.number)}</p>
          <p class="gift-holder">a.n. ${esc(g.holder)}</p>
          <button type="button" class="btn-outline-gold btn-sm" data-copy="${esc(g.number.replace(/\s+/g, ""))}">Salin Rekening</button>
        </article>
      `).join("");
      gfWrap.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.dataset.copy, "Nomor rekening"));
      });
    }

    const pg = cfg.physicalGift || {};
    const pgCard = document.getElementById("physicalGiftCard");
    if (!pg.address && pgCard) {
      pgCard.classList.add("hidden");
    } else {
      setText("giftRecipient", pg.recipient);
      setText("giftAddress", pg.address);
      const copyAddrBtn = document.getElementById("copyAddressBtn");
      if (copyAddrBtn) copyAddrBtn.addEventListener("click", () => copyText(pg.address, "Alamat kirim kado"));
    }
  }

  // ===== COUNTDOWN + 2-PHOTO CROSSFADE =====
  function initCountdown() {
    const photos = cfg.countdownPhotos || [];
    const pA = document.getElementById("cdPhotoA");
    const pB = document.getElementById("cdPhotoB");
    if (pA && photos[0]) pA.src = photos[0];
    if (pB && photos[1]) pB.src = photos[1];
    if (pA && pB && photos.length >= 2) {
      let toggle = true;
      setInterval(() => {
        toggle = !toggle;
        pA.classList.toggle("active", toggle);
        pB.classList.toggle("active", !toggle);
      }, 5200);
    }

    const target = new Date((cfg.couple && cfg.couple.eventDateIso) || "2027-07-17T08:00:00+07:00").getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
    function tick() {
      const diff = Math.max(0, target - Date.now());
      document.getElementById("cdDays").textContent = pad(Math.floor(diff / 86400000));
      document.getElementById("cdHours").textContent = pad(Math.floor((diff % 86400000) / 3600000));
      document.getElementById("cdMins").textContent = pad(Math.floor((diff % 3600000) / 60000));
      document.getElementById("cdSecs").textContent = pad(Math.floor((diff % 60000) / 1000));
    }
    tick();
    setInterval(tick, 1000);
  }

  // ===== ALBUM STEPPER =====
  function renderAlbum(idx) {
    const list = cfg.album || [];
    if (!list.length) return;
    currentAlbumIndex = (idx + list.length) % list.length;
    const item = list[currentAlbumIndex];
    const img = document.getElementById("albumImg");
    const title = document.getElementById("albumTitle");
    const sub = document.getElementById("albumSubtitle");
    const ctr = document.getElementById("albumCounter");
    if (img) {
      img.style.opacity = "0";
      setTimeout(() => {
        img.src = item.src;
        img.style.opacity = "1";
      }, 180);
    }
    if (title) title.textContent = item.title || "";
    if (sub) sub.textContent = item.subtitle || "";
    if (ctr) ctr.textContent = `${String(currentAlbumIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
  }

  const albumPrev = document.getElementById("albumPrev");
  const albumNext = document.getElementById("albumNext");
  if (albumPrev) albumPrev.addEventListener("click", () => renderAlbum(currentAlbumIndex - 1));
  if (albumNext) albumNext.addEventListener("click", () => renderAlbum(currentAlbumIndex + 1));

  // ===== LIGHTBOX =====
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCaption");

  function openLightbox(idx) {
    const list = cfg.gallery || [];
    if (!list.length || !lb) return;
    currentGalleryIndex = (idx + list.length) % list.length;
    lbImg.src = list[currentGalleryIndex].src;
    lbCap.textContent = list[currentGalleryIndex].caption || "";
    lb.classList.remove("hidden");
  }

  function closeLightbox() {
    if (lb) lb.classList.add("hidden");
  }

  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(currentGalleryIndex - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(currentGalleryIndex + 1));
  lb?.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  window.addEventListener("keydown", (e) => {
    if (lb?.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentGalleryIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentGalleryIndex + 1);
  });

  // ===== AUTO-DETECT AUDIO (NO await BEFORE audio.play()!) =====
  function detectGitHubRepo() {
    if (cfg.audioRepo) return cfg.audioRepo;
    const host = window.location.hostname || "";
    const parts = window.location.pathname.split("/").filter(Boolean);
    if (host.endsWith(".github.io") && parts.length >= 1) {
      const owner = host.replace(/\.github\.io$/, "");
      return `${owner}/${parts[0]}`;
    }
    return "";
  }

  async function resolveAudioUrl() {
    if (cfg.audioUrl) return cfg.audioUrl;
    const repo = detectGitHubRepo();
    if (!repo) return "";
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/contents/assets`, { cache: "no-store" });
      if (!res.ok) return "";
      const files = await res.json();
      if (!Array.isArray(files)) return "";
      const mp3 = files.find((f) => f && /\.mp3$/i.test(f.name || ""));
      return mp3 ? `assets/${encodeURIComponent(mp3.name)}` : "";
    } catch (_) {
      return "";
    }
  }

  async function preloadCachedMp3() {
    audioSrcResolved = await resolveAudioUrl();
    if (!audioSrcResolved || !audioEl) return;
    audioEl.src = audioSrcResolved;
    try {
      const r = await fetch(audioSrcResolved, { cache: "force-cache" });
      if (r.ok) {
        const blob = await r.blob();
        cachedBlobUrl = URL.createObjectURL(blob);
        audioEl.src = cachedBlobUrl;
      }
    } catch (_) {}
  }

  function attemptPlayNow() {
    if (!audioEl || !audioEl.src) return;
    const p = audioEl.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        isPlaying = true;
        audioToggle?.classList.remove("hidden");
        audioToggle?.classList.add("playing");
        if (audioIcon) audioIcon.textContent = "♫";
      }).catch(() => {
        isPlaying = false;
        audioToggle?.classList.remove("hidden");
        audioToggle?.classList.remove("playing");
      });
    }
  }

  audioToggle?.addEventListener("click", () => {
    if (!audioEl || !audioEl.src) return;
    if (isPlaying) {
      audioEl.pause();
      isPlaying = false;
      audioToggle.classList.remove("playing");
      if (audioIcon) audioIcon.textContent = "▶";
    } else {
      attemptPlayNow();
    }
  });

  // ===== OPENING GATE (3-SECOND VIDEO-MOTION CURTAIN + MIST) =====
  openBtn?.addEventListener("click", () => {
    attemptPlayNow(); // Synchronous! Zero await before play()
    coverGate?.classList.add("opening");
    document.body.classList.remove("locked");
    setTimeout(() => {
      coverGate?.classList.add("opened");
      initScrollReveal();
    }, 2800);
  });

  // ===== REPEAT-ON-SCROLL OBSERVER (ZERO unobserve!) =====
  let observer;
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal-hyper");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    }, { threshold: 0.14 });
    els.forEach((el) => observer.observe(el));
  }

  // ===== LIVE GOOGLE APPS SCRIPT RSVP =====
  const localKey = `zar_rsvp_${cfg.clientId || "DEMO"}`;

  function renderWishes(items) {
    const wrap = document.getElementById("wishesList");
    const cnt = document.getElementById("wishesCount");
    if (!wrap) return;
    const list = Array.isArray(items) ? items : [];
    if (cnt) cnt.textContent = `${list.length} Ucapan`;
    if (!list.length) {
      wrap.innerHTML = `<p class="muted-copy" style="text-align:center">Belum ada ucapan. Jadilah yang pertama mendoakan kedua mempelai.</p>`;
      return;
    }
    wrap.innerHTML = list.map((w) => `
      <article class="wish-item">
        <div class="wish-top">
          <span class="wish-name">${esc(w.nama || w.name || "Tamu")}</span>
          <span class="wish-badge">${esc(w.kehadiran || w.status || "Hadir")}</span>
        </div>
        <p class="wish-msg">${esc(w.ucapan || w.message || "")}</p>
      </article>
    `).join("");
  }

  async function fetchWishes() {
    const endpoint = (cfg.rsvpEndpoint || "").trim();
    if (!endpoint) {
      try { renderWishes(JSON.parse(localStorage.getItem(localKey) || "[]")); } catch (_) { renderWishes([]); }
      return;
    }
    try {
      const url = `${endpoint}?tema=${encodeURIComponent(cfg.themeName || "")}&klien=${encodeURIComponent(cfg.clientId || "")}&t=${Date.now()}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const rows = Array.isArray(data) ? data : (data.rows || data.data || []);
      localStorage.setItem(localKey, JSON.stringify(rows));
      renderWishes(rows);
    } catch (_) {
      try { renderWishes(JSON.parse(localStorage.getItem(localKey) || "[]")); } catch (__) { renderWishes([]); }
    }
  }

  document.getElementById("rsvpForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nama = document.getElementById("rsvpName").value.trim();
    const kehadiran = document.getElementById("rsvpStatus").value;
    const ucapan = document.getElementById("rsvpMessage").value.trim();
    const fb = document.getElementById("rsvpFeedback");
    const btn = document.getElementById("rsvpSubmit");
    if (!nama || !ucapan) return;

    btn.disabled = true;
    if (fb) fb.textContent = "Mengirim konfirmasi...";

    const payload = {
      tema: cfg.themeName || "Imperial Palace Conservatory",
      klien: cfg.clientId || "DEMO-EXC-IC",
      nama,
      kehadiran,
      ucapan
    };

    try {
      const endpoint = (cfg.rsvpEndpoint || "").trim();
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
      }
      const existing = JSON.parse(localStorage.getItem(localKey) || "[]");
      existing.unshift(payload);
      localStorage.setItem(localKey, JSON.stringify(existing));
      renderWishes(existing);
      e.target.reset();
      if (fb) fb.textContent = "Terima kasih, konfirmasi & doa Anda telah tersimpan.";
      showToast("RSVP berhasil dikirim");
      if (endpoint) setTimeout(fetchWishes, 1200);
    } catch (_) {
      const existing = JSON.parse(localStorage.getItem(localKey) || "[]");
      existing.unshift(payload);
      localStorage.setItem(localKey, JSON.stringify(existing));
      renderWishes(existing);
      if (fb) fb.textContent = "Tersimpan sementara di perangkat Anda.";
    } finally {
      btn.disabled = false;
    }
  });

  // ===== INIT =====
  applyGuestName();
  populateContent();
  initCountdown();
  initScrollReveal();
  preloadCachedMp3();
  fetchWishes();
})();
