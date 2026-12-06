/* Stay Scheduled — Smart Auto-Reactive Duolingo Panda + Studio Looks */
(function () {
  function getSafeAppData() {
    if (typeof appData !== "undefined" && appData) return appData;
    try { return JSON.parse(localStorage.getItem("stayScheduledDataV2") || "{}"); } catch (e) { return {}; }
  }

  function getPandaLook() {
    try {
      return Object.assign({ eyes: "classic", ears: "classic", top: "none", bottom: "none" }, JSON.parse(localStorage.getItem("pandaStudioLook") || "{}"));
    } catch (e) { return { eyes: "classic", ears: "classic", top: "none", bottom: "none" }; }
  }

  function getDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getStreakDays() {
    try {
      const data = getSafeAppData();
      const dates = Array.isArray(data?.activityDates) ? data.activityDates : [];
      let streak = 0;
      const today = new Date();
      const check = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      while (dates.includes(getDateKey(check))) {
        streak += 1;
        check.setDate(check.getDate() - 1);
      }
      return streak;
    } catch (e) { return 0; }
  }

  function detectAutoMood() {
    const data = getSafeAppData();
    if (document.body?.dataset?.focusRunning === "true") return "focus";
    const routines = Array.isArray(data?.routines) ? data.routines : [];
    const today = new Date().getDay();
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const todayName = dayNames[today];

    const hasSportToday = routines.some((r) => {
      const days = Array.isArray(r.days) ? r.days : [];
      const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
      if (!scheduled) return false;
      return /sport|fitness/i.test(r.category || "") || (r.tasks || []).some((t) => /push|pull|squat|plank|curl|run|workout|yoga|cardio|dumbbell|gym/i.test(t.name || t.title || ""));
    });
    if (hasSportToday) return "fitness";

    const hasStudyToday = routines.some((r) => {
      const days = Array.isArray(r.days) ? r.days : [];
      const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
      if (!scheduled) return false;
      return /school|study/i.test(r.category || "");
    });
    const hasEveningToday = routines.some((r) => {
      const days = Array.isArray(r.days) ? r.days : [];
      const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
      if (!scheduled) return false;
      return /evening/i.test(r.category || "");
    });

    const hour = new Date().getHours();
    if ((data?.stats?.focusMinutesToday || 0) > 0 || hasStudyToday) return "focus";
    if (hour >= 21 || hasEveningToday) return "sleepy";
    if (data?.dailyEnergy === "low") return "cozy";

    const streak = getStreakDays();
    const todayKey = getDateKey(new Date());
    const hasActivityToday = Array.isArray(data?.activityDates)
      ? data.activityDates.includes(todayKey)
      : false;

    // Streak Danger: streak >= 1, no activity today, after 19:00
    if (streak >= 1 && !hasActivityToday && hour >= 19) return "danger";
    if (streak >= 7) return "king";
    if ((data?.streakFreezeBalance || 0) > 0 && streak > 0) return "freeze";
    return "default";
  }

  function getPandaSVG(mood, size = 108) {
    const look = getPandaLook();
    const isFitness = mood === "fitness";
    const isFocus = mood === "focus";
    const isCozy = mood === "cozy";
    const isSleepy = mood === "sleepy";
    const isKing = mood === "king";
    const isFreeze = mood === "freeze";
    const isDanger = mood === "danger";

    const svgNS = ["http:", "", "www.w3.org", "2000", "svg"].join("/");
    const topColor = { hoodie: "#10b981", varsity: "#3b82f6", tank: "#f59e0b" }[look.top] || "";
    const pantColor = { joggers: "#334155", shorts: "#0ea5e9", denim: "#2563eb" }[look.bottom] || "#182232";
    const topPath = look.top === "hoodie"
      ? `<path d="M62 120 Q105 130 148 120 L148 154 Q105 162 62 154 Z" fill="${topColor}" opacity="0.95"/>`
      : look.top === "varsity"
        ? `<path d="M62 120 Q105 130 148 120 L148 154 Q105 162 62 154 Z" fill="${topColor}" opacity="0.95"/><rect x="62" y="120" width="86" height="6" rx="3" fill="#182232" opacity="0.35"/>`
        : look.top === "tank"
          ? `<path d="M70 122 Q105 128 140 122 L140 148 Q105 156 70 148 Z" fill="${topColor}" opacity="0.95"/>`
          : "";

    return `<svg class="ss-duo-panda mood-${mood}" viewBox="0 0 220 210" width="${size}" height="${Math.round(size * 0.96)}" xmlns="${svgNS}" role="img" aria-label="Stay Scheduled Panda" style="display:block;max-width:100%;height:auto;">
      <defs><style>
        .ss-duo-panda{overflow:visible;cursor:pointer;user-select:none}
        .panda-body-group{animation:ssPandaBreathe 3.4s ease-in-out infinite;transform-origin:105px 165px}
        .panda-head-group{animation:ssPandaHeadTilt 6s ease-in-out infinite;transform-origin:105px 115px}
        .panda-lid{animation:ssPandaBlink 4.4s infinite;transform-origin:center}
        .panda-left-arm{transform-origin:64px 124px;animation:ssPandaLeftIdle 4s ease-in-out infinite}
        .panda-right-arm{transform-origin:146px 124px;transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
        .mood-fitness .panda-right-arm{animation:ssPandaCurl 2.2s ease-in-out infinite}
        .mood-danger .panda-body-group{animation:ssPandaWobble 1.2s ease-in-out infinite}
        .ss-duo-panda.is-cheering .panda-body-group{animation:ssPandaJump .7s cubic-bezier(.34,1.56,.64,1)}
        .ss-duo-panda.is-cheering .panda-left-arm{animation:ssPandaWave .7s ease}
        .ss-duo-panda.is-cheering .panda-right-arm{transform:rotate(-60deg)}
        .ss-duo-panda .happy-eyes{display:none}
        .ss-duo-panda.is-cheering .normal-eyes{display:none}
        .ss-duo-panda.is-cheering .happy-eyes{display:block}
        .ss-duo-panda.mood-danger .normal-eyes{display:none}
        .ss-duo-panda.mood-danger .worried-eyes{display:block}
        .ss-duo-panda.mood-danger .worried-brows{display:block}
        .ss-duo-panda.mood-danger .relaxed-brows{display:none}
        @keyframes ssPandaBreathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-3px) scaleY(1.02)}}
        @keyframes ssPandaHeadTilt{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(3deg)}}
        @keyframes ssPandaLeftIdle{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
        @keyframes ssPandaBlink{0%,91%,100%{transform:scaleY(0)}94%{transform:scaleY(1)}}
        @keyframes ssPandaCurl{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-45deg)}}
        @keyframes ssPandaJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px) scale(1.05)}}
        @keyframes ssPandaWave{0%,100%{transform:rotate(0)}30%{transform:rotate(55deg)}60%{transform:rotate(25deg)}}
        @keyframes ssPandaWobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
      </style></defs>
      <g class="panda-body-group">
        <ellipse cx="105" cy="194" rx="46" ry="8" fill="rgba(0,0,0,0.26)"/>
        <rect x="71" y="160" width="24" height="30" rx="12" fill="${pantColor}"/>
        <rect x="115" y="160" width="24" height="30" rx="12" fill="${pantColor}"/>
        <rect x="61" y="112" width="88" height="66" rx="34" fill="#ffffff" stroke="#182232" stroke-width="5"/>
        <ellipse cx="105" cy="146" rx="28" ry="22" fill="#eef4fa"/>
        ${topPath}
        ${isFitness ? `<g fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"><path d="M90 134 Q105 137 120 134"/><path d="M89 145 Q105 148 121 145"/><path d="M91 156 Q105 159 119 156"/><line x1="105" y1="130" x2="105" y2="160"/></g>` : ""}
        ${isCozy ? `<path d="M56 138 Q105 128 154 138 L150 176 Q105 184 60 176 Z" fill="#38bdf8" opacity="0.95"/>` : ""}
        <g class="panda-left-arm"><rect x="44" y="118" width="22" height="40" rx="11" transform="rotate(14 55 118)" fill="#182232"/></g>
        <g class="panda-right-arm">
          <rect x="142" y="118" width="22" height="40" rx="11" transform="rotate(-14 153 118)" fill="#182232"/>
          ${isFitness ? `<g transform="translate(156,152)"><rect x="-16" y="-3" width="32" height="6" rx="3" fill="#64748b"/><rect x="-20" y="-10" width="7" height="20" rx="3" fill="#10b981"/><rect x="13" y="-10" width="7" height="20" rx="3" fill="#10b981"/></g>` : ""}
          ${isCozy ? `<g transform="translate(150,148)"><rect x="-7" y="-7" width="16" height="16" rx="4" fill="#f59e0b"/><path d="M9 -3 Q14 -3 14 1 Q14 5 9 5" stroke="#f59e0b" stroke-width="2.5" fill="none"/></g>` : ""}
          ${isFreeze ? `<path d="M150 128 L166 134 L164 151 Q157 161 150 164 Q143 161 140 151 L138 134 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>` : ""}
        ${isDanger ? `<g transform="translate(152,116)"><ellipse cx="6" cy="4" rx="5" ry="7" fill="#e2e8f0" opacity="0.95"/><ellipse cx="6" cy="4" rx="2" ry="2" fill="#ffffff" opacity="0.9"/></g>` : ""}
        </g>
        <g class="panda-head-group">
          <circle cx="63" cy="50" r="${look.ears === "fluffy" ? 21 : 18}" fill="#182232"/><circle cx="147" cy="50" r="${look.ears === "fluffy" ? 21 : 18}" fill="#182232"/>
          ${look.ears === "inner" ? `<circle cx="63" cy="50" r="9" fill="#fda4af"/><circle cx="147" cy="50" r="9" fill="#fda4af"/>` : ""}
          <rect x="49" y="44" width="112" height="84" rx="42" fill="#ffffff" stroke="#182232" stroke-width="5"/>
          ${isFitness ? `<rect x="52" y="58" width="106" height="9" rx="4" fill="#10b981"/>` : ""}
          ${isKing ? `<polygon points="81,44 89,23 105,36 121,23 129,44" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>` : ""}
          ${isSleepy ? `<path d="M61 52 Q105 16 159 50 L168 68 L151 62 Q105 38 61 52 Z" fill="#6366f1"/><circle cx="169" cy="69" r="6" fill="#ffffff"/>` : ""}
          <ellipse cx="81" cy="84" rx="16" ry="13" transform="rotate(-14 81 84)" fill="#182232"/>
          <ellipse cx="129" cy="84" rx="16" ry="13" transform="rotate(14 129 84)" fill="#182232"/>
          <g class="relaxed-brows">
            <path d="M65 68 Q73 68 81 68" stroke="#182232" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            <path d="M139 68 Q147 68 155 68" stroke="#182232" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          </g>
          <g class="worried-brows" style="display:none">
            <path d="M63 70 Q73 62 83 70" stroke="#182232" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            <path d="M137 70 Q147 62 157 70" stroke="#182232" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          </g>
          <g class="normal-eyes">
            ${isSleepy ? `<path d="M73 84 Q81 90 89 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 84 Q129 90 137 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>` : isCozy ? `<path d="M75 85 Q81 88 87 85" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M123 85 Q129 88 135 85" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" fill="none"/>` : look.eyes === "sparkle" ? `<circle cx="82" cy="83" r="7.5" fill="#fff"/><circle cx="84" cy="81" r="3" fill="#182232"/><circle cx="79" cy="79" r="1.6" fill="#fff"/><circle cx="128" cy="83" r="7.5" fill="#fff"/><circle cx="126" cy="81" r="3" fill="#182232"/><circle cx="123" cy="79" r="1.6" fill="#fff"/>` : look.eyes === "chill" ? `<rect x="73" y="81" width="17" height="5" rx="2.5" fill="#fff"/><rect x="120" y="81" width="17" height="5" rx="2.5" fill="#fff"/>` : `<circle cx="82" cy="83" r="6.5" fill="#fff"/><circle cx="84" cy="81" r="2.5" fill="#182232"/><circle cx="128" cy="83" r="6.5" fill="#fff"/><circle cx="126" cy="81" r="2.5" fill="#182232"/><rect class="panda-lid" x="73" y="75" width="18" height="16" rx="6" fill="#182232"/><rect class="panda-lid" x="119" y="75" width="18" height="16" rx="6" fill="#182232"/>`}
          </g>
          <g class="worried-eyes" style="display:none">
            <circle cx="82" cy="86" r="5.5" fill="#fff"/><circle cx="84" cy="84" r="2" fill="#182232"/>
            <circle cx="128" cy="86" r="5.5" fill="#fff"/><circle cx="126" cy="84" r="2" fill="#182232"/>
            <rect x="76" y="78" width="12" height="4" rx="2" fill="#182232"/>
            <rect x="122" y="78" width="12" height="4" rx="2" fill="#182232"/>
          </g>
          <g class="happy-eyes"><path d="M73 86 Q81 77 89 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 86 Q129 77 137 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>
          ${isFocus ? `<g stroke="#10b981" stroke-width="3.5" fill="none"><circle cx="81" cy="84" r="16"/><circle cx="129" cy="84" r="16"/><line x1="97" y1="84" x2="113" y2="84"/><path d="M44 82 C44 40, 166 40, 166 82" stroke="#10b981" stroke-width="6"/><rect x="37" y="70" width="12" height="26" rx="6" fill="#10b981"/><rect x="161" y="70" width="12" height="26" rx="6" fill="#10b981"/></g>` : ""}
          <ellipse cx="67" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/><ellipse cx="143" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/>
          <ellipse cx="105" cy="97" rx="7" ry="5" fill="#182232"/><path d="M96 105 Q105 113 114 105" stroke="#182232" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        </g></g></svg>`;
  }

  function showPopup(title, subtitle, forcedMood) {
    let pop = document.getElementById("ss-panda-popup");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "ss-panda-popup";
      pop.style.cssText = "position:fixed;bottom:96px;left:50%;transform:translateX(-50%) translateY(24px);background:#111c2e;border:1px solid rgba(16,185,129,0.45);border-radius:20px;padding:16px 24px;display:flex;align-items:center;gap:16px;box-shadow:0 16px 40px rgba(0,0,0,0.45);z-index:10000;opacity:0;transition:all .32s ease;max-width:380px;width:96%";
      document.body.appendChild(pop);
    }
    const mood = forcedMood || detectAutoMood();
    pop.innerHTML = `<div style="flex-shrink:0">${getPandaSVG(mood, 64)}</div><div><div style="font-weight:700;font-size:14px;color:#f8fafc">${title}</div><div style="font-size:12px;color:#94a3b8;margin-top:2px">${subtitle}</div></div>`;
    requestAnimationFrame(() => { pop.style.opacity = "1"; pop.style.transform = "translateX(-50%) translateY(0)"; });
    clearTimeout(pop._t);
    pop._t = setTimeout(() => { pop.style.opacity = "0"; pop.style.transform = "translateX(-50%) translateY(24px)"; }, 4000);
  }

  function renderPandaMascot() {
    const mood = detectAutoMood();
    document.querySelectorAll(".panda-mascot-wrap, .focus-panda-slot").forEach((wrap) => {
      wrap.style.marginRight = "12px"; wrap.style.flexShrink = "0";
      wrap.innerHTML = getPandaSVG(mood, wrap.classList.contains("focus-panda-slot") ? 88 : 108);
      wrap.onclick = () => triggerCelebration("Nice one! Keep it going.");
    });
  }

  function triggerCelebration(msg) {
    document.querySelectorAll(".ss-duo-panda").forEach((svg) => { svg.classList.remove("is-cheering"); void svg.offsetWidth; svg.classList.add("is-cheering"); });
    if (typeof msg === "string" && msg) showPopup(msg, "Well done!");
  }

  window.pandaMascot = {
    updateAppearance: renderPandaMascot,
    triggerCelebration,
    showPopup,
    cheer: () => triggerCelebration("Well done!"),
    setLook: (part, val) => { const cur = getPandaLook(); cur[part] = val; localStorage.setItem("pandaStudioLook", JSON.stringify(cur)); renderPandaMascot(); }
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", renderPandaMascot) : renderPandaMascot();
})();
  function renderPandaStudioUI() {
    const data = getSafeAppData();
    const coins = typeof data.bambooCoins === "number" ? data.bambooCoins : 50;
    const hdr = document.getElementById("headerBambooCoins");
    if (hdr) hdr.textContent = "🎋 " + coins;

    const studioTitle = Array.from(document.querySelectorAll("h2,h3,h4,.card-title,.section-title")).find(el => el.textContent.trim() === "Panda Studio");
    const container = document.getElementById("ss-shop-modal") ? document.getElementById("ss-shop-modal").firstElementChild : (studioTitle ? studioTitle.closest(".card, .settings-card, div") : null);
    if (!container) return;

    let panel = document.getElementById("ss-panda-studio-panel");
    if (!panel) {
      container.querySelectorAll("p, .option-grid, .studio-grid, button").forEach(el => { if (el !== studioTitle) el.remove(); });
      panel = document.createElement("div");
      panel.id = "ss-panda-studio-panel";
      container.appendChild(panel);
    }

    const look = getPandaLook();
    const owned = JSON.parse(localStorage.getItem("pandaOwnedItems") || "[]");
    const activeBg = localStorage.getItem("pandaActiveBg") || "none";
    const bgStyles = { none: "rgba(255,255,255,0.03)", arena: "linear-gradient(135deg,#064e3b,#0f172a)", cabin: "linear-gradient(135deg,#78350f,#1e1b4b)", starlight: "linear-gradient(135deg,#1e1b4b,#312e81)" };
    const dangerPreview = localStorage.getItem("pandaTestStreakDanger") === "true";

    const optRow = (label, key, items) => `<div style="margin-top:10px"><div style="font-size:12px;opacity:.75;margin-bottom:5px">${label}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${items.map(([v, t]) => `<button type="button" data-look="${key}:${v}" style="padding:6px 11px;border-radius:10px;border:1px solid ${look[key] === v ? "#10b981" : "rgba(148,163,184,0.25)"};background:${look[key] === v ? "rgba(16,185,129,0.2)" : "transparent"};color:inherit;font-size:12px;cursor:pointer">${t}</button>`).join("")}</div></div>`;

    const shopItems = [
      { id: "arena", type: "bg", name: "Mint Arena (BG)", cost: 30 },
      { id: "cabin", type: "bg", name: "Cozy Cabin (BG)", cost: 40 },
      { id: "starlight", type: "bg", name: "Starlight Night (BG)", cost: 50 },
      { id: "backflip", type: "emote", name: "Backflip Emote", cost: 25 },
      { id: "dance", type: "emote", name: "Victory Dance", cost: 35 }
    ];

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0 12px">
        <span style="font-size:13px;opacity:.8">Customize your panda & spend Bamboo Coins</span>
        <span style="font-weight:700;padding:4px 10px;border-radius:999px;background:rgba(16,185,129,0.18);color:#10b981">🎋 ${coins}</span>
      </div>
      <div style="display:flex;justify-content:center;padding:16px;border-radius:16px;background:${bgStyles[activeBg] || bgStyles.none};margin-bottom:10px">
        ${getPandaSVG(detectAutoMood(), 118)}
      </div>
      ${optRow("Eyes", "eyes", [["classic","Classic"],["sparkle","Sparkle"],["chill","Chill"]])}
      ${optRow("Ears", "ears", [["classic","Classic"],["fluffy","Fluffy"],["inner","Pink Inner"]])}
      ${optRow("Top / Sweater", "top", [["none","None"],["hoodie","Mint Hoodie"],["varsity","Varsity Jacket"],["tank","Sport Tank"]])}
      ${optRow("Bottom / Pants", "bottom", [["none","Standard"],["joggers","Joggers"],["shorts","Shorts"],["denim","Denim"]])}
      <div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2)">
        <div style="font-weight:700;font-size:14px;margin-bottom:8px">Panda Shop</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${shopItems.map(it => {
            const isOwned = owned.includes(it.id);
            const isEquipped = it.type === "bg" && activeBg === it.id;
            return `<div style="padding:10px;border-radius:12px;border:1px solid rgba(148,163,184,0.22);display:flex;flex-direction:column;gap:6px">
              <div style="font-size:12px;font-weight:600">${it.name}</div>
              <button type="button" data-shop="${it.id}:${it.type}:${it.cost}" style="padding:5px 8px;border-radius:8px;border:none;background:${isEquipped ? "#10b981" : "rgba(16,185,129,0.2)"};color:${isEquipped ? "#06281e" : "#10b981"};font-weight:700;font-size:11px;cursor:pointer">
                ${isOwned ? (it.type === "emote" ? "Play Emote ▶" : (isEquipped ? "Equipped ✓" : "Equip")) : "Buy 🎋 " + it.cost}
              </button>
            </div>`;
          }).join("")}
        </div>
      </div>
      <label style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding:10px;border-radius:12px;background:rgba(245,158,11,0.12);font-size:12px;cursor:pointer">
        <span>Preview Streak Danger Alert 🔥</span>
        <input type="checkbox" id="ssDangerToggle" ${dangerPreview ? "checked" : ""}>
      </label>
    `;

    panel.querySelectorAll("[data-look]").forEach(b => b.onclick = () => { const [k, v] = b.dataset.look.split(":"); window.pandaMascot.setLook(k, v); renderPandaStudioUI(); });
    panel.querySelectorAll("[data-shop]").forEach(b => b.onclick = () => {
      const [id, type, costStr] = b.dataset.shop.split(":"); const cost = Number(costStr);
      if (!owned.includes(id)) {
        if (coins < cost) return alert("Not enough Bamboo Coins yet! Complete tasks or routines to earn more.");
        data.bambooCoins = coins - cost; localStorage.setItem("stayScheduledData", JSON.stringify(data));
        owned.push(id); localStorage.setItem("pandaOwnedItems", JSON.stringify(owned));
      }
      if (type === "bg") localStorage.setItem("pandaActiveBg", activeBg === id ? "none" : id);
      else triggerCelebration("Emote unlocked & played!");
      renderPandaMascot(); renderPandaStudioUI();
    });
    const tog = document.getElementById("ssDangerToggle");
    if (tog) tog.onchange = () => { localStorage.setItem("pandaTestStreakDanger", tog.checked ? "true" : "false"); renderPandaMascot(); renderPandaStudioUI(); };
  }

  const origRender = renderPandaMascot;
  renderPandaMascot = function () { origRender(); renderPandaStudioUI(); };
  window.pandaMascot.updateAppearance = renderPandaMascot;
  document.addEventListener("click", (e) => { if (e.target.closest("[data-action='open-profile'], [data-view='style-panda'], #headerBambooCoins")) setTimeout(renderPandaStudioUI, 60); });
  setTimeout(renderPandaStudioUI, 150);
  document.addEventListener("click", (e) => {
  if (!e.target.closest("#headerBambooCoins")) return;
  let modal = document.getElementById("ss-shop-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ss-shop-modal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML = `<div style="background:#0f172a;color:#f8fafc;border:1px solid rgba(16,185,129,0.4);border-radius:20px;max-width:420px;width:100%;max-height:86vh;overflow:auto;padding:18px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;font-size:17px;">Panda Studio</h3><button type="button" id="ss-close-shop" style="background:rgba(255,255,255,0.1);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;">✕</button></div></div>`;
    document.body.appendChild(modal);
    modal.querySelector("#ss-close-shop").onclick = () => modal.remove();
    modal.onclick = (ev) => { if (ev.target === modal) modal.remove(); };
  }
  const old = document.getElementById("ss-panda-studio-panel");
  if (old) old.remove();
  renderPandaStudioUI();
  window.openPandaShopModal = function () { document.getElementById("headerBambooCoins")?.dispatchEvent(new MouseEvent("click", { bubbles: true })); };
});
window.openPandaShopModal = function () {
  let modal = document.getElementById("ss-shop-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ss-shop-modal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML = `<div style="background:#0f172a;color:#f8fafc;border:1px solid rgba(16,185,129,0.4);border-radius:20px;max-width:420px;width:100%;max-height:86vh;overflow:auto;padding:18px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;font-size:17px;">Panda Studio & Shop</h3><button type="button" id="ss-close-shop" style="background:rgba(255,255,255,0.1);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;">✕</button></div></div>`;
    document.body.appendChild(modal);
    modal.querySelector("#ss-close-shop").onclick = () => modal.remove();
    modal.onclick = (ev) => { if (ev.target === modal) modal.remove(); };
  }
  const old = document.getElementById("ss-panda-studio-panel");
  if (old) old.remove();
  if (window.pandaMascot?.updateAppearance) window.pandaMascot.updateAppearance();
};