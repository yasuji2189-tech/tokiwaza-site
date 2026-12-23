(function () {
  var root = document.documentElement;
  document.addEventListener("click", function (ev) {
    var m = ev.target.closest ? ev.target.closest(".menu-btn") : null;
    if (m) { var open = root.classList.toggle("nav-open"); m.setAttribute("aria-expanded", open ? "true" : "false"); }
  });

  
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

  
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();

(function(){document.querySelectorAll('.story-film').forEach(function(b){b.addEventListener('click',function(){var v=document.createElement('video');v.src=b.getAttribute('data-film');v.controls=true;v.autoplay=true;v.playsInline=true;v.className=b.className;v.poster=b.getAttribute('data-poster')||'../v/story.jpg';b.replaceWith(v);v.play().catch(function(){})})});var p=document.querySelector('[data-play]');if(p)p.addEventListener('click',function(e){e.preventDefault();document.getElementById('story').scrollIntoView({behavior:'smooth'});var f=document.querySelector('button.story-film');if(f)f.click()})})();

(function(){var f=document.getElementById("film");if(f)f.addEventListener("click",function(){var v=document.createElement('video');v.src='m/kit_film.mp4?1224g';v.controls=true;v.autoplay=true;v.playsInline=true;v.style.cssText='position:absolute;inset:0;width:100%;height:100%';f.innerHTML='';f.appendChild(v);v.play().catch(function(){})},{once:true})})();

(function(){document.addEventListener("click",function(e){var a=e.target.closest?e.target.closest("[data-go]"):null;if(a)try{localStorage.setItem("site-lang2",a.getAttribute("data-go"))}catch(x){}})})();

(function(){document.addEventListener("click",function(e){var d=document.querySelector(".lang details[open]");if(d&&!d.contains(e.target))d.open=false})})();
