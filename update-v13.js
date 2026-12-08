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
window.mudEnhanceHtml=function(h){
  h=prev?prev(h):h;
  try{
    h=rep(h,'switch(t){case"home":','switch(t){'+ICONS+'case"home":','icons');
    h=rep(h,',{icon:"khatmah",title:',','+PRAYER+',{icon:"khatmah",title:','prayer-card');
    h=rep(h,',{icon:"beads",title:',','+RADIO+',{icon:"beads",title:','radio-card');
    h=rep(h,'}}];var Y0=[','}},'+ZAKAT+','+MIRATH+'];var Y0=[','calculator-cards');
    h=rep(h,',en:"Hadith"}],B0=[',',en:"Hadith"},'+CHIPS+'],B0=[','chips');
    h=rep(h,'en:"Set your daily wird and turn on its reminder, then follow your progress in the khatma plan until you earn a certificate of appreciation when you finish."','en:"Set your daily wird by page, quarter, hizb or juz, follow your progress day by day, and tap the finish-the-wird button so it is logged at once, until you earn the completion certificate."','khatma-en');
    h=rep(h,esc("حدّد وردك اليومي وفعّل تنبيهه، وتابع تقدمك في جدول الختمة حتى تنال شهادة تقدير عند إتمامها."),J("حدّد وردك اليومي بالصفحة أو الربع أو الحزب أو الجزء، وتابع تقدمك يومًا بيوم، واضغط «إتمام الورد» فيتسجّل فورًا، حتى تنال شهادة الإتمام.").slice(1,-1),'khatma-ar');
    h=rep(h,'en:"Muddakir is an Islamic app that brings together the Mushaf to read and listen to, prayer times, adhkar, khatma tracking, qibla and an Islamic library, made calmly and with care, to stay with you from dawn until you sleep."','en:"Muddakir is an Islamic app that brings together the Mushaf to read and listen to, prayer times and their reminders, adhkar, khatma tracking, qibla, an Islamic library, and zakat and inheritance calculators, made calmly and with care, to stay with you from dawn until you sleep."','intro-en');
    h=rep(h,esc("مُدَّكر تطبيق إسلامي يجمع المصحف قراءةً واستماعًا، مواقيت الصلاة، الأذكار، الختمة، القبلة، والمكتبة الإسلامية، بهدوء وإتقان، ليرافقك من فجر يومك حتى منامك."),J("مُدَّكر تطبيق إسلامي يجمع المصحف قراءةً واستماعًا، مواقيت الصلاة وتنبيهاتها، الأذكار، الختمة، القبلة، المكتبة الإسلامية، وحاسبتي الزكاة والمواريث، بهدوء وإتقان، ليرافقك من فجر يومك حتى منامك.").slice(1,-1),'intro-ar');
    h=rep(h,'en:"This page was prepared on November 23, 2026. The screens shown are from the app itself."','en:"This page was prepared on December 8, 2026. The screens shown are from the app itself."','closing-en');
    h=rep(h,esc("أُعدّت هذه الصفحة في ٢٣ نوفمبر ٢٠٢٦."),J("أُعدّت هذه الصفحة في ٨ ديسمبر ٢٠٢٦.").slice(1,-1),'closing-ar');
  }catch(e){done.push("ERROR:"+e.message)}
  window.__V13=done;
  return h;
};
})();
