/* =====================================================================
   STANDOUT MEDIA - CLIENT RESULTS DATA (portfolio.html)
   Same two layouts as the editing portfolio:
     layout "case"    : Divya style  (profile screenshot + stat tiles | 2 videos)
     layout "podcast" : Epaphra style (photo card | profile screenshot | stat tiles,
                        then 2 videos + a call-to-action tile)

   Each client:
     layout   : "case" or "podcast"
     tone     : "white", "dark" or "green" (block colour)
     label    : service pill, e.g. "Video Editing"
     title    : big heading
     desc     : short description (top right)
     name     : client name (podcast layout photo card)
     brand    : business / show name (podcast layout photo card)
     handle   : Instagram handle without @ (optional)
     photo    : face / logo image (podcast layout). "" = placeholder
     shot     : Instagram profile screenshot. "" = placeholder
     stats    : up to 3 tiles { n: '7.5M', t: 'views' }
     videos   : exactly 2 { url, title, result }
                url = YouTube / Shorts link. "" = "Video link soon" placeholder.
   Put images in the clients/ folder.
   ===================================================================== */

const CLIENTS = [
  { layout: 'case', tone: 'white', label: 'Podcast Clips',
    title: 'Two campaigns, 7.5M&nbsp;views',
    desc: 'Epaphra, host of The Third Lane Podcast, trusted us with two podcast campaigns. 16 reels cut from long conversations, built to travel on their own.',
    name: 'Epaphra', brand: 'The Third Lane Podcast', handle: 'thethirdlanepodcast',
    photo: 'clients/epaphra.jpg', ig: 'https://www.instagram.com/thethirdlanepodcast/', shot: 'clients/epaphra-profile.webp',
    stats: [{ n: '7.5M', t: 'views from 16 reels' }, { n: '30K', t: 'new followers' }],
    videos: [{ url: 'https://www.youtube.com/shorts/PtzltHnwEws', title: 'Epaphra reel 01', result: '' }, { url: 'https://youtube.com/shorts/gyTGWSXvRK4', title: 'Epaphra reel 02', result: '' }] },

  { layout: 'case', tone: 'green', label: 'Video Editing',
    title: 'From zero to 25K followers in 30&nbsp;days',
    desc: 'Divya started with nothing. We edited every video for the scroll and her page grew fast.',
    ig: 'https://www.instagram.com/divya.drg/', shot: 'clients/divya-profile.webp',
    stats: [{ n: '25K', t: 'followers in 30 days' }, { n: '50M+', t: 'views' }],
    videos: [{ url: 'https://youtube.com/shorts/fQPg3L5La9o', title: 'Divya reel 01', result: '' }, { url: 'https://youtube.com/shorts/nU8MHfI0Ruc', title: 'Divya reel 02', result: '' }] },

  { layout: 'case', tone: 'dark', label: 'Personal Branding',
    title: 'Empty DMs to a flood of organic&nbsp;enquiries',
    desc: 'Saranya of Bliss Beauty built a personal brand that now brings enquiries in every month without paid ads.',
    name: 'Saranya', brand: 'Bliss Beauty', handle: 'bliss_beauty_manapparai',
    photo: 'clients/saranya.jpg', ig: 'https://www.instagram.com/bliss_beauty_manapparai/', shot: 'clients/saranya-profile.webp',
    stats: [{ n: '4x', t: 'followers in 2 months' }, { n: '100s', t: 'organic leads every month' }],
    videos: [{ url: 'https://youtube.com/shorts/kb278MZiLq4', title: 'Saranya reel 01', result: '' }, { url: 'https://youtube.com/shorts/udMTU3XouGk', title: 'Saranya reel 02', result: '' }] },

  { layout: 'case', tone: 'white', label: 'Personal Branding',
    title: 'The jewellery industry&rsquo;s new&nbsp;authority',
    desc: 'Gunaseelan of Shree Gokulam Jewels went from zero to 12K followers, positioned as an authority and not just another seller.',
    ig: 'https://www.instagram.com/gokulamjewels_gunaseelan/', shot: 'clients/gunaseelan-profile.webp',
    stats: [{ n: '12K', t: 'followers built from zero' }],
    videos: [{ url: 'https://youtube.com/shorts/Yy1kW9sAfRw', title: 'Gunaseelan reel 01', result: '' }, { url: 'https://youtube.com/shorts/bVRchyVwrVU', title: 'Gunaseelan reel 02', result: '' }] },

  { layout: 'case', tone: 'green', label: 'Video Editing',
    title: '15K followers in 2 months, 5M+&nbsp;views',
    desc: 'Fast growth and serious reach for Dr. Shanika in the first two months.',
    name: 'Dr. Shanika', brand: '', handle: '',
    photo: 'clients/shanika.jpg', ig: 'https://www.instagram.com/beautydoctor.sl/', shot: 'clients/shanika-profile.webp',
    stats: [{ n: '15K', t: 'followers in 2 months' }, { n: '5M+', t: 'views' }],
    videos: [{ url: 'https://youtube.com/shorts/FdMK5Woccdk', title: 'Dr. Shanika reel 01', result: '' }, { url: 'https://youtube.com/shorts/ZmdxV-e-DAw', title: 'Dr. Shanika reel 02', result: '' }] },

  { layout: 'case', tone: 'dark', label: 'Video Editing',
    title: '13 videos, 3.5M&nbsp;views',
    desc: 'Moose found one steady format and stuck with it. People kept watching.',
    ig: 'https://www.instagram.com/hasibo/', shot: 'clients/moose-profile.webp',
    stats: [{ n: '13', t: 'videos' }, { n: '3.5M', t: 'views' }],
    videos: [{ url: 'https://youtube.com/shorts/QFnCwFxeAM0', title: 'Moose reel 01', result: '' }, { url: 'https://youtube.com/shorts/prSLMd0QAC8', title: 'Moose reel 02', result: '' }] },

  { layout: 'case', tone: 'white', label: 'Video Editing',
    title: 'Already into the&nbsp;millions',
    desc: 'The content for Esoft has started generating millions. The final numbers will be added here soon.',
    name: 'Esoft', brand: '', handle: '',
    photo: 'clients/esoft.jpg', ig: 'https://www.instagram.com/dayan.rajapakse/', shot: 'clients/esoft-profile.webp',
    stats: [{ n: 'Millions', t: 'and growing. Numbers updating soon' }],
    videos: [{ url: 'https://youtube.com/shorts/eHH0jiuvz64', title: 'Esoft reel 01', result: '' }, { url: 'https://youtube.com/shorts/XoBlFAfZ1AQ', title: 'Esoft reel 02', result: '' }] },

  { layout: 'case', tone: 'green', label: 'Performance Marketing',
    title: '3x more&nbsp;conversions',
    desc: 'Christell Clinic&rsquo;s conversion rate went from 15% to 45% with just $300 in ad spend.',
    ig: 'https://www.instagram.com/christellskin/', shot: 'clients/christel-profile.webp',
    stats: [{ n: '3x', t: 'conversion rate, 15% to 45%' }, { n: '$300', t: 'ad spend' }],
    videos: [{ url: 'https://youtube.com/shorts/qCzSVi_5uLs', title: 'Christell Clinic ad 01', result: '' }, { url: 'https://youtube.com/shorts/dMGP8rhrZr8', title: 'Christell Clinic ad 02', result: '' }] }
];

