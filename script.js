/* ===== EDIT YOUR BUSINESS INFO HERE (used in header, footer, buttons) ===== */
const SITE = {
  name: 'CHAUDHARY FARM HOUSE',
  brand1: 'Chaudhary', brand2: 'Farm House',
  city: 'LAHORE',
  phone: '+92 321 4129515',
  whatsapp: '923214129515',          // country code + number, no + or spaces
  email: 'info@chfarmhouse.com',
  address: '118 Bolan Block, Chinar Bagh Housing Society, Raiwend Road, Lahore',
  hours: 'Open every day. Bookings on WhatsApp.',
  /* ===== SOCIAL MEDIA LINKS =====
     Paste your page link between the quotes, replacing the #.
     Example: facebook: 'https://www.facebook.com/yourpage', */
  facebook:  'https://www.facebook.com/ChaudharyFarmhouseLahore',
  instagram: 'https://www.instagram.com',
  tiktok:    'https://www.tiktok.com/@chfarmhouselhr',
  youtube:   'https://www.youtube.com/@chfarmhouselahore,',
  snapchat:  'https://www.snapchat.com/web',
  /* Google Maps: the map below is built from the address above.
     For the exact gate pin, open Google Maps > Share > "Embed a map", copy the
     src="..." link into mapEmbed, and the Share link into mapLink. */
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3408.254415299821!2d74.23366229999999!3d31.324346199999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919ab00288b5ba1%3A0xd42a7376120a3e5f!2sChaudhary%20Farm%20House%20Lahore!5e0!3m2!1sen!2s!4v1796497163270!5m2!1sen!2s',
  mapLink: 'https://maps.app.goo.gl/dTgb7obMGso6pAuo6?g_st=iw'
};
/* ========================================================================= */
const wa = t => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const MAP_LINK = SITE.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;
const _em = (SITE.mapEmbed.match(/src=["']([^"']+)["']/) || [])[1] || SITE.mapEmbed;  /* you may paste the whole <iframe> code here */
const MAP_EMBED = _em || `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&z=16&output=embed`;

