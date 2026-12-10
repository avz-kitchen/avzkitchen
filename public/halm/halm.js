/* Halm Lupin Roastery — page behaviour (no dependencies) */
(() => {
  'use strict';

  /* ---------- 1. Products ----------
     For a live Shopify store, add each grind's variant ID in `variants`.
     With IDs set, "Add to cart" posts to Shopify's /cart/add.js.
     Without them, the buttons only update the counter (demo mode). */
  const PRODUCTS = [
    { id: 'dark-field', no: 'No. 01', name: 'Dark Field', short: 'DARK FIELD', weight: '250 G · WHOLE ROAST', ink: '#ff4d5e', bg: '#a3122a', price: '€ [PRICE]',
      desc: 'Our signature dark roast. Cocoa, toasted hazelnut and a long, soft finish. Made for black or with oat milk.',
      grinds: ['Whole', 'Filter'], variants: { Whole: null, Filter: null }, pick: 0 },
    { id: 'morning-mist', no: 'No. 02', name: 'Morning Mist', short: 'MORNING MIST', weight: '250 G · MEDIUM ROAST', ink: '#e3c98f', bg: '#6b5a3e', price: '€ [PRICE]',
      desc: 'A lighter medium roast with notes of malt and roasted almond. Gentle enough for a second and third cup.',
      grinds: ['Whole', 'Filter', 'Espresso'], variants: { Whole: null, Filter: null, Espresso: null }, pick: 1 },
    { id: 'night-shift', no: 'No. 03', name: 'Night Shift', short: 'NIGHT SHIFT', weight: '500 G · ESPRESSO ROAST', ink: '#e8a58a', bg: '#2a1c15', price: '€ [PRICE]',
      desc: 'Roasted long and slow for moka pots and espresso machines. Thick crema-like body, bittersweet chocolate.',
      grinds: ['Filter', 'Espresso'], variants: { Filter: null, Espresso: null }, pick: 1 }
  ];

  const BREW = [
    { key: 'fp', name: 'French press', ratio: '15 g · 250 ml · 4 min', steps: [
      { t: 'Warm up', c: '15 g lupin · coarse', d: 'Rinse the press with hot water to warm the glass, then add 15 g of Dark Field. The grind should look like coarse sea salt.', gr: 1 },
      { t: 'Pour', c: '250 ml · just off the boil', d: 'Pour water just off the boil over the grounds. Watch it bloom and turn amber almost at once — lupin gives up its colour fast.', gr: 1, lv: .9, liq: 'm', stream: 1, steam: 1 },
      { t: 'Steep', c: '4 minutes', d: 'Stir once, set the lid on with the plunger raised and wait. This is where the cocoa and toasted hazelnut come through.', gr: 1, lv: .9, liq: 'd', steam: 1, timer: 1, time: '4:00' },
      { t: 'Press', c: 'slow and steady', d: 'Press down slowly, about 20 seconds. If it resists, lift a little and keep going.', lv: .9, liq: 'd', pr: 1 },
      { t: 'Serve', c: 'black or with oat milk', d: 'Pour it all straight away so it stops extracting. No caffeine — so the second cup at 9 pm is on the house.', lv: .3, liq: 'd', pr: 1, cup: 1, steam: 1 }
    ] },
    { key: 'mk', name: 'Moka pot', ratio: 'Espresso grind · medium heat', steps: [
      { t: 'Fill the base', c: 'water up to the valve', d: 'Fill the bottom chamber with water up to the safety valve — never above it.', bw: .75 },
      { t: 'Add the grind', c: 'level it, never tamp', d: 'Fill the basket with Night Shift and level it with a fingertip. Don’t tamp: lupin swells and needs room to breathe.', bw: .75, gr: 1 },
      { t: 'Heat', c: 'medium flame · lid open', d: 'Screw it together and set it on medium heat. Leave the lid open so you can watch the moment arrive.', bw: .75, gr: 1, heat: 1 },
      { t: 'Listen', c: 'the first gurgle', d: 'When the dark stream turns pale and starts to sputter, take it off the heat. That’s the sweet spot.', bw: .12, tl: .8, heat: 1, bub: 1, steam: 1 },
      { t: 'Serve', c: 'small cup · bittersweet', d: 'Stir the top chamber before pouring to even it out. Thick body, bittersweet chocolate finish.', bw: .12, tl: .35, cup: 1, steam: 1 }
    ] },
    { key: 'po', name: 'Pour-over', ratio: '14 g · 230 ml · 3 min', steps: [
      { t: 'Rinse', c: 'hot water through the paper', d: 'Rinse the paper filter to wash out the papery taste and warm the carafe. Pour that water away.', stream: 1, lv: .12, liq: 'w' },
      { t: 'Bloom', c: '14 g · 30 seconds', d: 'Add 14 g of medium-fine Morning Mist and pour just enough water to wet it. Wait while the bed puffs up and settles.', gr: 1, cw: 1, stream: 1, steam: 1, timer: 1, time: '0:30' },
      { t: 'Pour', c: 'slow circles · 230 ml', d: 'Pour the rest in slow circles from the centre out, keeping the water level steady in the cone.', gr: 1, cw: 1, stream: 1, drip: 1, lv: .45, liq: 'm' },
      { t: 'Draw down', c: 'about 3 minutes total', d: 'Let it drain through. A flat, even bed at the end means an even brew.', gr: 1, drip: 1, lv: .85, liq: 'd' },
      { t: 'Serve', c: 'clean and malty', d: 'Swirl the carafe and pour. Lighter body than the press, with malt and roasted almond.', lv: .5, liq: 'd', cup: 1, steam: 1 }
    ] }
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DARK = '#2a1c15', OAT = '#f3e9dc';

  /* ---------- 2. Cart ---------- */
  let cart = 0;
  const setCart = (n) => { cart = n; $('cart-count').textContent = n; };
  async function addToCart(variantId, qty = 1, sellingPlan) {
    if (!variantId) { setCart(cart + qty); return true; } // demo mode
    const item = { id: variantId, quantity: qty };
    if (sellingPlan) item.selling_plan = sellingPlan;
    const res = await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [item] }) });
    if (!res.ok) return false;
    const c = await (await fetch('/cart.js')).json();
    setCart(c.item_count);
    return true;
  }

  /* ---------- 3. Product cards ---------- */
  function pouch(p) {
    return `<svg class="pouch" viewBox="0 0 200 260" style="width: 58%; height: auto" aria-hidden="true">
      <ellipse cx="100" cy="250" rx="78" ry="8" fill="#000" opacity=".25"></ellipse>
      <path d="M30 30 L170 30 L176 240 Q100 250 24 240 Z" fill="#c9b79a"></path>
      <path d="M30 30 L170 30 L172 46 L28 46 Z" fill="#b5a283"></path>
      <path d="M100 30 L170 30 L176 240 Q140 246 100 247 Z" fill="#000" opacity=".08"></path>
      <rect x="50" y="80" width="100" height="120" fill="${DARK}"></rect>
      <text x="100" y="118" text-anchor="middle" fill="${OAT}" style="font: 600 22px Fraunces, serif; letter-spacing: 3px">HALM</text>
      <text x="100" y="142" text-anchor="middle" fill="${p.ink}" style="font: 600 11px Manrope, sans-serif; letter-spacing: 1.5px">${esc(p.short)}</text>
      <text x="100" y="186" text-anchor="middle" fill="#a8978a" style="font: 500 10px Manrope, sans-serif; letter-spacing: 1px">${esc(p.weight)}</text></svg>`;
  }
  function renderProducts() {
    $('products').innerHTML = PRODUCTS.map((p, pi) => `
      <article class="card rv" style="display: flex; flex-direction: column; gap: 18px">
        <div style="background: ${p.bg}; aspect-ratio: 4 / 5; border-radius: 4px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; background-image: radial-gradient(circle at 50% 38%, rgba(255,255,255,.16), transparent 62%)">
          <span class="cap" style="position: absolute; top: 16px; left: 18px; font-size: 14px; font-weight: 600; color: ${OAT}">${esc(p.no)}</span>${pouch(p)}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px">
          <h3 class="disp" style="margin: 0; font-size: 28px; line-height: 1.05">${esc(p.name)}</h3>
          <span class="cap" style="font-size: 18px; font-weight: 600; white-space: nowrap">${esc(p.price)}</span>
        </div>
        <p style="margin: 0; font-size: 16px; line-height: 1.5; color: #4e3d33">${esc(p.desc)}</p>
        <div role="group" aria-label="Grind for ${esc(p.name)}" style="display: flex; gap: 8px; flex-wrap: wrap">
          ${p.grinds.map((g, gi) => { const on = gi === p.pick; return `<button type="button" class="pill" data-p="${pi}" data-g="${gi}" aria-pressed="${on}" style="background: ${on ? DARK : 'transparent'}; color: ${on ? OAT : DARK}; border: 1px solid ${DARK}">${esc(g)}</button>`; }).join('')}
        </div>
        <button type="button" class="btn" data-add="${pi}" style="background: ${DARK}; color: ${OAT}; border-color: ${DARK}; align-self: stretch">Add to cart</button>
      </article>`).join('');
  }
  $('products').addEventListener('click', async (e) => {
    const g = e.target.closest('[data-g]');
    if (g) { PRODUCTS[g.dataset.p].pick = +g.dataset.g; renderProducts(); return; }
    const a = e.target.closest('[data-add]');
    if (!a) return;
    const p = PRODUCTS[a.dataset.add];
    a.disabled = true;
    const ok = await addToCart(p.variants[p.grinds[p.pick]]);
    a.disabled = false;
    a.textContent = ok ? 'Added to cart ✓' : 'Could not add — try again';
    setTimeout(() => { a.textContent = 'Add to cart'; }, 2400);
  });

  /* ---------- 4. Interactive brew story ---------- */
  const LIQ = { w: '#7d93b3', m: '#8a5631', d: '#3d2415' };
  let method = 0, step = 0, timer = null;
  const svg = $('b-svg');

  function stop() { clearInterval(timer); timer = null; $('b-play').textContent = 'Play the story'; $('b-play').setAttribute('aria-pressed', 'false'); }
  function go(i) { const n = BREW[method].steps.length; step = Math.max(0, Math.min(n - 1, i)); renderBrew(); }

  function renderBrew() {
    const m = BREW[method], st = m.steps[step], n = m.steps.length;
    $('brew-tabs').innerHTML = BREW.map((x, i) => { const on = i === method; return `<button type="button" role="tab" class="pill" data-m="${i}" aria-selected="${on}" style="background: ${on ? OAT : 'transparent'}; color: ${on ? DARK : OAT}; border: 1px solid ${OAT}; min-width: 130px; font-size: 15px">${esc(x.name)}</button>`; }).join('');
    $('b-name').textContent = m.name; $('b-ratio').textContent = m.ratio;
    $('b-big').textContent = String(step + 1).padStart(2, '0');
    $('b-no').textContent = step + 1; $('b-total').textContent = n;
    $('b-chip').textContent = st.c; $('b-title').textContent = st.t; $('b-desc').textContent = st.d;
    $('b-time').textContent = st.time || '';
    svg.setAttribute('aria-label', `${m.name}, step ${step + 1}: ${st.t}`);
    const vars = { liq: LIQ[st.liq || 'd'], lv: st.lv || 0, bw: st.bw || 0, tl: st.tl || 0, gr: st.gr || 0, prY: st.pr ? 232 : 0, steam: st.steam || 0, heat: st.heat || 0,
      stream: st.stream || 0, timer: st.timer || 0, drip: st.drip || 0, cup: st.cup || 0, cupY: st.cup ? 0 : 20, bub: st.bub || 0, cw: st.cw || 0,
      'o-fp': m.key === 'fp' ? 1 : 0, 'o-mk': m.key === 'mk' ? 1 : 0, 'o-po': m.key === 'po' ? 1 : 0 };
    for (const k in vars) svg.style.setProperty('--' + k, vars[k]);
    $('b-segs').innerHTML = m.steps.map((x, i) => `<button type="button" data-s="${i}" aria-label="Step ${i + 1}: ${esc(x.t)}"${i === step ? ' aria-current="step"' : ''} style="flex: 1; height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer; display: flex; align-items: center"><span style="display: block; width: 100%; height: 3px; background: ${i <= step ? OAT : '#533d30'}; transition: background .5s"></span></button>`).join('');
    $('b-prev').disabled = step === 0; $('b-next').disabled = step === n - 1;
  }
  $('brew-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { stop(); method = +b.dataset.m; step = 0; renderBrew(); } });
  $('b-segs').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) { stop(); go(+b.dataset.s); } });
  $('b-prev').addEventListener('click', () => { stop(); go(step - 1); });
  $('b-next').addEventListener('click', () => { stop(); go(step + 1); });
  $('b-play').addEventListener('click', () => {
    if (timer) return stop();
    if (step >= BREW[method].steps.length - 1) go(0);
    $('b-play').textContent = 'Pause'; $('b-play').setAttribute('aria-pressed', 'true');
    timer = setInterval(() => { if (step >= BREW[method].steps.length - 1) return stop(); go(step + 1); }, 3200);
  });

  /* ---------- 5. Subscription ----------
     With Shopify subscriptions, set each frequency's selling plan ID and the variant to subscribe to. */
  const FREQS = [{ label: '2 weeks', plan: null }, { label: '4 weeks', plan: null }, { label: '6 weeks', plan: null }];
  const SUB_VARIANT = null;
  let freq = 1;
  function renderFreqs() {
    $('freqs').innerHTML = FREQS.map((f, i) => { const on = i === freq; return `<button type="button" class="pill" data-f="${i}" aria-pressed="${on}" style="background: ${on ? OAT : 'transparent'}; color: ${on ? DARK : OAT}; border: 1px solid ${OAT}; min-width: 110px">${esc(f.label)}</button>`; }).join('');
  }
  $('freqs').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) { freq = +b.dataset.f; renderFreqs(); $('subscribe').textContent = 'Start subscription'; } });
  $('subscribe').addEventListener('click', async () => {
    const ok = await addToCart(SUB_VARIANT, 1, FREQS[freq].plan);
    $('subscribe').textContent = ok ? 'Subscription added ✓' : 'Could not add — try again';
  });

  /* ---------- 6. Newsletter (connect to Shopify customer form or your email tool) ---------- */
  $('newsletter').addEventListener('submit', (e) => {
    e.preventDefault();
    $('nl-msg').textContent = 'Thanks — check your inbox to confirm.';
    e.target.reset();
  });

  renderProducts(); renderBrew(); renderFreqs();
})();
