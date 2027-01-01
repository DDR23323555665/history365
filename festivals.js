/* HISTORY / 365 · 节日庆祝公告
   农历日期依据香港天文台 2026–2050 年公历农历对照表整理。
   浏览器自带的 Intl 中国农历在个别年份会有一日之差（如 2027 年春节），
   因此这里不依赖 Intl，而使用预先核对的日期表。 */
(function(){
  "use strict";

  var LUNAR = {
    2026: {chongyang:"10-18", chuxi:"02-16", dragon:"03-20", duanwu:"06-19", laba:"01-26", lantern:"03-03", midautumn:"09-25", qingming:"04-05", qixi:"08-19", spring:"02-17"},
    2027: {chongyang:"10-08", chuxi:"02-05", dragon:"03-09", duanwu:"06-09", laba:"01-15", lantern:"02-20", midautumn:"09-15", qingming:"04-05", qixi:"08-08", spring:"02-06"},
    2028: {chongyang:"10-26", chuxi:"01-25", dragon:"02-26", duanwu:"05-28", laba:"01-04", lantern:"02-09", midautumn:"10-03", qingming:"04-04", qixi:"08-26", spring:"01-26"},
    2029: {chongyang:"10-16", chuxi:"02-12", dragon:"03-16", duanwu:"06-16", laba:"01-22", lantern:"02-27", midautumn:"09-22", qingming:"04-04", qixi:"08-16", spring:"02-13"},
    2030: {chongyang:"10-05", chuxi:"02-02", dragon:"03-05", duanwu:"06-05", laba:"01-11", lantern:"02-17", midautumn:"09-12", qingming:"04-05", qixi:"08-05", spring:"02-03"},
    2031: {chongyang:"10-24", chuxi:"01-22", dragon:"02-22", duanwu:"06-24", laba:"01-01", lantern:"02-06", midautumn:"10-01", qingming:"04-05", qixi:"08-24", spring:"01-23"},
    2032: {chongyang:"10-12", chuxi:"02-10", dragon:"03-13", duanwu:"06-12", laba:"01-20", lantern:"02-25", midautumn:"09-19", qingming:"04-04", qixi:"08-12", spring:"02-11"},
    2033: {chongyang:"10-01", chuxi:"01-30", dragon:"03-02", duanwu:"06-01", laba:"01-08", lantern:"02-14", midautumn:"09-08", qingming:"04-04", qixi:"08-01", spring:"01-31"},
    2034: {chongyang:"10-20", chuxi:"02-18", dragon:"03-21", duanwu:"06-20", laba:"01-27", lantern:"03-05", midautumn:"09-27", qingming:"04-05", qixi:"08-20", spring:"02-19"},
    2035: {chongyang:"10-09", chuxi:"02-07", dragon:"03-11", duanwu:"06-10", laba:"01-16", lantern:"02-22", midautumn:"09-16", qingming:"04-05", qixi:"08-10", spring:"02-08"},
    2036: {chongyang:"10-27", chuxi:"01-27", dragon:"02-28", duanwu:"05-30", laba:"01-05", lantern:"02-11", midautumn:"10-04", qingming:"04-04", qixi:"08-28", spring:"01-28"},
    2037: {chongyang:"10-17", chuxi:"02-14", dragon:"03-18", duanwu:"06-18", laba:"01-23", lantern:"03-01", midautumn:"09-24", qingming:"04-04", qixi:"08-17", spring:"02-15"},
    2038: {chongyang:"10-07", chuxi:"02-03", dragon:"03-07", duanwu:"06-07", laba:"01-12", lantern:"02-18", midautumn:"09-13", qingming:"04-05", qixi:"08-07", spring:"02-04"},
    2039: {chongyang:"10-26", chuxi:"01-23", dragon:"02-24", duanwu:"05-27", laba:"01-02", lantern:"02-07", midautumn:"10-02", qingming:"04-05", qixi:"08-26", spring:"01-24"},
    2040: {chongyang:"10-14", chuxi:"02-11", dragon:"03-14", duanwu:"06-14", laba:"01-21", lantern:"02-26", midautumn:"09-20", qingming:"04-04", qixi:"08-14", spring:"02-12"},
    2041: {chongyang:"10-03", chuxi:"01-31", dragon:"03-03", duanwu:"06-03", laba:["01-10", "12-30"], lantern:"02-15", midautumn:"09-10", qingming:"04-04", qixi:"08-03", spring:"02-01"},
    2042: {chongyang:"10-22", chuxi:"01-21", dragon:"02-21", duanwu:"06-22", lantern:"02-05", midautumn:"09-28", qingming:"04-04", qixi:"08-22", spring:"01-22"},
    2043: {chongyang:"10-11", chuxi:"02-09", dragon:"03-12", duanwu:"06-11", laba:"01-18", lantern:"02-24", midautumn:"09-17", qingming:"04-05", qixi:"08-11", spring:"02-10"},
    2044: {chongyang:"10-29", chuxi:"01-29", dragon:"03-01", duanwu:"05-31", laba:"01-07", lantern:"02-13", midautumn:"10-05", qingming:"04-04", qixi:"07-31", spring:"01-30"},
    2045: {chongyang:"10-18", chuxi:"02-16", dragon:"03-20", duanwu:"06-19", laba:"01-25", lantern:"03-03", midautumn:"09-25", qingming:"04-04", qixi:"08-19", spring:"02-17"},
    2046: {chongyang:"10-08", chuxi:"02-05", dragon:"03-09", duanwu:"06-08", laba:"01-14", lantern:"02-20", midautumn:"09-15", qingming:"04-04", qixi:"08-08", spring:"02-06"},
    2047: {chongyang:"10-27", chuxi:"01-25", dragon:"02-26", duanwu:"05-29", laba:"01-03", lantern:"02-09", midautumn:"10-04", qingming:"04-05", qixi:"08-27", spring:"01-26"},
    2048: {chongyang:"10-16", chuxi:"02-13", dragon:"03-15", duanwu:"06-15", laba:"01-22", lantern:"02-28", midautumn:"09-22", qingming:"04-04", qixi:"08-16", spring:"02-14"},
    2049: {chongyang:"10-05", chuxi:"02-01", dragon:"03-05", duanwu:"06-04", laba:"01-11", lantern:"02-16", midautumn:"09-11", qingming:"04-04", qixi:"08-05", spring:"02-02"},
    2050: {chongyang:"10-24", chuxi:"01-22", dragon:"02-22", duanwu:"06-23", laba:"01-01", lantern:"02-06", midautumn:"09-30", qingming:"04-04", qixi:"08-23", spring:"01-23"}
  };

  var FIXED = [
    ["newyear", 1, 1],
    ["valentine", 2, 14],
    ["women", 3, 8],
    ["arbor", 3, 12],
    ["fools", 4, 1],
    ["labor", 5, 1],
    ["youth", 5, 4],
    ["children", 6, 1],
    ["teacher", 9, 10],
    ["national", 10, 1],
    ["halloween", 10, 31],
    ["christmasEve", 12, 24],
    ["christmas", 12, 25],
    ["nye", 12, 31]
  ];

  var FLOATING = [
    ["mothers", 5, 2, 0],
    ["fathers", 6, 3, 0],
    ["thanks", 11, 4, 4]
  ];

  var INFO = {
    newyear: {
      name: "元旦", en: "NEW YEAR'S DAY", seal: "元", accent: "gold",
      greet: "新年快乐", priority: 90,
      msg: "新的一年，新的坐标。愿你在 365 天里，与值得记住的事相遇。"
    },
    nye: {
      name: "跨年", en: "NEW YEAR'S EVE", seal: "岁", accent: "gold",
      greet: "跨年快乐", priority: 86,
      msg: "旧岁将尽，新岁将至。愿今夜的灯火，照亮你新的一年。"
    },
    valentine: {
      name: "情人节", en: "VALENTINE'S DAY", seal: "情", accent: "rose",
      greet: "情人节快乐", priority: 55,
      msg: "愿有岁月可回首，且以深情共白头。"
    },
    women: {
      name: "妇女节", en: "WOMEN'S DAY", seal: "她", accent: "rose",
      greet: "妇女节快乐", priority: 55,
      msg: "愿你自由生长，光芒万丈。"
    },
    arbor: {
      name: "植树节", en: "ARBOR DAY", seal: "木", accent: "green",
      greet: "植树节快乐", priority: 40,
      msg: "种下一棵树，也种下一个春天。"
    },
    fools: {
      name: "愚人节", en: "APRIL FOOLS' DAY", seal: "戏", accent: "violet",
      greet: "愚人节快乐", priority: 45,
      msg: "今天，历史也可以开个小玩笑。但别把年份记错了。"
    },
    labor: {
      name: "劳动节", en: "LABOUR DAY", seal: "工", accent: "blue",
      greet: "劳动节快乐", priority: 82,
      msg: "向每一份认真生活的劳动致敬。"
    },
    youth: {
      name: "青年节", en: "YOUTH DAY", seal: "青", accent: "cyan",
      greet: "青年节快乐", priority: 50,
      msg: "愿你眼里有光，心里有火。"
    },
    children: {
      name: "儿童节", en: "CHILDREN'S DAY", seal: "童", accent: "amber",
      greet: "儿童节快乐", priority: 55,
      msg: "愿你出走半生，归来仍是少年。"
    },
    teacher: {
      name: "教师节", en: "TEACHERS' DAY", seal: "师", accent: "amber",
      greet: "教师节快乐", priority: 55,
      msg: "桃李不言，下自成蹊。"
    },
    national: {
      name: "国庆节", en: "NATIONAL DAY", seal: "国", accent: "red",
      greet: "国庆快乐", priority: 92,
      msg: "愿山河锦绣，愿人间皆安。"
    },
    halloween: {
      name: "万圣节", en: "HALLOWEEN", seal: "夜", accent: "violet",
      greet: "万圣节快乐", priority: 45,
      msg: "今夜，历史里也藏着一点惊奇的影子。"
    },
    christmasEve: {
      name: "平安夜", en: "CHRISTMAS EVE", seal: "安", accent: "green",
      greet: "平安喜乐", priority: 50,
      msg: "愿平安与你同在，愿今夜好梦。"
    },
    christmas: {
      name: "圣诞节", en: "CHRISTMAS", seal: "诞", accent: "red",
      greet: "圣诞快乐", priority: 66,
      msg: "愿这个冬天，有光，有热，有期待。"
    },
    mothers: {
      name: "母亲节", en: "MOTHER'S DAY", seal: "母", accent: "rose",
      greet: "母亲节快乐", priority: 55,
      msg: "愿时光慢一点，爱你多一点。"
    },
    fathers: {
      name: "父亲节", en: "FATHER'S DAY", seal: "父", accent: "blue",
      greet: "父亲节快乐", priority: 55,
      msg: "他的沉默里，藏着最深的牵挂。"
    },
    thanks: {
      name: "感恩节", en: "THANKSGIVING", seal: "谢", accent: "amber",
      greet: "感恩节快乐", priority: 50,
      msg: "记得对那些照亮过你的人，说一声谢谢。"
    },
    spring: {
      name: "春节", en: "SPRING FESTIVAL", seal: "春", accent: "red",
      greet: "新春快乐", priority: 100,
      msg: "岁序更新，万象启新。愿新的一年，读史有得，行路有光。"
    },
    chuxi: {
      name: "除夕", en: "LUNAR NEW YEAR'S EVE", seal: "夕", accent: "red",
      greet: "辞旧迎新", priority: 99,
      msg: "旧岁到此为止，新岁由此开始。愿所念皆安，所行皆坦途。"
    },
    lantern: {
      name: "元宵节", en: "LANTERN FESTIVAL", seal: "宵", accent: "amber",
      greet: "元宵安康", priority: 70,
      msg: "灯火映团圆，月色照归人。愿今晚的灯火，照亮你新的一年。"
    },
    dragon: {
      name: "龙抬头", en: "DRAGON HEAD RAISING DAY", seal: "龙", accent: "green",
      greet: "春龙抬头", priority: 42,
      msg: "二月二，龙抬头。愿你抬头有光，步履生风。"
    },
    qingming: {
      name: "清明节", en: "QINGMING", seal: "清", accent: "green",
      greet: "气清景明", priority: 76, quiet: true,
      msg: "春雨初歇，草木复苏。慎终追远，也珍惜眼前。"
    },
    duanwu: {
      name: "端午节", en: "DRAGON BOAT FESTIVAL", seal: "端", accent: "green",
      greet: "端午安康", priority: 80,
      msg: "粽叶飘香，蒲艾盈门。愿夏日长安，岁岁安康。"
    },
    qixi: {
      name: "七夕节", en: "QIXI FESTIVAL", seal: "夕", accent: "rose",
      greet: "七夕快乐", priority: 62,
      msg: "星河耿耿，银汉迢迢。愿所有相逢，都不被辜负。"
    },
    midautumn: {
      name: "中秋节", en: "MID-AUTUMN FESTIVAL", seal: "月", accent: "amber",
      greet: "中秋快乐", priority: 88,
      msg: "月到中秋分外明。愿人长久，共婵娟。"
    },
    chongyang: {
      name: "重阳节", en: "DOUBLE NINTH FESTIVAL", seal: "九", accent: "amber",
      greet: "重阳安康", priority: 58,
      msg: "登高望远，菊酒延年。愿家中长辈，岁岁安康。"
    },
    laba: {
      name: "腊八节", en: "LABA FESTIVAL", seal: "粥", accent: "amber",
      greet: "腊八安康", priority: 48,
      msg: "粥暖年味近，岁暮盼团圆。"
    }
  };

  function pad2(n){ return (n < 10 ? "0" : "") + n; }
  function keyOf(y, m, d){ return y + "-" + pad2(m) + "-" + pad2(d); }
  function todayParts(){
    var d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
  }
  function nthWeekday(y, m, nth, dow){
    var first = new Date(y, m - 1, 1).getDay();
    return 1 + ((dow - first + 7) % 7) + (nth - 1) * 7;
  }

  function getToday(){
    var t = todayParts(), ids = [], seen = {};
    function add(id){ if (id && !seen[id]){ seen[id] = 1; ids.push(id); } }
    for (var i = 0; i < FIXED.length; i++){
      var f = FIXED[i];
      if (f[1] === t.m && f[2] === t.d) add(f[0]);
    }
    for (var j = 0; j < FLOATING.length; j++){
      var g = FLOATING[j];
      if (g[1] === t.m && nthWeekday(t.y, g[1], g[2], g[3]) === t.d) add(g[0]);
    }
    var lunar = LUNAR[t.y];
    if (lunar){
      var mmdd = pad2(t.m) + "-" + pad2(t.d);
      for (var id in lunar){
        if (!Object.prototype.hasOwnProperty.call(lunar, id)) continue;
        var v = lunar[id];
        if (typeof v === "string" ? v === mmdd : v && v.indexOf(mmdd) !== -1) add(id);
      }
    }
    ids.sort(function(a, b){ return (INFO[b].priority || 50) - (INFO[a].priority || 50); });
    return ids.map(function(id){ return INFO[id]; });
  }

  function todayNotice(){
    var arr = getToday();
    if (!arr.length) return null;
    var t = todayParts();
    var names = arr.map(function(x){ return x.name; }).join(" · ");
    var greets = arr.map(function(x){ return x.greet; }).join(" · ");
    return {
      d: keyOf(t.y, t.m, t.d),
      t: names + " · " + (arr.length > 1 ? "双节同庆" : greets),
      b: arr.map(function(x){ return x.msg; }).join(" "),
      _fest: true
    };
  }

  /* UI */
  var CSS = `
  #fest{
    --f1:255,190,88; --f2:255,232,181;
    position:fixed; inset:0; z-index:10000;
    display:flex; align-items:center; justify-content:center;
    padding:calc(env(safe-area-inset-top) + 18px) 16px calc(env(safe-area-inset-bottom) + 18px);
    visibility:hidden; opacity:0; pointer-events:none;
    transition:opacity .28s ease, visibility .28s ease;
    line-height:1.7;
  }
  #fest.show{visibility:visible; opacity:1; pointer-events:auto;}
  #fest *{box-sizing:border-box;}
  .fest-mask{position:absolute; inset:0; background:rgba(2,4,9,.88); -webkit-backdrop-filter:blur(5px); backdrop-filter:blur(5px);}
  .fest-bg{position:absolute; inset:0; pointer-events:none; background:
    radial-gradient(70% 58% at 50% 38%, rgba(var(--f1),.2), transparent 66%),
    radial-gradient(52% 42% at 14% 84%, rgba(var(--f2),.08), transparent 70%),
    radial-gradient(48% 40% at 88% 14%, rgba(var(--f1),.10), transparent 70%);}
  .fest-sparks{position:absolute; inset:0; overflow:hidden; pointer-events:none;}
  #fest:not(.show) .fest-sparks{display:none;}
  .fest-spark{position:absolute; top:-8vh; left:var(--x); width:var(--s); height:var(--s);
    border-radius:50%; background:rgba(var(--f2),var(--o));
    box-shadow:0 0 9px rgba(var(--f2),.8);
    animation:festFall var(--d) linear var(--dl) infinite;}
  @keyframes festFall{
    0%{transform:translate3d(0,-12vh,0) scale(.6); opacity:0;}
    12%{opacity:1;}
    85%{opacity:.8;}
    100%{transform:translate3d(var(--dx),112vh,0) scale(1); opacity:0;}
  }
  .fest-card{position:relative; width:100%; max-width:388px; max-height:calc(100vh - 36px);
    max-height:calc(100dvh - 36px); overflow:auto; -webkit-overflow-scrolling:touch;
    padding:16px 22px 16px; border-radius:5px; color:var(--fg);
    background:linear-gradient(158deg, rgba(19,29,49,.985), rgba(6,9,17,.99) 76%);
    border:1px solid rgba(var(--f1),.30);
    box-shadow:0 0 0 1px rgba(0,0,0,.4), 0 30px 80px rgba(0,0,0,.68),
      0 0 55px rgba(var(--f1),.14), inset 0 1px 0 rgba(255,255,255,.05);}
  .fest-card::before,.fest-card::after{content:""; position:absolute; width:20px; height:20px; pointer-events:none; opacity:.75;}
  .fest-card::before{left:7px; top:7px; border-left:1px solid rgba(var(--f2),.65); border-top:1px solid rgba(var(--f2),.65);}
  .fest-card::after{right:7px; bottom:7px; border-right:1px solid rgba(var(--f2),.65); border-bottom:1px solid rgba(var(--f2),.65);}
  #fest.show .fest-card{animation:festIn .62s cubic-bezier(.2,.8,.2,1) both;}
  @keyframes festIn{from{opacity:0; transform:translateY(16px) scale(.975);} to{opacity:1; transform:none;}}
  .fest-top{display:flex; align-items:center; justify-content:space-between; gap:10px; padding-right:30px;
    font-family:var(--mono); font-size:8px; letter-spacing:.18em; color:rgba(255,255,255,.34); text-transform:uppercase;}
  .fest-top .fest-date{white-space:nowrap;}
  .fest-x{position:absolute; top:6px; right:6px; width:36px; height:36px; display:grid; place-items:center;
    appearance:none; border:0; background:transparent; color:rgba(255,255,255,.45); font:inherit; font-size:15px;
    cursor:pointer; border-radius:50%;}
  .fest-x:hover,.fest-x:focus-visible{color:#fff; background:rgba(255,255,255,.06); outline:none;}
  .fest-seal{position:relative; width:74px; height:74px; margin:18px auto 10px; display:grid; place-items:center;
    border-radius:50%; border:1px solid rgba(var(--f2),.58);
    background:radial-gradient(circle at 34% 28%, rgba(var(--f1),.22), rgba(4,7,14,.92) 68%);
    color:rgb(var(--f2)); font-family:"Noto Serif SC","Noto Serif CJK SC","Songti SC","STSong",serif; font-size:29px; line-height:1;
    text-shadow:0 0 20px rgba(var(--f1),.42);
    box-shadow:0 0 0 4px rgba(5,7,13,.9), 0 0 0 5px rgba(var(--f1),.18), 0 0 28px rgba(var(--f1),.18);}
  .fest-seal::before{content:""; position:absolute; inset:6px; border:1px dashed rgba(var(--f1),.45); border-radius:50%;}
  .fest-seal::after{content:""; position:absolute; inset:-13px; border-radius:50%; border:1px solid rgba(var(--f1),.15);}
  #fest.show .fest-seal{animation:sealIn .8s cubic-bezier(.2,.9,.2,1) .12s both;}
  @keyframes sealIn{0%{opacity:0; transform:scale(.72) rotate(-14deg);} 55%{opacity:1;} 100%{opacity:1; transform:scale(1) rotate(-3deg);}}
  .fest-en{margin-top:5px; text-align:center; font-family:var(--mono); font-size:8px; letter-spacing:.28em; color:rgba(var(--f2),.52); text-transform:uppercase;}
  .fest-name{margin:7px 0 0; text-align:center; font-family:"Noto Serif SC","Noto Serif CJK SC","Songti SC","STSong",serif;
    font-size:33px; font-weight:600; line-height:1.2; letter-spacing:.13em; color:#fff; text-shadow:0 0 28px rgba(var(--f1),.18);}
  .fest-greet{margin:7px 0 0; text-align:center; font-size:13.5px; letter-spacing:.16em; color:rgb(var(--f2));}
  .fest-msg{margin:14px auto 0; max-width:300px; text-align:center; font-size:12.5px; line-height:1.9; color:var(--fg2);}
  .fest-rule{display:flex; align-items:center; gap:10px; margin:17px 0 15px;}
  .fest-rule::before,.fest-rule::after{content:""; flex:1; height:1px;}
  .fest-rule::before{background:linear-gradient(90deg, transparent, rgba(var(--f1),.36));}
  .fest-rule::after{background:linear-gradient(90deg, rgba(var(--f1),.36), transparent);}
  .fest-rule i{width:5px; height:5px; border-radius:50%; background:rgb(var(--f2)); box-shadow:0 0 9px rgba(var(--f1),.8);}
  .fest-actions{display:flex; gap:8px;}
  .fest-btn{appearance:none; -webkit-appearance:none; height:42px; border-radius:6px; font:inherit; font-size:12.5px;
    letter-spacing:.03em; cursor:pointer; transition:filter .18s ease, background .18s ease, border-color .18s ease;}
  .fest-btn.primary{flex:1.35; border:0; color:#06101f; font-weight:700;
    background:linear-gradient(180deg, rgb(var(--f2)), rgb(var(--f1))); box-shadow:0 6px 20px rgba(var(--f1),.18);}
  .fest-btn.primary:hover{filter:brightness(1.06);}
  .fest-btn.ghost{flex:1; border:1px solid rgba(var(--f1),.28); color:var(--fg2); background:rgba(255,255,255,.025);}
  .fest-btn.ghost:hover{background:rgba(255,255,255,.05); color:var(--fg);}
  .fest-btn:focus-visible{outline:2px solid rgba(var(--f2),.72); outline-offset:2px;}
  .fest-x:focus-visible{outline:2px solid rgba(var(--f2),.5); outline-offset:-2px;}
  .fest-foot{margin-top:13px; text-align:center; font-family:var(--mono); font-size:7px; letter-spacing:.22em; color:rgba(255,255,255,.18);}
  #fest[data-accent="gold"]{--f1:255,190,88; --f2:255,232,181;}
  #fest[data-accent="red"]{--f1:255,86,106; --f2:255,190,140;}
  #fest[data-accent="green"]{--f1:50,220,184; --f2:178,246,212;}
  #fest[data-accent="blue"]{--f1:84,146,255; --f2:184,212,255;}
  #fest[data-accent="rose"]{--f1:255,100,150; --f2:255,191,214;}
  #fest[data-accent="violet"]{--f1:165,124,250; --f2:221,201,255;}
  #fest[data-accent="amber"]{--f1:255,171,76; --f2:255,220,164;}
  #fest[data-accent="cyan"]{--f1:47,220,203; --f2:170,255,241;}
  #fest.quiet .fest-sparks{display:none;}
  #fest.quiet .fest-card{background:linear-gradient(158deg, rgba(11,24,27,.985), rgba(5,10,13,.99) 76%);}
  #fest.quiet .fest-greet{letter-spacing:.1em;}
  @media (max-height:600px){
    .fest-seal{width:58px; height:58px; margin-top:10px; font-size:23px;}
    .fest-name{font-size:28px;}
    .fest-msg{margin-top:10px; line-height:1.75;}
    .fest-rule{margin:12px 0 11px;}
  }
  @media (max-width:350px){
    .fest-card{padding-left:18px; padding-right:18px;}
    .fest-name{font-size:29px;}
    .fest-msg{font-size:12px;}
    .fest-btn{font-size:12px;}
  }
  @media (prefers-reduced-motion:reduce){
    #fest.show .fest-card,#fest.show .fest-seal{animation:none;}
    .fest-spark{display:none;}
    #fest{transition:none;}
  }

  /* 公告里的今日节日条目 */
  .noticerow.festnotice{cursor:pointer; position:relative; padding-right:4px; outline:none;}
  .noticerow.festnotice:hover,.noticerow.festnotice:focus-visible{background:linear-gradient(90deg, rgba(255,180,84,.055), transparent 85%);}
  .noticerow.festnotice .nd{color:var(--amber);}
  .noticerow.festnotice .fest-more{margin-top:6px; font-family:var(--mono); font-size:8.5px; letter-spacing:.14em; color:rgba(255,180,84,.72);}
  .noticerow.festnotice .fest-badge{display:inline-block; margin-left:6px; padding:1px 5px; border:1px solid rgba(255,180,84,.3);
    border-radius:2px; font-family:var(--mono); font-size:7.5px; letter-spacing:.1em; color:var(--amber); vertical-align:1px; font-weight:400;}
  `;

  var el = null, isOpen = false, lastFocus = null, autoState = "none";

  function injectStyle(){
    if (document.getElementById("festStyle")) return;
    var s = document.createElement("style");
    s.id = "festStyle";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build(){
    if (el) return;
    injectStyle();
    el = document.createElement("div");
    el.id = "fest";
    el.className = "fest";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "festName");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="fest-mask"></div>' +
      '<div class="fest-bg"></div>' +
      '<div class="fest-sparks" aria-hidden="true"></div>' +
      '<div class="fest-card">' +
        '<button class="fest-x" type="button" aria-label="关闭">✕</button>' +
        '<div class="fest-top"><span>HISTORY / 365</span><span class="fest-date" id="festDate"></span></div>' +
        '<div class="fest-seal" id="festSeal"></div>' +
        '<div class="fest-en" id="festEn"></div>' +
        '<h2 class="fest-name" id="festName"></h2>' +
        '<p class="fest-greet" id="festGreet"></p>' +
        '<p class="fest-msg" id="festMsg"></p>' +
        '<div class="fest-rule" aria-hidden="true"><i></i></div>' +
        '<div class="fest-actions">' +
          '<button class="fest-btn ghost" type="button" data-fest-close>收下祝福</button>' +
          '<button class="fest-btn primary" id="festGo" type="button">进入今天的历史</button>' +
        '</div>' +
        '<div class="fest-foot">FESTIVAL GREETING · HISTORIA MAGISTRA VITAE</div>' +
      '</div>';
    document.body.appendChild(el);

    var box = el.querySelector(".fest-sparks");
    for (var i = 0; i < 24; i++){
      var s = document.createElement("i");
      s.className = "fest-spark";
      s.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      s.style.setProperty("--s", (1.5 + Math.random() * 2.6).toFixed(1) + "px");
      s.style.setProperty("--o", (0.35 + Math.random() * 0.5).toFixed(2));
      s.style.setProperty("--d", (11 + Math.random() * 12).toFixed(1) + "s");
      s.style.setProperty("--dl", (-Math.random() * 15).toFixed(1) + "s");
      s.style.setProperty("--dx", (Math.random() * 16 - 8).toFixed(1) + "vw");
      box.appendChild(s);
    }

    el.querySelector(".fest-mask").addEventListener("click", close);
    var closeBtns = el.querySelectorAll("[data-fest-close], .fest-x");
    for (var k = 0; k < closeBtns.length; k++){
      closeBtns[k].addEventListener("click", close);
    }
    el.querySelector("#festGo").addEventListener("click", goToday);
  }

  function render(arr){
    var t = todayParts();
    var names = arr.map(function(x){ return x.name; }).join(" · ");
    var greets = arr.map(function(x){ return x.greet; }).join(" · ");
    var primary = arr[0];
    el.setAttribute("data-accent", primary.accent || "gold");
    el.classList.toggle("quiet", !!primary.quiet);
    el.querySelector("#festDate").textContent = t.y + "." + pad2(t.m) + "." + pad2(t.d);
    el.querySelector("#festSeal").textContent = primary.seal;
    el.querySelector("#festEn").textContent = primary.en;
    el.querySelector("#festName").textContent = names;
    el.querySelector("#festGreet").textContent = greets;
    el.querySelector("#festMsg").textContent = arr.map(function(x){ return x.msg; }).join(" ");
    el.querySelector("#festGo").textContent = "进入 " + t.m + " 月 " + t.d + " 日 →";
    var foot = el.querySelector(".fest-foot");
    if (foot) foot.textContent = (primary.quiet ? "SEASONAL NOTE" : "FESTIVAL GREETING") + " · HISTORIA MAGISTRA VITAE";
  }

  function markSeen(){
    try { localStorage.setItem("h365_fest_seen", keyOf(todayParts().y, todayParts().m, todayParts().d)); } catch(e){}
  }

  function seenToday(){
    try {
      var t = todayParts();
      return localStorage.getItem("h365_fest_seen") === keyOf(t.y, t.m, t.d);
    } catch(e){ return false; }
  }

  function suppressWhatsNew(){
    var w = document.getElementById("whatsnew");
    if (w && w.parentNode) w.parentNode.removeChild(w);
    try { localStorage.setItem("h365_whatsnew_v20c", "1"); } catch(e){}
  }

  function open(){
    if (isOpen) return;
    var arr = getToday();
    if (!arr.length) return;
    build();
    suppressWhatsNew();
    lastFocus = document.activeElement;
    render(arr);
    el.classList.add("show");
    el.setAttribute("aria-hidden", "false");
    isOpen = true;
    if (autoState === "pending") autoState = "open";
    document.body.style.overflow = "hidden";
    setTimeout(function(){
      var b = el.querySelector("#festGo");
      if (b) { try { b.focus({ preventScroll: true }); } catch(e){ try { b.focus(); } catch(e2){} } }
    }, 80);
  }

  function close(){
    if (!isOpen || !el) return;
    markSeen();
    isOpen = false;
    if (autoState === "open" || autoState === "pending") autoState = "done";
    el.classList.remove("show");
    el.setAttribute("aria-hidden", "true");
    var hub = document.getElementById("hub");
    var hubOpen = !!(hub && hub.classList.contains("open"));
    var wn = document.querySelector(".wn:not([hidden])");
    document.body.style.overflow = (hubOpen || wn) ? "hidden" : "";
    if (lastFocus && typeof lastFocus.focus === "function"){
      try { lastFocus.focus(); } catch(e){}
    }
    try { document.dispatchEvent(new CustomEvent("h365:festival-close")); } catch(e){}
  }

  function goToday(){
    var t = todayParts();
    var k = pad2(t.m) + "-" + pad2(t.d);
    if (window.closeHub){ try { window.closeHub(); } catch(e){} }
    close();
    setTimeout(function(){
      if (typeof window.goTo === "function") window.goTo(k);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 80);
  }

  function waitForSplash(cb){
    var tries = 0;
    function check(){
      var sp = document.getElementById("splash");
      if (!sp || sp.classList.contains("done") || tries++ > 60){
        setTimeout(cb, 260);
        return;
      }
      setTimeout(check, 180);
    }
    check();
  }

  document.addEventListener("keydown", function(e){
    if (!isOpen) return;
    if (e.key === "Escape"){
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab"){
      var f = el.querySelectorAll("button");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }, true);

  window.H365Festival = {
    getToday: getToday,
    todayNotice: todayNotice,
    open: open,
    close: close,
    isOpen: function(){ return isOpen; },
    autoState: function(){ return autoState; }
  };

  function init(){
    injectStyle();
    var param = "";
    try { param = new URLSearchParams(location.search).get("festival") || ""; } catch(e){}
    if (param === "0") return;
    if (!getToday().length) return;
    if (param !== "1" && seenToday()) return;
    autoState = "pending";
    waitForSplash(function(){
      if (autoState === "done") return;
      if (autoState === "pending") autoState = "open";
      open();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
