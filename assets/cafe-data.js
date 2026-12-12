/* كافيه سمارت — menu data + local store (no server needed) */
(function () {
  'use strict';

  var MENU = [
    { id: 'esp',  cat: 'coffee', em: '☕', name: 'إسبريسو',            desc: 'شوت مزدوج من بن سمارت',           price: 45 },
    { id: 'trk',  cat: 'coffee', em: '☕', name: 'قهوة تركي',           desc: 'على الرملة، سادة أو سكر',          price: 40 },
    { id: 'cap',  cat: 'coffee', em: '☕', name: 'كابتشينو',            desc: 'إسبريسو مع رغوة حليب',             price: 65 },
    { id: 'lat',  cat: 'coffee', em: '☕', name: 'لاتيه',               desc: 'حليب مبخّر ولاتيه آرت',            price: 70 },
    { id: 'amr',  cat: 'coffee', em: '☕', name: 'أمريكانو',            desc: 'إسبريسو مع مياه ساخنة',            price: 55 },
    { id: 'mok',  cat: 'coffee', em: '🍫', name: 'موكا',                desc: 'قهوة وشوكولاتة وحليب',             price: 75 },
    { id: 'spn',  cat: 'coffee', em: '☕', name: 'سبانيش لاتيه',        desc: 'حليب مكثف محلى وإسبريسو',          price: 80 },

    { id: 'ice',  cat: 'cold',   em: '🧊', name: 'آيس لاتيه',           desc: 'قهوة باردة مع حليب',               price: 75 },
    { id: 'fra',  cat: 'cold',   em: '🥤', name: 'فرابتشينو',           desc: 'قهوة مخفوقة بالثلج والكريمة',      price: 90 },
    { id: 'moj',  cat: 'cold',   em: '🍹', name: 'موهيتو',              desc: 'ليمون ونعناع وصودا',               price: 60 },
    { id: 'ict',  cat: 'cold',   em: '🍑', name: 'آيس تي خوخ',          desc: 'شاي مثلج بطعم الخوخ',              price: 55 },
    { id: 'smo',  cat: 'cold',   em: '🥭', name: 'سموذي مانجو',         desc: 'مانجو طبيعي وحليب',                price: 85 },

    { id: 'tea',  cat: 'drinks', em: '🍵', name: 'شاي',                 desc: 'شاي مصري',                         price: 25 },
    { id: 'tean', cat: 'drinks', em: '🌿', name: 'شاي بالنعناع',        desc: 'شاي مع نعناع طازج',                price: 30 },
    { id: 'sah',  cat: 'drinks', em: '🥛', name: 'سحلب',                desc: 'بالقرفة والمكسرات',                price: 50 },
    { id: 'org',  cat: 'drinks', em: '🍊', name: 'عصير برتقال',         desc: 'برتقال طازج معصور',                price: 45 },
    { id: 'lem',  cat: 'drinks', em: '🍋', name: 'ليمون بالنعناع',      desc: 'طازج ومثلج',                       price: 40 },

    { id: 'clb',  cat: 'food',   em: '🥪', name: 'كلوب ساندويتش',       desc: 'فراخ وجبنة وخس مع بطاطس',          price: 110 },
    { id: 'shw',  cat: 'food',   em: '🌯', name: 'تشيكن شاورما',        desc: 'عيش صاج وصوص ثومية',               price: 95 },
    { id: 'piz',  cat: 'food',   em: '🍕', name: 'بيتزا مارجريتا',      desc: 'حجم وسط — جبنة موتزاريلا',         price: 130 },
    { id: 'brg',  cat: 'food',   em: '🍔', name: 'برجر لحم',            desc: 'قطعة لحم ١٥٠ جم مع بطاطس',         price: 140 },
    { id: 'crs',  cat: 'food',   em: '🥐', name: 'كرواسون جبنة',        desc: 'مخبوز طازج كل يوم',                price: 45 },

    { id: 'chz',  cat: 'sweet',  em: '🍰', name: 'تشيز كيك',            desc: 'قطعة — صوص فراولة',                price: 85 },
    { id: 'brw',  cat: 'sweet',  em: '🍫', name: 'براوني',              desc: 'ساخن مع آيس كريم',                 price: 75 },
    { id: 'kna',  cat: 'sweet',  em: '🍮', name: 'كنافة بالقشطة',       desc: 'قطعة — ساخنة',                     price: 70 }
  ];

  var CATS = [
    { id: 'all',    name: 'الكل' },
    { id: 'coffee', name: 'قهوة ساخنة' },
    { id: 'cold',   name: 'مشروبات باردة' },
    { id: 'drinks', name: 'مشروبات تانية' },
    { id: 'food',   name: 'ساندويتشات وأكل' },
    { id: 'sweet',  name: 'حلويات' }
  ];

  var KEY = 'ph_cafe_orders_v1';
  var SERVICE_RATE = 0.12;
  var VAT_RATE = 0.14;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function write(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
    // notify same-tab listeners (storage event only fires in other tabs)
    window.dispatchEvent(new CustomEvent('ph-cafe-change'));
  }
  function orders() { return read(); }
  function byId(id) { return read().filter(function (o) { return o.id === id; })[0] || null; }

  function nextNo() {
    var list = read();
    var max = 1040;
    list.forEach(function (o) { if (o.no > max) max = o.no; });
    return max + 1;
  }

  function money(n) {
    return (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ج.م';
  }

  function calc(items, discount) {
    var subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    var service = subtotal * SERVICE_RATE;
    var vat = (subtotal + service) * VAT_RATE;
    var total = subtotal + service + vat - (discount || 0);
    return { subtotal: subtotal, service: service, vat: vat, discount: discount || 0, total: Math.max(total, 0) };
  }

  function create(order) {
    var list = read();
    order.id = 'o' + Date.now() + Math.floor(Math.random() * 900);
    order.no = nextNo();
    order.status = 'new';
    order.createdAt = Date.now();
    var t = calc(order.items, order.discount);
    order.subtotal = t.subtotal; order.service = t.service; order.vat = t.vat;
    order.total = t.total;
    list.push(order);
    write(list);
    return order;
  }

  function patch(id, changes) {
    var list = read();
    var found = null;
    list = list.map(function (o) {
      if (o.id === id) { found = Object.assign({}, o, changes); return found; }
      return o;
    });
    write(list);
    return found;
  }

  function openOrders() {
    return read().filter(function (o) { return o.status !== 'paid' && o.status !== 'canceled'; })
      .sort(function (a, b) { return a.createdAt - b.createdAt; });
  }

  function menuItem(id) { return MENU.filter(function (m) { return m.id === id; })[0]; }


  /* first-visit demo data so the screens aren't empty */
  function seedIfEmpty() {
    if (read().length) return;
    var now = Date.now();
    function mk(no, table, status, minsAgo, items, extra) {
      var o = {
        id: 'seed' + no, no: no, table: table, source: table ? 'qr' : 'pos',
        items: items.map(function (it) {
          var m = menuItem(it[0]);
          return { id: m.id, name: m.name, price: m.price, qty: it[1] };
        }),
        status: status, createdAt: now - minsAgo * 60000
      };
      var t = calc(o.items);
      o.subtotal = t.subtotal; o.service = t.service; o.vat = t.vat; o.total = t.total;
      return Object.assign(o, extra || {});
    }
    var list = [
      mk(1040, '', 'paid', 34, [['lat', 1], ['brw', 1]], { paidBy: 'card', paidAt: now - 3000000 }),
      mk(1041, '3', 'preparing', 6, [['cap', 2], ['chz', 1]], { note: 'كابتشينو واحد من غير سكر' }),
      mk(1042, '5', 'new', 1, [['clb', 1], ['org', 1]]),
      mk(1043, '', 'ready', 9, [['esp', 2], ['crs', 1]])
    ];
    write(list);
  }

  function watch(fn) {
    window.addEventListener('storage', fn);
    window.addEventListener('ph-cafe-change', fn);
    setInterval(fn, 4000);
  }

  function statusLabel(s) {
    return ({ new: 'طلب جديد', preparing: 'جاري التحضير', ready: 'جاهز', served: 'اتسلّم', paid: 'مدفوع', canceled: 'ملغي' })[s] || s;
  }

  window.CAFE = {
    MENU: MENU, CATS: CATS, money: money, calc: calc, orders: orders, byId: byId,
    create: create, patch: patch, openOrders: openOrders, menuItem: menuItem, watch: watch,
    statusLabel: statusLabel, seedIfEmpty: seedIfEmpty, SERVICE_RATE: SERVICE_RATE, VAT_RATE: VAT_RATE
  };
})();
