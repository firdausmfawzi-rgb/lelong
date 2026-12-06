/* refinance.lelongbidgroup.com page script, shared by / (BM) and /en/ (EN). No libraries, nothing sent anywhere:
   the calculator runs in the browser, the WhatsApp buttons only open a prefilled chat to Firdaus Jay (Team Mortgage Jay),
   and the document checklist / theme / language live in this browser's localStorage. */
(function () {
  'use strict';
  var D = document, H = D.documentElement, LANG = H.lang === 'en' ? 'en' : 'ms';
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var WA = '60196522361', CODE = 'JAY-WEB-RF';

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
    return null;
  }
  function $(id) { return D.getElementById(id); }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }

  var T = {
    ms: {
      per: '/bulan', months: 'bulan',
      save: 'Jimat ansuran', more: 'Ansuran naik',
      intSave: 'Jimat {x}', intMore: 'Naik {x}',
      beNone: 'Tiada',
      qcSave: 'Anggaran jimat', qcNone: 'Ansuran tak turun', qcYr: 'Lebih kurang {x} setahun', qcTry: 'Cuba kadar lain dalam kalkulator penuh',
      qcAs: 'Bukan tawaran bank. Baki {n} tahun lagi, kadar baharu {r}%.',
      eDone: '{a} daripada 4 dijawab', yes: 'Ya', no: 'Tidak', unsure: 'Tak pasti',
      eOk: 'Nampak sesuai untuk refinance! Hantar jawapan ni kepada Firdaus Jay supaya dia boleh cadangkan bank yang sesuai.',
      eWarn: 'Masih boleh cuba. Ada beberapa perkara untuk Firdaus Jay semak dulu:',
      eNo: 'Belum sesuai buat masa ni. Refinance biasanya untuk rumah yang dah siap dibina dan atas nama anda. Firdaus Jay boleh terangkan pilihan lain.',
      eLock: 'Lock-in: masih boleh refinance, tapi ada penalti. Firdaus Jay boleh kira sama ada masih berbaloi.',
      eLockU: 'Lock-in: tempohnya ada dalam surat tawaran pinjaman anda. Firdaus Jay boleh tolong semak.',
      eRec: 'Rekod bayaran: setiap bank tengok rekod dengan cara berbeza. Firdaus Jay boleh cadangkan bank yang lebih sesuai.',
      eInc: 'Pendapatan: bank perlu bukti pendapatan. Kalau anda bekerja sendiri, penyata bank dan Borang B boleh membantu.',
      msgElig: 'Salam Firdaus Jay, saya buat semakan kelayakan refinance di refinance.lelongbidgroup.com:\n- Rumah siap dibina dan atas nama saya: {a1}\n- Lepas tempoh lock-in: {a2}\n- Bayaran hutang 6 bulan ikut masa: {a3}\n- Ada bukti pendapatan: {a4}\nBoleh bantu semak? Kod: ' + CODE,
      ok: 'Bagus! Ansuran turun dan jumlah faedah pun turun. Langkah seterusnya: tanya Firdaus Jay kos sebenar dan semak sama ada pinjaman lama masih dalam lock-in.',
      longer: 'Ansuran turun, tapi sebab tempoh lebih panjang, jumlah faedah yang anda bayar naik {x}.',
      bad: 'Dengan angka ni, ansuran tak turun. Cuba kadar atau tempoh lain, atau tanya Firdaus Jay.',
      cashOk: 'Ini anggaran kasar sebelum bank nilai rumah. Nilai bank boleh lain daripada harga pasaran, dan berapa anda layak ikut pendapatan anda (DSR).',
      noCash: 'Dengan angka ni tak ada tunai: baki pinjaman dah lebih daripada had yang bank boleh pinjamkan.',
      msgSave: 'Salam Firdaus Jay, saya dah kira refinance di refinance.lelongbidgroup.com:\n- Baki pinjaman: {b}\n- Kadar sekarang: {r1}%, baki {n1} tahun\n- Kadar sasaran: {r2}%, {n2} tahun\n- Anggaran beza ansuran: {d}/bulan\nBoleh bantu semak? Kod: ' + CODE,
      msgCash: 'Salam Firdaus Jay, saya nak semak refinance untuk keluarkan tunai (kiraan di refinance.lelongbidgroup.com):\n- Nilai rumah: {mv}\n- Baki pinjaman: {b}\n- Margin: {m}%\n- Anggaran tunai: {c}\nBoleh bantu semak? Kod: ' + CODE,
      done: '{a} daripada {b} siap',
      msgStory: 'Salam Firdaus Jay, saya dari refinance.lelongbidgroup.com dan nak semak refinance rumah saya.\nSituasi saya: {s}\nKod: ' + CODE,
      disc: '{p}% bawah nilai bank', noDisc: 'Tiada diskaun',
      msgAuc: 'Salam Firdaus Jay, saya beli rumah lelong dan nak semak refinance (kiraan di refinance.lelongbidgroup.com):\n- Harga beli: {b}\n- Anggaran nilai bank: {v}\n- Baki pinjaman: {l}\n- Anggaran tunai: {c}\nBoleh bantu semak? Kod: ' + CODE,
      typed: ['semak kadar, tempoh & kos dahulu', 'kira ansuran baharu dalam 30 saat', 'tahu bila refinance tak berbaloi', 'bincang dengan Firdaus Jay, tiada komitmen']
    },
    en: {
      per: '/month', months: 'months',
      save: 'Monthly saving', more: 'Instalment goes up',
      intSave: 'Save {x}', intMore: 'Up {x}',
      beNone: 'None',
      qcSave: 'Estimated saving', qcNone: 'Instalment doesn\'t go down', qcYr: 'About {x} a year', qcTry: 'Try another rate in the full calculator',
      qcAs: 'Not a bank offer. {n} years left, new rate {r}%.',
      eDone: '{a} of 4 answered', yes: 'Yes', no: 'No', unsure: 'Not sure',
      eOk: 'Looks like a good fit for a refinance! Send your answers to Firdaus Jay so he can suggest the right bank.',
      eWarn: 'You can still try. A few things for Firdaus Jay to check first:',
      eNo: 'Not a fit just yet. A refinance is usually for a home that is fully built and in your name. Firdaus Jay can explain other options.',
      eLock: 'Lock-in: you can still refinance, but there is a penalty. Firdaus Jay can work out whether it is still worth it.',
      eLockU: 'Lock-in: the period is in your loan\'s letter of offer. Firdaus Jay can help check.',
      eRec: 'Payment record: every bank reads it differently. Firdaus Jay can suggest a bank that suits you better.',
      eInc: 'Income: banks need proof of income. If you are self-employed, bank statements and Form B help.',
      msgElig: 'Hi Firdaus Jay, I did the refinance eligibility check on refinance.lelongbidgroup.com:\n- Home fully built and in my name: {a1}\n- Past the lock-in period: {a2}\n- Debt payments on time for 6 months: {a3}\n- Proof of income: {a4}\nCould you help me check? Code: ' + CODE,
      ok: 'Nice! Your instalment and total interest both go down. Next step: ask Firdaus Jay for the real costs and check whether the old loan is still in its lock-in.',
      longer: 'Your instalment goes down, but because the loan is longer, the total interest you pay goes up by {x}.',
      bad: 'With these numbers, the instalment doesn\'t go down. Try another rate or loan length, or ask Firdaus Jay.',
      cashOk: 'A rough estimate before the bank values the home. The bank\'s value can differ from the market price, and how much you qualify for depends on your income (DSR).',
      noCash: 'No cash with these numbers: the loan balance is already above what the bank will lend.',
      msgSave: 'Hi Firdaus Jay, I did a refinance calculation on refinance.lelongbidgroup.com:\n- Loan balance: {b}\n- Current rate: {r1}%, {n1} years left\n- Target rate: {r2}%, {n2} years\n- Estimated difference: {d}/month\nCould you help me check? Code: ' + CODE,
      msgCash: 'Hi Firdaus Jay, I\'d like to check a cash-out refinance (calculated on refinance.lelongbidgroup.com):\n- House value: {mv}\n- Loan balance: {b}\n- Margin: {m}%\n- Estimated cash: {c}\nCould you help me check? Code: ' + CODE,
      done: '{a} of {b} done',
      msgStory: 'Hi Firdaus Jay, I\'m on refinance.lelongbidgroup.com and would like to check refinancing my home.\nMy situation: {s}\nCode: ' + CODE,
      disc: '{p}% below bank value', noDisc: 'No discount',
      msgAuc: 'Hi Firdaus Jay, I bought an auction home and would like to check a refinance (calculated on refinance.lelongbidgroup.com):\n- Price paid: {b}\n- Estimated bank value: {v}\n- Loan balance: {l}\n- Estimated cash: {c}\nCould you help me check? Code: ' + CODE,
      typed: ['check the rate, tenure & costs first', 'work out a new instalment in 30 seconds', 'know when refinancing is not worth it', 'talk to Firdaus Jay, no commitment']
    }
  }[LANG];

  /* ---------------------------------------------------------------- theme + language */
  var themeBtn = $('theme');
  function syncTheme() { if (themeBtn) themeBtn.setAttribute('aria-pressed', H.getAttribute('data-theme') === 'light' ? 'true' : 'false'); }
  syncTheme();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var t = H.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    H.setAttribute('data-theme', t); store('refi.theme', t); syncTheme();
    var m = D.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', t === 'light' ? '#f7f4ec' : '#102d28');
  });
  Array.prototype.forEach.call(D.querySelectorAll('.lang a[data-lang]'), function (a) {
    a.addEventListener('click', function () { store('refi.lang', a.getAttribute('data-lang')); });
  });

  /* ---------------------------------------------------------------- typed status line (proses) */
  var typed = $('typed');
  if (typed && !RM) {
    var lines = T.typed, li = 0, ci = lines[0].length, del = true;
    setTimeout(function tick() {
      var s = lines[li];
      if (del) { ci--; if (ci <= 0) { del = false; li = (li + 1) % lines.length; } }
      else { ci++; if (ci >= lines[li].length) { del = true; typed.textContent = lines[li]; return setTimeout(tick, 2600); } }
      typed.textContent = (del ? s : lines[li]).slice(0, Math.max(0, ci));
      setTimeout(tick, del ? 26 : 48);
    }, 2600);
  }

  /* ---------------------------------------------------------------- tabs (calculator + documents) */
  function tabs(list, onChange) {
    var btns = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
    function pick(b, focus) {
      btns.forEach(function (x) {
        var on = x === b;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        $(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) b.focus();
      if (onChange) onChange(b);
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : null;
        if (j === null) return;
        e.preventDefault(); pick(btns[(j + btns.length) % btns.length], true);
      });
    });
    return pick;
  }

  /* ---------------------------------------------------------------- calculator */
  var fmt = new Intl.NumberFormat('en-MY', { maximumFractionDigits: 0 });
  function rm(x) { return (x < 0 ? '-' : '') + 'RM' + fmt.format(Math.abs(Math.round(x))); }
  function pmt(P, rate, yrs) {
    var n = Math.round(yrs * 12), r = rate / 1200;
    if (n <= 0 || P <= 0) return 0;
    return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
  }

  function tween(el, to, show) {
    if (!el) return;
    if (RM || el._v === undefined) { el._v = to; el.textContent = show(to); return; }
    var from = el._v, t0 = performance.now(), dur = 240;
    cancelAnimationFrame(el._raf);
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = show(from + (to - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(step); else el._v = to;
    })(t0);
  }

  function Panel(pan) {
    var fields = {}, self = this;
    Array.prototype.forEach.call(pan.querySelectorAll('.field'), function (f) {
      var k = f.getAttribute('data-k'), num = f.querySelector('input[type=number]'), rng = f.querySelector('input[type=range]'),
          auto = f.querySelector('.auto');
      var o = fields[k] = { num: num, rng: rng, auto: auto, isAuto: !!auto };
      function clamp(v) { var lo = +num.min, hi = +num.max; return isNaN(v) ? lo : Math.min(hi, Math.max(lo, v)); }
      o.get = function () { var v = parseFloat(num.value); return isNaN(v) ? 0 : v; };
      o.set = function (v) { num.value = v; if (rng) rng.value = v; };
      num.addEventListener('input', function () {
        if (rng) rng.value = num.value;
        if (o.isAuto && auto) { o.isAuto = false; auto.setAttribute('aria-pressed', 'false'); }
        self.calc();
      });
      num.addEventListener('change', function () { o.set(clamp(parseFloat(num.value))); self.calc(); });
      if (rng) rng.addEventListener('input', function () {
        num.value = rng.value;
        if (o.isAuto && auto) { o.isAuto = false; auto.setAttribute('aria-pressed', 'false'); }
        self.calc();
      });
      if (auto) auto.addEventListener('click', function () { o.isAuto = true; auto.setAttribute('aria-pressed', 'true'); self.calc(); });
    });
    this.f = fields; this.mode = pan.getAttribute('data-mode'); this.p = pan.id.slice(-1);
  }
  Panel.prototype.v = function (k) { return this.f[k] ? this.f[k].get() : 0; };
  Panel.prototype.calc = function () {
    var p = this.p, el = function (id) { return $(p + '-' + id); }, verdict = el('verdict'), wa = el('wa');
    if (this.mode === 'save') {
      var B = this.v('bal'), r1 = this.v('r1'), n1 = this.v('n1'), r2 = this.v('r2'), n2 = this.v('n2');
      var oldP = pmt(B, r1, n1), newP = pmt(B, r2, n2), diff = oldP - newP;
      var intOld = oldP * Math.round(n1 * 12) - B, intNew = newP * Math.round(n2 * 12) - B, intSave = intOld - intNew;
      var big = el('big'); big.parentNode.classList.toggle('neg', diff < 0);
      el('label').textContent = diff < 0 ? T.more : T.save;
      tween(big, Math.abs(diff), rm);
      tween(el('old'), oldP, rm); tween(el('new'), newP, rm);
      var mx = Math.max(oldP, newP) || 1;
      el('bar-old').style.width = (oldP / mx * 100).toFixed(1) + '%';
      el('bar-new').style.width = (newP / mx * 100).toFixed(1) + '%';
      el('yr').textContent = diff > 0 ? rm(diff * 12) : T.beNone;
      this.res = { B: B, r1: r1, n1: n1, r2: r2, n2: n2, diff: diff };
      var ii = el('int'); ii.textContent = fill(intSave >= 0 ? T.intSave : T.intMore, { x: rm(Math.abs(intSave)) });
      ii.className = intSave >= 0 ? 'pos' : 'neg';
      peek(el, diff < 0 ? T.more : T.save, rm(Math.abs(diff)) + T.per, diff < 0 ? 'neg' : '');
      if (diff <= 0) { verdict.className = 'verdict bad'; verdict.textContent = T.bad; }
      else if (intSave < 0) { verdict.className = 'verdict warn'; verdict.textContent = fill(T.longer, { x: rm(-intSave) }); }
      else { verdict.className = 'verdict ok'; verdict.textContent = T.ok; }
      wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(fill(T.msgSave, {
        b: rm(B), r1: r1.toFixed(2), n1: n1, r2: r2.toFixed(2), n2: n2, d: rm(diff)
      }));
      if (this.onCalc) this.onCalc(this.res);
    } else {
      var MV = this.v('mv'), m = this.v('m'), Bc = this.v('bal'), rr = this.v('r2'), nn = this.v('n2');
      var loan = MV * m / 100, cash = loan - Bc, np = pmt(loan, rr, nn);
      var bigc = el('big'); bigc.parentNode.classList.toggle('neg', cash < 0);
      tween(bigc, Math.max(0, cash), rm);
      tween(el('loan'), loan, rm); tween(el('pmt'), np, rm); tween(el('eq'), Math.max(0, MV - Bc), rm);
      var tot = Math.max(loan, Bc) || 1;
      el('seg-bal').style.width = (Math.min(Bc, tot) / tot * 100).toFixed(1) + '%';
      el('seg-cash').style.width = (Math.max(0, cash) / tot * 100).toFixed(1) + '%';
      peek(el, null, rm(Math.max(0, cash)), cash > 0 ? 'gold' : 'neg');
      Array.prototype.forEach.call(D.querySelectorAll('.presets button[data-v]'), function (b) { b.classList.toggle('on', +b.getAttribute('data-v') === MV); });
      verdict.className = cash > 0 ? 'verdict ok' : 'verdict bad';
      verdict.textContent = cash > 0 ? T.cashOk : T.noCash;
      wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(fill(T.msgCash, {
        mv: rm(MV), b: rm(Bc), m: m, c: rm(Math.max(0, cash))
      }));
    }
  };

  function peek(el, label, text, cls) {
    var b = el('peek'); if (!b) return;
    b.textContent = text; b.className = cls;
    if (label) el('peek-l').textContent = label;
  }

  var panels = {};
  Array.prototype.forEach.call(D.querySelectorAll('.pan[data-mode]'), function (pan) { var P = new Panel(pan); panels[pan.id] = P; P.calc(); });
  var calcTabs = $('calc-tabs'), pickCalc = calcTabs ? tabs(calcTabs) : null;
  // links like "Keluarkan tunai" in section 05 open the matching calculator tab
  Array.prototype.forEach.call(D.querySelectorAll('a[data-tab]'), function (a) {
    a.addEventListener('click', function () { var b = $(a.getAttribute('data-tab')); if (b && pickCalc) pickCalc(b); });
  });

  /* ---------------------------------------------------------------- auction equity (section 04) */
  /* ---------------------------------------------------------------- hero quick calculator
     Two numbers (loan balance, current rate) feed the "Jimat" panel, so both always show the same result. The hero
     WhatsApp button carries the visitor's numbers only after they have typed their own. */
  (function () {
    var qb = $('qc-bal'), qr = $('qc-r1'), A = panels['pan-a'], hw = $('hero-wa'), out = $('qc-out');
    if (!qb || !qr || !A) return;
    var touched = false;
    function render(s) {
      if (D.activeElement !== qb) qb.value = s.B;
      if (D.activeElement !== qr) qr.value = s.r1;
      var up = s.diff <= 0;
      out.classList.toggle('neg', up);
      $('qc-label').textContent = up ? T.qcNone : T.qcSave;
      tween($('qc-big'), Math.max(0, s.diff), rm);
      $('qc-yr').textContent = up ? T.qcTry : fill(T.qcYr, { x: rm(s.diff * 12) });
      $('qc-as').textContent = fill(T.qcAs, { n: s.n1, r: s.r2.toFixed(2) });
      if (hw && touched) hw.href = $('a-wa').href;
    }
    function wire(el, k) {
      el.addEventListener('input', function () {
        var v = parseFloat(el.value); touched = true;
        if (!isNaN(v)) { A.f[k].set(v); A.calc(); }
      });
      el.addEventListener('change', function () {
        var v = parseFloat(el.value), lo = +el.min, hi = +el.max;
        v = isNaN(v) ? lo : Math.min(hi, Math.max(lo, v));
        el.value = v; A.f[k].set(v); A.calc();
      });
    }
    wire(qb, 'bal'); wire(qr, 'r1');
    A.onCalc = render;
    if (A.res) render(A.res);
  })();

  /* ---------------------------------------------------------------- 30-second eligibility check (section 02)
     Four questions answered in the browser. No promise of approval: the result only says what Firdaus Jay would check. */
  (function () {
    var box = $('elig'); if (!box) return;
    var names = ['eq1', 'eq2', 'eq3', 'eq4'], res = $('elig-r'), v = $('elig-v'), notes = $('elig-n'), wa = $('elig-wa');
    function val(n) { var x = box.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : null; }
    function word(x) { return x === '1' ? T.yes : x === '2' ? T.unsure : T.no; }
    function upd() {
      var a = names.map(val), done = a.filter(function (x) { return x !== null; }).length;
      $('elig-p').textContent = fill(T.eDone, { a: done });
      if (done < 4) { res.hidden = true; return; }
      var list = [];
      if (a[1] === '0') list.push(T.eLock); else if (a[1] === '2') list.push(T.eLockU);
      if (a[2] === '0') list.push(T.eRec);
      if (a[3] === '0') list.push(T.eInc);
      if (a[0] === '0') { v.className = 'verdict bad'; v.textContent = T.eNo; list = []; }
      else if (list.length) { v.className = 'verdict warn'; v.textContent = T.eWarn; }
      else { v.className = 'verdict ok'; v.textContent = T.eOk; }
      notes.innerHTML = '';
      list.forEach(function (t) { var li = D.createElement('li'); li.textContent = t; notes.appendChild(li); });
      notes.hidden = !list.length;
      wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(fill(T.msgElig, { a1: word(a[0]), a2: word(a[1]), a3: word(a[2]), a4: word(a[3]) }));
      res.hidden = false;
    }
    box.addEventListener('change', upd);
  })();

  if ($('au-buy')) (function () {
    var F = {};
    ['buy', 'val', 'bal'].forEach(function (k) {
      var n = $('au-' + k), r = n.closest('.field').querySelector('input[type=range]');
      F[k] = n;
      n.addEventListener('input', function () { r.value = n.value; calc(); });
      n.addEventListener('change', function () {
        var x = Math.min(+n.max, Math.max(+n.min, parseFloat(n.value) || 0)); n.value = x; r.value = x; calc();
      });
      r.addEventListener('input', function () { n.value = r.value; calc(); });
    });
    function v(k) { var x = parseFloat(F[k].value); return isNaN(x) ? 0 : x; }
    function w(id, x) { $(id).style.width = x.toFixed(1) + '%'; }
    function calc() {
      var B = v('buy'), V = v('val'), L = v('bal'), loan = V * 0.8, cash = loan - L, mx = Math.max(B, V) || 1;
      $('au-o-buy').textContent = rm(B); $('au-o-val').textContent = rm(V); $('au-o-loan').textContent = rm(loan);
      w('au-bar-buy', B / mx * 100); w('au-bar-val', V / mx * 100);
      var tot = Math.max(loan, L) || 1;
      w('au-seg-bal', Math.min(L, tot) / tot * 100);
      w('au-seg-cash', Math.max(0, cash) / tot * 100);
      var d = V > 0 ? Math.round((V - B) / V * 100) : 0, db = $('au-disc');
      db.textContent = d > 0 ? fill(T.disc, { p: d }) : T.noDisc; db.className = d > 0 ? 'au-badge' : 'au-badge none';
      tween($('au-eq'), Math.max(0, V - L), rm);
      tween($('au-cash'), Math.max(0, cash), rm); $('au-cash').className = cash > 0 ? 'pos' : 'neg';
      $('au-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(fill(T.msgAuc, { b: rm(B), v: rm(V), l: rm(L), c: rm(Math.max(0, cash)) }));
    }
    calc();
    // carry the numbers into the cash-out calculator
    $('au-go').addEventListener('click', function () {
      var P = panels['pan-b']; if (!P) return;
      P.f.mv.set(Math.min(3e6, Math.max(1e5, v('val')))); P.f.bal.set(Math.min(2e6, v('bal'))); if (P.f.m) P.f.m.set(80);
      P.calc(); if (pickCalc) pickCalc($('tab-b'));
    });
  })();

  // home value presets: fill the field and recalculate
  Array.prototype.forEach.call(D.querySelectorAll('.presets button[data-v]'), function (b) {
    b.addEventListener('click', function () {
      var f = b.closest('.field'), n = f && f.querySelector('input[type=number]');
      if (!n) return;
      n.value = b.getAttribute('data-v'); n.dispatchEvent(new Event('change'));
    });
  });

  /* ---------------------------------------------------------------- documents checklist */
  var docTabs = $('doc-tabs');
  if (docTabs) {
    var saved = {};
    try { saved = JSON.parse(store('refi.docs') || '{}') || {}; } catch (e) { saved = {}; }
    var boxes = D.querySelectorAll('.check input[data-id]');
    Array.prototype.forEach.call(boxes, function (b) {
      b.checked = !!saved[b.getAttribute('data-id')];
      b.addEventListener('change', function () {
        saved[b.getAttribute('data-id')] = b.checked;
        store('refi.docs', JSON.stringify(saved)); count();
      });
    });
    var count = function () {
      var pan = D.querySelector('.docs [role=tabpanel]:not([hidden])'); if (!pan) return;
      var all = pan.querySelectorAll('input[data-id]'), on = pan.querySelectorAll('input[data-id]:checked');
      $('d-count').textContent = fill(T.done, { a: on.length, b: all.length });
      $('d-bar').style.width = (all.length ? on.length / all.length * 100 : 0) + '%';
    };
    tabs(docTabs, count); count();
  }

  /* ---------------------------------------------------------------- the visitor's situation, for Firdaus Jay */
  // Firdaus Jay's first check starts from the visitor's own words (Sarah, 6/12/2026). The text is not stored and not sent
  // anywhere by this page: it is only placed into the WhatsApp message the closing button opens.
  var story = $('story'), storyWa = $('story-wa');
  if (story && storyWa) {
    var storyBase = storyWa.href;
    story.addEventListener('input', function () {
      var s = story.value.replace(/\s+/g, ' ').trim();
      storyWa.href = s ? 'https://wa.me/' + WA + '?text=' + encodeURIComponent(fill(T.msgStory, { s: s })) : storyBase;
    });
  }

  /* ---------------------------------------------------------------- figures that fit their tile */
  // A long figure (RM1,000,000 in a half-width tile on a phone) used to break in the middle of the number. Each figure
  // now stays on one line: when it is wider than its tile, the type is scaled down to fit, never below 11 px.
  (function () {
    var dds = D.querySelectorAll('.stats dd');
    function fit(d) {
      d.style.whiteSpace = 'nowrap'; d.style.fontSize = '';
      var w = d.clientWidth, s = d.scrollWidth;
      if (w > 0 && s > w) d.style.fontSize = Math.max(11, Math.floor(parseFloat(getComputedStyle(d).fontSize) * w / s * 10) / 10) + 'px';
    }
    Array.prototype.forEach.call(dds, function (d) {
      if ('MutationObserver' in window) new MutationObserver(function () { fit(d); }).observe(d, { childList: true, characterData: true, subtree: true });
      if ('ResizeObserver' in window) new ResizeObserver(function () { fit(d); }).observe(d.parentNode);   // also when its tab is shown
      fit(d);
    });
  })();

  /* ---------------------------------------------------------------- testimonial slideshow */
  // The cards sit in a sideways scroll-snap list, so swiping and the keyboard work without this script. It adds the
  // dots, previous / next and the automatic advance. The slides never move on their own under reduced motion, while
  // the pointer or focus is on them, off screen, in a hidden tab, or once the visitor has pressed pause.
  var tmTrack = $('tm-track');
  if (tmTrack && tmTrack.children.length > 1) (function () {
    var cards = tmTrack.children, dots = $('tm-dots'), play = $('tm-play'), ctl = $('tm-ctl');
    var paused = RM, hold = false, seen = !('IntersectionObserver' in window), timer = 0, max = 0, cur = 0, rz = 0, st = 0, aim = -1, at = 0;
    function step() { return cards[1].offsetLeft - cards[0].offsetLeft || 1; }
    function paint() {
      Array.prototype.forEach.call(dots.children, function (d, i) {
        if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    // the slide is counted from the button press, not from where a smooth scroll has got to, so quick presses add up
    function go(i) {
      cur = i < 0 ? max : i > max ? 0 : i;
      paint();
      aim = cur * step();
      clearTimeout(at); at = setTimeout(function () { aim = -1; }, 1500);
      tmTrack.scrollTo({ left: aim, behavior: RM ? 'auto' : 'smooth' });
    }
    function mark() {   // after a swipe or a keyboard scroll has settled
      cur = Math.min(max, Math.max(0, Math.round(tmTrack.scrollLeft / step())));
      paint();
    }
    function run() {
      clearInterval(timer); timer = 0;
      if (!paused && !hold && seen && max > 0 && !D.hidden) timer = setInterval(function () { go(cur + 1); }, 5000);
      play.classList.toggle('off', paused);
      play.setAttribute('aria-label', play.getAttribute(paused ? 'data-play' : 'data-pause'));
    }
    function build() {
      max = Math.max(0, cards.length - Math.max(1, Math.round((tmTrack.clientWidth + 14) / step())));
      dots.textContent = '';
      for (var i = 0; i <= max; i++) {
        var b = D.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', dots.getAttribute('data-label') + ' ' + (i + 1));
        b.addEventListener('click', (function (n) { return function () { go(n); }; })(i));
        dots.appendChild(b);
      }
      ctl.hidden = max === 0;
      mark(); run();
    }
    $('tm-prev').addEventListener('click', function () { go(cur - 1); });
    $('tm-next').addEventListener('click', function () { go(cur + 1); });
    play.addEventListener('click', function () { paused = !paused; run(); });
    tmTrack.addEventListener('scroll', function () {
      if (aim >= 0) { if (Math.abs(tmTrack.scrollLeft - aim) < 2) aim = -1; return; }   // our own move, still on its way
      clearTimeout(st); st = setTimeout(mark, 140);
    }, { passive: true });
    var tm = $('tm');
    [['pointerenter', true], ['pointerleave', false], ['focusin', true], ['focusout', false]].forEach(function (p) {
      tm.addEventListener(p[0], function () { hold = p[1]; run(); });
    });
    D.addEventListener('visibilitychange', run);
    window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(build, 150); });
    if (!seen) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; run(); }, { threshold: .4 }).observe(tm);
    build();
  })();

  /* ---------------------------------------------------------------- reveal, phone dock */
  var rvs = D.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !RM) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(rvs, function (r) { io.observe(r); });
  } else Array.prototype.forEach.call(rvs, function (r) { r.classList.add('in'); });

  // phones: the fit / wait cards start folded (open in the HTML, so desktop and no-script keep them open)
  if (window.matchMedia && !window.matchMedia('(min-width:900px)').matches) {
    Array.prototype.forEach.call(D.querySelectorAll('details.fold'), function (d) { d.open = false; });
  }

  // phone dock: shows once the hero WhatsApp button is off screen, and steps aside while the full calculator is on
  // screen, where its own result bar sits at the bottom instead (Codex staging review, 6/12/2026: one bar at a time)
  var dock = $('dock'), heroCta = $('hero-wa') || D.querySelector('.hero'), calcEl = D.querySelector('.calc');
  if (dock && heroCta && 'IntersectionObserver' in window) {
    var ctaOff = false, inCalc = false;
    var dockUpd = function () { dock.classList.toggle('show', ctaOff && !inCalc); };
    new IntersectionObserver(function (es) { ctaOff = !es[0].isIntersecting; dockUpd(); }).observe(heroCta);
    if (calcEl) new IntersectionObserver(function (es) { inCalc = es[0].isIntersecting; dockUpd(); }).observe(calcEl);
  } else if (dock) dock.classList.add('show');
})();
