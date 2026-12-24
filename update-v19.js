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
