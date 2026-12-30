/* LuminaCam — 60 FPS Animated Optical Split Viewfinder + Pay What You Want Controller */
(function () {
  "use strict";

  const cfg = window.LUMINACAM_SITE || {};
  const repo = cfg.githubRepo || "ImdataScientistSachin/LuminaCam-Releases";
  const repoBase = "https://github.com/" + repo;
  const installerFile = cfg.installerFile || "LuminaCam-Setup-x64.exe";
  const downloadUrl =
    cfg.directDownloadUrl || repoBase + "/releases/latest/download/" + installerFile;
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.setAttribute("href", value);
  }

  // Hydrate version, links, and SHA-256 checksum
  setText("navVersion", "v" + (cfg.version || "0.1.0"));
  setText("footerVersion", "v" + (cfg.version || "0.1.0"));
  setText(
    "metaInstaller",
    installerFile + " · " + (cfg.installerSizeMb || "96.4 MB") + " · Free for Windows 10/11"
  );
  setText("sha256Display", cfg.sha256 || "");

  setHref("navGithub", repoBase + "/releases");
  setHref("linkSecurity", repoBase + "/blob/main/SECURITY.md");
  setHref("linkNotices", repoBase + "/blob/main/THIRD_PARTY_NOTICES.txt");
  setHref("linkChangelog", repoBase + "/blob/main/CHANGELOG.md");
  setHref("linkChecksums", repoBase + "/releases/latest/download/SHA256SUMS.txt");

  setHref("btnDownloadPrimary", downloadUrl);
  setHref("btnPwywFreeLink", downloadUrl);
  setHref("btnDirectFallback", downloadUrl);

  // Copy SHA-256 button with safe fallback when Clipboard API is unavailable
  const btnCopyHash = document.getElementById("btnCopyHash");
  if (btnCopyHash) {
    btnCopyHash.addEventListener("click", function () {
      const hashText = cfg.sha256 || "";
      const confirmCopy = function () {
        btnCopyHash.textContent = "Copied!";
        setTimeout(function () {
          btnCopyHash.textContent = "Copy SHA-256";
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hashText).then(confirmCopy).catch(function () {
          btnCopyHash.textContent = "Select & Ctrl+C";
        });
      }
    });
  }

  // Download modal
  const modal = document.getElementById("downloadModal");
  function openModal() {
    if (modal) modal.hidden = false;
  }
  function closeModal() {
    if (modal) modal.hidden = true;
  }

  ["btnDownloadPrimary", "btnPwywFreeLink"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", function () {
        setTimeout(openModal, 220);
      });
    }
  });
  const btnClose = document.getElementById("btnCloseModal");
  if (btnClose) btnClose.addEventListener("click", closeModal);
  const btnModalPwyw = document.getElementById("btnModalPwyw");
  if (btnModalPwyw) btnModalPwyw.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Scroll-reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Pay What You Want (Auto-detect India timezone for INR default, switchable to USD)
  const sup = cfg.support || {};
  const hasInrCheckout = Boolean(
    sup.razorpayPageUrl || sup.razorpayCoffeeUrl || sup.razorpaySupporterUrl
  );
  const hasUsdCheckout = Boolean(sup.polarUrl || sup.gumroadPwywUrl || sup.githubSponsorsUrl);
  const hasAnySupportUrl = hasInrCheckout || hasUsdCheckout;
  const tz =
    (Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || "";
  let currency = tz.indexOf("Kolkata") !== -1 || tz.indexOf("Calcutta") !== -1 ? "INR" : "USD";
  let selectedTier = hasAnySupportUrl ? "supporter" : "free";

  const TIER_MAP = {
    INR: { free: "₹0", coffee: "₹99", supporter: "₹299", custom: "Custom ₹" },
    USD: { free: "$0", coffee: "$5", supporter: "$15", custom: "Custom $" },
  };
  const POLAR_CENTS = { coffee: 500, supporter: 1500 };

  function withPolarAmount(baseUrl, tier) {
    if (!baseUrl || !POLAR_CENTS[tier]) return baseUrl;
    const sep = baseUrl.indexOf("?") === -1 ? "?" : "&";
    return baseUrl + sep + "amount=" + POLAR_CENTS[tier];
  }

  function resolveCheckout(curr, tier) {
    if (curr === "INR") {
      if (tier === "coffee" && sup.razorpayCoffeeUrl) {
        return { url: sup.razorpayCoffeeUrl, provider: "razorpay" };
      }
      if (tier === "supporter" && sup.razorpaySupporterUrl) {
        return { url: sup.razorpaySupporterUrl, provider: "razorpay" };
      }
      if (sup.razorpayPageUrl) return { url: sup.razorpayPageUrl, provider: "razorpay" };
      if (sup.polarUrl) return { url: withPolarAmount(sup.polarUrl, tier), provider: "polar" };
      if (sup.gumroadPwywUrl) return { url: sup.gumroadPwywUrl, provider: "gumroad" };
      if (sup.githubSponsorsUrl) return { url: sup.githubSponsorsUrl, provider: "github" };
      return { url: "", provider: "" };
    }
    if (sup.polarUrl) return { url: withPolarAmount(sup.polarUrl, tier), provider: "polar" };
    if (sup.gumroadPwywUrl) return { url: sup.gumroadPwywUrl, provider: "gumroad" };
    if (sup.githubSponsorsUrl) return { url: sup.githubSponsorsUrl, provider: "github" };
    if (sup.razorpayPageUrl) return { url: sup.razorpayPageUrl, provider: "razorpay" };
    return { url: "", provider: "" };
  }

  function updatePwywUi() {
    const prices = TIER_MAP[currency];
    setText("priceFree", prices.free);
    setText("priceCoffee", prices.coffee);
    setText("priceSupporter", prices.supporter);
    setText("priceCustom", prices.custom);

    const btnInr = document.getElementById("btnCurrInr");
    const btnUsd = document.getElementById("btnCurrUsd");
    if (btnInr) btnInr.classList.toggle("is-active", currency === "INR");
    if (btnUsd) btnUsd.classList.toggle("is-active", currency === "USD");

    document.querySelectorAll(".tier-card").forEach(function (card) {
      const active = card.getAttribute("data-tier") === selectedTier;
      card.classList.toggle("is-selected", active);
      card.setAttribute("aria-checked", active ? "true" : "false");
    });

    const actionBtn = document.getElementById("btnPwywAction");
    if (!actionBtn) return;

    const resolved = resolveCheckout(currency, selectedTier);
    if (resolved.provider === "razorpay") {
      setText(
        "pwywProviderNote",
        "Secured by Razorpay (UPI · Cards · NetBanking) under LuminaCam. Direct free download is always available below."
      );
    } else if (resolved.provider === "polar") {
      setText(
        "pwywProviderNote",
        "Secured by Polar (Global Cards · Apple Pay · Automatic VAT/Tax). Direct free download is always available below."
      );
    } else {
      setText(
        "pwywProviderNote",
        "LuminaCam Core is free forever for Windows. Optional contributions fund Windows Authenticode code signing and future studio packs."
      );
    }

    if (selectedTier === "free") {
      actionBtn.textContent = "Download LuminaCam Free (" + prices.free + ")";
      actionBtn.setAttribute("href", downloadUrl);
      actionBtn.removeAttribute("target");
      actionBtn.removeAttribute("rel");
      return;
    }

    const chosenLabel = prices[selectedTier];
    if (!resolved.url) {
      actionBtn.textContent = "Free During v0.1 Launch — Download (" + prices.free + ")";
      actionBtn.setAttribute("href", downloadUrl);
      actionBtn.removeAttribute("target");
      actionBtn.removeAttribute("rel");
      return;
    }

    actionBtn.textContent = "Get LuminaCam Studio (" + chosenLabel + ") & Download";
    actionBtn.setAttribute("href", resolved.url);
    if (resolved.url.indexOf("http") === 0) {
      actionBtn.setAttribute("target", "_blank");
      actionBtn.setAttribute("rel", "noopener noreferrer");
    }
  }

  document.querySelectorAll(".curr-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currency = btn.getAttribute("data-currency") || "INR";
      updatePwywUi();
    });
  });

  document.querySelectorAll(".tier-card").forEach(function (card) {
    card.addEventListener("click", function () {
      selectedTier = card.getAttribute("data-tier") || "free";
      updatePwywUi();
    });
  });

  const actionBtn = document.getElementById("btnPwywAction");
  if (actionBtn) {
    actionBtn.addEventListener("click", function () {
      setTimeout(openModal, 250);
    });
  }

  updatePwywUi();

  // =========================================================================
  // 60 FPS ANIMATED OPTICAL SPLIT VIEWFINDER
  // =========================================================================
  const canvas = document.getElementById("vfCanvas");
  const stage = document.getElementById("vfStage");
  const divider = document.getElementById("vfDivider");
  const caption = document.getElementById("vfCaption");
  const timecodeEl = document.getElementById("vfTimecode");
  const leftTag = document.getElementById("vfLeftTag");
  const rightTag = document.getElementById("vfRightTag");
  const statusLed = document.getElementById("vfStatusLed");
  const btnAutoSweep = document.getElementById("btnAutoSweep");
  const sweepLabel = document.getElementById("sweepLabel");
  if (!canvas || !stage || !divider) return;

  const ctx = canvas.getContext("2d");
  let splitRatio = 0.5;
  let targetSplit = 0.5;
  let activeScene = "dim";
  let dragging = false;
  let autoSweep = !prefersReduced;
  let sweepPhase = 0;
  let animTime = 0;
  let lastFrameMs = performance.now();
  let vfVisible = true;

  const SCENES = {
    dim: {
      caption:
        "Dim-room sensor noise & milky haze stripped cleanly while lifting natural skin tones at 30.0 FPS.",
      leftTag: "RAW 720p UVC · 15.0 FPS · ISO NOISE",
      rightTag: "LUMINACAM ISP · 30.0 FPS · +3.0 dB SNR",
      rawBg: ["#191b22", "#0d0f14"],
      enhBg: ["#1d2635", "#0f1520"],
      rawSkin: "#6a5953",
      enhSkin: "#ce9c7c",
      rawHaze: "rgba(182, 188, 206, 0.18)",
      noiseAlpha: 0.28,
      bokeh: false,
      paused: false,
    },
    backlit: {
      caption:
        "Harsh window backlight rescued via inner-face-core metered exposure without blowing out highlights.",
      leftTag: "RAW BACKLIT · CRUSHED SHADOWS",
      rightTag: "FACE OPTICAL RESCUE · BALANCED",
      rawBg: ["#d5dfeb", "#7e8999"],
      enhBg: ["#7f97b3", "#2b394a"],
      rawSkin: "#4c3e38",
      enhSkin: "#d19f7f",
      rawHaze: "rgba(224, 234, 248, 0.25)",
      noiseAlpha: 0.16,
      bokeh: false,
      paused: false,
    },
    portrait: {
      caption:
        "Staggered 15 Hz semantic matte delivers smooth optical bokeh and studio key lighting at 22.07 ms P50.",
      leftTag: "RAW FLAT WEBCAM · BUSY ROOM",
      rightTag: "PORTRAIT BOKEH · 22.07 ms P50",
      rawBg: ["#2d333d", "#191d25"],
      enhBg: ["#1f2938", "#101621"],
      rawSkin: "#806b62",
      enhSkin: "#d4a485",
      rawHaze: "rgba(195, 202, 214, 0.12)",
      noiseAlpha: 0.18,
      bokeh: true,
      paused: false,
    },
    pause: {
      caption:
        "True Hardware Privacy: Pause or Close (X) physically releases your webcam so the hardware camera LED turns OFF.",
      leftTag: "WEBCAM LED ACTIVE",
      rightTag: "HARDWARE LED OFF · SAFE SLATE",
      rawBg: ["#191b22", "#0d0f14"],
      enhBg: ["#0f1115", "#0f1115"],
      rawSkin: "#6a5953",
      enhSkin: "#ce9c7c",
      rawHaze: "rgba(182, 188, 206, 0.16)",
      noiseAlpha: 0.22,
      bokeh: false,
      paused: true,
    },
  };

  let beforeImg = null;
  let afterImg = null;
  if (cfg.beforeImageUrl && cfg.afterImageUrl) {
    beforeImg = new Image();
    afterImg = new Image();
    beforeImg.src = cfg.beforeImageUrl;
    afterImg.src = cfg.afterImageUrl;
  }

  function syncSweepButton() {
    if (!btnAutoSweep || !sweepLabel) return;
    btnAutoSweep.classList.toggle("is-on", autoSweep);
    btnAutoSweep.setAttribute("aria-pressed", autoSweep ? "true" : "false");
    sweepLabel.textContent = autoSweep ? "AUTO-SWEEP" : "MANUAL";
  }

  if (btnAutoSweep) {
    btnAutoSweep.addEventListener("click", function () {
      autoSweep = !autoSweep;
      syncSweepButton();
    });
  }
  syncSweepButton();

  function drawPausedSlateHalf(w, h) {
    ctx.fillStyle = "#0f1115";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#262b36";
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    // Amber paused optical status dot
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5 - 66, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f1f5f9";
    ctx.font = '700 38px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("LuminaCam Paused", w * 0.5, h * 0.5);

    ctx.fillStyle = "#94a3b8";
    ctx.font = '400 18px "JetBrains Mono", monospace';
    ctx.fillText("Physical webcam released — hardware LED OFF", w * 0.5, h * 0.5 + 42);
    ctx.textAlign = "left";
  }

  function drawHistogramOverlay(w, h, t) {
    const ox = w - 210;
    const oy = h - 78;
    const ow = 192;
    const oh = 60;
    ctx.fillStyle = "rgba(7, 9, 13, 0.78)";
    ctx.fillRect(ox, oy, ow, oh);
    ctx.strokeStyle = "#2c3547";
    ctx.lineWidth = 1;
    ctx.strokeRect(ox, oy, ow, oh);

    // Animated 64-bin RAW (muted) vs ISP (emerald) dual scope matching label
    const bins = 64;
    const bw = (ow - 12) / bins;
    for (let i = 0; i < bins; i++) {
      const u = i / (bins - 1);
      const wave = 0.08 * Math.sin(t * 2.2 + i * 0.28);
      const rawH = Math.max(2, (Math.exp(-Math.pow((u - 0.24) / 0.16, 2)) + wave) * (oh - 18));
      const ispH = Math.max(2, (Math.exp(-Math.pow((u - 0.54) / 0.24, 2)) + wave) * (oh - 16));
      const x = ox + 6 + i * bw;
      ctx.fillStyle = "rgba(148, 163, 184, 0.35)";
      ctx.fillRect(x, oy + oh - 6 - rawH, Math.max(1, bw - 0.6), rawH);
      ctx.fillStyle = "rgba(16, 185, 129, 0.75)";
      ctx.fillRect(x, oy + oh - 6 - ispH, Math.max(1, bw - 0.6), ispH);
    }
    ctx.fillStyle = "#94a3b8";
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillText("64-BIN LUMA SCOPE · RAW / ISP", ox + 7, oy + 12);
  }

  function drawSceneHalf(isEnhanced, t) {
    const w = canvas.width;
    const h = canvas.height;
    const s = SCENES[activeScene] || SCENES.dim;

    if (isEnhanced && s.paused) {
      drawPausedSlateHalf(w, h);
      return;
    }

    // Subtle natural head breathing / micro-motion (makes tracking brackets come alive!)
    const bobX = Math.sin(t * 0.9) * 8;
    const bobY = Math.cos(t * 1.35) * 4;

    const bgColors = isEnhanced ? s.enhBg : s.rawBg;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, bgColors[0]);
    grad.addColorStop(1, bgColors[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Background room light & floating bokeh orbs
    ctx.save();
    if (isEnhanced && s.bokeh) {
      ctx.filter = "blur(12px)";
    }
    ctx.fillStyle = isEnhanced ? "rgba(255, 224, 178, 0.16)" : "rgba(205, 214, 228, 0.14)";
    ctx.fillRect(w * 0.07, h * 0.12, w * 0.21, h * 0.44);

    // Warm desk lamp orb + bokeh specular circles
    const orbPulse = 1 + 0.04 * Math.sin(t * 1.8);
    ctx.fillStyle = isEnhanced ? "rgba(245, 158, 11, 0.28)" : "rgba(155, 160, 175, 0.16)";
    ctx.beginPath();
    ctx.arc(w * 0.84, h * 0.25 + Math.sin(t * 0.7) * 5, 42 * orbPulse, 0, Math.PI * 2);
    ctx.fill();

    if (isEnhanced && s.bokeh) {
      const orbs = [
        [0.16, 0.68, 22],
        [0.77, 0.48, 28],
        [0.89, 0.62, 18],
        [0.24, 0.28, 16],
      ];
      ctx.fillStyle = "rgba(245, 158, 11, 0.18)";
      orbs.forEach(function (o, idx) {
        ctx.beginPath();
        ctx.arc(
          w * o[0] + Math.sin(t * 0.6 + idx) * 6,
          h * o[1] + Math.cos(t * 0.5 + idx) * 5,
          o[2],
          0,
          Math.PI * 2
        );
        ctx.fill();
      });
    }
    ctx.restore();

    // Subject shoulders & head with subtle life-like micro-motion
    const cx = w * 0.5 + bobX;
    const cy = h * 0.47 + bobY;

    ctx.fillStyle = isEnhanced ? "#232c3b" : "#20232b";
    ctx.beginPath();
    ctx.ellipse(cx, h * 0.95 + bobY * 0.4, 218, 172, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isEnhanced ? s.enhSkin : s.rawSkin;
    ctx.fillRect(cx - 32, cy + 72, 64, 70);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 86, 108, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isEnhanced) {
      // Soft studio key light contour on face
      const key = ctx.createRadialGradient(cx - 28, cy - 26, 12, cx, cy, 134);
      key.addColorStop(0, "rgba(255, 240, 218, 0.36)");
      key.addColorStop(1, "rgba(255, 240, 218, 0)");
      ctx.fillStyle = key;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 86, 108, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hair contour
    ctx.fillStyle = isEnhanced ? "#131822" : "#1c1f26";
    ctx.beginPath();
    ctx.ellipse(cx, cy - 64, 88, 52, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    if (isEnhanced) {
      // Animated YuNet 5-landmark emerald face-lock reticle
      const bx = cx - 104;
      const by = cy - 122;
      const bw = 208;
      const bh = 244;
      const k = 20;
      ctx.strokeStyle = "rgba(16, 185, 129, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, by + k); ctx.lineTo(bx, by); ctx.lineTo(bx + k, by);
      ctx.moveTo(bx + bw - k, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + k);
      ctx.moveTo(bx, by + bh - k); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + k, by + bh);
      ctx.moveTo(bx + bw - k, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - k);
      ctx.stroke();

      ctx.fillStyle = "rgba(16, 185, 129, 0.9)";
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText("YUNET 94% LOCK · FACE RESCUE", bx, by - 8);

      drawHistogramOverlay(w, h, t);
    } else {
      // Milky lens haze + live animated 30 Hz CMOS chroma grain on RAW side
      ctx.fillStyle = s.rawHaze;
      ctx.fillRect(0, 0, w, h);

      const frameBucket = Math.floor(t * 24);
      let seed = (frameBucket * 2654435761 + 1337) >>> 0;
      for (let i = 0; i < 460; i++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const nx = seed % w;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const ny = seed % h;
        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(185, 120, 210, " + s.noiseAlpha + ")"
            : "rgba(125, 180, 145, " + (s.noiseAlpha * 0.85) + ")";
        ctx.fillRect(nx, ny, 3, 3);
      }
    }
  }

  function renderFrame(nowMs) {
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    if (vfVisible) {
      animTime += dt;

      if (autoSweep && !dragging) {
        sweepPhase += dt * 0.72;
        targetSplit = 0.5 + 0.34 * Math.sin(sweepPhase);
      }
      // Smooth optical spring damping
      splitRatio += (targetSplit - splitRatio) * Math.min(1, dt * 14);

      const w = canvas.width;
      const h = canvas.height;
      const splitX = Math.round(w * splitRatio);
      ctx.clearRect(0, 0, w, h);

      if (
        beforeImg &&
        afterImg &&
        beforeImg.complete &&
        afterImg.complete &&
        beforeImg.naturalWidth > 0 &&
        activeScene !== "pause"
      ) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, h);
        ctx.clip();
        ctx.drawImage(beforeImg, 0, 0, w, h);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, w - splitX, h);
        ctx.clip();
        ctx.drawImage(afterImg, 0, 0, w, h);
        ctx.restore();
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, h);
        ctx.clip();
        drawSceneHalf(false, animTime);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, w - splitX, h);
        ctx.clip();
        drawSceneHalf(true, animTime);
        ctx.restore();
      }

      divider.style.left = (splitRatio * 100).toFixed(2) + "%";
      divider.setAttribute("aria-valuenow", String(Math.round(splitRatio * 100)));

      if (timecodeEl) {
        const secs = Math.floor(animTime);
        const mins = Math.floor(secs / 60);
        const remS = secs % 60;
        const frame = Math.floor((animTime - secs) * 30);
        const pad = function (n) {
          return String(n).padStart(2, "0");
        };
        timecodeEl.textContent =
          "TC 00:" + pad(mins) + ":" + pad(remS) + ":" + pad(frame) + " · 30.0 FPS · DIRECTML";
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(renderFrame);
    }
  }

  function updateSplitFromClientX(clientX) {
    const rect = stage.getBoundingClientRect();
    const raw = (clientX - rect.left) / Math.max(rect.width, 1);
    targetSplit = Math.max(0.08, Math.min(0.92, raw));
    if (prefersReduced) {
      splitRatio = targetSplit;
      renderFrame(performance.now());
    }
  }

  stage.addEventListener("pointerdown", function (ev) {
    dragging = true;
    autoSweep = false;
    syncSweepButton();
    stage.setPointerCapture(ev.pointerId);
    updateSplitFromClientX(ev.clientX);
  });
  stage.addEventListener("pointermove", function (ev) {
    if (dragging) updateSplitFromClientX(ev.clientX);
  });
  stage.addEventListener("pointerup", function () {
    dragging = false;
  });
  stage.addEventListener("pointercancel", function () {
    dragging = false;
  });

  divider.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
      autoSweep = false;
      syncSweepButton();
      const delta = ev.key === "ArrowLeft" ? -0.04 : 0.04;
      targetSplit = Math.max(0.08, Math.min(0.92, targetSplit + delta));
      if (prefersReduced) {
        splitRatio = targetSplit;
        renderFrame(performance.now());
      }
    }
  });

  document.querySelectorAll(".scene-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeScene = btn.getAttribute("data-scene") || "dim";
      const s = SCENES[activeScene] || SCENES.dim;
      document.querySelectorAll(".scene-btn").forEach(function (other) {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (caption) caption.textContent = s.caption;
      if (leftTag) leftTag.textContent = s.leftTag;
      if (rightTag) rightTag.textContent = s.rightTag;
      if (statusLed) statusLed.classList.toggle("is-paused", Boolean(s.paused));
      if (prefersReduced) renderFrame(performance.now());
    });
  });

  if ("IntersectionObserver" in window) {
    const vfObs = new IntersectionObserver(function (entries) {
      vfVisible = entries[0] ? entries[0].isIntersecting : true;
    });
    vfObs.observe(stage);
  }

  requestAnimationFrame(renderFrame);
})();
