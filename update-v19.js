/* mudakkir site v19 - live on Google Play + mobile phone cluster fixes */
(function(){
  var PLAY="https://play.google.com/store/apps/details?id=com.muddakir.app";
  var css=[
    /* hero phones: one tight cluster, same angles everywhere */
    "#v9-stage{overflow:visible}",
    ".v9-l{transform:translateX(-118px) rotateY(22deg) rotateZ(-5deg) scale(.92)}",
    ".v9-r{transform:translateX(118px) rotateY(-22deg) rotateZ(5deg) scale(.92)}",
    ".v9-c{transform:translateY(-8px) scale(1.03)}",
    /* feature phones: pair grouped as one cluster, single centered */
    ".tr-ph{margin-inline:auto}",
    ".tr-a{left:calc(50% - 196px);transform:rotate(-4deg)}",
    ".tr-b{left:calc(50% - 28px);top:44px;transform:rotate(4deg)}",
    ".tr-single{left:50%!important;transform:translateX(-50%) rotate(-2deg)!important;margin:0 auto}",
    "@media(max-width:820px){",
    "  #mud-top{overflow-x:clip}",
    "  #v9-stage{height:400px;transform:scale(.66);transform-origin:50% 0;margin:10px 0 -136px}",
    "  .tr-sec{gap:8px;padding:24px 16px}",
    "  .tr-ph{height:430px;width:100%}",
    "  .tr-f{width:176px}",
    "  .tr-a{left:calc(50% - 168px);top:6px}",
    "  .tr-b{left:calc(50% - 8px);top:38px}",
    "  .tr-single{top:10px}",
    "}",
    "@media(max-width:420px){",
    "  #v9-stage{transform:scale(.58);margin-bottom:-168px}",
    "  .tr-ph{height:400px}",
    "  .tr-f{width:162px}",
    "  .tr-a{left:calc(50% - 154px)}",
    "  .tr-b{left:calc(50% - 8px)}",
    "}"
  ].join("\n");
  function style(){
    if(document.getElementById("mud-v19"))return;
    var s=document.createElement("style");s.id="mud-v19";s.textContent=css;
    (document.head||document.documentElement).appendChild(s);
  }
  function fixText(){
    style();
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while((n=walker.nextNode())){
      var t=n.nodeValue;
      if(!t)continue;
      var r=t
        .replace(/إصدار Google Play قريبًا\.?/g,"متاح الآن على Google Play — حمّله مجانًا.")
        .replace(/قريبًا على Google Play\.?/g,"حمّله الآن من Google Play.")
        .replace(/The Google Play release is coming soon\.?/g,"Now live on Google Play — download it free.")
        .replace(/coming soon on Google Play/gi,"now on Google Play");
      if(r!==t)n.nodeValue=r;
    }
    var links=document.querySelectorAll("a");
    for(var i=0;i<links.length;i++){
      var a=links[i],txt=(a.textContent||"");
      if(/Google Play|جوجل بلاي/.test(txt)&&!/play\.google\.com/.test(a.href||"")){
        a.href=PLAY;a.target="_blank";a.rel="noopener";
        if(/قريب/.test(txt))a.textContent="حمّله الآن من Google Play";
      }
    }
    var metas=document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]');
    for(var j=0;j<metas.length;j++){
      metas[j].content=(metas[j].content||"").replace(/قريبًا على Google Play\.?/,"متاح الآن مجانًا على Google Play.");
    }
  }
  var tries=0,iv=setInterval(function(){fixText();if(++tries>60)clearInterval(iv);},400);
  [300,1000,2000,3500,6000,10000].forEach(function(ms){setTimeout(fixText,ms);});
  try{new MutationObserver(function(){fixText();}).observe(document.body,{childList:true,subtree:true});}catch(e){}
  fixText();
})();