/* ---- icon set (inline SVG, no external files) ---- */
const P = {
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M9.5 20v-6a2.5 2.5 0 0 1 5 0v6"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<rect x="3" y="5" width="18" height="14"/><path d="m3 7 9 6 9-6"/>',
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  'arrow-ur':'<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  'arrow-r':'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pool:'<path d="M8 4v10M16 4v10"/><path d="M8 7h8M8 11h8"/><path d="M2 17c2 0 2 1.5 5 1.5S9 17 12 17s2.5 1.5 5 1.5S20 17 22 17"/>',
  bed:'<path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
  fire:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.3 1.4 1 2 2 2.2C10.5 8 11 5.5 12 3z"/>',
  tree:'<path d="M12 21v-6"/><path d="M12 15c-4 0-6-2.5-6-5 0-2 1.5-3.2 3-3.4C9.2 4.8 10.4 3 12 3s2.8 1.8 3 3.6c1.5.2 3 1.4 3 3.4 0 2.5-2 5-6 5z"/>',
  grill:'<path d="M4 10h16a8 8 0 0 1-16 0z"/><path d="M8 18l-2 3M16 18l2 3"/><path d="M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"/>',
  cocktail:'<path d="M4 4h16l-8 9z"/><path d="M12 13v7M8 20h8"/>',
  door:'<rect x="6" y="3" width="12" height="18"/><circle cx="15" cy="12" r=".8" fill="currentColor"/>',
  car:'<path d="M5 12l2-5h10l2 5"/><rect x="3" y="12" width="18" height="5"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
  shower:'<path d="M5 20V8a4 4 0 0 1 8 0"/><path d="M9 11h8l-1 2H10z"/><path d="M11 16v1M14 16v2M17 16v1"/>',
  bottle:'<path d="M10 3h4v3h-4z"/><path d="M8 6h8v14a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/><path d="M8 12h8"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  lock:'<rect x="5" y="10" width="14" height="10"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 19v1M18 19v1"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 1.8 4 4.5"/>',
  cake:'<path d="M4 20h16v-6H4z"/><path d="M4 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2"/><path d="M12 8V5"/><path d="M12 3c.8.8.8 1.8 0 2.4-.8-.6-.8-1.6 0-2.4z"/>',
  case:'<rect x="3" y="7" width="18" height="13"/><path d="M9 7V5h6v2"/><path d="M3 13h18"/>',
  game:'<rect x="2.5" y="8" width="19" height="9" rx="3"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r=".7" fill="currentColor"/><circle cx="17.8" cy="13.5" r=".7" fill="currentColor"/>',
  ring:'<circle cx="12" cy="15" r="5"/><path d="M9 6l3-3 3 3-3 3z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none"/>'
};
const B = { /* filled brand logos */
  whatsapp:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  facebook:'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  tiktok:'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  snapchat:'M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z',
  youtube:'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
};
const ic = (n, cls='') => B[n]
  ? `<svg class="i fill ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${B[n]}"/></svg>`
  : `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;

/* emoji -> icon (so every page gets the same clean line icons) */
const EMO = {'🏊':'pool','🌳':'tree','🔥':'fire','🍖':'grill','🍸':'cocktail','🛏':'bed','🚪':'door','🚗':'car','🚿':'shower','🧴':'bottle','⚡':'bolt','💧':'drop','📍':'pin','🔒':'lock','🛋':'sofa','👥':'users','👨‍👩‍👧':'users','🎂':'cake','💼':'case','🎮':'game','💍':'ring','💬':'whatsapp','📞':'phone','🕘':'clock','✓':'check'};
const emoRe = new RegExp(Object.keys(EMO).sort((a,b)=>b.length-a.length).join('|'),'g');

const page = document.body.dataset.page || 'home';
const nav = [['index.html','Home','home'],['packages.html','Packages','packages'],['amenities.html','Amenities','amenities'],['gallery.html','Gallery','gallery'],['events.html','Events','events'],['location.html','Location','location'],['faq.html','FAQ','faq']];
const tel = 'tel:' + SITE.phone.replace(/\s/g,'');
const WA_HELLO = 'Hello, I would like to check availability for a booking.';

document.getElementById('site-header').innerHTML = `
<div class="container nav-wrap">
  <a href="index.html" class="logo" aria-label="${SITE.name}">
    <span class="logo-mark">${ic('home')}</span>
    <span class="logo-text"><b>${SITE.brand1} <em>${SITE.brand2}</em></b><small>Raiwend Road · ${SITE.city}</small></span>
  </a>
  <ul class="menu" id="menu">
    ${nav.map(n=>`<li><a href="${n[0]}" class="${page===n[2]?'active':''}">${n[1]}</a></li>`).join('')}
    <li class="book-li"><a href="booking.html">Book now</a></li>
  </ul>
  <div class="nav-actions">
    <button class="icon-btn" id="themeBtn" aria-label="Switch theme"></button>
    <a class="icon-btn" href="${tel}" aria-label="Call us">${ic('phone')}</a>
    <a class="icon-btn" href="${wa(WA_HELLO)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('whatsapp')}</a>
    <a class="nav-book" href="booking.html">Book now</a>
    <button class="icon-btn" id="burger" aria-label="Menu">${ic('menu')}</button>
  </div>
