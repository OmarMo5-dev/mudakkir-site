(()=>{
const prev=window.mudEnhanceHtml;
const star=(c,o)=>"<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none' stroke='"+c+"' stroke-opacity='"+o+"' stroke-width='1'><rect x='30' y='30' width='60' height='60'/><rect x='30' y='30' width='60' height='60' transform='rotate(45 60 60)'/><circle cx='60' cy='60' r='16'/><path d='M0 0L30 30M120 0L90 30M0 120L30 90M120 120L90 90'/><circle cx='0' cy='0' r='6'/><circle cx='120' cy='0' r='6'/><circle cx='0' cy='120' r='6'/><circle cx='120' cy='120' r='6'/></svg>";
const url=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
const divider=(c)=>url("<svg xmlns='http://www.w3.org/2000/svg' width='260' height='28' viewBox='0 0 260 28' fill='none' stroke='"+c+"' stroke-width='1.2'><path d='M0 14H104M156 14H260' stroke-opacity='.55'/><g transform='translate(130 14)'><rect x='-8' y='-8' width='16' height='16'/><rect x='-8' y='-8' width='16' height='16' transform='rotate(45)'/><circle r='2.4' fill='"+c+"'/></g><circle cx='96' cy='14' r='2' fill='"+c+"'/><circle cx='164' cy='14' r='2' fill='"+c+"'/></svg>");
const CSS=`
html,body{overflow-x:clip}
.mud-theme{position:relative;isolation:isolate;overflow-x:clip}
.mud-theme::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:${url(star('#a8842c','.3'))};background-size:120px 120px;background-position:center top;-webkit-mask-image:radial-gradient(ellipse 120% 90% at 50% 40%,#000 25%,rgba(0,0,0,.45) 100%);mask-image:radial-gradient(ellipse 120% 90% at 50% 40%,#000 25%,rgba(0,0,0,.45) 100%)}
.mud-theme.is-dark::before{background-image:${url(star('#cba550','.17'))}}
.mud-theme::after{content:"";position:absolute;left:0;right:0;top:0;height:900px;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 55% 60% at 30% 38%,rgba(15,110,90,.16),transparent 70%),radial-gradient(ellipse 40% 45% at 78% 30%,rgba(203,165,80,.14),transparent 70%)}
.mud-theme.is-dark::after{background:radial-gradient(ellipse 55% 60% at 30% 38%,rgba(32,150,125,.22),transparent 70%),radial-gradient(ellipse 40% 45% at 78% 30%,rgba(203,165,80,.12),transparent 70%)}
#mud-top{overflow:visible!important;position:relative}
@media(min-width:821px){#mud-top{overflow-x:visible!important}}
#v9-stage{overflow:visible!important;z-index:1}
#v9-stage::before{content:"";position:absolute;left:50%;top:50%;width:112%;aspect-ratio:1;max-width:760px;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;background:repeating-conic-gradient(var(--v9-gold) 0 .7deg,transparent .7deg 7.5deg);-webkit-mask-image:radial-gradient(circle,transparent 62%,#000 63%,#000 70%,transparent 71%);mask-image:radial-gradient(circle,transparent 62%,#000 63%,#000 70%,transparent 71%);opacity:.5;animation:v12spin 160s linear infinite reverse}
#v9-stage::after{content:"";position:absolute;left:50%;top:50%;width:90%;aspect-ratio:1;max-width:620px;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(circle,rgba(203,165,80,.22),rgba(203,165,80,0) 68%)}
@keyframes v12spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#v9-stage::before{animation:none}}
#v9-stage .v9-ring{opacity:.9;stroke-width:.8}
.v9-ph{box-shadow:0 34px 70px var(--v9-shadow),0 0 0 1px rgba(203,165,80,.25),inset 0 0 0 2px rgba(255,255,255,.08)}
.mud-section{position:relative}
.mud-section+.mud-section::before,#mud-webdemo::before{content:"";display:block;width:260px;height:28px;margin:0 auto 34px;background:${divider('#a8842c')} center/contain no-repeat;opacity:.9}
.mud-theme.is-dark .mud-section+.mud-section::before,.mud-theme.is-dark #mud-webdemo::before{background-image:${divider('#cba550')}}
#mud-webdemo::before{grid-column:1/-1;margin-bottom:6px}
.mud-theme .mud-eyebrow{position:relative}
@media(min-width:821px) and (max-width:1099px){#v9-stage{flex:0 1 400px;height:520px}#v9-stage .v9-ring{width:420px;height:420px;margin:-210px 0 0 -210px}.v9-ph{width:172px;border-radius:28px;padding:5px}.v9-ph img{border-radius:23px}.v9-l{transform:translateX(-104px) rotateY(22deg) rotateZ(-5deg) scale(.9)}.v9-r{transform:translateX(104px) rotateY(-22deg) rotateZ(5deg) scale(.9)}}
@media(min-width:1100px){.mud-site{max-width:1280px}#v9-stage{height:700px;flex-basis:640px}#v9-stage .v9-ring{width:640px;height:640px;margin:-320px 0 0 -320px}.v9-ph{width:268px;border-radius:38px;padding:7px}.v9-ph img{border-radius:31px}.v9-l{transform:translateX(-178px) rotateY(22deg) rotateZ(-5deg) scale(.92)}.v9-r{transform:translateX(178px) rotateY(-22deg) rotateZ(5deg) scale(.92)}.v9-c{transform:translateY(-8px) scale(1.06)}}
@media(min-width:1500px){#v9-stage{height:760px;flex-basis:700px}#v9-stage .v9-ring{width:700px;height:700px;margin:-350px 0 0 -350px}.v9-ph{width:290px}.v9-l{transform:translateX(-196px) rotateY(22deg) rotateZ(-5deg) scale(.92)}.v9-r{transform:translateX(196px) rotateY(-22deg) rotateZ(5deg) scale(.92)}}
`;
window.mudEnhanceHtml=function(h){h=prev?prev(h):h;return h.replace("</head>",()=>"<style>"+CSS+"</style></head>")};
})();
/* v13/v14 (Dec 2026): four new feature cards (prayer reminders, radio hub, zakat and inheritance calculators) at the front of the features carousel, a "new in Muddakir" band under the hero, refreshed khatma copy, hero intro and page date. Appended as its own IIFE so it composes with v12 above. */
(()=>{
const prev=window.mudEnhanceHtml;
const esc=s=>s.replace(/[^\x20-\x7e]/g,c=>{const n=c.charCodeAt(0);return n<256?"\\x"+n.toString(16).toUpperCase().padStart(2,"0"):"\\u"+n.toString(16).toUpperCase().padStart(4,"0")});
const J=o=>JSON.stringify(o);
const done=[];
function rep(h,a,b,tag){if(!a||h.indexOf(a)<0){done.push("MISS:"+tag);return h}done.push("ok:"+tag);return h.replace(a,()=>b)}
function item(icon,arT,enT,arX,enX){return '{icon:"'+icon+'",title:'+J({ar:arT,en:enT})+',text:'+J({ar:arX,en:enX})+'}';}
const ICONS=
 'case"bell":return(0,d.jsxs)("svg",{...a,children:[(0,d.jsx)("path",{d:"M12 3.2a6 6 0 0 0-6 6v3.6L4.6 16h14.8L18 12.8V9.2a6 6 0 0 0-6-6Z"}),(0,d.jsx)("path",{d:"M9.8 19a2.2 2.2 0 0 0 4.4 0"})]});'+
 'case"radio":return(0,d.jsxs)("svg",{...a,children:[(0,d.jsx)("circle",{cx:"12",cy:"12",r:"2.6"}),(0,d.jsx)("path",{d:"M7.4 8.2a5.4 5.4 0 0 0 0 7.6"}),(0,d.jsx)("path",{d:"M16.6 8.2a5.4 5.4 0 0 1 0 7.6"}),(0,d.jsx)("path",{d:"M4.4 5a10.4 10.4 0 0 0 0 14"}),(0,d.jsx)("path",{d:"M19.6 5a10.4 10.4 0 0 1 0 14"})]});'+
 'case"zakat":return(0,d.jsxs)("svg",{...a,children:[(0,d.jsx)("ellipse",{cx:"12",cy:"6.6",rx:"7",ry:"2.6"}),(0,d.jsx)("path",{d:"M5 6.6v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6.6"}),(0,d.jsx)("path",{d:"M5 10.8v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-4.2"})]});'+
 'case"scale":return(0,d.jsxs)("svg",{...a,children:[(0,d.jsx)("path",{d:"M12 4.5v15"}),(0,d.jsx)("path",{d:"M7.5 19.5h9"}),(0,d.jsx)("path",{d:"M5 8h14"}),(0,d.jsx)("path",{d:"M5 8 2.6 13.2h4.8L5 8Z"}),(0,d.jsx)("path",{d:"M19 8l-2.4 5.2h4.8L19 8Z"})]});';
const PRAYER=item("bell","تنبيهات مواقيت الصلاة","Prayer time reminders","مفتاح واحد ينبّهك عند دخول وقت الصلوات الخمس حسب موقعك، ويجدول سبعة أيام قادمة، ويعيد الجدولة وحده عند فتح التطبيق.","One switch alerts you when each of the five prayers begins, based on your location, schedules seven days ahead and reschedules itself when you open the app.");
const RADIO=item("radio","مجمع الإذاعات","Radio hub","ستّ إذاعات للقرآن الكريم من مصر والسعودية والشارقة وعُمان والأردن والكويت في شاشة واحدة، مع مؤشر «مباشر الآن» وزر تشغيل لكل إذاعة.","Six Quran radio stations from Egypt, Saudi Arabia, Sharjah, Oman, Jordan and Kuwait on one screen, with a live-now indicator and a play button for each.");
const ZAKAT=item("zakat","حاسبة الزكاة","Zakat calculator","احسب زكاة مالك في خطوتين: أموالك والنصاب بسعر الذهب، ثم الحول؛ مع نتيجة مفصّلة ودليل زكاة داخل التطبيق.","Work out the zakat on your wealth in two steps, with the nisab tracked to the gold price, a detailed result and a built-in zakat guide.");
const MIRATH=item("scale","حاسبة المواريث","Inheritance calculator","اقسم التركة بخطوات واضحة: كل وارث ونصيبه كسرًا، وسببه، ودليله من القرآن، مع ملخص تنسخه لطلب الفتوى.","Divide an estate in clear steps: every heir's share as a fraction, its reason and its evidence from the Quran, with a summary you can copy for a fatwa request.");
const CHIPS=[{ar:"تنبيهات الصلاة",en:"Prayer reminders"},{ar:"مجمع الإذاعات",en:"Radio hub"},{ar:"حاسبة الزكاة",en:"Zakat calculator"},{ar:"حاسبة المواريث",en:"Inheritance calculator"}].map(c=>'{ar:'+J(c.ar)+',en:'+J(c.en)+'}').join(",");
const CSS=`
#mud-new{margin:8px 0 4px}
#mud-new .mud-new-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:20px}
#mud-new .mud-new-card{display:flex;flex-direction:column;gap:10px;padding:20px 18px;border-radius:24px;background:var(--mud-card,#fffdf6);border:1px solid var(--mud-hairline,rgba(43,36,18,.12));box-shadow:0 10px 28px rgba(43,36,18,.07)}
.mud-theme.is-dark #mud-new .mud-new-card{box-shadow:0 10px 28px rgba(0,0,0,.4)}
#mud-new .mud-new-ico{width:44px;height:44px;border-radius:15px;display:flex;align-items:center;justify-content:center;background:var(--mud-teal-soft,rgba(13,107,92,.12));color:var(--mud-gold,#a8842c)}
#mud-new .mud-new-ico svg{display:block}
#mud-new .mud-new-card h3{margin:0;font-size:17px;line-height:1.5;font-weight:700;color:var(--mud-ink,#2b2412)}
#mud-new .mud-new-card p{margin:0;font-size:14px;line-height:1.85;color:var(--mud-ink-2,rgba(43,36,18,.68))}
@media(max-width:980px){#mud-new .mud-new-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
@media(max-width:520px){#mud-new .mud-new-card{padding:15px 13px;border-radius:19px;gap:8px}#mud-new .mud-new-ico{width:38px;height:38px;border-radius:13px}#mud-new .mud-new-card h3{font-size:15px}#mud-new .mud-new-card p{font-size:12.5px;line-height:1.75}}
@media(max-width:360px){#mud-new .mud-new-grid{grid-template-columns:1fr}}
`;
const RUNTIME=function(){
const SVG={
 bell:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2a6 6 0 0 0-6 6v3.6L4.6 16h14.8L18 12.8V9.2a6 6 0 0 0-6-6Z"/><path d="M9.8 19a2.2 2.2 0 0 0 4.4 0"/></svg>',
 radio:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.6"/><path d="M7.4 8.2a5.4 5.4 0 0 0 0 7.6"/><path d="M16.6 8.2a5.4 5.4 0 0 1 0 7.6"/><path d="M4.4 5a10.4 10.4 0 0 0 0 14"/><path d="M19.6 5a10.4 10.4 0 0 1 0 14"/></svg>',
 zakat:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6.6" rx="7" ry="2.6"/><path d="M5 6.6v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6.6"/><path d="M5 10.8v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-4.2"/></svg>',
 scale:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5v15"/><path d="M7.5 19.5h9"/><path d="M5 8h14"/><path d="M5 8 2.6 13.2h4.8L5 8Z"/><path d="M19 8l-2.4 5.2h4.8L19 8Z"/></svg>'};
const T={ar:{eye:"جديد في مُدَّكِر",h:"أربع إضافات جديدة.",items:[["تنبيهات مواقيت الصلاة","مفتاح واحد ينبّهك عند دخول وقت كل صلاة"],["مجمع الإذاعات","ستّ إذاعات قرآنية من ست دول في شاشة واحدة"],["حاسبة الزكاة","زكاة مالك في خطوتين، مع دليل مبسّط"],["حاسبة المواريث","أنصبة الورثة كسرًا، وسبب كل نصيب ودليله"]]},
en:{eye:"New in Muddakir",h:"Four new additions.",items:[["Prayer time reminders","One switch alerts you as each prayer begins"],["Radio hub","Six Quran stations from six countries on one screen"],["Zakat calculator","Zakat on your wealth in two steps, with a simple guide"],["Inheritance calculator","Each heir's share as a fraction, with its reason and evidence"]]}};
const ORDER=["bell","radio","zakat","scale"];
function lang(){const t=document.querySelector(".mud-theme");if(t){if(t.classList.contains("is-ltr"))return "en";if(t.classList.contains("is-rtl"))return "ar"}const de=document.documentElement,b=document.body||de;const d=((de.getAttribute("dir")||b.getAttribute("dir")||"")+"").toLowerCase();if(d==="ltr")return "en";if(d==="rtl")return "ar";const l=((de.lang||b.lang||"")+"").toLowerCase();return l.indexOf("en")===0?"en":"ar"}
function build(l){const t=T[l];const s=document.createElement("section");s.id="mud-new";s.className="mud-section";s.dataset.lang=l;s.setAttribute("dir",l==="en"?"ltr":"rtl");
 s.innerHTML='<p class="mud-eyebrow">'+t.eye+'</p><h2 class="mud-heading">'+t.h+'</h2><div class="mud-new-grid">'+t.items.map((it,i)=>'<article class="mud-new-card"><span class="mud-new-ico">'+SVG[ORDER[i]]+'</span><h3>'+it[0]+'</h3><p>'+it[1]+'</p></article>').join("")+'</div>';
 return s}
let pend=false;
function ensure(){pend=false;const hero=document.getElementById("mud-top");if(!hero||!hero.parentNode)return;const l=lang();let s=document.getElementById("mud-new");
 const ok=s&&s.dataset.lang===l&&s.parentNode===hero.parentNode&&s.previousElementSibling===hero;
 if(!ok){if(s)s.remove();s=build(l);hero.parentNode.insertBefore(s,hero.nextSibling)}}
function sched(){if(!pend){pend=true;requestAnimationFrame(ensure)}}
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class","lang"]});
document.addEventListener("DOMContentLoaded",sched);sched();
};
window.mudEnhanceHtml=function(h){
  h=prev?prev(h):h;
  try{
    h=rep(h,'switch(t){case"home":','switch(t){'+ICONS+'case"home":','icons');
    h=rep(h,'B0=[{icon:"home",title:','B0=['+PRAYER+','+RADIO+','+ZAKAT+','+MIRATH+',{icon:"home",title:','cards-front');
    h=rep(h,',en:"Hadith"}],B0=[',',en:"Hadith"},'+CHIPS+'],B0=[','chips');
    h=rep(h,'en:"Set your daily wird and turn on its reminder, then follow your progress in the khatma plan until you earn a certificate of appreciation when you finish."','en:"Set your daily wird by page, quarter, hizb or juz, follow your progress day by day, and tap the finish-the-wird button so it is logged at once, until you earn the completion certificate."','khatma-en');
    h=rep(h,esc("حدّد وردك اليومي وفعّل تنبيهه، وتابع تقدمك في جدول الختمة حتى تنال شهادة تقدير عند إتمامها."),J("حدّد وردك اليومي بالصفحة أو الربع أو الحزب أو الجزء، وتابع تقدمك يومًا بيوم، واضغط «إتمام الورد» فيتسجّل فورًا، حتى تنال شهادة الإتمام.").slice(1,-1),'khatma-ar');
    h=rep(h,'en:"Muddakir is an Islamic app that brings together the Mushaf to read and listen to, prayer times, adhkar, khatma tracking, qibla and an Islamic library, made calmly and with care, to stay with you from dawn until you sleep."','en:"Muddakir is an Islamic app that brings together the Mushaf to read and listen to, prayer times and their reminders, adhkar, khatma tracking, qibla, an Islamic library, and zakat and inheritance calculators, made calmly and with care, to stay with you from dawn until you sleep."','intro-en');
    h=rep(h,esc("مُدَّكر تطبيق إسلامي يجمع المصحف قراءةً واستماعًا، مواقيت الصلاة، الأذكار، الختمة، القبلة، والمكتبة الإسلامية، بهدوء وإتقان، ليرافقك من فجر يومك حتى منامك."),J("مُدَّكِر تطبيق إسلامي يجمع المصحف قراءةً واستماعًا، مواقيت الصلاة وتنبيهاتها، الأذكار، الختمة، القبلة، المكتبة الإسلامية، وحاسبتي الزكاة والمواريث، بهدوء وإتقان، ليرافقك من فجر يومك حتى منامك.").slice(1,-1),'intro-ar');
    h=rep(h,'en:"This page was prepared on November 23, 2026. The screens shown are from the app itself."','en:"This page was prepared on December 8, 2026. The screens shown are from the app itself."','closing-en');
    h=rep(h,esc("أُعدّت هذه الصفحة في ٢٣ نوفمبر ٢٠٢٦."),J("أُعدّت هذه الصفحة في ٨ ديسمبر ٢٠٢٦.").slice(1,-1),'closing-ar');
    h=h.replace("</head>",()=>'<style>'+CSS+'</style><script>('+RUNTIME.toString()+')()<\/script></head>');
    done.push("ok:band");
  }catch(e){done.push("ERROR:"+e.message)}
  window.__V13=done;
  return h;
};
})();
