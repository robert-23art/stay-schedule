/* Stay Scheduled — Living Duolingo-Style SVG Panda Mascot (v2) */
(function () {
  function getSafeAppData() {
    if (typeof appData !== "undefined" && appData) return appData;
    try { return JSON.parse(localStorage.getItem("stayScheduledData") || "{}"); } catch (e) { return {}; }
  }

  function detectPandaMood() {
    const data = getSafeAppData();
    let manual = "";
    try { manual = JSON.parse(localStorage.getItem("pandaUserSettings") || "{}").manualAccessory || ""; } catch (e) {}
    if (manual && manual !== "auto") return manual;
    if (data?.dailyEnergy === "low") return "cozy";
    const hour = new Date().getHours();
    if (hour >= 21 || hour < 6) return "sleepy";
    const routines = Array.isArray(data?.routines) ? data.routines : [];
    const hasSport = routines.some((r) => /sport|fitness/i.test(r.category || "") || (r.tasks || []).some((t) => /push|pull|squat|plank|curl|run|workout|yoga|cardio|dumbbell|gym/i.test(t.name || t.title || "")));
    if (hasSport) return "fitness";
    const hasStudy = routines.some((r) => /school|study/i.test(r.category || ""));
    if ((data?.stats?.focusMinutesToday || 0) > 0 || hasStudy) return "focus";
    const dates = Array.isArray(data?.activityDates) ? data.activityDates : [];
    if (dates.length >= 7) return "king";
    if ((data?.streakFreezeBalance || 0) > 0 && dates.length > 0) return "freeze";
    return "default";
  }

  function getPandaSVG(mood) {
    const isFitness = mood === "fitness", isFocus = mood === "focus", isCozy = mood === "cozy";
    const isSleepy = mood === "sleepy", isKing = mood === "king", isFreeze = mood === "freeze";
   const svgNS = "http://w3.org";
    return `<svg class="ss-duo-panda mood-${mood}" viewBox="0 0 220 210" width="110" height="106" xmlns="${svgNS}" role="img" aria-label="Stay Scheduled Panda">
      <defs><style>
        .ss-duo-panda{overflow:visible;cursor:pointer;user-select:none;display:block}
        .panda-body-group{animation:ssPandaBreathe 3.4s ease-in-out infinite;transform-origin:105px 165px}
        .panda-head-group{animation:ssPandaHeadTilt 6s ease-in-out infinite;transform-origin:105px 115px}
        .panda-lid{animation:ssPandaBlink 4.4s infinite;transform-origin:center}
        .panda-left-arm{transform-origin:64px 124px;animation:ssPandaLeftIdle 4s ease-in-out infinite}
        .panda-right-arm{transform-origin:146px 124px;transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
        .mood-fitness .panda-right-arm{animation:ssPandaCurl 2.2s ease-in-out infinite}
        .ss-duo-panda.is-cheering .panda-body-group{animation:ssPandaJump .7s cubic-bezier(.34,1.56,.64,1)}
        .ss-duo-panda.is-cheering .panda-left-arm{animation:ssPandaWave .7s ease}
        .ss-duo-panda.is-cheering .panda-right-arm{transform:rotate(-65deg)}
        .ss-duo-panda .happy-eyes{display:none}
        .ss-duo-panda.is-cheering .normal-eyes{display:none}
        .ss-duo-panda.is-cheering .happy-eyes{display:block}
        @keyframes ssPandaBreathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-3.5px) scaleY(1.025)}}
        @keyframes ssPandaHeadTilt{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(3deg)}}
        @keyframes ssPandaLeftIdle{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
        @keyframes ssPandaBlink{0%,91%,100%{transform:scaleY(0)}94%{transform:scaleY(1)}}
        @keyframes ssPandaCurl{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-42deg)}}
        @keyframes ssPandaJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px) scale(1.05)}}
        @keyframes ssPandaWave{0%,100%{transform:rotate(0)}30%{transform:rotate(55deg)}60%{transform:rotate(25deg)}}
      </style></defs>
      <g class="panda-body-group">
        <ellipse cx="105" cy="194" rx="46" ry="8" fill="rgba(0,0,0,0.26)"/>
        <rect x="71" y="162" width="24" height="28" rx="12" fill="#182232"/>
        <rect x="115" y="162" width="24" height="28" rx="12" fill="#182232"/>
        <rect x="61" y="112" width="88" height="66" rx="34" fill="#ffffff" stroke="#182232" stroke-width="5"/>
        <ellipse cx="105" cy="146" rx="28" ry="22" fill="#eef4fa"/>
        ${isFitness ? `<g stroke="#64748b" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M92 133 Q105 136 118 133"/><path d="M91 144 Q105 147 119 144"/><path d="M93 155 Q105 158 117 155"/><line x1="105" y1="129" x2="105" y2="159"/></g>` : ""}
        ${isCozy ? `<path d="M57 140 Q105 130 153 140 L149 178 Q105 186 61 178 Z" fill="#38bdf8" opacity="0.95"/>` : ""}
        <g class="panda-left-arm"><rect x="44" y="118" width="22" height="40" rx="11" transform="rotate(14 55 118)" fill="#182232"/></g>
        <g class="panda-right-arm">
          <rect x="142" y="118" width="22" height="40" rx="11" transform="rotate(-14 153 118)" fill="#182232"/>
          ${isFitness ? `<g transform="translate(152,150)"><rect x="-15" y="-3" width="30" height="6" rx="3" fill="#64748b"/><rect x="-19" y="-9" width="7" height="18" rx="3" fill="#10b981"/><rect x="12" y="-9" width="7" height="18" rx="3" fill="#10b981"/></g>` : ""}
          ${isCozy ? `<g transform="translate(149,146)"><rect x="-7" y="-7" width="16" height="16" rx="4" fill="#f59e0b"/><path d="M9 -3 Q14 -3 14 1 Q14 5 9 5" stroke="#f59e0b" stroke-width="2.5" fill="none"/></g>` : ""}
          ${isFreeze ? `<path d="M150 128 L166 134 L164 151 Q157 161 150 164 Q143 161 140 151 L138 134 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>` : ""}
        </g>
        <g class="panda-head-group">
          <circle cx="63" cy="50" r="18" fill="#182232"/><circle cx="147" cy="50" r="18" fill="#182232"/>
          <rect x="49" y="44" width="112" height="84" rx="42" fill="#ffffff" stroke="#182232" stroke-width="5"/>
          ${isFitness ? `<rect x="52" y="58" width="106" height="9" rx="4" fill="#10b981"/>` : ""}
          ${isKing ? `<polygon points="81,44 89,23 105,36 121,23 129,44" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>` : ""}
          ${isSleepy ? `<path d="M61 52 Q105 16 159 50 L168 68 L151 62 Q105 38 61 52 Z" fill="#6366f1"/><circle cx="169" cy="69" r="6" fill="#ffffff"/>` : ""}
          <ellipse cx="81" cy="84" rx="16" ry="13" transform="rotate(-14 81 84)" fill="#182232"/>
          <ellipse cx="129" cy="84" rx="16" ry="13" transform="rotate(14 129 84)" fill="#182232"/>
          <g class="normal-eyes">${isSleepy || isCozy ? `<path d="M73 84 Q81 90 89 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 84 Q129 90 137 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>` : `<circle cx="82" cy="83" r="6.5" fill="#fff"/><circle cx="84" cy="81" r="2.5" fill="#182232"/><circle cx="128" cy="83" r="6.5" fill="#fff"/><circle cx="126" cy="81" r="2.5" fill="#182232"/><rect class="panda-lid" x="73" y="75" width="18" height="16" rx="6" fill="#182232"/><rect class="panda-lid" x="119" y="75" width="18" height="16" rx="6" fill="#182232"/>`}</g>
          <g class="happy-eyes"><path d="M73 86 Q81 77 89 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 86 Q129 77 137 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>
          ${isFocus ? `<g stroke="#10b981" stroke-width="3.5" fill="none"><circle cx="81" cy="84" r="16"/><circle cx="129" cy="84" r="16"/><line x1="97" y1="84" x2="113" y2="84"/><path d="M45 82 C45 40, 165 40, 165 82" stroke="#10b981" stroke-width="6"/><rect x="38" y="70" width="12" height="26" rx="6" fill="#10b981"/><rect x="160" y="70" width="12" height="26" rx="6" fill="#10b981"/></g>` : ""}
          <ellipse cx="67" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/><ellipse cx="143" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/>
          <ellipse cx="105" cy="97" rx="7" ry="5" fill="#182232"/><path d="M96 105 Q105 113 114 105" stroke="#182232" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        </g></g></svg>`;
  }

  function renderMoodSwitcher(wrap) {
    const parent = wrap.parentElement;
    if (!parent) return;
    let bar = parent.querySelector(".ss-panda-outfit-bar");
    if (!bar) { bar = document.createElement("div"); bar.className = "ss-panda-outfit-bar"; bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;width:100%"; parent.appendChild(bar); }
    const outfits = [{ id: "auto", label: "Auto" }, { id: "fitness", label: "💪 Fitness" }, { id: "focus", label: "🎧 Focus" }, { id: "cozy", label: "🍵 Cozy" }, { id: "sleepy", label: "😴 Sleep" }, { id: "king", label: "👑 King" }];
    let saved = "auto";
    try { saved = JSON.parse(localStorage.getItem("pandaUserSettings") || "{}").manualAccessory || "auto"; } catch (e) {}
    bar.innerHTML = outfits.map((o) => `<button type="button" data-mood="${o.id}" style="font-size:11px;padding:4px 9px;border-radius:999px;border:1px solid ${saved === o.id ? "#10b981" : "rgba(255,255,255,0.14)"};background:${saved === o.id ? "rgba(16,185,129,0.18)" : "rgba(255,255,255,0.04)"};color:#e2e8f0;cursor:pointer">${o.label}</button>`).join("");
    bar.querySelectorAll("button").forEach((btn) => { btn.onclick = () => { localStorage.setItem("pandaUserSettings", JSON.stringify({ manualAccessory: btn.dataset.mood })); renderPandaMascot(); triggerCelebration(); }; });
  }

  function renderPandaMascot() {
    const mood = detectPandaMood(), wrap = document.querySelector(".panda-mascot-wrap");
    if (!wrap) return;
    wrap.style.marginRight = "12px"; wrap.style.flexShrink = "0";
    wrap.innerHTML = getPandaSVG(mood);
    wrap.onclick = triggerCelebration;
    renderMoodSwitcher(wrap);
  }

  function triggerCelebration() {
    const svg = document.querySelector(".ss-duo-panda");
    if (!svg) return;
    svg.classList.remove("is-cheering"); void svg.offsetWidth; svg.classList.add("is-cheering");
  }

  window.pandaMascot = { updateAppearance: renderPandaMascot, triggerCelebration, setManualAccessory: (k) => { localStorage.setItem("pandaUserSettings", JSON.stringify({ manualAccessory: k })); renderPandaMascot(); } };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", renderPandaMascot) : renderPandaMascot();
})();