</div>`;

document.getElementById('site-footer').innerHTML = `
<footer class="footer"><div class="container"><div class="row g-5">
  <div class="col-lg-4"><a href="index.html" class="logo"><span class="logo-mark">${ic('home')}</span><span class="logo-text"><b>${SITE.brand1} <em>${SITE.brand2}</em></b><small>Raiwend Road · ${SITE.city}</small></span></a>
    <p class="mt-3 pe-lg-4" style="color:#b4c0b6">A private, luxury farm house for family stays, private events and celebrations. One group at a time.</p>
    <div class="social">
      <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ic('facebook')}</a>
      <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ic('instagram')}</a>
      <a href="${SITE.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ic('tiktok')}</a>
      <a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ic('youtube')}</a>
      <a href="${SITE.snapchat}" target="_blank" rel="noopener" aria-label="Snapchat">${ic('snapchat')}</a>
      <a href="${wa(WA_HELLO)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('whatsapp')}</a>
    </div></div>
  <div class="col-6 col-lg-3"><h6>The Farm House</h6>
    <a href="packages.html">Packages &amp; prices</a><a href="amenities.html">Amenities</a><a href="gallery.html">Photo gallery</a><a href="events.html">Events &amp; parties</a><a href="location.html">Location</a><a href="faq.html">Booking FAQ</a></div>
  <div class="col-6 col-lg-5 contact"><h6>Contact</h6>
    <a href="${wa(WA_HELLO)}" target="_blank" rel="noopener">${ic('whatsapp')}<span>WhatsApp ${SITE.phone}</span></a>
    <a href="${tel}">${ic('phone')}<span>Call ${SITE.phone}</span></a>
    <a href="mailto:${SITE.email}">${ic('mail')}<span>${SITE.email}</span></a>
    <a href="${MAP_LINK}" target="_blank" rel="noopener">${ic('pin')}<span>${SITE.address}</span></a>
    <p class="mt-2 mb-0" style="color:#8fa096">${SITE.hours}</p></div>