/* v20 - descriptor, verses marquee in identity colors */
(function(){
  var DESC="مُدَّكِر — ختمة وأذكار وبودكاست";
  var css=[
    ".mud-desc{font-weight:800;color:#cba550;letter-spacing:.01em;margin-top:2px}",
    ".mud-verses{overflow:hidden!important;overflow-x:hidden!important;scrollbar-width:none;background:linear-gradient(135deg,#115843,#0c3f31)!important;border:1px solid rgba(203,165,80,.45)!important;border-radius:22px!important;padding:14px 0!important}",
    ".mud-verses::-webkit-scrollbar{display:none}",
    ".mud-verses{direction:ltr}",".mud-verses-track{display:flex;gap:18px;width:max-content;animation:mudMarquee 45s linear infinite;padding-inline:12px;direction:ltr}",
    ".mud-verses:hover .mud-verses-track{animation-play-state:paused}",
    ".mud-verses-track>*{flex:0 0 auto;background:rgba(248,244,235,.08)!important;border:1px solid rgba(203,165,80,.35)!important;border-radius:16px!important;color:#f8f4eb!important;font-family:Amiri,'Traditional Arabic',serif!important;font-size:20px!important;line-height:2!important;padding:10px 22px!important;max-width:520px;white-space:normal;direction:rtl;text-align:center}",
    "@keyframes mudMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}",
    "@media(prefers-reduced-motion:reduce){.mud-verses-track{animation:none}}"
  ].join("\n");
  function style(){
    if(document.getElementById("mud-v20"))return;
    var s=document.createElement("style");s.id="mud-v20";s.textContent=css;
    (document.head||document.documentElement).appendChild(s);
  }
  function descriptor(){
    if(document.querySelector(".mud-desc"))return;
    var h=document.querySelector("h1");
    var anchor=h;
    if(!anchor){
      var imgs=document.querySelectorAll("img");
      for(var i=0;i<imgs.length;i++){if(/logo|مُدَّكِر|mudakkir/i.test((imgs[i].alt||"")+(imgs[i].src||""))){anchor=imgs[i];break;}}
    }
    if(!anchor)return;
    var d=document.createElement("div");d.className="mud-desc";d.textContent=DESC;
    anchor.parentNode.insertBefore(d,anchor.nextSibling);
  }
  function verses(){
    if(document.getElementById("mud-verses-banner"))return;
    /* Only exact class tokens count. The old [class*='aya'] selector also
       matched e.g. "layout", wrapping whole page containers into the
       marquee track and hiding everything below. */
    var ok=/^(verse|verses|ayah|aya|marquee|ticker)$|-(verse|verses|ayah|marquee|ticker)-|-(verse|verses|ayah|marquee|ticker)$|^(verse|verses|ayah|marquee|ticker)-/;
    var targets=[];
    document.querySelectorAll("div,section,ul").forEach(function(e){
      var toks=(e.className&&e.className.baseVal!==undefined?e.className.baseVal:String(e.className||"")).split(/\s+/);
      if(!toks.some(function(t){return ok.test(t);}))return;
      if(e.children.length<2||e.querySelector("section,img,h1,h2,.tr-sec"))return;
      if((e.textContent||"").length>2000)return;
      targets.push(e);
    });
    /* Prefer a container that actually holds verse text elements. */
    var vt=document.querySelectorAll(".mud-verse-text");
    if(vt.length>1&&vt[0].parentElement&&!targets.length)targets=[vt[0].parentElement];
    if(targets.length){
      targets.slice(0,1).forEach(function(e){
        if(e.dataset.mudMarquee)return;e.dataset.mudMarquee="1";
        e.classList.add("mud-verses");
        var track=document.createElement("div");track.className="mud-verses-track";
        var kids=Array.prototype.slice.call(e.children);
        kids.forEach(function(k){track.appendChild(k);});
        kids.forEach(function(k){track.appendChild(k.cloneNode(true));});
        e.appendChild(track);
      });
      return;
    }
    /* No original verses container found: build the banner ourselves so
       verse text is guaranteed visible and moving. */
    var anchor=document.querySelector("#v9-stage");
    anchor=anchor?(anchor.closest("section")||anchor.parentElement):document.querySelector("section");
    if(!anchor||!anchor.parentNode)return;
    var versesList=[
      "\uFD3F\u0623\u064E\u0644\u064E\u0627 \u0628\u0650\u0630\u0650\u0643\u0652\u0631\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u062A\u064E\u0637\u0652\u0645\u064E\u0626\u0650\u0646\u064F\u0651 \u0627\u0644\u0652\u0642\u064F\u0644\u064F\u0648\u0628\u064F\uFD3E \u2014 \u0627\u0644\u0631\u0639\u062F \u0662\u0668",
      "\uFD3F\u0625\u0650\u0646\u064E\u0651 \u0645\u064E\u0639\u064E \u0627\u0644\u0652\u0639\u064F\u0633\u0652\u0631\u0650 \u064A\u064F\u0633\u0652\u0631\u064B\u0627\uFD3E \u2014 \u0627\u0644\u0634\u0631\u062D \u0666",
      "\uFD3F\u0641\u064E\u0627\u0630\u0652\u0643\u064F\u0631\u064F\u0648\u0646\u0650\u064A \u0623\u064E\u0630\u0652\u0643\u064F\u0631\u0652\u0643\u064F\u0645\u0652\uFD3E \u2014 \u0627\u0644\u0628\u0642\u0631\u0629 \u0661\u0665\u0662",
      "\uFD3F\u0648\u064E\u0642\u064F\u0644 \u0631\u064E\u0651\u0628\u0650\u0651 \u0632\u0650\u062F\u0652\u0646\u0650\u064A \u0639\u0650\u0644\u0652\u0645\u064B\u0627\uFD3E \u2014 \u0637\u0647 \u0661\u0661\u0664"
    ];
    var box=document.createElement("div");
    box.id="mud-verses-banner";box.className="mud-verses";
    box.setAttribute("aria-label","\u0622\u064A\u0627\u062A");
    var track=document.createElement("div");track.className="mud-verses-track";
    versesList.concat(versesList).forEach(function(v){
      var c=document.createElement("div");c.textContent=v;track.appendChild(c);
    });
    box.appendChild(track);
    anchor.parentNode.insertBefore(box,anchor.nextSibling);
  }
  function meta(){
    var desc="مُدَّكِر — ختمة وأذكار وبودكاست: مصحف للقراءة والاستماع، مواقيت الصلاة والقبلة، أذكار، كتب الحديث، مكتبة إسلامية، سبحة وأدعية، حاسبتا الزكاة والمواريث، وإذاعات قرآنية. متاح الآن مجانًا على Google Play.";
    document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').forEach(function(m){m.content=desc;});
    if(document.title.indexOf("ختمة")<0)document.title="مُدَّكِر — ختمة وأذكار وبودكاست | Muddakir";
  }
  function run(){style();descriptor();verses();meta();}
  var n=0,iv=setInterval(function(){run();if(++n>50)clearInterval(iv);},500);
  [400,1200,2500,4500,8000].forEach(function(ms){setTimeout(run,ms);});
  run();
})();

