/* =====================================================================
   ブランド名の差し替えはこの1か所だけ（全ページに反映）
   Change the brand here only; every page reads it.
   ===================================================================== */
var BRAND = {
  name: "TOKIWAZA",          // 欧文表記（ロゴ・見出し）
  nameJa: "時技",            // 和文表記（読み：ときわざ）
  meaningJa: "時を刻む技。時計職人の技を表した名。",
  meaningEn: "Japanese for \"the craft of time\" — the skill of the watchmaker.",
  company: "時技 TOKIWAZA",   // 会社情報・ページの下に出す名前（2026-12-23 利用者）
  legal: "有限会社 佐々木経営計算センター",   // 登記の法人名。特定商取引法の表示とプライバシーポリシーだけに使う（法律で必要）
  legalEn: "Sasaki Keiei Keisan Center Co., Ltd.",
  companyEn: "TOKIWAZA",  // 英語表記（仮：登記・名刺の表記があれば合わせる）
  domain: "tokiwaza.com",              // ドメイン（2026-11-29 取得済み。tokiwaza.jp も保有）
  email: "info@tokiwaza.com",          // 問い合わせ用メール
  year: "2026"
};

(function () {
  var root = document.documentElement;

  /* brand fill */
  function fill() {
    var map = {
      "brand": BRAND.name, "brand-ja": BRAND.nameJa,
      "brand-meaning-ja": BRAND.meaningJa, "brand-meaning-en": BRAND.meaningEn,
      "company": BRAND.company, "company-en": BRAND.companyEn, "legal": BRAND.legal, "legal-en": BRAND.legalEn,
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
  function setLang(l, keep) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    if (keep) try { localStorage.setItem("site-lang2", l); } catch (e) {}
    var b = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", b[i].getAttribute("data-set-lang") === l ? "true" : "false");
    fill();
  }
  var saved = null;
  try { saved = localStorage.getItem("site-lang2"); } catch (e) {}
  var q = /[?&]lang=(ja|en|de|fr|es|it|ar)/.exec(location.search);
  var jp = /(^|,)ja/i.test((navigator.languages || []).join(",") + "," + (navigator.language || "ja")); try { jp = jp || Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Tokyo"; } catch (e) {}
  if (jp) { root.setAttribute("translate", "no"); root.classList.add("notranslate"); }
  var pick = function () { var a = navigator.languages || [navigator.language || ""]; for (var i = 0; i < a.length; i++) { var k = String(a[i]).slice(0, 2).toLowerCase(); if (/^(ja|en|de|fr|es|it|ar)$/.test(k)) return k; } return "en"; }; /* GO_L10N */
  var nav = pick(); /* 12-29: the first language of the browser that we have; the time zone no longer decides (visitors living in Japan) */
  /* GO_EN 2026-12-24: English = the pages under /en/ */
  var goEn = function (rep, l) { var f = location.pathname.split("/").pop() || "index.html"; if (/^company\/|\/company\//.test(location.pathname)) return; if (!/\.html$/.test(f)) f += ".html"; var u = l + "/" + f + location.search.replace(/([?&])lang=(ja|en|de|fr|es|it|ar)&?/, "$1").replace(/[?&]$/, "") + location.hash; if (rep) location.replace(u); else location.href = u; };
  var want = q ? q[1] : (saved || nav);
  if (want !== "ja" && !root.classList.contains("gate") && !/bot|crawl|spider|slurp|preview|facebookexternalhit/i.test(navigator.userAgent)) goEn(true, want);
  if (q && q[1] === "ja") try { localStorage.setItem("site-lang2", "ja"); } catch (e) {}
  setLang(want === "ja" ? "ja" : "en");

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-set-lang]") : null;
    if (t) { ev.preventDefault(); var tl = t.getAttribute("data-set-lang"); if (tl === "ja") setLang(tl, true); else { try { localStorage.setItem("site-lang2", tl); } catch (e) {} goEn(false, tl); } }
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

(function(){document.querySelectorAll('.story-film').forEach(function(b){b.addEventListener('click',function(){var v=document.createElement('video');v.src=b.getAttribute('data-film');v.controls=true;v.autoplay=true;v.playsInline=true;v.className=b.className;v.poster=b.getAttribute('data-poster')||'v/story.jpg';b.replaceWith(v);v.play().catch(function(){})})});var p=document.querySelector('[data-play]');if(p)p.addEventListener('click',function(e){e.preventDefault();document.getElementById('story').scrollIntoView({behavior:'smooth'});var l=document.documentElement.getAttribute('data-lang')==='en'?'en':'ja',f=document.querySelector('button.story-film.'+l);if(f)f.click()})})();
/* 2026-12-23: the film with sound, loaded only when pressed */
(function(){var f=document.getElementById("film");if(f)f.addEventListener("click",function(){f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/wsPm3LD2G_Y?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="TOKIWAZA"></iframe>'},{once:true})})();

(function(){document.addEventListener("click",function(e){var d=document.querySelector(".lang details[open]");if(d&&!d.contains(e.target))d.open=false})})();
