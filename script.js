/* =====================================================
   إعدادات المتجر — غيّري القيم دي
   ===================================================== */
const WHATSAPP_NUMBER = '201000000000'; // رقم الواتساب بالصيغة الدولية من غير + (مثلاً 01012345678 يتكتب 201012345678)
const DEFAULT_LANG = 'ar';              // لغة الموقع أول ما يفتح: 'ar' أو 'en'
const FREE_SHIP = 1500;                 // الشحن مجاني لو الطلب أكتر من المبلغ ده
const SHIP_FEE = 60;                    // سعر الشحن
const UNDERCAP = 120;                   // سعر الطاقية في الطقم
const PINS = 90;                        // سعر الدبابيس في الطقم
const BUNDLE_OFF = 0.15;                // خصم الطقم (0.15 = 15%)

/* =====================================================
   الصور — حطي روابط صورك هنا (أو مسار زي 'images/1.jpg')
   ===================================================== */
const IMGS = [
  'photo-1583391733956-3750e0ff4e8b', 'photo-1609357605129-26f69add5d6e', 'photo-1590735213920-68192a487bc2',
  'photo-1618244972963-dbee1a7edc95', 'photo-1594736797933-d0501ba2fe65', 'photo-1515886657613-9f3515b0c78f',
].map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`);

/* الألوان */
const C = {
  sand: { n: { en: 'Sand', ar: 'رملي' }, hex: '#D9C7B0' },
  mocha: { n: { en: 'Mocha', ar: 'موكا' }, hex: '#6B4F3F' },
  black: { n: { en: 'Black', ar: 'أسود' }, hex: '#1E1B18' },
  stone: { n: { en: 'Stone', ar: 'رمادي حجري' }, hex: '#A8A196' },
  cream: { n: { en: 'Cream', ar: 'كريمي' }, hex: '#EFE6D6' },
  olive: { n: { en: 'Olive', ar: 'زيتوني' }, hex: '#7A7F5A' },
  dusty: { n: { en: 'Dusty Rose', ar: 'وردي هادئ' }, hex: '#C9A09A' },
  terra: { n: { en: 'Terracotta', ar: 'تيراكوتا' }, hex: '#C87D55' },
};

/* =====================================================
   المنتجات
   الترتيب: [الكود, القماش, السعر, الاسم EN, الاسم AR, الوصف EN, الوصف AR, الألوان, رقم أول صورة, الكمية المتاحة, الأكثر مبيعاً]
   ===================================================== */
const PRODUCTS = [
  ['m1', 'modal', 480, 'Modal Silk Signature', 'مودال سيلك سيجنتشر', 'Silky modal with a fluid, weightless fall.', 'مودال حريري بانسدال خفيف وسلس.', ['sand', 'mocha', 'black', 'stone'], 0, 12, true],
  ['m2', 'modal', 390, 'Everyday Modal', 'مودال اليومي', 'Soft, breathable and easy to style all day.', 'ناعم ومريح وسهل التنسيق طوال اليوم.', ['cream', 'olive', 'dusty'], 1, 20],
  ['m3', 'modal', 430, 'Ribbed Modal Wrap', 'مودال مضلّع', 'Subtle ribbed texture with gentle stretch.', 'ملمس مضلّع ناعم مع مرونة لطيفة.', ['terra', 'mocha'], 2, 4],
  ['c1', 'chiffon', 420, 'Cloud Chiffon', 'شيفون كلاود', 'Airy chiffon that floats beautifully.', 'شيفون هوائي ينساب بجمال.', ['cream', 'dusty', 'sand', 'olive'], 3, 15, true],
  ['c2', 'chiffon', 520, 'Satin-Edge Chiffon', 'شيفون بحواف ساتان', 'Luxe chiffon finished with satin edges.', 'شيفون فاخر بحواف من الساتان.', ['terra', 'black'], 4, 8],
  ['c3', 'chiffon', 460, 'Pleated Chiffon', 'شيفون مكسّر', 'Crinkled texture that holds volume.', 'ملمس مكسّر يحافظ على الحجم.', ['stone', 'sand', 'mocha'], 5, 3],
  ['r1', 'crepe', 450, 'Crepe Luxe', 'كريب لوكس', 'Opaque, structured crepe with a refined matte finish.', 'كريب غير شفاف بتفصيل أنيق ولمسة مطفية.', ['black', 'mocha', 'olive'], 1, 18, true],
  ['r2', 'crepe', 410, 'Classic Heavy Crepe', 'كريب كلاسيك ثقيل', 'Weighty drape that stays perfectly in place.', 'انسدال ثقيل يثبت في مكانه.', ['stone', 'cream'], 2, 10],
  ['j1', 'jersey', 340, 'Jersey Essential', 'جيرسي إيسنشال', 'Stretchy, no-fuss jersey for quick wraps.', 'جيرسي مطاط مريح للّف السريع.', ['black', 'sand', 'dusty', 'stone'], 3, 30],
  ['j2', 'jersey', 360, 'Premium Cotton Jersey', 'جيرسي قطن بريميوم', 'Dense cotton jersey, cool and opaque.', 'جيرسي قطن كثيف، بارد وغير شفاف.', ['cream', 'terra', 'olive'], 4, 6],
].map((r, i) => ({
  id: r[0], fabric: r[1], price: r[2], name: { en: r[3], ar: r[4] }, desc: { en: r[5], ar: r[6] },
  colors: r[7].map((k) => C[k]), imgs: [0, 1, 2, 3].map((k) => IMGS[(r[8] + k) % IMGS.length]),
  stock: r[9], best: !!r[10], order: i,
}));

/* الأقمشة: op = عدم الشفافية، br = التهوية (من 5) */
const FABRICS = {
  modal: { name: { en: 'Modal', ar: 'مودال' }, op: 4, br: 5, drape: { en: 'Soft & fluid', ar: 'ناعم وانسيابي' }, cap: { en: 'Cotton jersey undercap', ar: 'طاقية قطن جيرسي' }, bg: '#D9C7B0' },
  chiffon: { name: { en: 'Chiffon', ar: 'شيفون' }, op: 2, br: 4, drape: { en: 'Light & airy', ar: 'خفيف وهوائي' }, cap: { en: 'Non-slip bonnet undercap', ar: 'طاقية بونيه مانعة للانزلاق' }, bg: '#E7D3CC' },
  crepe: { name: { en: 'Crepe', ar: 'كريب' }, op: 5, br: 3, drape: { en: 'Medium-heavy, structured', ar: 'متوسط الثقل ومنظّم' }, cap: { en: 'Light tube undercap', ar: 'طاقية أنبوبية خفيفة' }, bg: '#B9A58F' },
  jersey: { name: { en: 'Jersey', ar: 'جيرسي' }, op: 5, br: 4, drape: { en: 'Stretchy & relaxed', ar: 'مرن ومريح' }, cap: { en: 'Matching jersey undercap', ar: 'طاقية جيرسي متناسقة' }, bg: '#A8A196' },
};

/* تقييمات تجريبية — استبدليها بتقييمات حقيقية من عميلاتك قبل الإطلاق */
const REVIEWS = [
  { name: { en: 'Mariam A.', ar: 'مريم أ.' }, text: { en: 'The modal drapes like a dream and never slips. Worth every pound.', ar: 'المودال ينسدل بشكل رائع ولا يتحرك. يستحق كل جنيه.' }, rating: 5, img: IMGS[0], fabric: 'modal', color: C.sand.n },
  { name: { en: 'Salma K.', ar: 'سلمى ك.' }, text: { en: 'Light chiffon, beautiful colour, arrived beautifully packed.', ar: 'شيفون خفيف ولون جميل ووصل بتغليف أنيق.' }, rating: 5, img: IMGS[3], fabric: 'chiffon', color: C.dusty.n },
  { name: { en: 'Heba R.', ar: 'هبة ر.' }, text: { en: 'The crepe is perfectly opaque. My new work-day favourite.', ar: 'الكريب غير شفاف تماماً. أصبح المفضل في أيام العمل.' }, rating: 4, img: IMGS[1], fabric: 'crepe', color: C.black.n },
  { name: { en: 'Nour M.', ar: 'نور م.' }, text: { en: 'Jersey is so comfortable. The bundle set saved me money too.', ar: 'الجيرسي مريح جداً، والطقم وفّر عليّ كمان.' }, rating: 5, img: IMGS[4], fabric: 'jersey', color: C.olive.n },
];

/* =====================================================
   النصوص [English, عربي]
   ===================================================== */
const T = {
  nav_shop: ['Shop', 'المتجر'], nav_fabrics: ['Fabric Guide', 'دليل الأقمشة'], nav_bundle: ['Sets', 'الأطقم'], nav_reviews: ['Reviews', 'التقييمات'],
  search: ['Search…', 'ابحثي…'], cur: ['EGP', 'ج.م'],
  hero_tag: ['Modest luxury', 'احتشام فاخر'], hero_title: ['Effortless Grace in Every Drape', 'أناقة انسيابية في كل تفصيلة'],
  hero_sub: ['Luxury modest fashion in breathable, softly draped fabrics, made for every day.', 'أزياء محتشمة فاخرة بأقمشة مريحة وانسدال ناعم، صُنعت لتناسب كل يوم.'],
  explore: ['Explore Collection', 'استكشفي المجموعة'], guide: ['Fabric Guide', 'دليل الأقمشة'],
  fab_title: ['Find your fabric', 'اختاري قماشك'], opacity: ['Opacity', 'عدم الشفافية'], drape: ['Drape weight', 'وزن الانسدال'],
  breath: ['Breathability', 'التهوية'], cap: ['Undercap', 'الطاقية المناسبة'], shop_fab: ['Shop this fabric', 'تسوقي هذا القماش'],
  shop_title: ['The Collection', 'المجموعة'], all: ['All', 'الكل'], color: ['Color', 'اللون'],
  sort: ['Sort', 'الترتيب'], s_new: ['Newest', 'الأحدث'], s_best: ['Best sellers', 'الأكثر مبيعاً'],
  s_low: ['Price: low to high', 'السعر: الأقل أولاً'], s_high: ['Price: high to low', 'السعر: الأعلى أولاً'],
  max_price: ['Max price', 'أقصى سعر'], none: ['No products match your filters.', 'لا توجد منتجات مطابقة.'],
  best: ['Best Seller', 'الأكثر مبيعاً'], low: ['Low Stock', 'كمية محدودة'], add: ['Add to Cart', 'أضيفي للسلة'],
  sold_out: ['Sold out', 'نفدت الكمية'], only_left: ['Only {n} left', 'متبقي {n} فقط'],
  quick: ['Quick view', 'نظرة سريعة'], dims: ['Dimensions', 'المقاس'], care: ['Care', 'العناية'],
  care_txt: ['Cool hand wash or gentle cycle, low iron, no bleach.', 'غسيل يدوي بارد أو دورة لطيفة، كي على حرارة منخفضة، بدون مبيض.'],
  qty: ['Quantity', 'الكمية'],
  b_title: ['Complete The Look', 'أكملي إطلالتك'], b_sub: ['Hijab + matching undercap + magnetic pins. Save 15%.', 'حجاب + طاقية متناسقة + دبابيس مغناطيسية. وفّري ١٥٪'],
  b_hijab: ['Choose your hijab', 'اختاري حجابك'], b_cap: ['Matching undercap', 'طاقية متناسقة'], b_pins: ['Magnetic pins (set of 3)', 'دبابيس مغناطيسية (٣ قطع)'],
  b_save: ['You save', 'توفّرين'], b_total: ['Set price', 'سعر الطقم'], b_add: ['Add Set to Cart', 'أضيفي الطقم للسلة'], b_name: ['Complete Look', 'الإطلالة الكاملة'],
  rev_title: ['Real Drapes, Real Women', 'إطلالات حقيقية من عميلاتنا'],
  cart: ['Your Cart', 'سلتك'], empty: ['Your cart is empty.', 'سلتك فارغة.'], subtotal: ['Subtotal', 'المجموع الفرعي'],
  shipping: ['Shipping', 'الشحن'], free: ['Free', 'مجاني'], total: ['Total', 'الإجمالي'],
  ship_more: ['Add {n} more for free shipping', 'أضيفي {n} للحصول على شحن مجاني'], ship_ok: ["You've unlocked free shipping!", 'حصلتِ على شحن مجاني!'],
  checkout: ['Checkout', 'إتمام الطلب'], remove: ['Remove', 'حذف'],
  f_name: ['Full name', 'الاسم بالكامل'], f_phone: ['Phone', 'رقم الهاتف'], f_city: ['City / Governorate', 'المدينة / المحافظة'],
  f_addr: ['Address', 'العنوان'], f_pay: ['Payment method', 'طريقة الدفع'], f_notes: ['Notes (optional)', 'ملاحظات (اختياري)'],
  cod: ['Cash on delivery', 'الدفع عند الاستلام'], wallet: ['Mobile wallet / InstaPay', 'محفظة إلكترونية / إنستاباي'],
  place: ['Send order on WhatsApp', 'إرسال الطلب على واتساب'],
  wa_note: ['Your order will open in WhatsApp. Press Send there to confirm it.', 'هيتفتح طلبك على واتساب، اضغطي «إرسال» هناك لتأكيده.'],
  required: ['This field is required', 'هذا الحقل مطلوب'], bad_phone: ['Enter a valid phone number', 'أدخلي رقم هاتف صحيحاً'],
  confirmed: ['Almost done!', 'خطوة أخيرة!'], thanks: ["Send the WhatsApp message to confirm your order. We'll reply shortly.", 'ابعتي رسالة الواتساب لتأكيد طلبك، وهنرد عليكِ في أقرب وقت.'],
  wa_again: ['Open WhatsApp again', 'افتحي واتساب مرة أخرى'],
  order_ref: ['Order reference', 'رقم الطلب'], close: ['Close', 'إغلاق'], continue: ['Continue shopping', 'تابعي التسوق'],
  news: ['Join the NOURA letter', 'انضمي لنشرة نورة'], email: ['Your email', 'بريدك الإلكتروني'], subscribe: ['Subscribe', 'اشتركي'],
  subscribed: ['Thank you for subscribing!', 'شكراً لاشتراكك!'], bad_email: ['Enter a valid email', 'أدخلي بريداً صحيحاً'],
  rights: ['© 2026 NOURA. All rights reserved.', '© 2026 نورة. جميع الحقوق محفوظة.'],
};

/* =====================================================
   الأيقونات
   ===================================================== */
const ICONS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
};
const ic = (name, size = 20, fill = 'none') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

/* =====================================================
   الحالة والأدوات المساعدة
   ===================================================== */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const find = (id) => PRODUCTS.find((p) => p.id === id);

const S = {
  lang: load('noura-lang', DEFAULT_LANG),
  cart: load('noura-cart', []).filter((x) => x && x.pid && find(x.pid)),
  fabric: 'all', color: 'all', query: '', sort: 'new', max: 600,
  fabTab: 'modal', bundle: { pid: PRODUCTS[0].id, ci: 0 },
  quick: null, qci: 0, qii: 0, qq: 1,
  form: null, errs: {}, done: null,
};
const cardCi = {}; // اللون المختار في كل كارت

const t = (k) => (T[k] ? T[k][S.lang === 'ar' ? 1 : 0] : k);
const pick = (o) => o[S.lang];
const money = (n) => `${Math.round(n).toLocaleString(S.lang === 'ar' ? 'ar-EG' : 'en-US')} ${t('cur')}`;
const used = (pid) => S.cart.reduce((a, x) => (x.pid === pid ? a + x.qty : a), 0);
const left = (pid) => Math.max(0, (find(pid)?.stock || 0) - used(pid));
const subtotal = () => S.cart.reduce((a, x) => a + x.qty * x.price, 0);
const shippingFor = (sub) => (sub === 0 || sub >= FREE_SHIP ? 0 : SHIP_FEE);
function save() {
  try { localStorage.setItem('noura-cart', JSON.stringify(S.cart)); localStorage.setItem('noura-lang', JSON.stringify(S.lang)); } catch { /* ignore */ }
}

const img = (src, alt, hex, cls = '') =>
  `<div class="ph ${cls}" style="--hex:${hex}"><img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()"></div>`;