/* v21 - reciters count 195 */
(function(){
  function fix(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){
      if(n.nodeValue&&/175|١٧٥/.test(n.nodeValue)&&/قارئ|قرّاء|قراء|reciter/i.test(n.nodeValue)){
        n.nodeValue=n.nodeValue.replace(/175/g,"195").replace(/١٧٥/g,"١٩٥");
      }
    }
  }
  var i=0,iv=setInterval(function(){fix();if(++i>50)clearInterval(iv);},500);
  [400,1500,3000,6000].forEach(function(ms){setTimeout(fix,ms);});
  fix();
})();

/* v22 - full language flip, no mixed leftovers + phones fit mobile */
(function(){
  var PAIRS=[
    ["مُدَّكِر — ختمة وأذكار وبودكاست","Muddakir — Khatma, Adhkar & Podcasts"],
    ["حمّله الآن من Google Play","Get it now on Google Play"],
    ["حمّله مجانًا","Download free"],
    ["متاح الآن على Google Play — حمّله مجانًا.","Now live on Google Play — download it free."],
    ["متاح الآن مجانًا على Google Play.","Now free on Google Play."],
    ["يومك الإيماني في مكان واحد.","Your day of worship, in one place."],
    ["جرّب التطبيق","Try the app"],
    ["المكتبة الإسلامية","Islamic Library"],
    ["المكتبة الصوتية","Audio Library"],
    ["مواقيت الصلاة","Prayer Times"],
    ["أذكار الصباح والمساء","Morning & Evening Adhkar"],
    ["حاسبة الزكاة","Zakat Calculator"],
    ["حاسبة المواريث","Inheritance Calculator"],
    ["إذاعات قرآنية","Quran Radios"],
    ["قصص الأنبياء","Prophets' Stories"],
    ["أسماء الله الحسنى","Names of Allah"],
    ["حصن المسلم","Hisn al-Muslim"],
    ["دليل الميراث","Inheritance Guide"],
    ["أسئلة دينية متنوعة","Religious Questions"],
    ["كتب الأحاديث","Hadith Books"],
    ["السبحة","Sebha"],
    ["الأدعية","Duas"],
    ["القبلة","Qibla"],
    ["الختمة","Khatma"],
    ["البودكاست","Podcasts"],
    ["الأذكار","Adhkar"],
    ["القرآن الكريم","The Holy Quran"],
    ["مجانًا وبدون إعلانات","Free, with no ads"]
  ];
  function isEn(){
    var l=(document.documentElement.lang||"").toLowerCase();
    return l.indexOf("en")===0||document.documentElement.dir==="ltr"&&l.indexOf("ar")!==0;
  }
  function flip(){
    var en=isEn();
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){
      if(!n.nodeValue)continue;
      var t=n.nodeValue;
      PAIRS.forEach(function(p){
        t=en?t.split(p[0]).join(p[1]):t.split(p[1]).join(p[0]);
      });
      if(t!==n.nodeValue)n.nodeValue=t;
    }
    document.querySelectorAll("img[alt]").forEach(function(im){
      PAIRS.forEach(function(p){
        if(en&&im.alt.indexOf(p[0])>-1)im.alt=im.alt.split(p[0]).join(p[1]);
        if(!en&&im.alt.indexOf(p[1])>-1)im.alt=im.alt.split(p[1]).join(p[0]);
      });
    });
    document.title=en?"Muddakir — Khatma, Adhkar & Podcasts":"مُدَّكِر — ختمة وأذكار وبودكاست | Muddakir";
  }
  var css="@media(max-width:820px){.tr-f{width:168px}.tr-a{left:calc(50% - 160px)}.tr-b{left:calc(50% - 8px)}}"+
          "@media(max-width:420px){#v9-stage{transform:scale(.52);margin-bottom:-192px}.tr-ph{height:380px}.tr-f{width:150px}.tr-a{left:calc(50% - 144px)}.tr-b{left:calc(50% - 6px);top:34px}}";
  var s=document.createElement("style");s.id="mud-v22";s.textContent=css;
  (document.head||document.documentElement).appendChild(s);
  try{new MutationObserver(flip).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","class"]});}catch(e){}
  document.addEventListener("click",function(){[50,300,800].forEach(function(ms){setTimeout(flip,ms);});},true);
  var i=0,iv=setInterval(function(){flip();if(++i>40)clearInterval(iv);},600);
  flip();
})();

