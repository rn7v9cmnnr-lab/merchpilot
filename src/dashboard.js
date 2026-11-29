/* MerchPilot-Tab: https://merch.amazon.com/resource/merchpilot
   Drei Ansichten: Cockpit (Workflow + Entscheidungen) · Freigabe (Kacheln) · Analyse (Leistung · Werbung · Plan · Bestand).
   Einstellungen über ⚙. Nutzt window.MerchPilot, __MP_RULES, __MP_PLAN. */
(() => {
  const MP = window.MerchPilot;
  if (!MP) return;
  const PATH = '/resource/merchpilot';

  // Menüpunkt in der Merch-Navigation
  const addNav = () => {
    const nav = [...document.querySelectorAll('a[href="/advertise"]')][0];
    if (!nav || document.getElementById('mp-nav')) return;
    const item = nav.closest('li') || nav;
    const c = item.cloneNode(true); const a = c.tagName === 'A' ? c : c.querySelector('a');
    a.id = 'mp-nav'; a.href = PATH; a.textContent = 'MerchPilot'; a.style.fontWeight = '700';
    item.after(c);
  };
  addNav(); setTimeout(addNav, 2500);
  if (location.pathname !== PATH) return;

  // ---------- Grundgerüst ----------
  document.title = 'MerchPilot';
  document.getElementById('mp-box')?.remove();
  const root = document.createElement('div'); root.id = 'mp-app';
  document.body.innerHTML = ''; document.body.appendChild(root); MP.importInput && MP.importInput();
  const css = document.createElement('style');
  css.textContent = `
  :root{--g:#0a7d5a;--gl:#e3f4ec;--o:#d98a00;--ol:#fff1d6;--r:#c0392b;--rl:#fde4e1;--t:#1d2330;--m:#7a8291;--b:#e6e9ef;--bg:#f5f6f8}
  body{margin:0;background:var(--bg);font:13px/1.4 system-ui,-apple-system,sans-serif;color:var(--t)}
  #mp-app{max-width:1200px;margin:0 auto;padding:16px 20px}
  .top{display:flex;align-items:center;gap:10px;margin-bottom:14px}.top h1{font-size:18px;margin:0 8px 0 0;font-weight:800;letter-spacing:-.02em}
  .seg{display:flex;background:#e6e9ef;border-radius:9px;padding:3px}.seg button{border:0;background:none;padding:6px 14px;border-radius:7px;cursor:pointer;font-weight:600;color:#4a5160}
  .seg button.on{background:#fff;color:var(--t);box-shadow:0 1px 2px #0002}.seg .n{display:inline-block;min-width:16px;margin-left:5px;padding:0 5px;border-radius:9px;background:var(--o);color:#fff;font-size:11px}
  .chip{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:20px;font-weight:600;font-size:12px;background:#fff;border:1px solid var(--b)}
  .dot{display:inline-block;vertical-align:middle;flex:none;width:8px;height:8px;border-radius:50%;background:var(--m)}.dot.g{background:var(--g)}.dot.o{background:var(--o)}.dot.r{background:var(--r)}
  .ic{border:0;background:#fff;border:1px solid var(--b);border-radius:8px;width:32px;height:30px;cursor:pointer;font-size:15px}
  .card{background:#fff;border-radius:12px;padding:14px;box-shadow:0 1px 2px #0001}
  .h{font-size:11px;font-weight:700;color:var(--m);text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}
  .btn{border:0;background:var(--g);color:#fff;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:600;font-size:12px}
  .btn.sec{background:#eef0f3;color:var(--t)}.btn.o{background:var(--o)}.btn.red{background:var(--r)}.btn:disabled{opacity:.4;cursor:default}
  .muted{color:var(--m)}
  /* Workflow */
  .flow{display:flex;align-items:stretch;gap:0;margin-bottom:14px}
  .st{flex:1;background:#fff;border-radius:12px;padding:12px 12px 10px;box-shadow:0 1px 2px #0001;cursor:pointer;border-top:4px solid #cfd4dc;min-width:0}
  .st:hover{box-shadow:0 2px 8px #0002}.st.g{border-top-color:var(--g)}.st.o{border-top-color:var(--o);background:linear-gradient(#fffaf0,#fff)}.st.r{border-top-color:var(--r)}
  .st .l{font-size:11px;font-weight:700;color:var(--m);text-transform:uppercase;letter-spacing:.05em}
  .st .k{font-size:28px;font-weight:800;line-height:1.15;margin:2px 0}.st .s{font-size:11.5px;color:var(--m);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .st .tag{font-size:10.5px;font-weight:700;margin-top:6px}.st.g .tag{color:var(--g)}.st.o .tag{color:var(--o)}.st.r .tag{color:var(--r)}
  .arr{flex:none;width:18px;display:flex;align-items:center;justify-content:center;color:#b8bec9;font-size:16px}
  .meter{height:5px;background:#eef0f3;border-radius:4px;overflow:hidden;margin-top:5px}.meter div{height:100%;background:var(--g)}
  .g2{display:grid;grid-template-columns:1.6fr 1fr;gap:14px}
  /* Entscheidungen */
  .dec{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #f0f1f4}.dec:last-child{border:0}
  .dec .ico{flex:none;width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;background:var(--ol)}
  .dec.info .ico{background:#eef0f3}.dec.err .ico{background:var(--rl)}
  .dec .tx{flex:1;min-width:0}.dec .tx b{display:block;font-size:13px}.dec .tx span{color:var(--m);font-size:12px}
  .empty{display:flex;align-items:center;gap:10px;padding:16px 4px;color:var(--g);font-weight:600}
  .nrow{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:12.5px}.nrow .nm{flex:1}.nrow .u{font-weight:700;width:28px;text-align:right}
  .spark{display:flex;align-items:flex-end;gap:3px;height:54px;margin:6px 0 2px}.spark div{flex:1;background:#cfe9dd;border-radius:2px 2px 0 0}.spark div.c{background:var(--g)}
  .kp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.kp b{display:block;font-size:20px}
  /* Freigabe */
  .bar2{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
  .fc{border:1px solid var(--b);background:#fff;border-radius:16px;padding:4px 10px;cursor:pointer;font-size:12px;font-weight:600;color:#4a5160}.fc.on{background:var(--t);color:#fff;border-color:var(--t)}
  .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}
  .ti{position:relative;background:#fff;border-radius:10px;padding:6px;box-shadow:0 1px 2px #0001;cursor:pointer;border:2px solid transparent}
  .ti:hover{border-color:#cfd4dc}.ti.pending{border-color:var(--g)}.ti.parked{opacity:.5}.ti.error,.ti.blocked{border-color:var(--r)}
  .ti canvas{width:100%;aspect-ratio:5/6;border-radius:6px;background:#1f2024;display:block}
  .ti .tt{font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:5px}
  .ti .nn{font-size:10.5px;color:var(--m)}
  .ti .qa{position:absolute;top:10px;right:10px;display:flex;gap:4px;opacity:0;transition:.15s}.ti:hover .qa{opacity:1}
  .ti .qa button{border:0;width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:13px;box-shadow:0 1px 3px #0004}
  .ti .badge{position:absolute;top:10px;left:10px;font-size:10px;font-weight:700;padding:2px 6px;border-radius:8px;background:#fff}
  .ti .bk{position:absolute;bottom:44px;right:10px;font-size:10px;background:#fff;border-radius:6px;padding:1px 5px}
  .drw{position:fixed;top:0;right:0;width:440px;height:100vh;background:#fff;box-shadow:-4px 0 20px #0002;overflow:auto;padding:16px;box-sizing:border-box;z-index:50}
  .drw .pv{display:flex;gap:8px}.drw canvas{width:100%;border-radius:8px;background:#1f2024}
  .kv{display:grid;grid-template-columns:84px 1fr;gap:4px 8px;margin:12px 0;font-size:12.5px}.kv span{color:var(--m)}
  .sw{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:3px;border:1px solid #ccc;vertical-align:middle}
  .sw-black{background:#111}.sw-navy{background:#1f2a44}.sw-asphalt{background:#3d4148}.sw-dark_heather{background:#4a4b4f}.sw-royal{background:#2a4fb0}.sw-white{background:#fff}
  .pill{display:inline-block;padding:1px 8px;border-radius:10px;font-size:11px;background:#eef0f3;margin:2px 2px 0 0}.pill.ok{background:var(--gl);color:var(--g)}.pill.err{background:var(--rl);color:var(--r)}.pill.wait{background:var(--ol);color:#8a5a00}
  /* Analyse – kompakt, App-Stil */
  table{width:100%;border-collapse:collapse;font-size:12.5px}th,td{padding:5px 7px;border-bottom:1px solid #eef0f3;text-align:left}th{color:var(--m);font-weight:600;font-size:11.5px}td.n,th.n{text-align:right}
  .a-head{display:flex;align-items:center;gap:8px;margin-bottom:12px}.a-stamp{font-size:11.5px;white-space:nowrap}.ic:disabled{opacity:.4}
  .seg.sm{padding:2px;border-radius:8px}.seg.sm button{padding:4px 11px;font-size:12px;border-radius:6px}.seg .c{color:var(--m);font-weight:500;margin-left:2px}
  .a-k4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:12px}
  .a-k{background:#fff;border-radius:14px;padding:11px 14px;box-shadow:0 1px 2px #0000000f;min-width:0}
  .a-k .l{font-size:11px;font-weight:600;color:var(--m)}.a-k .row{display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
  .a-k .v{font-size:22px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25;white-space:nowrap}.a-k .v .u{font-size:13px;color:var(--m);font-weight:600;margin-left:1px}
  .a-k .s{font-size:11.5px;color:var(--m);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .a-sp{display:flex;align-items:flex-end;gap:2px;height:26px;width:80px;margin-bottom:4px}.a-sp i{flex:1;background:#cfe9dd;border-radius:1.5px}.a-sp i.c{background:var(--g)}
  .a-prog{height:5px;border-radius:3px;background:#eef0f3;overflow:hidden;margin:4px 0 3px}.a-prog i{display:block;height:100%;background:var(--g);border-radius:3px}
  .a-card{background:#fff;border-radius:14px;box-shadow:0 1px 2px #0000000f;margin-bottom:12px;overflow:hidden;min-width:0}.a-card.a-on{box-shadow:0 0 0 2px var(--g)}
  .a-ch{display:flex;align-items:center;gap:6px;padding:9px 12px;border-bottom:1px solid #f0f1f4;flex-wrap:wrap}.a-ch .t{font-weight:700;font-size:13px;margin-right:4px}
  .a-t{width:100%;border-collapse:collapse;font-size:12.5px}
  .a-t th{font-size:11px;font-weight:600;color:var(--m);text-align:left;padding:7px 10px;border-bottom:1px solid #f0f1f4;white-space:nowrap;user-select:none}
  .a-t th[data-s]{cursor:pointer}.a-t th[data-s]:hover{color:var(--t)}.a-t th.on{color:var(--t)}.a-t th.on::after{content:' ↓'}.a-t th.on.up::after{content:' ↑'}
  .a-t td{padding:6px 10px;border-bottom:1px solid #f4f5f7;vertical-align:middle;white-space:nowrap}.a-t tbody tr:last-child td{border-bottom:0}
  .a-t th.n,.a-t td.n{text-align:right;font-variant-numeric:tabular-nums}.a-t tr.r{cursor:pointer}.a-t tr.r:hover td,.a-t tr.open td{background:#fafbfc}.a-t tr.dim{opacity:.55}
  .a-t .tt{max-width:300px;overflow:hidden;text-overflow:ellipsis;font-weight:600}.a-t .sm{display:block;font-size:11px;color:var(--m);font-weight:400}
  .a-nx{display:inline-block;max-width:230px;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;color:var(--m);font-size:12px}
  .a-th{width:24px;height:29px;border-radius:4px;background:#1f2024;display:block}.a-t td:has(>.a-th){padding-top:4px;padding-bottom:4px}
  .a-pill{display:inline-block;padding:1px 7px;border-radius:10px;font-size:11px;font-weight:600;background:#eef0f3;color:#4a5160;margin-right:4px;vertical-align:middle}
  .a-pill.g{background:var(--gl);color:var(--g)}.a-pill.o{background:var(--ol);color:#8a5a00}.a-pill.r{background:var(--rl);color:var(--r)}.a-pill.b{background:#e9f0fd;color:#2e6bd6}
  .a-sub{font-size:11px;color:var(--m);white-space:nowrap}
  .a-ph{display:inline-flex;gap:2px;vertical-align:middle;margin-right:6px}.a-ph i{width:8px;height:5px;border-radius:2px;background:#e6e9ef}.a-ph i.f{background:#9fd3bd}.a-ph i.c{background:var(--g)}
  .a-mini{display:inline-block;width:40px;height:5px;border-radius:3px;background:#eef0f3;overflow:hidden;vertical-align:middle;margin-left:6px}.a-mini i{display:block;height:100%;background:var(--g)}
  .a-chev{color:#b8bec9;display:inline-block;transition:transform .15s;font-size:15px}.open .a-chev{transform:rotate(90deg)}
  .a-t tr.sub>td{background:#fafbfc;padding:0}
  .a-dl{display:grid;grid-template-columns:24px minmax(0,1.5fr) 52px 175px 28px minmax(0,1fr);gap:3px 10px;align-items:center;padding:4px 10px 10px 0;font-size:12px}
  .a-dl .tt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.a-dl .a-nx{max-width:100%}.a-dl .n{text-align:right;font-variant-numeric:tabular-nums}
  .a-g2{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:12px}.a-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  .a-bars{display:flex;align-items:flex-end;gap:3px;height:96px;padding:12px 12px 6px}.a-bars>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
  .a-bars i{width:100%;border-radius:3px 3px 0 0;background:#cfe9dd}.a-bars i.c{background:var(--g)}.a-bars span{font-size:9.5px;color:var(--m);height:12px;margin-top:3px}
  .a-hbw{padding:8px 0 10px}.a-hb{display:grid;grid-template-columns:minmax(0,90px) 1fr 40px;gap:8px;align-items:center;font-size:12px;padding:3px 12px}.a-hb>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.a-hb .n{text-align:right;font-variant-numeric:tabular-nums}
  .a-trk{display:block;height:6px;border-radius:3px;background:#eef0f3;overflow:hidden}.a-trk i{display:block;height:100%;background:var(--g);border-radius:3px}
  .a-ol{margin:0;padding:8px 12px 12px 30px;font-size:12px;line-height:1.5}.a-ol li{margin:2px 0}
  .a-m4{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px}.a-m4 span{display:block;font-size:11px;color:var(--m)}.a-m4 b{font-size:17px}
  .a-note{font-size:11px;color:var(--m);padding:0 12px 12px}
  .a-steps{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:10px 12px 12px}
  .a-step{position:relative;background:#f5f6f8;border-radius:10px;padding:8px 6px;text-align:center;font-size:11.5px;font-weight:600;cursor:default}.a-step.on{background:var(--gl)}
  .a-step b{display:block;font-size:20px}.a-step span{display:block;font-weight:400;color:var(--m);font-size:10.5px}.a-step .dot{position:absolute;top:7px;right:7px;width:6px;height:6px}
  .a-acts{padding:6px 12px 10px}.a-acts div{display:flex;gap:8px;padding:4px 0;font-size:12.5px}
  .a-empty{padding:18px;color:var(--m);text-align:center}
  @media (max-width:900px){.a-k4{grid-template-columns:1fr 1fr}.a-g2,.a-g3{grid-template-columns:1fr}.a-steps{grid-template-columns:repeat(3,1fr)}}
  textarea,input[type=text],input[type=number]{box-sizing:border-box;border:1px solid #d5d9e0;border-radius:8px;padding:6px 8px;font:12px ui-monospace,monospace}
  /* Altbestand aus plan.js / rules.js */
  .mp-card{background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 1px 2px #0001}.mp-l{color:var(--m);font-size:11px;text-transform:uppercase;letter-spacing:.04em;font-weight:700}
  .mp-k{font-size:24px;font-weight:700}.mp-grid2{display:grid;grid-template-columns:2fr 1fr;gap:12px}.mp-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
  .mp-hero{background:linear-gradient(135deg,#10231c,#1d3b30);color:#eef}.mp-hero .mp-l,.mp-hero .muted{color:#9fc9b6}.mp-list{margin:6px 0 8px;padding-left:18px}
  .mp-bar{height:8px;background:#eef0f3;border-radius:6px;overflow:hidden}.mp-bar div{height:100%;background:var(--g)}
  .mp-step{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #eef0f3}.mp-pill2{flex:0 0 86px;font-size:11px;font-weight:700;color:#2e6bd6;background:#e9f0fd;border-radius:6px;padding:3px 6px;text-align:center}
  .mp-prio{color:#fff;font-weight:800;font-size:12px;border-radius:6px;padding:2px 8px}.mp-camp{border:1px solid #eef0f3;border-radius:10px;padding:10px 12px;margin-top:8px}
  .mp-campgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:8px 0;font-size:12.5px}`;
  document.head.appendChild(css);

  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const eur = (v, d = 0) => (v ?? 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' €';
  const L = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('mp.' + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => localStorage.setItem('mp.' + k, JSON.stringify(v)) };
  const today = () => new Date().toISOString().slice(0, 10);
  const dmy = (d) => d ? d.slice(8, 10) + '.' + d.slice(5, 7) + '.' : '';
  const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const cnt = (q, s) => q.filter((x) => x.status === s).length;

  let tab = sessionStorage.getItem('mp.tab2') || 'cockpit';
  let qFilter = 'review', nFilter = 'alle';
  const AS = { tab: sessionStorage.getItem('mp.atab') || 'perf', mode: sessionStorage.getItem('mp.amode') || 'niche', sort: { k: 'units', d: -1 }, open: new Set(), f: 'alle' };
  root.innerHTML = `<div class="top"><h1>MerchPilot</h1>
      <div class="seg" id="seg"><button data-t="cockpit">Cockpit</button><button data-t="review">Freigabe<span class="n" id="nrev"></span></button><button data-t="analyse">Analyse</button></div>
      <span style="flex:1"></span><span class="chip" id="ap"></span>
      <button class="ic" id="imp" title="Designs importieren (PNG + JSON)">＋</button><button class="ic" id="gear" title="Einstellungen">⚙</button>
      <a href="/dashboard" class="muted" style="margin-left:4px">Merch ↗</a></div><div id="view"></div>`;
  const view = root.querySelector('#view');
  root.querySelector('#seg').onclick = (e) => { const t = e.target.closest('button')?.dataset.t; if (t) go(t); };
  root.querySelector('#gear').onclick = () => go('settings');
  root.querySelector('#imp').onclick = () => document.getElementById('mp-import')?.click();
  function go(t, f) { tab = t; if (f) qFilter = f; sessionStorage.setItem('mp.tab2', t); show(); }
  function show() {
    root.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', b.dataset.t === tab));
    const r = cnt(MP.queue(), 'review'); const n = root.querySelector('#nrev'); n.textContent = r || ''; n.style.display = r ? '' : 'none';
    autopilotChip();
    ({ cockpit, review, analyse, settings })[tab]();
  }

  // ---------- Autopilot-Status (immer sichtbar) ----------
  function autopilot() {
    const c = MP.config(), q = MP.queue(), used = MP.usedToday(), pend = cnt(q, 'pending');
    const running = L.get('resume', false) && Date.now() - (L.get('runLock', 0) || 0) < 10 * 60e3;
    if (running) return { c: 'g', t: 'Upload läuft', s: `${used}/${c.dailyProductLimit} heute` };
    if (!c.autoStart) return { c: '', t: 'Autopilot aus', s: 'in ⚙ einschalten' };
    if (L.get('autoSkip') === today()) return { c: 'o', t: 'Pausiert bis morgen', s: '' };
    if (used >= c.dailyProductLimit) return { c: 'g', t: 'Tagesziel erreicht', s: `${used}/${c.dailyProductLimit} · morgen ${c.autoStartHour}:00` };
    if (!pend) return { c: cnt(q, 'review') ? 'o' : 'r', t: cnt(q, 'review') ? 'Wartet auf Freigabe' : 'Puffer leer', s: '' };
    if (new Date().getHours() < c.autoStartHour) return { c: 'g', t: `Start ${c.autoStartHour}:00`, s: `${Math.min(pend, c.dailyProductLimit - used)} Uploads` };
    return { c: 'g', t: 'Startet beim nächsten Seitenaufruf', s: `${pend} bereit` };
  }
  function autopilotChip() { const a = autopilot(); root.querySelector('#ap').innerHTML = `<i class="dot ${a.c}"></i>${esc(a.t)}${a.s ? `<span class="muted" style="font-weight:400">· ${esc(a.s)}</span>` : ''}`; }

  // ---------- Hintergrund-Daten (Cache, nie blockierend) ----------
  const stale = (at, h) => !at || Date.now() - new Date(at).getTime() > h * 3600e3;
  let busy = {}; const failAt = {};
  async function refresh(kind, fn, force) {
    if (busy[kind] || (!force && Date.now() - (failAt[kind] || 0) < 10 * 60e3)) return; busy[kind] = true;
    try { await fn(); } catch (e) { failAt[kind] = Date.now(); console.warn('MerchPilot', kind, e); }
    busy[kind] = false;
    if (tab === 'cockpit') cockpit(); else if (tab === 'analyse' && (AS.tab === 'perf' || AS.tab === 'ads')) analyse();
  }
  const ensureStats = () => { const s = L.get('stats'); if (stale(s?.generated, 6)) refresh('stats', () => MP.stats()); return s; };
  const ensureRules = (force) => {
    const r = L.get('rulesCache'); if ((force || stale(r?.at, 6) || !r?.designs) && window.__MP_RULES && MP.queue().some((x) => x.status === 'done'))
      refresh('rules', async () => { const x = await window.__MP_RULES.evaluate(); const ph = {}; x.designs.forEach((d) => (ph[d.plan.phase] = (ph[d.plan.phase] || 0) + 1));
        L.set('rulesCache', { at: x.at, niches: x.niches.map((n) => ({ name: n.name, designs: n.designs, live: n.live, units: n.units, royalty: n.royalty, verdict: n.plan.verdict, next: n.plan.next })), actions: x.actions, phases: ph, live: x.designs.filter((d) => d.state === 'live').length, problems: x.designs.filter((d) => d.state === 'Problem').length,
          designs: x.designs.map((d) => ({ id: d.id, niche: d.niche, title: d.title, age: d.age, state: d.state, units: d.units, royalty: +(d.royalty || 0).toFixed(2), phase: d.plan.phase, tag: d.plan.tag || '', next: d.plan.next, art: d.plan.art, due: d.plan.due })) }); }, force);
    return r;
  };
  const ensureStrategy = () => { const s = L.get('strategy'); if (!busy.strat && window.__MP_PLAN?.load && !sessionStorage.getItem('mp.stratLoaded')) { sessionStorage.setItem('mp.stratLoaded', 1); refresh('strat', () => window.__MP_PLAN.load()); } return s; };

  // ---------- Cockpit ----------
  function cockpit() {
    const q = MP.queue(), c = MP.config(), s = ensureStats(), r = ensureRules(), st = ensureStrategy();
    const used = MP.usedToday(), rev = cnt(q, 'review'), pend = cnt(q, 'pending'), done = cnt(q, 'done'), err = cnt(q, 'error'), blk = cnt(q, 'blocked');
    const buffer = (rev + pend) / Math.max(1, c.dailyProductLimit);
    const season = (st?.season?.kalender || []).filter((k) => k.upload_bis >= today()).sort((a, b) => a.upload_bis.localeCompare(b.upload_bis));
    const nextS = season.find((k) => !/Batch/.test(k.status)) || season[0];
    const m = s?.monthly || []; const cur = m.at(-1), prev = m.at(-2);
    const ads = st?.ads?.live; const liveAds = (st?.ads?.campaigns || []).filter((x) => x.status === 'live');
    const asA = L.get('asins', null); const asins = Array.isArray(asA) ? asA.length : asA && typeof asA === 'object' ? Object.keys(asA.map || asA).length : 0;
    const ap = autopilot();

    const steps = [
      { k: 'Planen', v: (st?.niches || []).filter((n) => n.prio !== 'C').length || '–', s: nextS ? `nächster Anlass: ${nextS.anlass.split(' (')[0]} · bis ${dmy(nextS.upload_bis)}` : 'Nischen aktiv', c: 'g', tag: 'Nischen aktiv', to: () => go('analyse') },
      { k: 'Designs', v: rev + pend, s: `Puffer ${buffer.toFixed(1).replace('.', ',')} Tage`, c: buffer < 1 ? 'r' : buffer < 2 ? 'o' : 'g', tag: buffer < 1 ? 'Nachschub nötig' : 'im Puffer', to: () => go('review', 'all') },
      { k: 'Freigabe', v: rev, s: c.autoApproveH ? `sonst automatisch nach ${c.autoApproveH} h` : 'nur manuell', c: rev ? 'o' : 'g', tag: rev ? 'Deine Prüfung' : 'nichts offen', to: () => go('review', 'review') },
      { k: 'Upload', v: `${used}/${c.dailyProductLimit}`, s: `${pend} freigegeben`, c: err ? 'r' : ap.c || 'g', tag: ap.t, meter: used / c.dailyProductLimit, to: () => go('review', 'pending') },
      { k: 'Live', v: r?.live ?? done, s: `${done} hochgeladen${r?.problems ? ` · ${r.problems} Problem` : ''}${asins ? ` · ${asins} ASINs` : ''}`, c: r?.problems ? 'r' : 'g', tag: r ? Object.entries(r.phases || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, v]) => `${v} ${k}`).join(' · ') : 'Status lädt', to: () => go('review', 'done') },
      { k: 'Auswerten', v: cur ? eur(cur.royaltyEUR) : '–', s: `Tantieme ${cur ? MON[+cur.month.slice(5) - 1] : ''}${prev ? ` · ${MON[+prev.month.slice(5) - 1]} ${eur(prev.royaltyEUR)}` : ''}`, c: 'g', tag: liveAds.length ? `${liveAds.length} Kampagnen · ${ads?.dailyBudget || ''} €/Tag` : 'Werbung aus', to: () => go('analyse') },
    ];
    // Entscheidungen: nur was David tun/entscheiden muss; Infos grau
    const decided = L.get('decided', {});
    const D = [];
    if (rev) D.push({ i: '👀', t: `${rev} Designs warten auf Freigabe`, s: c.autoApproveH ? `Ohne Einwand gehen sie nach ${c.autoApproveH} h automatisch raus.` : 'Werden erst nach Freigabe hochgeladen.', b: [['Ansehen', () => go('review', 'review'), 'sec'], ['Alle freigeben', () => { MP.saveQueue(MP.queue().map((x) => (x.status === 'review' && !(x.lint || []).some((i) => i.lvl === 'error') ? { ...x, status: 'pending', approvedBy: 'David' } : x))); show(); }]] });
    if (err) D.push({ cl: 'err', i: '⚠️', t: `${err} Uploads fehlgeschlagen`, s: 'Meist Formular-Timeout – erneut versuchen ist sicher.', b: [['Ansehen', () => go('review', 'error'), 'sec'], ['Erneut', () => { MP.saveQueue(MP.queue().map((x) => (x.status === 'error' ? { ...x, status: 'pending', error: null } : x))); show(); }]] });
    if (blk) D.push({ cl: 'err', i: '⛔', t: `${blk} Designs gesperrt (Marke/Regel)`, s: 'Werden nie automatisch hochgeladen.', b: [['Ansehen', () => go('review', 'blocked'), 'sec']] });
    (r?.actions || []).filter((a) => !decided['a:' + a.id + a.what]).slice(0, 6).forEach((a) => D.push({ i: '🎯', t: a.what, s: a.title, b: [['Ja', () => { decided['a:' + a.id + a.what] = 'ja ' + today(); L.set('decided', decided); cockpit(); }], ['Nein', () => { decided['a:' + a.id + a.what] = 'nein ' + today(); L.set('decided', decided); cockpit(); }, 'sec']] }));
    if (pend && !L.get('resume', false) && new Date().getHours() >= c.autoStartHour && used < c.dailyProductLimit && L.get('autoSkip') !== today()) D.push({ cl: 'info', i: '▶', t: `${Math.min(pend, c.dailyProductLimit - used)} Uploads bereit`, s: 'Der Autopilot startet beim nächsten Aufruf der Merch-Übersicht – oder jetzt.', b: [['Jetzt starten', () => MP.run()]] });
    if (nextS && nextS.upload_bis <= new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10)) D.push({ cl: 'info', i: '📅', t: `${nextS.anlass}: Upload bis ${dmy(nextS.upload_bis)}`, s: nextS.status, b: [] });
    if (buffer < 1) D.push({ cl: 'info', i: '🧩', t: 'Puffer reicht nicht für morgen', s: 'Nächste Batch wird vorbereitet.', b: [] });

    const max = Math.max(1, ...m.slice(-12).map((x) => x.units));
    view.innerHTML = `
      <div class="flow">${steps.map((x, i) => `${i ? '<div class="arr">›</div>' : ''}<div class="st ${x.c}" data-i="${i}"><div class="l">${x.k}</div><div class="k">${x.v}</div>
        ${x.meter != null ? `<div class="meter"><div style="width:${Math.min(100, x.meter * 100)}%"></div></div>` : ''}<div class="s" title="${esc(x.s)}">${esc(x.s)}</div><div class="tag">${esc(x.tag)}</div></div>`).join('')}</div>
      <div class="g2">
        <div class="card"><div class="h">Deine Entscheidungen ${D.filter((d) => d.cl !== 'info').length ? `<span class="pill wait">${D.filter((d) => d.cl !== 'info').length}</span>` : ''}</div>
          ${D.length ? D.map((d, i) => `<div class="dec ${d.cl || ''}"><div class="ico">${d.i}</div><div class="tx"><b>${esc(d.t)}</b><span>${esc(d.s || '')}</span></div>${d.b.map((b, k) => `<button class="btn ${b[2] || ''}" data-d="${i}-${k}">${b[0]}</button>`).join('')}</div>`).join('')
            : '<div class="empty">✓ Nichts zu entscheiden – der Autopilot arbeitet.</div>'}</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="card"><div class="h">Verkäufe · 12 Monate</div>
            <div class="kp"><div><b>${m.slice(-12).reduce((a, x) => a + x.units, 0) || '–'}</b><span class="muted">Stück</span></div><div><b>${s ? eur(m.slice(-12).reduce((a, x) => a + x.royaltyEUR, 0)) : '–'}</b><span class="muted">Tantieme</span></div></div>
            <div class="spark">${m.slice(-12).map((x, i, a) => `<div class="${i === a.length - 1 ? 'c' : ''}" style="height:${Math.max(3, (x.units / max) * 100)}%" title="${x.month}: ${x.units} Stk · ${eur(x.royaltyEUR)}"></div>`).join('') || '<span class="muted">lädt …</span>'}</div></div>
          <div class="card"><div class="h">Nischen-Ampel</div>
            ${(r?.niches || []).length ? r.niches.sort((a, b) => b.units - a.units).map((n) => `<div class="nrow"><i class="dot ${/Kurs|Ausbau|Kern/.test(n.verdict) ? 'g' : /Halten|startet|wartet/.test(n.verdict) ? 'o' : 'r'}"></i><span class="nm">${esc(n.name)}</span><span class="muted">${n.live}/${n.designs} live</span><span class="u">${n.units}</span></div>`).join('') + '<div class="muted" style="font-size:11px;margin-top:4px">Zahl = Verkäufe seit Upload · Gate 1 am 4.1.</div>'
              : '<div class="muted">Wird nach dem ersten Upload ausgewertet …</div>'}</div>
        </div></div>`;
    view.querySelectorAll('.st').forEach((el) => (el.onclick = () => steps[+el.dataset.i].to()));
    view.querySelectorAll('[data-d]').forEach((el) => { const [i, k] = el.dataset.d.split('-').map(Number); el.onclick = () => D[i].b[k][1](); });
  }

  // ---------- Freigabe (Kacheln + Detail-Leiste) ----------
  const LBL = { review: 'Zur Freigabe', pending: 'Freigegeben', done: 'Hochgeladen', error: 'Fehler', blocked: 'Gesperrt', parked: 'Geparkt', all: 'Alle' };
  const thumbCache = new Map();
  async function paint(c, it, back) {
    const key = (back ? 'b:' : 'f:') + it.id;
    try {
      let bmp = thumbCache.get(key);
      if (!bmp) {
        const blob = back ? await MP.imgGet(it.backImageKey) : it.imageKey ? await MP.imgGet(it.imageKey) : it.imageDataUrl ? await (await fetch(it.imageDataUrl)).blob() : it.spec ? await MP.render(it.spec) : null;
        if (!blob) return; bmp = await createImageBitmap(blob, { resizeWidth: 250, resizeHeight: 300, resizeQuality: 'high' }); thumbCache.set(key, bmp);
      }
      const g = c.getContext('2d'); g.fillStyle = '#1f2024'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
    } catch (e) { /* Vorschau optional */ }
  }
  function setStatus(ids, st) { const s = new Set(ids); MP.saveQueue(MP.queue().map((x) => (s.has(x.id) ? { ...x, status: st, ...(st === 'pending' ? { approvedBy: 'David' } : {}) } : x))); }
  function review() {
    const all = MP.queue();
    const base = all.filter((x) => (qFilter === 'all' ? true : x.status === qFilter));
    const niches = ['alle', ...new Set(base.map((x) => x.niche || '–'))];
    if (!niches.includes(nFilter)) nFilter = 'alle';
    const q = base.filter((x) => nFilter === 'alle' || (x.niche || '–') === nFilter).slice().reverse();
    view.innerHTML = `<div class="card" style="margin-bottom:12px">
        <div class="bar2">${Object.keys(LBL).filter((k) => k === 'all' || k === qFilter || cnt(all, k)).map((k) => `<button class="fc ${qFilter === k ? 'on' : ''}" data-f="${k}">${LBL[k]} ${k === 'all' ? all.length : cnt(all, k)}</button>`).join('')}
          <span style="flex:1"></span>${qFilter === 'review' && q.length ? `<button class="btn" id="okall">✓ ${q.length} freigeben</button>` : ''}${qFilter === 'error' && q.length ? `<button class="btn o" id="retry">Erneut versuchen</button>` : ''}</div>
        ${niches.length > 2 ? `<div class="bar2" style="margin:0">${niches.map((n) => `<button class="fc ${nFilter === n ? 'on' : ''}" data-n="${esc(n)}">${esc(n)}${n === 'alle' ? '' : ' ' + base.filter((x) => (x.niche || '–') === n).length}</button>`).join('')}</div>` : ''}
        <div class="muted" style="margin-top:6px;font-size:11.5px">Kachel anklicken = Details · ✓ freigeben · ⏸ parken${qFilter === 'review' && MP.config().autoApproveH ? ` · nicht Geparktes geht nach ${MP.config().autoApproveH} h automatisch raus` : ''}</div></div>
      <div class="tiles">${q.map((x) => `<div class="ti ${x.status}" data-id="${esc(x.id)}"><canvas width="250" height="300"></canvas>
          ${x.status !== qFilter || qFilter === 'all' ? `<span class="badge">${LBL[x.status] || x.status}</span>` : ''}${(x.lint || []).some((i) => i.lvl === 'error') ? '<span class="badge" style="background:#fde4e1;color:#c0392b">Regel</span>' : ''}
          ${x.backImageKey ? '<span class="bk">+ Rücken</span>' : ''}
          <div class="qa">${x.status !== 'pending' && x.status !== 'done' ? `<button data-ok="${esc(x.id)}" style="background:#0a7d5a;color:#fff" title="Freigeben">✓</button>` : ''}${x.status === 'review' || x.status === 'pending' ? `<button data-pk="${esc(x.id)}" style="background:#fff" title="Parken">⏸</button>` : ''}</div>
          <div class="tt" title="${esc(x.title)}">${esc(x.title)}</div><div class="nn">${esc(x.niche || '')}${x.prices?.DE ? ` · ${String(x.prices.DE).replace('.', ',')} €` : ''}</div></div>`).join('') || '<div class="muted">Nichts in dieser Ansicht.</div>'}</div>`;
    view.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { qFilter = b.dataset.f; nFilter = 'alle'; review(); }));
    view.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { nFilter = b.dataset.n; review(); }));
    view.querySelector('#okall') && (view.querySelector('#okall').onclick = () => { setStatus(q.filter((x) => !(x.lint || []).some((i) => i.lvl === 'error')).map((x) => x.id), 'pending'); show(); });
    view.querySelector('#retry') && (view.querySelector('#retry').onclick = () => { MP.saveQueue(MP.queue().map((x) => (x.status === 'error' ? { ...x, status: 'pending', error: null } : x))); show(); });
    view.querySelectorAll('.ti').forEach((el) => {
      const it = q.find((x) => x.id === el.dataset.id); paint(el.querySelector('canvas'), it);
      el.onclick = (e) => {
        const ok = e.target.dataset.ok, pk = e.target.dataset.pk;
        if (ok) { setStatus([ok], 'pending'); return show(); }
        if (pk) { setStatus([pk], 'parked'); return show(); }
        drawer(it);
      };
    });
  }
  function drawer(x) {
    document.querySelector('.drw')?.remove();
    const b = x.brief || {}; const d = document.createElement('div'); d.className = 'drw';
    const pr = x.prices ? Object.entries(x.prices).map(([m, v]) => `${m} ${String(v).replace('.', ',')} €`).join(' · ') : '';
    const row = (k, v) => (v ? `<span>${k}</span><div>${v}</div>` : '');
    d.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px"><b style="flex:1">${esc(x.niche || '')} · ${esc(x.id)}</b><span class="pill ${x.status === 'done' ? 'ok' : x.status === 'error' || x.status === 'blocked' ? 'err' : 'wait'}">${LBL[x.status] || x.status}</span><button class="ic" id="cl">✕</button></div>
      <div class="pv"><canvas width="250" height="300"></canvas>${x.backImageKey ? '<canvas width="250" height="300"></canvas>' : ''}</div>
      <div style="font-weight:700;font-size:14px;margin-top:10px">${esc(x.title)}</div><div class="muted">${esc(x.brand)}</div>
      <div class="kv">${row('Ziel', esc(b.ziel))}${row('Zielgruppe', esc(b.zielgruppe))}${row('Anlass', esc(b.anlass))}${row('Preis', esc(b.preis || pr))}${row('Werbung', esc(b.werbung))}
        ${row('Farben', (x.colors || []).map((c) => `<i class="sw sw-${c}" title="${c}"></i>`).join(''))}${row('Marke', esc(b.markencheck))}${row('ASIN', esc(x.asin))}</div>
      ${x.error ? `<div class="pill err">${esc(x.error)}</div>` : ''}${(x.lint || []).map((i) => `<div class="pill ${i.lvl === 'error' ? 'err' : 'wait'}">${esc(i.field)}: ${esc(i.word || '')} – ${esc(i.why)}</div>`).join('')}
      <details style="margin-top:8px"><summary class="muted">Listing-Text</summary><div style="font-size:12px;margin-top:6px">• ${esc(x.bullet1 || '')}<br>• ${esc(x.bullet2 || '')}<p>${esc(x.description || '')}</p></div></details>
      <div style="display:flex;gap:8px;margin-top:14px">${x.status !== 'pending' && x.status !== 'done' ? '<button class="btn" data-s="pending">✓ Freigeben</button>' : ''}${x.status === 'review' || x.status === 'pending' ? '<button class="btn sec" data-s="parked">⏸ Parken</button>' : ''}${x.status === 'parked' || x.status === 'pending' ? '<button class="btn sec" data-s="review">↩ Zur Freigabe</button>' : ''}</div>`;
    document.body.appendChild(d);
    const cv = d.querySelectorAll('canvas'); paint(cv[0], x); if (cv[1]) paint(cv[1], x, true);
    d.querySelector('#cl').onclick = () => d.remove();
    d.querySelectorAll('[data-s]').forEach((bt) => (bt.onclick = () => { setStatus([x.id], bt.dataset.s); d.remove(); show(); }));
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelector('.drw')?.remove(); });

  // ---------- Analyse ----------
  // Vier Ansichten: Leistung (Nischen ⇄ Designs, Werbung in der Zeile) · Werbung · Plan · Bestand
  const PH = ['Live-Check', 'Indexierung', 'Test', 'Bewertung', 'Ausbau', 'Bereinigung'];
  const num = (v, d = 0) => (+v || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const isAuto = (c) => /auto/i.test(c.type || '');
  const liveCamps = (st) => (st?.ads?.campaigns || []).filter((c) => c.status === 'live');
  const campsFor = (st, niche) => liveCamps(st).filter((c) => !c.niches || c.niches.includes('*') || c.niches.includes(niche));
  const mSum = (cs) => {
    const ms = cs.map((c) => c.metrics).filter(Boolean); if (!ms.length) return null;
    const o = { impressions: 0, clicks: 0, spend: 0, orders: 0, sales: 0 }; ms.forEach((x) => Object.keys(o).forEach((k) => (o[k] += +x[k] || 0)));
    o.acos = o.sales ? o.spend / o.sales : null; o.at = ms.map((x) => x.at || '').sort().at(-1); return o;
  };
  const budgetOf = (c) => parseFloat(String(c.budget || '').replace(',', '.')) || 0;
  const adCell = (st, niche, withMetrics = true) => {
    const cs = campsFor(st, niche); if (!cs.length) return '<span class="a-pill">keine</span>';
    const man = cs.filter((c) => !isAuto(c)), m = withMetrics ? mSum(man.filter((c) => (c.niches || []).length === 1)) : null;
    return (cs.some(isAuto) ? '<span class="a-pill b">Auto</span>' : '') + (man.length ? `<span class="a-pill b" title="${esc(man.map((c) => `${c.name}: ${c.budget}`).join(' · '))}">Exakt ${man.every((c) => (c.niches || []).length === 1) ? num(man.reduce((a, c) => a + budgetOf(c), 0)) + ' €' : 'geteilt'}</span>` : '') + (m ? `<span class="a-sub">${num(m.clicks)} Kl. · ${eur(m.spend, 2)}</span>` : '');
  };
  const phaseBar = (d) => { const i = PH.indexOf(d.phase); return `<span class="a-ph" title="${esc(d.phase)}">${PH.map((_, k) => `<i class="${k < i ? 'f' : k === i ? 'c' : ''}"></i>`).join('')}</span>`; };
  const tagPill = (t) => (t ? `<span class="a-pill ${t === 'Gewinner' ? 'g' : t === 'Kandidat' ? 'b' : t === 'Löschkandidat' ? 'r' : t === 'Halten' ? 'o' : ''}">${esc(t)}</span>` : '');
  const stDot = (s) => `<i class="dot ${s === 'live' ? 'g' : s === 'Problem' ? 'r' : s === 'Review' ? 'o' : ''}" title="${esc(s)}"></i>`;
  const vCls = (v) => (/Kurs|Ausbau|Kern/.test(v || '') ? 'g' : /Halten/.test(v || '') ? 'o' : /Stopp|Einfrier/.test(v || '') ? 'r' : '');
  const nextReview = () => {
    const n = new Date();
    for (let i = 0; i < 8; i++) { const d = new Date(n.getTime() + i * 864e5); if ((d.getDay() === 1 || d.getDay() === 4) && (i > 0 || n.getHours() < 12)) return (d.getDay() === 1 ? 'Mo ' : 'Do ') + d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }); }
    return '';
  };
  const tile = (l, v, s = '', side = '', prog = null) => `<div class="a-k"><div class="l">${l}</div><div class="row"><div class="v">${v}</div>${side}</div>${prog != null ? `<div class="a-prog"><i style="width:${Math.max(2, Math.min(1, prog) * 100)}%"></i></div>` : ''}<div class="s">${s}</div></div>`;
  const card = (title, sub, body, right = '') => `<div class="a-card"><div class="a-ch"><span class="t">${title}</span>${sub ? `<span class="muted a-stamp">${sub}</span>` : ''}<span style="flex:1"></span>${right}</div>${body}</div>`;
  const hbars = (rows, lab = (x) => x.key) => { const mx = Math.max(1, ...rows.map((x) => x.units)); return `<div class="a-hbw">${rows.map((x) => `<div class="a-hb"><span title="${esc(lab(x))}">${esc(lab(x))}</span><span class="a-trk"><i style="width:${(x.units / mx) * 100}%"></i></span><b class="n">${num(x.units)}</b></div>`).join('') || '<div class="a-empty">lädt …</div>'}</div>`; };
  const sorted = (arr) => arr.slice().sort((a, b) => { const k = AS.sort.k, x = a[k], y = b[k]; return (typeof x === 'string' || typeof y === 'string' ? String(x ?? '').localeCompare(String(y ?? ''), 'de') : (x || 0) - (y || 0)) * AS.sort.d; });
  const th = (k, t, n) => `<th data-s="${k}" class="${n ? 'n ' : ''}${AS.sort.k === k ? 'on' + (AS.sort.d > 0 ? ' up' : '') : ''}">${t}</th>`;

  // Vorschaubilder: erst beim Sichtbarwerden, nacheinander rendern
  let thObs, pq = Promise.resolve();
  function lazyThumbs(el) {
    const q = MP.queue(); thObs?.disconnect();
    thObs = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; thObs.unobserve(e.target);
      const it = q.find((x) => x.id === e.target.dataset.th); if (it) pq = pq.then(() => paint(e.target, it));
    }), { rootMargin: '300px' });
    el.querySelectorAll('canvas[data-th]').forEach((c) => thObs.observe(c));
  }
  const thumb = (id) => `<canvas class="a-th" width="56" height="68" data-th="${esc(id)}"></canvas>`;

  function aData() {
    const r = ensureRules(), done = MP.queue().filter((x) => x.status === 'done');
    const ds = (r?.designs || done.map((x) => { const up = (x.published || x.added || '').slice(0, 10); return { id: x.id, niche: x.niche || '–', title: x.title, age: up ? Math.floor((Date.now() - new Date(up)) / 864e5) : 0, state: 'unbekannt', units: 0, royalty: 0, phase: 'Live-Check', next: 'wird ausgewertet …' }; }))
      .map((d) => ({ ...d, pi: PH.indexOf(d.phase) }));
    const niches = [...new Set(ds.map((d) => d.niche))].map((name) => {
      const x = ds.filter((d) => d.niche === name), rn = (r?.niches || []).find((n) => n.name === name) || {};
      return { name, designs: x.length, live: x.filter((d) => d.state === 'live').length, units: x.reduce((a, d) => a + d.units, 0), royalty: x.reduce((a, d) => a + d.royalty, 0), verdict: rn.verdict || '', next: rn.next || '', list: x };
    });
    return { r, ds, niches };
  }

  function analyse() {
    const s = ensureStats(), st = ensureStrategy(), r = L.get('rulesCache');
    const at = r?.at || s?.generated, upd = busy.stats || busy.rules;
    view.innerHTML = `<div class="a-head"><div class="seg" id="asub">${[['perf', 'Leistung'], ['ads', 'Werbung'], ['plan', 'Plan'], ['stock', 'Bestand']].map(([k, t]) => `<button data-a="${k}" class="${AS.tab === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <span style="flex:1"></span><span class="muted a-stamp">${upd ? '<i class="dot o"></i> aktualisiert …' : at ? 'Stand ' + new Date(at).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''}</span>
      <button class="ic" id="rf" title="Zahlen neu laden" ${upd ? 'disabled' : ''}>↻</button></div><div id="abody"></div>`;
    view.querySelector('#asub').onclick = (e) => { const k = e.target.closest('button')?.dataset.a; if (k) { AS.tab = k; sessionStorage.setItem('mp.atab', k); analyse(); } };
    view.querySelector('#rf').onclick = () => { refresh('stats', () => MP.stats(), true); ensureRules(true); sessionStorage.removeItem('mp.stratLoaded'); ensureStrategy(); analyse(); };
    ({ perf: aPerf, ads: aAds, plan: aPlan, stock: aStock })[AS.tab](view.querySelector('#abody'), s, st);
  }

  // ----- Leistung -----
  function aPerf(el, s, st) {
    const { ds, niches } = aData(), m = s?.monthly || [], y = m.slice(-12), sum = (a, k) => a.reduce((x, z) => x + z[k], 0);
    const goal = st?.goal || { sales: 15 }, gU = ds.reduce((a, d) => a + d.units, 0), ads = st?.ads?.live, lc = liveCamps(st), mx = Math.max(1, ...y.map((x) => x.units));
    const FL = { alle: ['Alle', () => true], verkauft: ['Verkauft', (d) => d.units > 0], problem: ['Nicht live', (d) => d.state !== 'live'], aktion: ['Freigabe', (d) => d.art === 'ok'] };
    if (!FL[AS.f]) AS.f = 'alle';

    const k4 = `<div class="a-k4">
      ${tile('Verkäufe · 12 Monate', s ? num(sum(y, 'units')) : '–', s ? `Vorjahr ${num(sum(m.slice(-24, -12), 'units'))}` : 'lädt …', `<div class="a-sp">${y.map((x, i) => `<i class="${i === y.length - 1 ? 'c' : ''}" style="height:${Math.max(6, (x.units / mx) * 100)}%"></i>`).join('')}</div>`)}
      ${tile('Tantieme · 12 Monate', s ? eur(sum(y, 'royaltyEUR')) : '–', m.at(-1) ? `${MON[+m.at(-1).month.slice(5) - 1]} bisher ${eur(m.at(-1).royaltyEUR, 2)}` : '')}
      ${tile(`Ziel bis ${goal.deadline ? dmy(goal.deadline) : '–'}`, `${gU}<span class="u">/${goal.sales}</span>`, `Verkäufe neuer Designs · ${ds.filter((d) => d.state === 'live').length}/${ds.length} live`, '', gU / goal.sales)}
      ${tile('Werbung', ads ? `${num(ads.dailyBudget)} €<span class="u">/Tag</span>` : 'aus', ads ? `${lc.length} Kampagnen · Auswertung ${nextReview()}` : '')}</div>`;

    const nt = () => `<table class="a-t"><thead><tr><th style="width:10px"></th>${th('name', 'Nische')}${th('live', 'Live', 1)}${th('units', 'Verk.', 1)}${th('royalty', 'Tantieme', 1)}<th>Werbung</th>${th('verdict', 'Status')}<th style="width:10px"></th></tr></thead><tbody>
      ${sorted(niches).map((n) => `<tr class="r ${AS.open.has(n.name) ? 'open' : ''}" data-nk="${esc(n.name)}"><td><i class="dot ${vCls(n.verdict) || (n.units ? 'g' : '')}"></i></td><td><b>${esc(n.name)}</b></td>
        <td class="n">${n.live}/${n.designs}<span class="a-mini"><i style="width:${(n.live / Math.max(1, n.designs)) * 100}%"></i></span></td><td class="n"><b>${n.units || '·'}</b></td><td class="n">${n.royalty ? eur(n.royalty, 2) : '·'}</td><td>${adCell(st, n.name)}</td>
        <td>${n.verdict ? `<span class="a-pill ${vCls(n.verdict)}">${esc(n.verdict)}</span>` : ''}<span class="a-nx" title="${esc(n.next)}">${esc(n.next)}</span></td><td><span class="a-chev">›</span></td></tr>
        ${AS.open.has(n.name) ? `<tr class="sub"><td></td><td colspan="7"><div class="a-dl">${sorted(n.list).map((d) => `${thumb(d.id)}<div class="tt" title="${esc(d.title)}">${stDot(d.state)} ${esc(d.title)}</div><span class="muted n">Tag ${d.age}</span><span>${phaseBar(d)}<span class="muted">${esc(d.phase)}</span></span><b class="n">${d.units || '·'}</b><span class="a-nx" title="${esc(d.next)}">${tagPill(d.tag)}${esc(d.next)}</span>`).join('')}</div></td></tr>` : ''}`).join('')}</tbody></table>`;

    const dt = () => { const list = sorted(ds.filter(FL[AS.f][1])); return `<table class="a-t"><thead><tr><th style="width:28px"></th>${th('title', 'Design')}${th('age', 'Tag', 1)}${th('pi', 'Phase')}${th('units', 'Verk.', 1)}${th('royalty', 'Tantieme', 1)}<th>Werbung</th><th>Nächster Schritt</th></tr></thead><tbody>
      ${list.map((d) => `<tr><td>${thumb(d.id)}</td><td><div class="tt" title="${esc(d.title)}">${stDot(d.state)} ${esc(d.title)}</div><span class="sm">${esc(d.niche)}</span></td><td class="n">${d.age}</td>
        <td>${phaseBar(d)}<span class="muted">${esc(d.phase)}</span> ${tagPill(d.tag)}</td><td class="n"><b>${d.units || '·'}</b></td><td class="n">${d.royalty ? eur(d.royalty, 2) : '·'}</td><td>${adCell(st, d.niche, false)}</td>
        <td><span class="a-nx" title="${esc(d.next)}">${d.art === 'ok' ? '<span class="a-pill o">Freigabe</span>' : ''}${esc(d.next)}</span></td></tr>`).join('') || '<tr><td colspan="8" class="a-empty">Keine Designs in dieser Ansicht.</td></tr>'}</tbody></table>`; };

    const tog = `<div class="seg sm" id="amode"><button data-m="niche" class="${AS.mode === 'niche' ? 'on' : ''}">Nischen <span class="c">${niches.length}</span></button><button data-m="design" class="${AS.mode === 'design' ? 'on' : ''}">Designs <span class="c">${ds.length}</span></button></div>`;
    const chips = AS.mode === 'design' ? Object.entries(FL).map(([k, [t, f]]) => `<button class="fc ${AS.f === k ? 'on' : ''}" data-fl="${k}">${t} ${ds.filter(f).length}</button>`).join('') : '';
    const main = `<div class="a-card"><div class="a-ch">${tog}<span style="flex:1"></span>${chips}</div>
      ${ds.length ? (AS.mode === 'niche' ? nt() : dt()) : `<div class="a-empty">${MP.queue().some((x) => x.status === 'done') ? 'Wird ausgewertet …' : 'Noch keine hochgeladenen Designs.'}</div>`}</div>`;

    const mx24 = Math.max(1, ...m.map((x) => x.units));
    const hist = `<div class="a-g2">
      ${card('Verkäufe pro Monat', '24 Monate · ganzes Konto', `<div class="a-bars">${m.map((x, i) => `<div title="${MON[+x.month.slice(5) - 1]} ${x.month.slice(0, 4)}: ${x.units} Stk · ${eur(x.royaltyEUR)}"><i class="${i === m.length - 1 ? 'c' : ''}" style="height:${Math.max(2, (x.units / mx24) * 100)}%"></i><span>${x.month.slice(5) === '01' ? "'" + x.month.slice(2, 4) : MON[+x.month.slice(5) - 1][0]}</span></div>`).join('') || '<span class="muted">lädt …</span>'}</div>`)}
      ${card('Märkte', 'gesamt', hbars((s?.byMarket || []).slice(0, 6)))}</div>`;

    el.innerHTML = k4 + main + hist;
    el.querySelector('#amode').onclick = (e) => { const k = e.target.closest('button')?.dataset.m; if (k) { AS.mode = k; sessionStorage.setItem('mp.amode', k); aPerf(el, s, st); } };
    el.querySelectorAll('[data-fl]').forEach((b) => (b.onclick = () => { AS.f = b.dataset.fl; aPerf(el, s, st); }));
    el.querySelectorAll('th[data-s]').forEach((h) => (h.onclick = () => { const k = h.dataset.s; AS.sort = { k, d: AS.sort.k === k ? -AS.sort.d : ['name', 'title', 'verdict', 'pi'].includes(k) ? 1 : -1 }; aPerf(el, s, st); }));
    el.querySelectorAll('tr[data-nk]').forEach((tr) => (tr.onclick = () => { const n = tr.dataset.nk; AS.open.has(n) ? AS.open.delete(n) : AS.open.add(n); aPerf(el, s, st); }));
    lazyThumbs(el);
  }

  // ----- Werbung -----
  function aAds(el, s, st) {
    const a = st?.ads; if (!a) { el.innerHTML = '<div class="a-empty">Plan lädt …</div>'; return; }
    const cs = a.campaigns || [], live = cs.filter((c) => c.status === 'live'), m = mSum(live), L0 = a.live || {};
    const days = L0.since ? Math.max(0, Math.floor((Date.now() - new Date(L0.since + 'T00:00:00')) / 864e5) + 1) : 0, cap = days * (L0.dailyBudget || 0);
    const be = (parseFloat((String(a.breakEven || '').match(/(\d+)\s*%/) || [])[1]) || 20) / 100;
    const acos = m?.acos != null ? `<span style="color:${m.acos > be ? 'var(--r)' : 'var(--g)'}">${num(m.acos * 100)} %</span>` : '–';
    const k4 = `<div class="a-k4">
      ${tile('Budget', `${num(L0.dailyBudget)} €<span class="u">/Tag</span>`, `${live.length} Kampagnen live seit ${dmy(L0.since)}`)}
      ${tile('Ausgegeben', m ? eur(m.spend, 2) : `≤ ${eur(cap)}`, m ? `${num(m.clicks)} Klicks · ${num(m.impressions)} Impressionen` : `max. ${days} Tage × ${L0.dailyBudget} € · Guthaben ${L0.seed} €`, '', L0.seed ? (m ? m.spend : cap) / L0.seed : null)}
      ${tile('ACoS', acos, `Break-even ≤ ${num(be * 100)} %${m?.sales ? ` · Umsatz ${eur(m.sales, 2)}` : ''}`)}
      ${tile('Nächste Auswertung', nextReview(), 'Suchbegriffe ernten · negativ setzen')}</div>`;
    const name = (c) => c.name.replace(/^MP-DE-/, '').replace(/^Manuell-Nischen \((.+)\)$/, 'Manuell-$1');
    const table = `<table class="a-t"><thead><tr><th style="width:10px"></th><th>Kampagne</th><th>Nischen</th><th class="n">ASINs</th><th class="n">Gebot</th><th class="n">Budget</th><th class="n">Impr.</th><th class="n">Klicks</th><th class="n">Kosten</th><th class="n">Verk.</th><th class="n">ACoS</th></tr></thead><tbody>
      ${cs.map((c) => { const x = c.metrics, ac = x?.sales ? x.spend / x.sales : null; return `<tr class="${c.status === 'live' ? '' : 'dim'}"><td><i class="dot ${c.status === 'live' ? 'g' : ''}"></i></td>
        <td><b>${esc(name(c))}</b><span class="sm">${esc(c.type)} · ${esc(c.period)}</span></td>
        <td>${(c.niches || []).includes('*') ? '<span class="a-pill">alle</span>' : (c.niches || []).map((n) => `<span class="a-pill">${esc(n)}</span>`).join('') || '<span class="muted">–</span>'}</td>
        <td class="n">${c.asins ?? '·'}</td><td class="n">${esc(c.bid)}</td><td class="n">${esc(String(c.budget).replace('/Tag', ''))}</td>
        <td class="n">${x ? num(x.impressions) : '·'}</td><td class="n">${x ? num(x.clicks) : '·'}</td><td class="n">${x ? eur(x.spend, 2) : '·'}</td><td class="n">${x ? num(x.orders) : '·'}</td>
        <td class="n">${ac != null ? `<span class="a-pill ${ac > be ? 'r' : 'g'}">${num(ac * 100)} %</span>` : '·'}</td></tr>`; }).join('')}</tbody></table>`;
    const h = a.history || {}, p = st.pricing?.tshirt?.[0];
    el.innerHTML = k4 + card('Kampagnen', m?.at ? 'Stand ' + dmy(m.at) : `Zahlen ab der Auswertung ${nextReview()}`, table) + `<div class="a-g3">
      ${card('Regeln', '', `<ol class="a-ol">${(a.rules || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`)}
      ${card('Preis → Tantieme', 'T-Shirt DE', `<div style="padding:2px 10px 6px">${p && window.__MP_PLAN?.curve ? window.__MP_PLAN.curve(p) : ''}</div>`)}
      ${card('Früher', '2023–2025', `<div class="a-m4"><div><span>Kosten</span><b>${esc(h.spend)}</b></div><div><span>Umsatz</span><b>${esc(h.sales)}</b></div><div><span>ROAS</span><b>${esc(h.roas)}</b></div><div><span>Ergebnis</span><b style="color:var(--r)">${esc(h.result)}</b></div></div><div class="a-note">${esc(a.budgetCap || '')}</div>`)}</div>`;
  }

  // ----- Plan -----
  function aPlan(el, s, st) {
    const R = window.__MP_RULES, { r, ds } = aData(); if (!R) { el.innerHTML = '<div class="a-empty">Regelwerk fehlt.</div>'; return; }
    const pm = sessionStorage.getItem('mp.pmode') || 'rules';
    const tg = `<div class="seg sm" id="pmode" style="margin-bottom:12px;display:inline-flex"><button data-p="rules" class="${pm === 'rules' ? 'on' : ''}">Regeln</button><button data-p="strat" class="${pm === 'strat' ? 'on' : ''}">Strategie & Saison</button></div>`;
    const bindTg = () => (el.querySelector('#pmode').onclick = (e) => { const k = e.target.closest('button')?.dataset.p; if (k) { sessionStorage.setItem('mp.pmode', k); aPlan(el, s, st); } });
    if (pm === 'strat') { el.innerHTML = tg + '<div id="astrat"></div>'; bindTg(); window.__MP_PLAN?.strategy(el.querySelector('#astrat')); return; }
    const t = today(), NR = R.NICHE_RULES, hz = t < NR.kurz.bis ? 'kurz' : t < NR.lang.bis ? 'mittel' : 'lang';
    const acts = r?.actions || [];
    el.innerHTML = tg + card('Phase je Design', '<i class="dot g"></i> automatisch &nbsp; <i class="dot o"></i> deine Freigabe', `<div class="a-steps">${R.DESIGN_RULES.map((x, i) => { const n = ds.filter((d) => d.phase === x.phase).length; return `<div class="a-step ${n ? 'on' : ''}" title="${esc(x.regel)}\n→ ${esc(x.aktion)}"><i class="dot ${x.art === 'ok' ? 'o' : 'g'}"></i><b>${n}</b><div>${i + 1}. ${esc(x.phase)}</div><span>Tag ${esc(x.tage)}</span></div>`; }).join('')}</div>`)
      + (acts.length ? card(`Wartet auf dich <span class="a-pill o">${acts.length}</span>`, '', `<div class="a-acts">${acts.map((a) => `<div><b>${esc(a.what)}</b><span class="muted">${esc(a.title)}</span></div>`).join('')}</div>`) : '')
      + `<div class="a-g3">${Object.entries(NR).map(([k, v]) => { const [t1, t2] = v.titel.split(' – '); return `<div class="a-card ${k === hz ? 'a-on' : ''}"><div class="a-ch"><span class="t">${esc(t1)}</span><span class="muted a-stamp">${esc(t2 || '')}</span><span style="flex:1"></span>${k === hz ? '<span class="a-pill g">aktiv</span>' : ''}</div><ol class="a-ol">${v.regeln.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`; }).join('')}</div>
`;
    bindTg();
  }

  // ----- Bestand -----
  function aStock(el, s) {
    const T = s?.totals, prod = (k) => String(k || '').replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
    el.innerHTML = `<div class="a-k4">
      ${tile('Verkäufe gesamt', T ? num(T.units) : '–', T ? `${num(T.returned)} Retouren` : 'lädt …')}
      ${tile('Tantieme gesamt', T ? eur(T.royaltyEUR) : '–', T ? `Umsatz ${eur(T.revenueEUR)}` : '')}
      ${tile('Ø Tantieme', T?.units ? eur(T.royaltyEUR / T.units, 2) : '–', 'pro Verkauf')}
      ${tile('Märkte', s ? num(s.byMarket.length) : '–', s ? s.byMarket.slice(0, 3).map((x) => x.key).join(' · ') : '')}</div>
      <div class="a-g2">${card('Top-Designs', 'alle Zeiten', s ? `<table class="a-t"><tbody>${s.topDesigns.slice(0, 12).map((x, i, a) => `<tr><td class="muted n" style="width:16px">${i + 1}</td><td><div class="tt" style="max-width:440px" title="${esc(x.key)}">${esc(x.key)}</div></td><td style="width:90px"><span class="a-trk"><i style="width:${(x.units / Math.max(1, a[0].units)) * 100}%"></i></span></td><td class="n"><b>${x.units}</b></td><td class="n">${eur(x.royaltyEUR)}</td></tr>`).join('')}</tbody></table>` : '<div class="a-empty">lädt …</div>')}
      ${card('Produkte', 'gesamt', hbars((s?.byProduct || []).slice(0, 6), (x) => prod(x.key)))}</div>
      ${card('Bereinigung', 'live, älter als 1 Jahr, 12 Monate ohne Verkauf', '<div id="clb"></div>', '<button class="btn sec" id="cl">Prüfen</button>')}`;
    el.querySelector('#cl').onclick = (e) => { e.target.disabled = true; cleanup(el.querySelector('#clb')); };
  }

  async function cleanup(el) {
    el.innerHTML = '<div class="a-empty">Lade Designs und Verkäufe …</div>';
    const [ds, s12, sAll] = [await MP.designs(), await MP.sales(Date.now() - 365 * 864e5), await MP.sales(Date.now() - 7 * 365 * 864e5)];
    const n = (s) => (s || '').toLowerCase().replace(/[^a-z0-9äöüß ]/g, ' ').replace(/\s+/g, ' ').trim();
    const count = (rows, t) => { const k = n(t).slice(0, 22); return rows.filter((r) => n(r.name).includes(k)).reduce((a, r) => a + r.units, 0); };
    const live = ds.filter((d) => d.status.some((x) => x === 'PUBLISHED' || x === 'PROPAGATED'));
    const rows = live.map((d) => ({ ...d, u12: count(s12, d.title), uAll: count(sAll, d.title), age: Math.round((Date.now() - new Date(d.created)) / 864e5) })).sort((a, b) => a.u12 - b.u12 || b.age - a.age);
    const cand = rows.filter((r) => r.u12 === 0 && r.age > 365), never = cand.filter((r) => r.uAll === 0).length;
    let all = false; const sel = new Set();
    const draw = () => {
      const list = all ? rows : cand;
      el.innerHTML = `<div class="a-ch" style="border-top:1px solid #f0f1f4"><span class="a-pill">${live.length} live</span><span class="a-pill o">${cand.length} Kandidaten</span><span class="a-pill r">${never} nie verkauft</span><span style="flex:1"></span>
          <button class="fc ${all ? '' : 'on'}" data-v="0">Kandidaten</button><button class="fc ${all ? 'on' : ''}" data-v="1">Alle</button><button class="btn sec" id="selc">Kandidaten markieren</button></div>
        <table class="a-t"><thead><tr><th style="width:18px"></th><th>Design</th><th>Erstellt</th><th class="n">12 M</th><th class="n">gesamt</th></tr></thead><tbody>
        ${list.map((r) => `<tr><td><input type="checkbox" data-id="${r.id}" ${sel.has(r.id) ? 'checked' : ''}></td><td><div class="tt" title="${esc(r.title)}">${esc(r.title)}</div><span class="sm">${esc(r.brand)}</span></td><td class="muted">${r.created}</td><td class="n">${r.u12 || '·'}</td><td class="n">${r.uAll || '·'}</td></tr>`).join('') || '<tr><td colspan="5" class="a-empty">Keine Kandidaten.</td></tr>'}</tbody></table>`;
      el.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { all = b.dataset.v === '1'; draw(); }));
      el.querySelector('#selc').onclick = () => { cand.forEach((c) => sel.add(c.id)); draw(); };
      el.querySelectorAll('input[data-id]').forEach((c) => (c.onchange = () => (c.checked ? sel.add(c.dataset.id) : sel.delete(c.dataset.id))));
    };
    draw();
    window.__mpSelected = () => [...sel];
  }

  // ---------- Einstellungen (⚙) ----------
  function settings() {
    const c = MP.config();
    view.innerHTML = `<div class="card" style="max-width:620px"><div class="h">Autopilot</div>
      <label style="display:block;margin:6px 0"><input type="checkbox" id="as" ${c.autoStart ? 'checked' : ''}> Täglich ab <input type="number" id="ah" value="${c.autoStartHour}" style="width:54px"> Uhr bis <input type="number" id="lim" value="${c.dailyProductLimit}" style="width:60px"> Uploads</label>
      <label style="display:block;margin:6px 0">Automatisch freigeben nach <input type="number" id="aa" value="${c.autoApproveH}" style="width:54px"> h <span class="muted">(0 = nur manuell; gesperrte nie)</span></label>
      <label style="display:block;margin:6px 0">Pause zwischen Uploads <input type="number" id="d0" value="${c.delaySec[0]}" style="width:54px"> – <input type="number" id="d1" value="${c.delaySec[1]}" style="width:54px"> s</label>
      <label style="display:block;margin:6px 0"><input type="checkbox" id="tr" ${c.translate ? 'checked' : ''}> Amazon übersetzt Listings automatisch</label>
      <details style="margin-top:10px"><summary class="muted">Produkte × Märkte (JSON)</summary><textarea id="prod" rows="5" style="width:100%;margin-top:6px">${esc(JSON.stringify(c.products, null, 1))}</textarea></details>
      <button class="btn" id="save" style="margin-top:12px">Speichern</button> <span class="muted" style="font-size:11.5px">Chrome und Rechner müssen laufen.</span></div>`;
    view.querySelector('#save').onclick = () => {
      try {
        const v = (id) => view.querySelector('#' + id);
        MP.config({ products: JSON.parse(v('prod').value), dailyProductLimit: +v('lim').value, delaySec: [+v('d0').value, +v('d1').value], translate: v('tr').checked, autoStart: v('as').checked, autoStartHour: +v('ah').value, autoApproveH: +v('aa').value });
        v('save').textContent = 'Gespeichert ✓'; autopilotChip();
      } catch (e) { alert('Produkte-JSON fehlerhaft'); }
    };
  }

  window.addEventListener('storage', (e) => { if (e.key === 'mp.queue' && tab !== 'settings') show(); });
  show();
})();
