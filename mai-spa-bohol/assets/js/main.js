/* Mai Spa Bohol — interactions & motion (no dependencies) */
(function () {
  'use strict';
  var DATA = window.MAI_DATA || { place: {}, reviews: [], topics: {}, gallery: [] };
  var P = DATA.place;
  // testimonial cards show 4★+ reviews; every collected review stays in data/mai-spa-data.json
  var REVIEWS = DATA.reviews.filter(function (r) { return r.rating >= 4; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------- i18n ---------------- */
  var I18N = {
    en: {
      'nav.story': 'Story', 'nav.program': 'Program', 'nav.journey': 'Ritual', 'nav.spaces': 'Spaces', 'nav.voices': 'Reviews', 'nav.visit': 'Visit',
      'cta.book': 'Book now', 'cta.whatsapp': 'Book on WhatsApp', 'cta.call': 'Call us', 'cta.directions': 'Directions',
      'hero.eyebrow': 'Alona Town Center · Panglao · Bohol',
      'hero.title1': 'A Sanctuary', 'hero.title2': 'to Exhale',
      'hero.lead': 'From the moment you walk the wooden path beside the koi stream and tropical garden, the island fatigue begins to melt away.',
      'hero.rating': '126 Google reviews',
      'story.eyebrow': 'Our Story', 'story.title': 'A true spa,<br>finally in Bohol',
      'story.p1': 'Tucked inside Alona Town Center, water flows beside a wooden boardwalk and a lush garden unfolds. At Mai Spa Premium you come for a massage — and leave feeling like you had a holiday.',
      'story.p2': 'Every treatment room is private, with its own jacuzzi and shower. From the welcome drink to a warm cup of tea at our café afterwards, each visit unfolds like a ritual.',
      'story.quote': '“My first impression was the atmosphere of CHI Spa at the Shangri-La. The facilities, the rooms and the care and kindness of the staff are five-star.”',
      'stats.rating': 'Google rating', 'stats.reviews': 'Reviews', 'stats.photos': 'Guest photos', 'stats.hours': 'Daily 10 AM – 10 PM',
      'program.eyebrow': 'Signature Program',
      'program.s1': 'Gently refines the skin’s surface with fine natural particles, awakening its inherent, silky radiance.',
      'program.s2': 'A private, healing escape to melt away all tension in a warm, jet‑infused jacuzzi infused with subtle aromatic scents.',
      'program.s3': 'A premium, full‑body treatment designed to release deep muscle tension and restore perfect harmony to body and mind through the professional touch of our therapists. Choose Aroma or Hot Stone.',
      'program.note': '* Program details are taken from the in‑store menu. For prices and other treatments, please ask via WhatsApp or phone.',
      'journey.eyebrow': 'The Mai Ritual', 'journey.title': 'A day at Mai,<br>as guests tell it', 'journey.lead': 'Woven together from what real guests wrote in their reviews.',
      'journey.c1t': 'Welcome drink', 'journey.c1': 'You are greeted with a ginger‑hibiscus welcome drink and a warm walk‑through of your treatment.',
      'journey.c2t': 'Floral foot ritual', 'journey.c2': 'A warm foot soak in a wooden basin scattered with petals wakes the body first.',
      'journey.c3t': 'Private suite & jacuzzi', 'journey.c3': 'Down the long boardwalk to a spacious private room — jacuzzi and rain shower inside.',
      'journey.c4t': 'Pressure, just right', 'journey.c4': 'Therapists keep checking: is the pressure okay, the stones not too hot, the bed warm enough?',
      'journey.c5t': 'Linger at the café', 'journey.c5': 'Afterwards, a hot towel and a warm tea at our café to slowly come back to the world.',
      'details.eyebrow': 'Details That Matter', 'details.title': 'Nothing here<br>is an afterthought',
      'details.l1': 'Welcome tea & welcome drink', 'details.l2': 'Disposable underwear · eye mask · mouthwash provided', 'details.l3': 'Hot towel and warm tea after your treatment',
      'details.l4': 'Jacuzzi & rain shower in each room', 'details.l5': 'Couple rooms — a favourite treat for parents, too', 'details.l6': 'Koi pond and a softly lit garden at night',
      'spaces.eyebrow': 'The Spaces', 'spaces.title': 'Take a look around', 'spaces.all': 'All', 'spaces.garden': 'Garden', 'spaces.lounge': 'Lounge & Café', 'spaces.rooms': 'Treatment rooms', 'spaces.bath': 'Jacuzzi & Bath', 'spaces.ritual': 'Rituals',
      'spaces.more': 'More photos', 'spaces.credit': 'Photos: uploaded to Google Maps by guests and the business (collected 2026‑12‑02)',
      'voices.eyebrow': 'Guest Voices', 'voices.title': 'Why it’s five stars', 'voices.based': '126 Google reviews · average rating 5.0',
      'voices.topics': 'What guests mention most', 'voices.note': 'Reviews are shown in their original language. Source: Google Maps, Mai Spa Bohol (collected 2026‑12‑02).',
      'voices.more': 'See all reviews on Google →', 'voices.all': 'All', 'voices.readmore': 'Read more', 'voices.less': 'Show less', 'voices.owner': 'RESPONSE FROM MAI SPA',
      'visit.eyebrow': 'Visit Us', 'visit.title': 'Find us', 'visit.addr': 'ADDRESS', 'visit.inside': 'Inside Alona Town Center · Plus code HQ39+46',
      'visit.hours': 'HOURS', 'visit.hoursv': 'Daily 10:00 AM – 10:00 PM<br><small>Hours may differ on holidays</small>', 'visit.phone': 'PHONE', 'visit.email': 'EMAIL', 'visit.pay': 'PAYMENT', 'visit.payv': 'Cash (per reviews) · ask about other methods',
      'footer.note': 'This promotional page is built from the business information, reviews and photos publicly listed on Google Maps. Please confirm prices and bookings directly with the spa.'
    },
    zh: {
      'nav.story': '品牌故事', 'nav.program': '招牌疗程', 'nav.journey': '体验流程', 'nav.spaces': '空间', 'nav.voices': '评价', 'nav.visit': '交通',
      'cta.book': '立即预约', 'cta.whatsapp': 'WhatsApp 预约', 'cta.call': '电话咨询', 'cta.directions': '导航',
      'hero.eyebrow': 'Alona Town Center · 邦劳岛 · 薄荷岛',
      'hero.title1': 'A Sanctuary', 'hero.title2': 'to Exhale',
      'hero.lead': '沿着锦鲤水道与热带花园的木栈道走进来的那一刻，旅途的疲惫便开始消散。',
      'hero.rating': 'Google 评价 126 条',
      'story.eyebrow': 'Our Story', 'story.title': '薄荷岛终于有了<br>真正的水疗中心',
      'story.p1': '位于 Alona Town Center 内，木栈道旁流水潺潺，花园郁郁葱葱。来 Mai Spa Premium 做按摩，离开时仿佛度过了一个假期。',
      'story.p2': '每间理疗室都是独立私密空间，配有按摩浴缸和淋浴。从迎宾饮品到疗程后咖啡馆里的一杯热茶，每一次到访都像一场仪式。',
      'story.quote': '“第一印象就像香格里拉酒店的 CHI 水疗。设施、理疗室以及员工的细心与亲切，都是五星级水准。”',
      'stats.rating': 'Google 评分', 'stats.reviews': '评价数', 'stats.photos': '顾客照片', 'stats.hours': '每天 10:00 – 22:00',
      'program.eyebrow': 'Signature Program',
      'program.s1': '以细腻的天然颗粒温和焕新肌肤表面，唤醒肌肤本身丝滑的光泽。',
      'program.s2': '在散发淡淡香氛的温热喷射按摩浴缸中，享受私密的疗愈时光，释放所有紧绷。',
      'program.s3': '由专业理疗师进行的高端全身护理，深层舒缓肌肉紧张，恢复身心平衡。可选择芳香精油或热石。',
      'program.note': '* 疗程内容依据店内菜单。价格及其他单项疗程请通过 WhatsApp 或电话咨询。',
      'journey.eyebrow': 'The Mai Ritual', 'journey.title': '顾客口中的<br>一天体验', 'journey.lead': '根据真实评价中的体验依次整理。',
      'journey.c1t': '迎宾饮品', 'journey.c1': '抵达后奉上姜味洛神花迎宾饮品，并耐心介绍当天的疗程流程。',
      'journey.c2t': '花瓣足浴', 'journey.c2': '在撒满花瓣的木盆中温热足浴，先唤醒身体。',
      'journey.c3t': '私密套房与按摩浴缸', 'journey.c3': '穿过长长的木栈道，来到宽敞的独立房间，房内设有按摩浴缸与花洒。',
      'journey.c4t': '力度恰到好处', 'journey.c4': '理疗师会不断确认：力度是否合适、热石是否太烫、床温是否舒适。',
      'journey.c5t': '咖啡馆里的余韵', 'journey.c5': '疗程结束后，热毛巾与一杯热茶，在咖啡馆慢慢回到现实。',
      'details.eyebrow': 'Details That Matter', 'details.title': '每个细节<br>都用心准备',
      'details.l1': '迎宾茶与迎宾饮品', 'details.l2': '提供一次性内衣 · 眼罩 · 漱口水', 'details.l3': '疗程后热毛巾与热茶',
      'details.l4': '每间房配有按摩浴缸与花洒', 'details.l5': '情侣房 · 也很适合带父母同来', 'details.l6': '锦鲤池与夜晚灯光花园',
      'spaces.eyebrow': 'The Spaces', 'spaces.title': '空间一览', 'spaces.all': '全部', 'spaces.garden': '花园 · 外观', 'spaces.lounge': '休息室 · 咖啡馆', 'spaces.rooms': '理疗室', 'spaces.bath': '按摩浴缸 · 浴室', 'spaces.ritual': '仪式',
      'spaces.more': '更多照片', 'spaces.credit': '照片：顾客与商家上传至 Google 地图（2026‑12‑02 收集）',
      'voices.eyebrow': 'Guest Voices', 'voices.title': '五星好评的理由', 'voices.based': '126 条 Google 评价 · 平均评分 5.0',
      'voices.topics': '评价中常提到的关键词', 'voices.note': '评价均为原文。来源：Google 地图 Mai Spa Bohol（2026‑12‑02 收集）。',
      'voices.more': '在 Google 查看全部评价 →', 'voices.all': '全部', 'voices.readmore': '展开', 'voices.less': '收起', 'voices.owner': '商家回复',
      'visit.eyebrow': 'Visit Us', 'visit.title': '交通指南', 'visit.addr': '地址', 'visit.inside': '位于 Alona Town Center 内 · Plus code HQ39+46',
      'visit.hours': '营业时间', 'visit.hoursv': '每天 10:00 – 22:00<br><small>节假日时间可能有所调整</small>', 'visit.phone': '电话', 'visit.email': '邮箱', 'visit.pay': '付款', 'visit.payv': '现金（据评价）· 其他方式请咨询',
      'footer.note': '本页面根据 Google 地图上公开的商家信息、评价与照片制作，仅供宣传。价格与预约请直接向商家确认。'
    },
    ko: { 'voices.all': '전체', 'voices.readmore': '더 보기', 'voices.less': '접기', 'voices.owner': 'MAI SPA 답글' }
  };
  var LANG_LABEL = { ko: '한국어', en: 'English', zh: '中文', ja: '日本語', ru: 'Русский', fil: 'Filipino' };
  var TOPIC_KEY = { ko: 'ko', en: 'en', zh: 'zh-CN' };
  var lang = 'ko';

  // capture Korean defaults from the DOM
  $$('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in I18N.ko)) I18N.ko[k] = el.innerHTML;
  });
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.ko[k] || k; }

  function setLang(l) {
    lang = I18N[l] ? l : 'ko';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.title = { ko: 'MAI SPA PREMIUM · 보홀 팡라오의 정원 속 프리미엄 스파', en: 'MAI SPA PREMIUM · Bohol — A Garden Sanctuary Spa in Panglao', zh: 'MAI SPA PREMIUM · 薄荷岛 — 邦劳岛花园中的高端水疗' }[lang];
    $$('[data-i18n]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    $$('.lang button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.lang === lang); });
    $$('.split').forEach(splitText);
    renderTopics(); renderReviewFilters(); renderReviews();
    try { localStorage.setItem('mai-lang', lang); } catch (e) {}
  }

  /* ---------------- links ---------------- */
  var HREF = { whatsapp: P.whatsapp, tel: 'tel:' + P.tel, maps: P.maps, mapsSearch: P.mapsSearch, facebook: P.facebook };
  $$('[data-href]').forEach(function (a) { var h = HREF[a.dataset.href]; if (h) a.setAttribute('href', h); });

  /* ---------------- split headings ---------------- */
  function splitText(el) {
    var wasIn = el.classList.contains('is-in');
    var targets = el.children.length && !el.querySelector('br') ? $$(':scope > span, :scope > em', el) : [el];
    if (!targets.length) targets = [el];
    var idx = 0;
    targets.forEach(function (node) {
      var parts = node.innerHTML.split(/(<br\s*\/?>)/i);
      node.innerHTML = parts.map(function (part) {
        if (/^<br/i.test(part)) return part;
        var tmp = document.createElement('div'); tmp.innerHTML = part;
        var text = tmp.textContent;
        var tokens = /[぀-ヿ一-鿿]/.test(text) && !/\s/.test(text.trim()) ? text.split('') : text.split(/(\s+)/);
        return tokens.map(function (w) {
          if (!w) return '';
          if (/^\s+$/.test(w)) return ' ';
          return '<span class="w"><i style="transition-delay:' + (idx++ * 0.045).toFixed(3) + 's">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</i></span>';
        }).join('');
      }).join('');
    });
    if (wasIn) el.classList.add('is-in');
  }

  /* ---------------- gallery ---------------- */
  var CAT_LABEL = { garden: 'spaces.garden', lounge: 'spaces.lounge', rooms: 'spaces.rooms', bath: 'spaces.bath', ritual: 'spaces.ritual' };
  var gal = $('#gallery');
  DATA.gallery.forEach(function (g, i) {
    var f = document.createElement('figure');
    f.className = 'gitem'; f.dataset.cat = g.cat; f.dataset.index = i;
    f.innerHTML = '<img src="assets/photos/' + g.src + '" alt="Mai Spa Bohol — ' + g.cat + '" loading="lazy">';
    gal.appendChild(f);
  });
  var GAL_LIMIT = 12, galExpanded = false, galCat = 'all', moreBtn = $('#galleryMore');
  function applyGallery(animate) {
    var shown = 0;
    $$('.gitem').forEach(function (it, i) {
      var match = galCat === 'all' || it.dataset.cat === galCat;
      var folded = match && !galExpanded && galCat === 'all' && shown >= GAL_LIMIT;
      if (match) shown++;
      it.classList.toggle('is-hidden', !match);
      it.classList.toggle('is-folded', folded);
      if (animate && match && !folded) { it.classList.remove('is-in'); setTimeout(function () { it.classList.add('is-in'); }, 40 + (i % 8) * 50); }
    });
    moreBtn.hidden = galExpanded || galCat !== 'all' || shown <= GAL_LIMIT;
  }
  $$('.spaces .filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.spaces .filters button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      galCat = b.dataset.filter;
      applyGallery(true);
    });
  });
  moreBtn.addEventListener('click', function () { galExpanded = true; applyGallery(true); });
  applyGallery(false);
  gal.addEventListener('click', function (e) {
    var it = e.target.closest('.gitem'); if (!it) return;
    var list = $$('.gitem:not(.is-hidden):not(.is-folded)').map(function (x) { var g = DATA.gallery[x.dataset.index]; return { src: 'assets/photos/' + g.src, cap: t(CAT_LABEL[g.cat]) }; });
    openLightbox(list, $$('.gitem:not(.is-hidden):not(.is-folded)').indexOf(it));
  });

  /* ---------------- topics ---------------- */
  function renderTopics() {
    var box = $('#topics'); if (!box) return;
    var list = (DATA.topics[TOPIC_KEY[lang]] || DATA.topics.en || []);
    if (lang === 'ko') list = list.filter(function (x) { return x.label !== '다음'; }).map(function (x) { return { label: x.label === '편안' ? '편안함' : x.label, count: x.count }; });
    list = list.slice(0, 10);
    var max = Math.max.apply(null, list.map(function (x) { return x.count; }).concat([1]));
    box.innerHTML = list.map(function (x) {
      return '<div class="tbar"><span>' + esc(x.label) + '</span><div class="tbar__track"><div class="tbar__fill" style="--v:' + (x.count / max).toFixed(3) + '"></div></div><b>' + x.count + '</b></div>';
    }).join('');
  }

  /* ---------------- reviews ---------------- */
  var revFilter = 'all';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderReviewFilters() {
    var box = $('#reviewFilters'); if (!box) return;
    var langs = [];
    REVIEWS.forEach(function (r) { if (langs.indexOf(r.lang) < 0) langs.push(r.lang); });
    box.innerHTML = ['all'].concat(langs).map(function (l) {
      var n = l === 'all' ? REVIEWS.length : REVIEWS.filter(function (r) { return r.lang === l; }).length;
      return '<button data-rf="' + l + '" class="' + (l === revFilter ? 'is-active' : '') + '">' + (l === 'all' ? t('voices.all') : (LANG_LABEL[l] || l)) + ' <small>' + n + '</small></button>';
    }).join('');
  }
  function renderReviews() {
    var box = $('#reviews'); if (!box) return;
    var sorted = REVIEWS.slice().sort(function (a, b) {
      var pa = a.lang === lang ? 0 : 1, pb = b.lang === lang ? 0 : 1;
      if (pa !== pb) return pa - pb;
      return b.text.length - a.text.length;
    });
    box.innerHTML = sorted.map(function (r) {
      var photos = (r.photos || []).slice(0, 4).map(function (p) { return '<img src="assets/photos/' + p + '" alt="" loading="lazy" data-full="assets/photos/' + p + '">'; }).join('');
      return '<article class="rcard' + (revFilter !== 'all' && r.lang !== revFilter ? ' is-hidden' : '') + '" data-lang="' + r.lang + '">' +
        '<div class="rcard__top"><div class="avatar">' + esc((r.author || '?').trim().charAt(0).toUpperCase()) + '</div>' +
        '<div><div class="rcard__name">' + esc(r.author) + '</div><div class="rcard__meta">' + esc(r.meta || '') + '</div></div>' +
        '<span class="rcard__lang">' + (LANG_LABEL[r.lang] || r.lang) + '</span></div>' +
        '<div class="rcard__stars"><span class="stars">' + '★★★★★'.slice(0, r.rating) + '</span><span>' + esc(r.date) + '</span></div>' +
        '<div class="rcard__text">' + esc(r.text) + '</div>' +
        '<button class="rcard__more" hidden>' + t('voices.readmore') + '</button>' +
        (photos ? '<div class="rcard__photos">' + photos + '</div>' : '') +
        (r.owner ? '<details class="rcard__owner"><summary>' + t('voices.owner') + '</summary><p>' + esc(r.owner) + '</p></details>' : '') +
        '</article>';
    }).join('');
    $$('.rcard__text', box).forEach(function (el) {
      if (el.scrollHeight > 170) { el.classList.add('is-clamped'); el.nextElementSibling.hidden = false; }
    });
    observeAll($$('.rcard', box));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rf]');
    if (b) {
      revFilter = b.dataset.rf;
      $$('[data-rf]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      $$('.rcard').forEach(function (c) { c.classList.toggle('is-hidden', revFilter !== 'all' && c.dataset.lang !== revFilter); });
      return;
    }
    var m = e.target.closest('.rcard__more');
    if (m) {
      var tx = m.previousElementSibling, open = tx.classList.toggle('is-clamped');
      m.textContent = open ? t('voices.readmore') : t('voices.less');
      return;
    }
    var ph = e.target.closest('.rcard__photos img');
    if (ph) {
      var imgs = $$('img', ph.parentNode);
      openLightbox(imgs.map(function (i) { return { src: i.dataset.full, cap: ph.closest('.rcard').querySelector('.rcard__name').textContent }; }), imgs.indexOf(ph));
    }
  });

  // quote marquee
  (function () {
    var q = $('#quotes'); if (!q) return;
    var picks = REVIEWS.map(function (r) {
      var s = r.text.split('\n')[0].replace(/\s+/g, ' ').replace(/^[⭐\s]+/, '');
      var m = s.match(/^.{12,}?[.!?。！](\s|$)/); if (m) s = m[0].trim();
      return s.length > 90 ? s.slice(0, 88) + '…' : s;
    }).filter(function (s) { return s && s.length > 8; });
    var html = picks.map(function (s) { return '<span>“' + esc(s) + '”</span><i>✦</i>'; }).join('');
    q.innerHTML = html + html;
  })();

  /* ---------------- lightbox ---------------- */
  var lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('figcaption', lb), lbList = [], lbIdx = 0;
  function openLightbox(list, i) { lbList = list; lbIdx = i < 0 ? 0 : i; showLb(); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); }
  function showLb() { var it = lbList[lbIdx]; if (!it) return; lbImg.style.opacity = 0; setTimeout(function () { lbImg.src = it.src; lbCap.textContent = (it.cap || '') + '  ·  ' + (lbIdx + 1) + ' / ' + lbList.length; lbImg.style.opacity = 1; }, 120); }
  function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); }
  function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }
  $('.lightbox__close').addEventListener('click', closeLb);
  $('.lightbox__prev').addEventListener('click', function () { step(-1); });
  $('.lightbox__next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1);
  });
  var tx0 = null;
  lb.addEventListener('touchstart', function (e) { tx0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx0 === null) return; var d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); tx0 = null; });

  /* ---------------- reveal on scroll ---------------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      if (el.hasAttribute('data-reveal-stagger')) $$(':scope > *', el).forEach(function (c, i) { c.style.transitionDelay = (i * 0.09) + 's'; });
      el.classList.add('is-in');
      if (el.matches('.stat, .stats .stat')) countUp($('[data-count]', el));
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) : null;
  function observeAll(list) { list.forEach(function (el, i) { if (io) { if (el.classList.contains('rcard') || el.classList.contains('gitem')) el.style.transitionDelay = (i % 3) * 0.08 + 's'; io.observe(el); } else el.classList.add('is-in'); }); }
  observeAll($$('[data-reveal], [data-reveal-stagger], .split, .gitem, .topics'));

  function countUp(el) {
    if (!el || el.dataset.done) return; el.dataset.done = 1;
    var end = parseFloat(el.dataset.count), dec = +el.dataset.decimals || 0, suf = el.dataset.suffix || '', t0 = null, dur = reduce ? 1 : 1800;
    function f(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = (end * e).toFixed(dec) + suf; if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }

  /* ---------------- hero slideshow ---------------- */
  var slides = $$('.hero__slide'), dots = $('.hero__dots'), cur = 0, timer;
  slides.forEach(function (_, i) { var b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (i + 1)); b.addEventListener('click', function () { go(i); }); dots.appendChild(b); });
  function go(i) {
    slides[cur].classList.remove('is-active'); dots.children[cur].classList.remove('is-active');
    cur = i; void slides[cur].offsetWidth;
    slides[cur].classList.add('is-active'); dots.children[cur].classList.add('is-active');
    clearTimeout(timer); timer = setTimeout(function () { go((cur + 1) % slides.length); }, 6000);
  }

  /* ---------------- scroll-driven effects ---------------- */
  var nav = $('.nav'), bar = $('.progress span'), fab = $('.fab');
  var parallax = $$('[data-parallax]');
  var journey = $('#journey'), jTrack = $('.journey__track');
  var steps = $$('.step'), stepImgs = $$('[data-step-img]'), stepNum = $('.program__num-cur'), curStep = -1;
  var sections = $$('main section[id]'), navLinks = $$('.nav__links a');
  var lastY = 0, ticking = false, jStatic = false;

  function layoutJourney() {
    jStatic = window.innerWidth < 920 || reduce || matchMedia('(hover:none)').matches;
    journey.classList.toggle('is-static', jStatic);
    if (jStatic) { journey.style.height = ''; return; }
    var dist = jTrack.scrollWidth - window.innerWidth;
    journey.style.height = (window.innerHeight + Math.max(dist, 0)) + 'px';
  }

  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    var docH = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (docH > 0 ? y / docH : 0) + ')';
    nav.classList.toggle('is-solid', y > 60);
    nav.classList.toggle('is-hidden', y > lastY && y > vh * 0.9 && !nav.classList.contains('is-open'));
    fab.classList.toggle('is-on', y > vh * 0.6);
    lastY = y;

    if (!reduce) parallax.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      var c = (r.top + r.height / 2 - vh / 2);
      el.style.transform = 'translate3d(0,' + (c * -parseFloat(el.dataset.parallax)).toFixed(1) + 'px,0)';
    });

    if (!jStatic) {
      var jr = journey.getBoundingClientRect();
      var dist = jTrack.scrollWidth - window.innerWidth;
      var p = Math.min(Math.max(-jr.top / (journey.offsetHeight - vh), 0), 1);
      jTrack.style.transform = 'translate3d(' + (-dist * p).toFixed(1) + 'px,0,0)';
    }

    var active = 0;
    steps.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top < vh * 0.55) active = i; });
    if (active !== curStep) {
      curStep = active;
      steps.forEach(function (s, i) { s.classList.toggle('is-active', i === active); });
      stepImgs.forEach(function (im, i) { im.classList.toggle('is-active', i === active); });
      if (stepNum) stepNum.textContent = '0' + (active + 1);
    }

    var curId = '';
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < vh * 0.4) curId = s.id; });
    navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + curId); });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', function () { layoutJourney(); onScroll(); });

  /* ---------------- nav menu ---------------- */
  $('.nav__burger').addEventListener('click', function () { nav.classList.toggle('is-open'); });
  navLinks.forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); }); });
  // Built site (window.MAI_SITE): KO/EN are separate pages, so those buttons navigate; other languages switch in place.
  var SITE = window.MAI_SITE || null;
  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = SITE && SITE.urls && SITE.urls[b.dataset.lang];
      if (url && b.dataset.lang !== SITE.lang) { location.href = url; return; }
      setLang(b.dataset.lang);
    });
  });

  /* ---------------- cursor + magnetic ---------------- */
  if (matchMedia('(hover:hover)').matches && !reduce) {
    var cur$ = $('.cursor'), mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; cur$.classList.add('is-on'); });
    (function loop() { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; cur$.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) { cur$.classList.toggle('is-hover', !!e.target.closest('a,button,.gitem,.rcard__photos img')); });
    $$('.magnetic').forEach(function (m) {
      m.addEventListener('mousemove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.25) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.35) + 'px)';
      });
      m.addEventListener('mouseleave', function () { m.style.transform = ''; });
    });
  }

  /* ---------------- boot ---------------- */
  var saved = null; try { saved = localStorage.getItem('mai-lang'); } catch (e) {}
  var nav0 = (navigator.language || 'ko').slice(0, 2);
  setLang(SITE ? SITE.lang : (saved || (nav0 === 'zh' ? 'zh' : nav0 === 'en' ? 'en' : 'ko')));
  layoutJourney();
  function start() {
    document.body.classList.remove('is-loading');
    go(0);
    setTimeout(function () { $('.hero__title').classList.add('is-in'); }, 500);
    onScroll();
  }
  if (document.readyState === 'complete') setTimeout(start, 900);
  else window.addEventListener('load', function () { setTimeout(start, 700); });
  setTimeout(function () { if (document.body.classList.contains('is-loading')) start(); }, 3500);
})();