/* v23 - no duplicate screenshots; prayer section one phone */
(function(){
  function phoneOf(img){return img.closest(".tr-f,.v9-ph")||img.parentElement;}
  function dedupe(){
    document.querySelectorAll(".tr-sec,section").forEach(function(sec){
      var imgs=Array.prototype.slice.call(sec.querySelectorAll(".tr-ph img, .tr-f img"));
      if(imgs.length<2)return;
      var txt=sec.textContent||"";
      var isPrayer=/مواقيت الصلاة|Prayer Times/.test(txt);
      var seen={},removed=false;
      imgs.forEach(function(im){
        var key=im.getAttribute("data-tr")||im.src;
        if(seen[key]||isPrayer&&removed!==false&&imgs.indexOf(im)>0){
          var ph=phoneOf(im);if(ph&&ph.parentNode)ph.parentNode.removeChild(ph);removed=true;
        }else{seen[key]=1;if(isPrayer)removed=false;}
      });
      if(isPrayer){
        var left=sec.querySelectorAll(".tr-f");
        if(left.length>1){for(var i=1;i<left.length;i++)left[i].remove();}
        if(left[0]){left[0].classList.remove("tr-a","tr-b");left[0].classList.add("tr-single");}
      }else if(removed){
        var rest=sec.querySelectorAll(".tr-f");
        if(rest.length===1){rest[0].classList.remove("tr-a","tr-b");rest[0].classList.add("tr-single");}
      }
    });
  }
  var i=0,iv=setInterval(function(){dedupe();if(++i>40)clearInterval(iv);},600);
  [400,1500,3000,6000,10000].forEach(function(ms){setTimeout(dedupe,ms);});
  dedupe();
})();

