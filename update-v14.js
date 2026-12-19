(()=>{
const prev=window.mudEnhanceHtml;
const PLAY="https://play.google.com/store/apps/details?id=com.muddakir.app";
const rep=(h,a,b)=>{if(!h.includes(a)){console.warn("v14: pattern not found");return h}return h.split(a).join(b)};
window.mudEnhanceHtml=function(h){
h=prev?prev(h):h;
// 1. Play badge becomes a real link to the store listing
h=rep(h,'(0,d.jsxs)("div",{className:"mud-play-badge"+(a?" "+a:""),role:"img","aria-label":H.badgeLabel[t],',
'(0,d.jsxs)("a",{href:"'+PLAY+'",target:"_blank",rel:"noopener noreferrer",className:"mud-play-badge"+(a?" "+a:""),"aria-label":t==="ar"?"حمّلوا الآن من Google Play":"Get it now on Google Play",');
// 2. Label above "Google Play" reads as a download call to action
h=rep(h,'(0,d.jsx)("span",{className:"mud-play-soon",children:H.badgeSmall[t]})',
'(0,d.jsx)("span",{className:"mud-play-soon",children:t==="ar"?"حمّلوا الآن من":"GET IT NOW ON"})');
// 3. Drop the "قريبًا" pill: the app is live on Play now
h=rep(h,'(0,d.jsx)("span",{className:"mud-play-pill",children:H.badgePill[t]}),','');
// 4. Pointer cursor + hover for the now-clickable badge
h=h.replace('</head>','<style>.mud-play-badge{cursor:pointer;text-decoration:none}.mud-play-badge:hover{border-color:#fff;box-shadow:0 10px 28px #0000005c}.mud-play-badge:focus-visible{outline:2px solid #cba550;outline-offset:3px}</style></head>');
return h;
};
})();
