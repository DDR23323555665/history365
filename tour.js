/* HISTORY / 365 · 新手分步导览
   首次打开时自动出现，用聚光灯逐步指出主要入口；右上角 ? 可随时重看。 */
(function(){
  "use strict";

  var KEY = "h365_tour_v1";

  var STEPS = [
    {
      id: "welcome", target: null, top: true,
      title: "先带你逛一圈",
      text: "这里把 365 天里的历史事件放在一张可以转动的地球上。我会用几步带你看一遍；带青色标记的步骤可以当场动手，其他看完再试。",
      next: "开始导览"
    },
    {
      id: "date", target: ".daynav", top: true, pad: 4,
      title: "先看今天",
      text: "上方是今天。左右箭头可以翻前一天、后一天；中间的日期按钮能打开月历，直接跳到任意一天。",
      next: "下一步"
    },
    {
      id: "globe", target: ".mapbox", fallback: ".panel", pad: 4,
      interactive: true, freeMove: true, hint: "可直接拖动地球",
      title: "转一转地球",
      text: "这里可以直接拖动地球，看看不同大陆；蓝色国家表示这一天有记录。上面的标签和下面的「筛选」还能按大洲或国家细看。",
      next: "下一步"
    },
    {
      id: "events", target: "#rows .row", fallback: "#rows", pad: 4,
      interactive: true, hint: "可点开第一条",
      title: "今天发生了什么",
      text: "比如点开这一条，就能看到详情；超过 10 条时，列表底部还有「查看全部」。",
      next: "下一步"
    },
    {
      id: "hub", target: "#hubBtn", pad: 6, round: true,
      title: "更多玩法在右下角",
      text: "右下角这个按钮是功能中心，里面有每日一题、数据查询、专题主线、你出生那天、收藏和公告。",
      next: "下一步"
    },
    {
      id: "help", target: "#tourHelpBtn", top: true, pad: 5, round: true,
      title: "以后想重看",
      text: "右上角的 ? 可以重新打开这份导览。打开过一次后，断网也能翻；把它加到主屏幕，它就像一个 App。",
      next: "开始探索"
    }
  ];

  var CSS = `
  .helpbtn{appearance:none; display:inline-flex; align-items:center; justify-content:center;
    width:26px; height:26px; padding:0; border:1px solid rgba(47,220,203,.28); border-radius:50%;
    background:rgba(47,220,203,.06); color:var(--cyan); font-family:var(--mono); font-size:11px;
    line-height:1; cursor:pointer; flex:none;}
  .helpbtn:hover{background:rgba(47,220,203,.14); color:#fff;}
  .helpbtn:focus-visible{outline:2px solid rgba(47,220,203,.55); outline-offset:2px;}
  #tour{position:fixed; inset:0; z-index:10000; display:none; overflow:hidden; line-height:1.7; color:var(--fg); overscroll-behavior:contain; pointer-events:none;}
  #tour.show{display:block;}
  #tour .tour-shade{position:absolute; inset:0; z-index:0; background:rgba(2,4,9,.82); pointer-events:auto;}
  #tour.spot-mode .tour-shade{display:none;}
  #tour .tour-spot{position:absolute; z-index:1; border-radius:10px; border:1px solid rgba(255,214,140,.78);
    box-shadow:0 0 0 9999px rgba(2,4,9,.82), 0 0 28px rgba(255,190,88,.24);
    transition:left .28s cubic-bezier(.2,.8,.2,1), top .28s cubic-bezier(.2,.8,.2,1),
      width .28s cubic-bezier(.2,.8,.2,1), height .28s cubic-bezier(.2,.8,.2,1); pointer-events:none;}
  #tour:not(.spot-mode) .tour-spot{display:none;}
  #tour .tour-block,#tour .tour-shield{position:absolute; z-index:2; display:none; background:transparent; pointer-events:auto;}
  #tour.spot-mode .tour-block{display:block;}
  #tour.locked .tour-shield{display:block;}
  #tour .tour-spot::after{content:""; position:absolute; inset:-7px; border:1px solid rgba(255,190,88,.32);
    border-radius:13px; animation:tourPulse 2.4s ease-out infinite; pointer-events:none;}
  @keyframes tourPulse{0%{opacity:.65; transform:scale(.98);} 100%{opacity:0; transform:scale(1.07);}}
  #tour .tour-pop{position:absolute; z-index:4; pointer-events:auto; width:min(360px, calc(100vw - 24px)); padding:14px 18px 15px;
    background:linear-gradient(158deg, rgba(19,29,49,.992), rgba(6,9,17,.997) 76%);
    border:1px solid rgba(214,180,122,.38); border-radius:8px;
    box-shadow:0 26px 70px rgba(0,0,0,.66), 0 0 36px rgba(255,190,88,.10), inset 0 1px 0 rgba(255,255,255,.04);
    max-height:calc(100vh - 24px); overflow:auto; -webkit-overflow-scrolling:touch; visibility:hidden; overscroll-behavior:contain;}
  #tour.show .tour-pop.swap{animation:tourIn .32s cubic-bezier(.2,.8,.2,1) both;}
  @keyframes tourIn{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:none;}}
  #tour .tour-arrow{position:absolute; z-index:3; width:0; height:0; border-left:8px solid transparent;
    border-right:8px solid transparent; pointer-events:none;}
  #tour.arrow-up .tour-arrow{border-bottom:9px solid #111b2e;}
  #tour.arrow-down .tour-arrow{border-top:9px solid #0b1322;}
  #tour:not(.spot-mode) .tour-arrow{display:none;}
  #tour .tour-top{display:flex; align-items:center; justify-content:space-between; gap:10px;}
  #tour .tour-brand{font-family:var(--mono); font-size:8px; letter-spacing:.2em; color:rgba(255,255,255,.34); text-transform:uppercase;}
  #tour .tour-skip{appearance:none; border:0; background:none; min-height:32px; padding:0 0 0 12px; color:var(--amber);
    font:inherit; font-family:var(--mono); font-size:9px; letter-spacing:.14em; cursor:pointer; border-radius:4px;}
  #tour .tour-skip:hover{color:#fff;}
  #tour .tour-progress{display:flex; align-items:center; gap:9px; margin:9px 0 0;}
  #tour .tour-step{font-family:var(--mono); font-size:9px; letter-spacing:.16em; color:rgba(255,220,170,.72); white-space:nowrap;}
  #tour .tour-dots{display:flex; align-items:center; gap:5px;}
  #tour .tour-dots i{width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.16); transition:background .2s, transform .2s;}
  #tour .tour-dots i.done{background:rgba(255,180,84,.5);}
  #tour .tour-dots i.on{background:var(--amber); box-shadow:0 0 8px rgba(255,180,84,.65); transform:scale(1.2);}
  #tour .tour-hint{margin-left:auto; padding:2px 6px; border:1px solid rgba(47,220,203,.28); border-radius:2px;
    background:rgba(47,220,203,.06); color:var(--cyan); font-family:var(--mono); font-size:8px;
    letter-spacing:.06em; white-space:nowrap;}
  #tour h2{margin:10px 0 6px; font-family:"Noto Serif SC","Noto Serif CJK SC","Songti SC","STSong",serif;
    font-size:21px; font-weight:600; line-height:1.35; letter-spacing:.03em; color:#fff;}
  #tour p{margin:0; font-size:12.5px; line-height:1.85; color:var(--fg2);}
  #tour .tour-actions{display:flex; gap:8px; margin-top:15px;}
  #tour .tour-actions button{appearance:none; height:39px; border-radius:6px; font:inherit; font-size:12.5px;
    cursor:pointer; transition:background .18s ease, filter .18s ease, border-color .18s ease;}
  #tour .tour-next{flex:1.3; border:0; color:#06101f; font-weight:700;
    background:linear-gradient(180deg,#ffe3b0,#ffb454); box-shadow:0 6px 18px rgba(255,180,84,.16);}
  #tour .tour-next:hover{filter:brightness(1.05);}
  #tour .tour-prev{flex:1; border:1px solid rgba(120,160,255,.22); color:var(--fg2); background:rgba(255,255,255,.025);}
  #tour .tour-prev:hover{background:rgba(255,255,255,.05); color:var(--fg);}
  #tour button:focus-visible{outline:2px solid rgba(255,214,140,.6); outline-offset:2px;}
  #tour [hidden]{display:none !important;}
  @media (max-height:620px){
    #tour .tour-pop{padding:12px 15px;}
    #tour h2{font-size:19px; margin-top:8px;}
    #tour p{font-size:12px; line-height:1.7;}
    #tour .tour-actions{margin-top:12px;}
    #tour .tour-actions button{height:36px;}
  }
  @media (prefers-reduced-motion:reduce){
    #tour.show .tour-pop.swap{animation:none;}
    #tour .tour-spot{transition:none;}
    #tour .tour-spot::after{animation:none;}
  }
  `;

  var root = null, pop = null, spot = null, arrow = null, prevBtn = null, nextBtn = null, skipBtn = null;
  var blockTop = null, blockBottom = null, blockLeft = null, blockRight = null, shield = null, hintEl = null;
  var stepIndex = 0, isOpen = false, lastFocus = null;
  var currentTarget = null, currentStep = null, targetResize = null;
  var autoCancelled = false;
  var festivalWaitTimer = 0, festivalWaitHandler = null;
  var scrollRaf = 0;
  var globeAutoOpened = false;

  function injectStyle(){
    if (document.getElementById("tourStyle")) return;
    var s = document.createElement("style");
    s.id = "tourStyle";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function addHelpButton(){
    if (document.getElementById("tourHelpBtn")) return;
    var right = document.querySelector(".rail .right");
    if (!right) return;
    var b = document.createElement("button");
    b.id = "tourHelpBtn";
    b.className = "helpbtn";
    b.type = "button";
    b.setAttribute("aria-label", "新手导览");
    b.title = "新手导览";
    b.textContent = "?";
    var live = right.querySelector(".live");
    if (live) right.insertBefore(b, live); else right.appendChild(b);
    b.addEventListener("click", function(){
      if (window.H365Tour) window.H365Tour.start();
    });
  }

  function markSeen(){
    try { localStorage.setItem(KEY, "1"); } catch(e){}
  }
  function seen(){
    try { return localStorage.getItem(KEY) === "1"; } catch(e){ return false; }
  }

  function suppressWhatsNew(){
    var w = document.getElementById("whatsnew");
    if (w && w.parentNode) w.parentNode.removeChild(w);
    try { localStorage.setItem("h365_whatsnew_v20c", "1"); } catch(e){}
  }

  function build(){
    if (root) return;
    injectStyle();
    root = document.createElement("div");
    root.id = "tour";
    root.className = "tour";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML =
      '<div class="tour-shade"></div>' +
      '<div class="tour-spot" aria-hidden="true"></div>' +
      '<div class="tour-block block-t" aria-hidden="true"></div>' +
      '<div class="tour-block block-b" aria-hidden="true"></div>' +
      '<div class="tour-block block-l" aria-hidden="true"></div>' +
      '<div class="tour-block block-r" aria-hidden="true"></div>' +
      '<div class="tour-shield" aria-hidden="true"></div>' +
      '<div class="tour-arrow" aria-hidden="true"></div>' +
      '<div class="tour-pop" role="dialog" aria-modal="true" aria-labelledby="tourTitle">' +
        '<div class="tour-top"><span class="tour-brand">HISTORY / 365 · GUIDE</span><button class="tour-skip" type="button" data-tour-skip>跳过</button></div>' +
        '<div class="tour-progress"><span class="tour-step" id="tourStep"></span><div class="tour-dots" id="tourDots" aria-hidden="true"></div><span class="tour-hint" id="tourHint" hidden></span></div>' +
        '<h2 id="tourTitle"></h2>' +
        '<p id="tourText"></p>' +
        '<div class="tour-actions">' +
          '<button class="tour-prev" type="button" data-tour-prev>上一步</button>' +
          '<button class="tour-next" type="button" data-tour-next>下一步</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);

    pop = root.querySelector(".tour-pop");
    spot = root.querySelector(".tour-spot");
    arrow = root.querySelector(".tour-arrow");
    blockTop = root.querySelector(".block-t");
    blockBottom = root.querySelector(".block-b");
    blockLeft = root.querySelector(".block-l");
    blockRight = root.querySelector(".block-r");
    shield = root.querySelector(".tour-shield");
    hintEl = root.querySelector("#tourHint");
    prevBtn = root.querySelector("[data-tour-prev]");
    nextBtn = root.querySelector("[data-tour-next]");
    skipBtn = root.querySelector("[data-tour-skip]");
    if (window.ResizeObserver){
      targetResize = new ResizeObserver(function(){ if (isOpen) position(); });
    }

    skipBtn.addEventListener("click", skip);
    prevBtn.addEventListener("click", function(){ go(stepIndex - 1); });
    nextBtn.addEventListener("click", function(){
      if (stepIndex >= STEPS.length - 1) finish();
      else go(stepIndex + 1);
    });

    var dots = root.querySelector("#tourDots");
    for (var i = 0; i < STEPS.length; i++){
      dots.appendChild(document.createElement("i"));
    }

    /* 导览打开时，页面本身不滚动；卡片和允许直接拖动的地球例外。 */
    document.addEventListener("wheel", function(e){
      if (!isOpen) return;
      if (pop.contains(e.target)) return;
      e.preventDefault();
    }, { passive: false });
    document.addEventListener("touchmove", function(e){
      if (!isOpen) return;
      if (pop.contains(e.target)) return;
      if (currentStep && currentStep.freeMove && currentTarget && currentTarget.contains(e.target)) return;
      e.preventDefault();
    }, { passive: false });
  }

  function targetOf(step){
    var sels = [];
    if (step.target) sels.push(step.target);
    if (step.fallback) sels.push(step.fallback);
    for (var i = 0; i < sels.length; i++){
      var n = document.querySelector(sels[i]);
      if (!n) continue;
      var r = n.getBoundingClientRect();
      var cs = getComputedStyle(n);
      if (r.width > 2 && r.height > 2 && cs.display !== "none" && cs.visibility !== "hidden") return n;
    }
    return null;
  }

  function fixedish(n){
    var p = n;
    while (p && p !== document.body){
      var cs = getComputedStyle(p);
      if (cs.position === "fixed" || cs.position === "sticky") return true;
      p = p.parentElement;
    }
    return false;
  }

  function prepareStep(step){
    /* 到地球这一步时临时展开；离开时恢复用户原来的折叠偏好，绝不能把导览动作存成设置。 */
    if (step.id === "globe"){
      if (window.H365MapFold && window.H365MapFold.isFolded()){
        window.H365MapFold.set(false, false);
        globeAutoOpened = true;
      }
    } else if (globeAutoOpened){
      window.H365MapFold.set(true, false);
      globeAutoOpened = false;
    }
  }

  function go(index){
    if (!isOpen) return;
    if (index < 0) return;
    if (index >= STEPS.length){ finish(); return; }
    stepIndex = index;
    var step = STEPS[index];

    root.querySelector("#tourTitle").textContent = step.title;
    root.querySelector("#tourText").textContent = step.text;
    root.querySelector("#tourStep").textContent = ("0" + (index + 1)).slice(-2) + " / " + ("0" + STEPS.length).slice(-2);
    prevBtn.hidden = index === 0;
    nextBtn.textContent = step.next;
    hintEl.textContent = step.hint || "";
    hintEl.hidden = !step.hint;

    var dots = root.querySelectorAll("#tourDots i");
    for (var i = 0; i < dots.length; i++){
      dots[i].className = i < index ? "done" : (i === index ? "on" : "");
    }

    currentStep = step;
    prepareStep(step);
    currentTarget = targetOf(step);
    if (targetResize){
      targetResize.disconnect();
      if (currentTarget) targetResize.observe(currentTarget);
    }

    pop.style.visibility = "hidden";
    root.classList.add("show");
    root.setAttribute("aria-hidden", "false");

    if (step.top) window.scrollTo(0, 0);
    else if (currentTarget && !fixedish(currentTarget)){
      currentTarget.scrollIntoView({ block: "center", inline: "nearest" });
    }

    pop.classList.remove("swap");
    void pop.offsetWidth;
    pop.classList.add("swap");

    requestAnimationFrame(function(){
      requestAnimationFrame(function(){ position(); });
    });
  }

  function setPane(node, x, y, w, h){
    if (!node) return;
    node.style.left = Math.max(0, Math.round(x)) + "px";
    node.style.top = Math.max(0, Math.round(y)) + "px";
    node.style.width = Math.max(0, Math.round(w)) + "px";
    node.style.height = Math.max(0, Math.round(h)) + "px";
  }

  function position(){
    if (!isOpen || !pop) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var margin = 12, gap = 14;
    var pw = pop.offsetWidth, ph = pop.offsetHeight;

    if (!currentTarget || !document.body.contains(currentTarget) || currentTarget.getBoundingClientRect().width < 3){
      root.classList.remove("spot-mode", "arrow-up", "arrow-down", "locked");
      pop.style.left = Math.round(Math.max(margin, (vw - pw) / 2)) + "px";
      pop.style.top = Math.round(Math.max(margin, (vh - ph) / 2)) + "px";
      pop.style.visibility = "visible";
      return;
    }

    var r = currentTarget.getBoundingClientRect();
    var pad = currentStep.pad == null ? 6 : currentStep.pad;
    var sx = Math.max(0, r.left - pad);
    var sy = Math.max(0, r.top - pad);
    var sw = Math.min(vw - sx, r.width + pad * 2);
    var sh = Math.min(vh - sy, r.height + pad * 2);
    spot.style.left = Math.round(sx) + "px";
    spot.style.top = Math.round(sy) + "px";
    spot.style.width = Math.round(sw) + "px";
    spot.style.height = Math.round(sh) + "px";
    spot.style.borderRadius = currentStep.round ? "50%" : "10px";
    root.classList.add("spot-mode");
    root.classList.toggle("locked", !currentStep.interactive);

    var hx = Math.round(sx), hy = Math.round(sy), hw = Math.round(sw), hh = Math.round(sh);
    setPane(blockTop, 0, 0, vw, hy);
    setPane(blockBottom, 0, hy + hh, vw, vh - hy - hh);
    setPane(blockLeft, 0, hy, hx, hh);
    setPane(blockRight, hx + hw, hy, vw - hx - hw, hh);
    setPane(shield, hx, hy, hw, hh);

    var cx = r.left + r.width / 2;
    var left;
    if (cx < vw * 0.30) left = margin;
    else if (cx > vw * 0.70) left = vw - pw - margin;
    else left = cx - pw / 2;
    left = Math.max(margin, Math.min(vw - pw - margin, left));

    var below = r.bottom + gap;
    var above = r.top - gap - ph;
    var top, arrowDir;
    if (below + ph <= vh - margin){
      top = below; arrowDir = "up";
    } else if (above >= margin){
      top = above; arrowDir = "down";
    } else {
      var spaceBelow = vh - margin - below;
      var spaceAbove = (r.top - gap) - margin;
      if (spaceBelow >= spaceAbove){
        top = Math.max(margin, Math.min(vh - ph - margin, below));
        arrowDir = "up";
      } else {
        top = Math.max(margin, Math.min(vh - ph - margin, above));
        arrowDir = "down";
      }
    }

    top = Math.max(margin, Math.min(vh - ph - margin, top));
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
    pop.style.visibility = "visible";

    root.classList.toggle("arrow-up", arrowDir === "up");
    root.classList.toggle("arrow-down", arrowDir === "down");
    var ax = Math.max(22, Math.min(pw - 22, cx - left));
    arrow.style.left = Math.round(left + ax - 8) + "px";
    arrow.style.top = Math.round(arrowDir === "up" ? top - 9 : top + ph) + "px";
  }

  function focusNext(){
    if (!isOpen) return;
    if (nextBtn) { try { nextBtn.focus({ preventScroll: true }); } catch(e){ try { nextBtn.focus(); } catch(e2){} } }
  }

  function begin(){
    if (isOpen) return;
    build();
    if (window.closeHub){ try { window.closeHub(); } catch(e){} }
    if (document.body.style.overflow === "hidden") document.body.style.overflow = "";
    suppressWhatsNew();
    isOpen = true;
    lastFocus = document.activeElement;
    root.classList.add("show");
    root.setAttribute("aria-hidden", "false");
    go(0);
    setTimeout(focusNext, 80);
  }

  function close(){
    if (!isOpen || !root) return;
    if (globeAutoOpened){
      if (window.H365MapFold) window.H365MapFold.set(true, false);
      globeAutoOpened = false;
    }
    isOpen = false;
    if (targetResize) targetResize.disconnect();
    root.classList.remove("show");
    root.setAttribute("aria-hidden", "true");
    if (lastFocus && typeof lastFocus.focus === "function"){
      try { lastFocus.focus(); } catch(e){}
    }
  }

  function finish(){
    markSeen();
    close();
  }

  function skip(){
    markSeen();
    close();
  }

  function whenFestivalClear(cb){
    var F = window.H365Festival;
    if (!F || !F.isOpen){ cb(); return; }
    var open = F.isOpen();
    var state = F.autoState ? F.autoState() : "none";
    if (!open && state !== "pending" && state !== "open"){ cb(); return; }

    var done = false;
    function proceed(){
      if (done) return;
      done = true;
      if (festivalWaitHandler) document.removeEventListener("h365:festival-close", festivalWaitHandler);
      if (festivalWaitTimer) clearInterval(festivalWaitTimer);
      festivalWaitHandler = null;
      festivalWaitTimer = 0;
      setTimeout(cb, 650);
    }
    festivalWaitHandler = proceed;
    document.addEventListener("h365:festival-close", festivalWaitHandler, { once: true });
    festivalWaitTimer = setInterval(function(){
      if (F.isOpen()) return;
      var s = F.autoState ? F.autoState() : "none";
      if (s !== "pending" && s !== "open") proceed();
    }, 500);
  }

  function waitForSplash(cb){
    var tries = 0;
    function check(){
      var sp = document.getElementById("splash");
      if (!sp || sp.classList.contains("done") || tries++ > 60){ setTimeout(cb, 260); return; }
      setTimeout(check, 180);
    }
    check();
  }

  function onScroll(){
    if (!isOpen || scrollRaf) return;
    scrollRaf = requestAnimationFrame(function(){
      scrollRaf = 0;
      if (isOpen) position();
    });
  }

  document.addEventListener("keydown", function(e){
    if (!isOpen) return;
    if (e.key === "Escape"){
      e.preventDefault();
      e.stopPropagation();
      skip();
      return;
    }
    if (e.key === "ArrowRight"){
      e.preventDefault();
      e.stopPropagation();
      if (stepIndex >= STEPS.length - 1) finish();
      else go(stepIndex + 1);
      return;
    }
    if (e.key === "ArrowLeft"){
      e.preventDefault();
      e.stopPropagation();
      go(stepIndex - 1);
      return;
    }
    if (e.key === "Tab"){
      var f = pop.querySelectorAll("button:not([hidden])");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }, true);

  window.addEventListener("resize", function(){ if (isOpen) position(); });
  window.addEventListener("scroll", onScroll, { passive: true });

  window.H365Tour = {
    start: function(){
      autoCancelled = true;
      suppressWhatsNew();
      if (isOpen) return;
      whenFestivalClear(function(){ if (!isOpen) begin(); });
    },
    isOpen: function(){ return isOpen; }
  };

  function init(){
    injectStyle();
    addHelpButton();
    var param = "";
    try { param = new URLSearchParams(location.search).get("tour") || ""; } catch(e){}
    if (param === "0") return;
    if (param !== "1" && seen()) return;
    suppressWhatsNew();
    waitForSplash(function(){
      if (autoCancelled) return;
      whenFestivalClear(function(){
        if (!autoCancelled && !isOpen) begin();
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