const meter = (v) => `<div class="meter">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= v ? 'on' : ''}"></span>`).join('')}</div>`;
const swatch = (c, on, attr, size = '') =>
  `<button class="sw ${on ? 'on' : ''}" style="background:${c.hex};${size}" title="${esc(pick(c.n))}" aria-label="${esc(pick(c.n))}" ${attr}></button>`;

/* =====================================================
   العرض
   ===================================================== */
function applyLang() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-tp]').forEach((el) => { el.placeholder = t(el.dataset.tp); });
  save();
  renderAll();
}

function renderAll() {
  $('#heroImg').innerHTML = img(IMGS[0], 'NOURA hijab', '#D9C7B0', 'fill');
  renderFabrics(); renderCatalog(); renderBundle(); renderReviews(); renderCart();
}

function renderFabrics() {
  $('#fabTabs').innerHTML = Object.keys(FABRICS)
    .map((k) => `<button class="chip ${k === S.fabTab ? 'on' : ''}" data-tab="${k}">${pick(FABRICS[k].name)}</button>`).join('');
  const f = FABRICS[S.fabTab];
  $('#fabPanel').innerHTML = `
    <div class="fab-card">
      <div class="fab-art" style="background-color:${f.bg}"></div>
      <div class="fab-info">
        <h3>${pick(f.name)}</h3>
        <div><p class="label">${t('opacity')}</p>${meter(f.op)}</div>
        <div><p class="label">${t('breath')}</p>${meter(f.br)}</div>
        <p><span class="label">${t('drape')}: </span>${pick(f.drape)}</p>
        <p><span class="label">${t('cap')}: </span>${pick(f.cap)}</p>
        <div><button class="btn btn-dark" data-shopfab>${t('shop_fab')}</button></div>
      </div>
    </div>`;
}

const ALL_COLORS = [...new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.n.en, c])).values()];

function card(p) {
  const ci = cardCi[p.id] || 0, c = p.colors[ci], out = left(p.id) === 0;
  return `
    <article class="card">
      <div class="card-img">
        ${img(p.imgs[ci % p.imgs.length], pick(p.name), c.hex)}
        ${img(p.imgs[(ci + 1) % p.imgs.length], '', c.hex, 'alt')}
        <div class="badges">
          ${p.best ? `<span class="badge dark">${t('best')}</span>` : ''}
          ${p.stock <= 5 && !out ? `<span class="badge terra">${t('low')}</span>` : ''}
        </div>
        <button class="quick-btn" data-quick="${p.id}">${ic('eye', 14)} ${t('quick')}</button>
      </div>
      <div class="card-head"><h3>${esc(pick(p.name))}</h3><p>${money(p.price)}</p></div>
      <div class="swatches">${p.colors.map((x, i) => swatch(x, i === ci, `data-card="${p.id}" data-ci="${i}"`)).join('')}</div>
      <button class="btn btn-dark full" data-add="${p.id}" ${out ? 'disabled' : ''}>${out ? t('sold_out') : t('add')}</button>
    </article>`;
}

function renderCatalog() {
  $('#fabChips').innerHTML = `<button class="chip ${S.fabric === 'all' ? 'on' : ''}" data-fab="all">${t('all')}</button>` +
    Object.keys(FABRICS).map((k) => `<button class="chip ${S.fabric === k ? 'on' : ''}" data-fab="${k}">${pick(FABRICS[k].name)}</button>`).join('');
  $('#colorChips').innerHTML = `<button class="mini-chip ${S.color === 'all' ? 'on' : ''}" data-color="all">${t('all')}</button>` +
    ALL_COLORS.map((c) => swatch(c, S.color === c.n.en, `data-color="${c.n.en}"`)).join('');
  $('#maxVal').textContent = S.max;
  const cq = $('#clearQuery');
  cq.hidden = !S.query; cq.textContent = `“${S.query}” ✕`;

  const q = S.query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (S.fabric === 'all' || p.fabric === S.fabric) &&
    (S.color === 'all' || p.colors.some((c) => c.n.en === S.color)) &&
    p.price <= S.max &&
    `${p.name.en} ${p.name.ar}`.toLowerCase().includes(q));
  const by = {
    new: (a, b) => a.order - b.order,
    best: (a, b) => b.best - a.best || a.order - b.order,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  };
  list.sort(by[S.sort]);
  $('#grid').innerHTML = list.length ? list.map(card).join('') : `<p class="empty">${t('none')}</p>`;
}

function bundleInfo() {
  const p = find(S.bundle.pid), ci = Math.min(S.bundle.ci, p.colors.length - 1), c = p.colors[ci];
  const sum = p.price + UNDERCAP + PINS, total = Math.round(sum * (1 - BUNDLE_OFF));
  return { p, c, sum, total, image: p.imgs[ci % p.imgs.length] };
}

function renderBundle() {
  const { p, c, sum, total, image } = bundleInfo(), out = left(p.id) === 0;
  $('#bundleBox').innerHTML = `
    <div class="bundle-img">${img(image, pick(p.name), c.hex, 'fill')}</div>
    <div class="stack">
      <h2>${t('b_title')}</h2>
      <p class="muted">${t('b_sub')}</p>
      <label class="field"><span>${t('b_hijab')}</span>
        <select class="input" id="bundleSel">
          ${PRODUCTS.map((x) => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(pick(x.name))} — ${money(x.price)}</option>`).join('')}
        </select>
      </label>
      <div class="inline">${p.colors.map((x, i) => swatch(x, x === c, `data-bci="${i}"`, 'width:28px;height:28px')).join('')}</div>
      <ul class="sum">
        <li><span>${pick(p.name)}</span><span>${money(p.price)}</span></li>
        <li><span>${t('b_cap')} (${pick(c.n)})</span><span>${money(UNDERCAP)}</span></li>
        <li><span>${t('b_pins')}</span><span>${money(PINS)}</span></li>
        <li class="save"><span>${t('b_save')}</span><span>${money(sum - total)}</span></li>
        <li class="tot"><span>${t('b_total')}</span><span>${money(total)}</span></li>
      </ul>
      <button class="btn btn-dark full" id="bundleAdd" ${out ? 'disabled' : ''}>${out ? t('sold_out') : t('b_add')}</button>