/* v24 - realistic phone frames, screenshots exact fit */
(function(){
  var css=[
    ".tr-f,.v9-ph{padding:10px!important;border-radius:44px!important;background:linear-gradient(145deg,#2a2f2c,#0b0f0d 55%,#1d2320)!important;box-shadow:0 30px 60px rgba(0,0,0,.35),inset 0 0 0 2px rgba(255,255,255,.14),inset 0 0 0 5px #050807!important;position:absolute}",
    ".tr-f::before,.v9-ph::before{content:'';position:absolute;top:16px;left:50%;transform:translateX(-50%);width:26%;height:18px;background:#050807;border-radius:999px;z-index:5;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}",
    ".tr-f::after,.v9-ph::after{content:'';position:absolute;right:-3px;top:22%;width:3px;height:74px;border-radius:3px;background:#39413c;box-shadow:0 92px 0 #39413c}",
    ".tr-f img,.v9-ph img{display:block;width:100%!important;height:auto!important;aspect-ratio:440/971;object-fit:contain!important;border-radius:36px!important;background:#f6fffb}",
    ".is-dark .tr-f img,.is-dark .v9-ph img{background:#0c1512}",
    "@media(max-width:420px){.tr-f,.v9-ph{padding:8px!important;border-radius:38px!important}.tr-f img,.v9-ph img{border-radius:31px!important}}"
  ].join("\n");
  var s=document.createElement("style");s.id="mud-v24";s.textContent=css;
  (document.head||document.documentElement).appendChild(s);
})();

/* v25 - smooth scroll reveal (progressive enhancement: content is
   visible by default; only elements well below the fold are pre-hidden,
   and every path reveals them again - IO, scroll, resize, timeout). */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var css=".mud-reveal{transition:opacity .65s ease,transform .65s ease}"+
          ".mud-reveal.mud-pre{opacity:0;transform:translateY(26px)}"+
          "@media(prefers-reduced-motion:reduce){.mud-reveal.mud-pre{opacity:1;transform:none;transition:none}}";
  var s=document.createElement("style");s.id="mud-v25";s.textContent=css;
  (document.head||document.documentElement).appendChild(s);
  if(reduce)return;
  var pending=[];
  function reveal(el){el.classList.remove("mud-pre");var i=pending.indexOf(el);if(i>-1)pending.splice(i,1);}
  function check(){
    var vh=window.innerHeight||document.documentElement.clientHeight||800;
    pending.slice().forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.top<vh*0.95&&r.bottom>0)reveal(el);
    });
  }
  var io=null;
  if("IntersectionObserver" in window){
    io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting||e.intersectionRatio>0)reveal(e.target);});
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
  }
  function scan(){
    var vh=window.innerHeight||800;
    document.querySelectorAll(".tr-sec,.mud-card,.mud-new-card,.mud-n-card").forEach(function(el){
      if(el.dataset.mudReveal)return;
      el.dataset.mudReveal="1";el.classList.add("mud-reveal");
      var r=el.getBoundingClientRect();
      /* Only pre-hide if clearly below the fold and not a huge section
         (tall sections may never reach an IO threshold). */
      if(r.top>vh*1.05&&r.height<vh*1.6){
        el.classList.add("mud-pre");pending.push(el);
        if(io)io.observe(el);
      }
    });
    check();
  }
  window.addEventListener("scroll",check,{passive:true});
  window.addEventListener("resize",check);
  /* Safety net: nothing may stay hidden, whatever the browser does. */
  setTimeout(function(){pending.slice().forEach(reveal);},3500);
  var i=0,iv=setInterval(function(){scan();if(++i>30)clearInterval(iv);},700);
  [500,1800,4000].forEach(function(ms){setTimeout(scan,ms);});
  scan();
})();