/* ---------------------------------------------------------------------
   RENDERER (no need to edit below)
   --------------------------------------------------------------------- */
(function () {
  const root = document.getElementById('clients-root');
  if (!root) return;

  const PLAY = '<div class="cl-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ytId = u => { const m = (u || '').match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };

  const tiles = st => (st || []).map((s, i) => '<div class="cl-stat' + (i ? ' lt' : '') + '"><b>' + s.n + '</b><span>' + s.t + '</span></div>').join('');

  const img = (src, alt, ph) => src
    ? '<img src="' + esc(src) + '" alt="' + esc(alt) + '" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'cl-ph\',textContent:\'' + ph + '\'}))">'
    : '<span class="cl-ph">' + ph + '</span>';

  const profile = (c, cls) => {
    const inner = img(c.shot, 'Instagram profile', 'Profile screenshot placeholder');
    return c.ig
      ? '<a class="' + (cls || 'cl-profile') + ' cl-link" href="' + esc(c.ig) + '" target="_blank" rel="noopener" aria-label="Open Instagram profile">' + inner + '<span class="cl-visit">View on Instagram ↗</span></a>'
      : '<div class="' + (cls || 'cl-profile') + '">' + inner + '</div>';
  };

  const card = v => {
    const id = ytId(v.url);
    const thumb = id ? '<img src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" alt="' + esc(v.title) + '" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=this.src.replace(/maxresdefault/,&quot;hqdefault&quot;)}">' : '<span class="cl-ph">Video link soon</span>';
    return '<article class="cl-card"' + (id ? ' data-id="' + id + '"' : '') + '>' +
      '<div class="cl-thumb">' + thumb + PLAY + '</div>' +
      '<div class="cl-meta"><b>' + esc(v.title) + '</b><span>' + esc(v.result || '') + '</span></div></article>';
  };

  root.innerHTML = '<div class="cl-area">' + CLIENTS.map(c => {
    let body;
    if (c.layout === 'case') {
      body = '<div class="cl-case"><div class="cl-case-l">' + profile(c) +
        '<div class="cl-tiles2">' + tiles(c.stats) + '</div></div>' +
        '<div class="cl-case-r">' + c.videos.map(card).join('') + '</div></div>';
    } else {
      body = '<div class="cl-pod-top">' +
        '<div class="cl-pface"><div class="cl-pface-img">' + img(c.photo, c.name, 'Photo placeholder') + '</div><div><h4 class="display">' + esc(c.name) + '</h4>' +
        (c.brand ? '<p>' + esc(c.brand) + '</p>' : '') +
        '<span class="cl-pill">' + (c.handle ? '@' + esc(c.handle) : esc(c.label)) + '</span></div></div>' +
        profile(c, 'cl-pshot') +
        '<div class="cl-ptiles">' + tiles(c.stats) + '</div></div>' +
        '<div class="cl-pod-vids">' + c.videos.map(card).join('') + '</div>';
    }
    return '<section class="cl-wb cl-' + c.tone + ' cl-in"><div class="cl-head"><div><span class="cl-pill">' + esc(c.label) + '</span>' +
      '<h3 class="display">' + c.title + '</h3></div><p>' + c.desc + '</p></div>' + body + '</section>';
  }).join('') + '</div>';

  root.addEventListener('click', e => {
    const c = e.target.closest('.cl-card[data-id]');
    if (c && typeof openModal === 'function') openModal(c.dataset.id);
  });
  root.querySelectorAll('.cl-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-green'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-green'));
  });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('cl-visible'); io.unobserve(e.target); } }), { threshold: 0.06 });
  root.querySelectorAll('.cl-in').forEach(el => io.observe(el));
})();
