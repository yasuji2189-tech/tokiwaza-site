/* =====================================================================
   ブランド名の差し替えはこの1か所だけ（全ページに反映）
   Change the brand here only; every page reads it.
   ===================================================================== */
var BRAND = {
  name: "TOKIWAZA",          // 欧文表記（ロゴ・見出し）
  nameJa: "時技",            // 和文表記（読み：ときわざ）
  meaningJa: "時を刻む技。時計職人の技を表した名。",
  meaningEn: "Japanese for \"the craft of time\" — the skill of the watchmaker.",
  company: "有限会社 佐々木経営計算センター",   // 法人名（2026-11-29 利用者から）
  companyEn: "Sasaki Keiei Keisan Center Co., Ltd.",  // 英語表記（仮：登記・名刺の表記があれば合わせる）
  domain: "tokiwaza.com",              // ドメイン（2026-11-29 取得済み。tokiwaza.jp も保有）
  email: "info@tokiwaza.com",          // 問い合わせ用メール（2026-11-29 ImprovMX で yasu2189@j.gmobb.jp へ転送、届くことを確認済み）
  year: "2026"
};

(function () {
  var root = document.documentElement;

  /* brand fill */
  function fill() {
    var map = {
      "brand": BRAND.name, "brand-ja": BRAND.nameJa,
      "brand-meaning-ja": BRAND.meaningJa, "brand-meaning-en": BRAND.meaningEn,
      "company": BRAND.company, "company-en": BRAND.companyEn,
      "email": BRAND.email, "domain": BRAND.domain, "year": BRAND.year
    };
    var els = document.querySelectorAll("[data-fill]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-fill");
      if (map[k] !== undefined) els[i].textContent = map[k];
    }
    var t = root.getAttribute("data-title-" + root.getAttribute("data-lang"));
    if (t) document.title = t.replace(/\{brand\}/g, BRAND.name);
  }

  /* language */
  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    try { localStorage.setItem("site-lang", l); } catch (e) {}
    var b = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", b[i].getAttribute("data-set-lang") === l ? "true" : "false");
    fill();
  }
  var saved = null;
  try { saved = localStorage.getItem("site-lang"); } catch (e) {}
  var q = /[?&]lang=(ja|en)/.exec(location.search);
  var nav = (navigator.language || "ja").toLowerCase().indexOf("ja") === 0 ? "ja" : "en";
  setLang(q ? q[1] : (saved || nav));

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-set-lang]") : null;
    if (t) { ev.preventDefault(); setLang(t.getAttribute("data-set-lang")); }
    var m = ev.target.closest ? ev.target.closest(".menu-btn") : null;
    if (m) { var open = root.classList.toggle("nav-open"); m.setAttribute("aria-expanded", open ? "true" : "false"); }
  });

  /* motion clips: people who ask for less motion see the still poster only */
  var rm = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function motionPref() {
    var vs = document.querySelectorAll("video.motion");
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      if (rm && rm.matches) { v.removeAttribute("autoplay"); v.pause(); try { v.currentTime = 0; } catch (e) {} v.load(); }
      else if (v.paused) { v.setAttribute("autoplay", ""); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
  }
  motionPref();
  if (rm && rm.addEventListener) rm.addEventListener("change", motionPref);

  /* gentle reveal on scroll */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