</div>
<div class="copyright">© 2026 ${SITE.name} ${SITE.city}. Prices and details on this site are sample information.</div></div>
<div class="wordmark" aria-hidden="true"><span>${SITE.brand1} ${SITE.brand2.replace(/\s/g,'')}</span></div></footer>
<a class="wa-float" href="${wa(WA_HELLO)}" target="_blank" rel="noopener" aria-label="Book on WhatsApp">${ic('whatsapp')} <span>Book on WhatsApp</span></a>
<button id="toTop" aria-label="Top">↑</button>
<div id="lightbox"><button aria-label="Close">×</button><img alt=""></div>`;

document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-phone]').forEach(a => { a.href = tel; if(!a.dataset.keep) a.textContent = 'Call ' + SITE.phone; });
document.querySelectorAll('[data-site]').forEach(el => {
  if (el.dataset.site === 'address') el.innerHTML = `<a href="${MAP_LINK}" target="_blank" rel="noopener">${SITE.address}</a>`;
  else el.textContent = SITE[el.dataset.site];
});

/* Google Maps: real embedded map + links built from the address */
document.querySelectorAll('iframe[data-map]').forEach(f => f.src = MAP_EMBED);
document.querySelectorAll('[data-map-link]').forEach(a => { a.href = MAP_LINK; a.target = '_blank'; a.rel = 'noopener'; });

/* icons: placeholders, WhatsApp/call buttons, then emoji */
document.querySelectorAll('i[data-i]').forEach(el => el.outerHTML = ic(el.dataset.i, el.className));
document.querySelectorAll('a.btn-gold[data-wa], a.btn-line[data-wa]').forEach(a => a.insertAdjacentHTML('afterbegin', ic('whatsapp')));
document.querySelectorAll('a.btn-gold[data-phone], a.btn-line[data-phone]').forEach(a => a.insertAdjacentHTML('afterbegin', ic('phone')));
document.querySelectorAll('a.btn-gold[data-map-link], a.btn-line[data-map-link]').forEach(a => a.insertAdjacentHTML('afterbegin', ic('pin')));
document.querySelectorAll('.book-form button[type=submit]').forEach(b => b.innerHTML = ic('whatsapp') + ' Send on WhatsApp');
(function emojiToIcons(){
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => {
    const p = n.parentElement; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
    return /[^\x00-\x7F]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const t = n.nodeValue.replace(/\uFE0F/g,''); emoRe.lastIndex = 0;
    if (!emoRe.test(t)) return; emoRe.lastIndex = 0;
    const span = document.createElement('span'); span.style.display = 'contents';
    span.innerHTML = t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(emoRe, m => ic(EMO[m]));
    n.replaceWith(span);
  });
})();

/* theme */
const root = document.documentElement, themeBtn = document.getElementById('themeBtn');
const setTheme = t => { root.dataset.theme = t; themeBtn.innerHTML = t === 'dark' ? ic('moon') : ic('sun'); try{localStorage.setItem('theme',t)}catch(e){} };
let saved = 'dark'; try{ saved = localStorage.getItem('theme') || 'dark' }catch(e){}
setTheme(saved);
themeBtn.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

/* mobile menu */
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

/* header, progress, to-top */
const header = document.getElementById('site-header'), bar = document.getElementById('progress'), toTop = document.getElementById('toTop');
const onScroll = () => {
  header.classList.toggle('scrolled', scrollY > 60);
  toTop.classList.toggle('show', scrollY > 500);
  bar.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
};
addEventListener('scroll', onScroll); onScroll();
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 300));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-z').forEach(el => io.observe(el));

/* counters */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.to, step = Math.max(1, Math.ceil(end / 70)); let n = 0;
  const t = setInterval(() => { n += step; if (n >= end) { n = end; clearInterval(t); } el.textContent = n; }, 25);
  cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('.count').forEach(el => cio.observe(el));

/* hero slider */
const slides = document.querySelectorAll('.slide'), dotsBox = document.querySelector('.dots');
if (slides.length && dotsBox) {
  let i = 0, timer;
  const go = n => { slides[i].classList.remove('active'); dots[i].classList.remove('active'); i = (n + slides.length) % slides.length; slides[i].classList.add('active'); dots[i].classList.add('active'); };
  const dots = [...slides].map((_, k) => { const b = document.createElement('button'); b.onclick = () => { go(k); reset(); }; dotsBox.appendChild(b); return b; });
  const reset = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
  slides[0].classList.add('active'); dots[0].classList.add('active'); reset();
}
/* gold light particles in the hero */
const heroEl = document.querySelector('.hero');
if (heroEl && !heroEl.classList.contains('small')) for (let k = 0; k < 22; k++) {
  const f = document.createElement('i'); f.className = 'fly';
  f.style.left = Math.random() * 100 + '%'; f.style.bottom = Math.random() * 30 + '%';
  f.style.animationDelay = Math.random() * 8 + 's'; f.style.animationDuration = 6 + Math.random() * 5 + 's';
  heroEl.appendChild(f);
}
/* mouse-following gold spotlight on cards and the price box */
document.querySelectorAll('.card-x,.price-box').forEach(c => c.addEventListener('mousemove', e => {
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* gallery filter + lightbox */
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.remove('active')); b.classList.add('active');
  document.querySelectorAll('.g-item').forEach(g => g.parentElement.classList.toggle('d-none', b.dataset.f !== 'all' && !g.dataset.cat.split(' ').includes(b.dataset.f)));
});
const lb = document.getElementById('lightbox');
document.querySelectorAll('.g-item img').forEach(im => im.onclick = () => { lb.querySelector('img').src = im.src; lb.classList.add('open'); });
lb.onclick = () => lb.classList.remove('open');

/* booking form -> WhatsApp */
document.querySelectorAll('.book-form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const v = n => (f.elements[n] ? f.elements[n].value.trim() : '');
  const err = f.querySelector('.err');
  if (!v('date') || !v('guests') || !v('name')) { err.style.display = 'block'; return; }
  err.style.display = 'none';
  const msg = `Hello ${SITE.name}, I would like to check availability.\nDate: ${v('date')}\nGuests: ${v('guests')}\nPackage: ${v('package')}\nOccasion: ${v('occasion')}\nName: ${v('name')}\nPhone: ${v('phone')}\nNotes: ${v('notes')}`;
  window.open(wa(msg), '_blank');
}));
