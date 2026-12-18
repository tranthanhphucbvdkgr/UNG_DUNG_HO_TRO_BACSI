(() => {
  if (window.top !== window) return;
  const VER = chrome.runtime.getManifest().version;
  const old = document.getElementById('khoamat-ext-host');
  if (old) { if (old.dataset.v === VER) return; old.remove(); }

  const FAB = 64, M = 8;              // cỡ logo, lề an toàn tối thiểu
  const host = document.createElement('div');
  host.id = 'khoamat-ext-host'; host.dataset.v = VER;
  host.style.cssText = 'all:initial;position:fixed;inset:0 auto auto 0;width:0;height:0;z-index:2147483647;';
  const root = host.attachShadow({ mode: 'open' });
  const LOGO = chrome.runtime.getURL('logo.png');
  const CSS = `
:host{all:initial}
*{box-sizing:border-box;font-family:"Segoe UI",Arial,sans-serif}
.fab{position:fixed;left:0;top:0;width:${FAB}px;height:${FAB}px;border-radius:50%;cursor:grab;border:3px solid #fff;padding:0;overflow:hidden;
 background:radial-gradient(circle at 30% 25%,#2a71c0,#0e2546);box-shadow:0 8px 24px rgba(11,34,61,.45);transition:box-shadow .18s,transform .12s;
 user-select:none;-webkit-user-select:none;touch-action:none;animation:pulse 2.6s infinite}
.fab img{width:100%;height:100%;object-fit:cover;pointer-events:none;border-radius:50%;-webkit-user-drag:none}
.fab:hover{transform:scale(1.06)}
.fab.dragging{cursor:grabbing;transform:scale(1.1);animation:none;box-shadow:0 14px 34px rgba(11,34,61,.55)}
.fab.open{animation:none;box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 4px #ffd166}
@keyframes pulse{0%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 0 rgba(35,100,170,.55)}70%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 16px rgba(35,100,170,0)}100%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 0 rgba(35,100,170,0)}}
.tip{position:fixed;left:0;top:0;background:#14325a;color:#fff;font-size:13px;font-weight:600;padding:6px 11px;border-radius:9px;white-space:nowrap;opacity:0;transition:opacity .15s;pointer-events:none;box-shadow:0 4px 14px #0004}
.tip.on{opacity:1}
.x{position:fixed;left:0;top:0;width:20px;height:20px;border-radius:50%;background:#fff;color:#a12020;border:1px solid #e3c3c3;font-size:12px;line-height:17px;text-align:center;cursor:pointer;opacity:0;transition:opacity .15s;font-weight:800;padding:0}
.x.on{opacity:1}
.panel{position:fixed;left:0;top:0;width:min(1100px,calc(100vw - 24px));height:min(calc(100vh - 110px),900px);min-height:300px;background:#f2f6fb;border-radius:18px;
 box-shadow:0 24px 70px rgba(8,25,48,.45);overflow:hidden;display:flex;flex-direction:column;transition:transform .2s ease,opacity .2s ease;border:1px solid #c9d6e6}
.panel.hide{transform:scale(.05);opacity:0;pointer-events:none;visibility:hidden;transition:transform .2s ease,opacity .2s ease,visibility 0s .2s}
.bar{height:40px;flex:0 0 40px;background:linear-gradient(120deg,#0e2546,#1b5aa6 60%,#0b6f86);color:#fff;display:flex;align-items:center;gap:8px;padding:0 8px 0 12px;cursor:move;user-select:none;touch-action:none}
.bar img{width:26px;height:26px;border-radius:50%;border:2px solid #fff;object-fit:cover;pointer-events:none}
.bar b{font-size:14px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.bar button{all:unset;cursor:pointer;color:#fff;font-size:13px;font-weight:700;padding:5px 10px;border-radius:8px;background:rgba(255,255,255,.14);white-space:nowrap}
.bar button:hover{background:rgba(255,255,255,.28)}
iframe{flex:1;width:100%;border:0;background:#f2f6fb}
.load{flex:1;display:grid;place-items:center;color:#14325a;font-size:15px;font-weight:600}
.shield{position:fixed;inset:0;display:none;cursor:grabbing}
.shield.on{display:block}
@media (max-width:640px){.bar .lb{display:none}}
@media print{.fab,.tip,.x,.panel,.shield{display:none!important}}`;
  try { const sh = new CSSStyleSheet(); sh.replaceSync(CSS); root.adoptedStyleSheets = [sh]; }
  catch (e) { const st = document.createElement('style'); st.textContent = CSS; root.appendChild(st); }
  root.innerHTML += `
<div class="shield" id="shield"></div>
<div class="panel hide" id="panel"><div class="bar" id="bar" title="Kéo để di chuyển cửa sổ · bấm đúp để phóng to/thu về"><img src="${LOGO}" alt=""><b>👁️ Khoa Mắt – ICD-10 · Khám sức khỏe · Quy trình thủ thuật</b>
<button id="size" title="Phóng to / thu về">⤢ <span class="lb">Phóng to</span></button><button id="tab" title="Mở trong tab riêng">↗ <span class="lb">Tab riêng</span></button><button id="min" title="Thu nhỏ (bấm logo hoặc bấm ra ngoài cũng thu nhỏ)">— <span class="lb">Thu nhỏ</span></button></div>
<div class="load" id="load">⏳ Đang mở ứng dụng…</div></div>
<button class="fab" id="fab" title="Khoa Mắt – bấm để mở/thu nhỏ, kéo để di chuyển"><img src="${LOGO}" alt="Logo Trần Thanh Phúc" draggable="false"></button>
<span class="tip" id="tip"></span><button class="x" id="x" title="Ẩn logo trên trang này">✕</button>`;
  (document.body || document.documentElement).appendChild(host);

  /* Không in logo / cửa sổ khi in trang (hai lớp bảo vệ) */
  try { const ps = new CSSStyleSheet(); ps.replaceSync('@media print{#khoamat-ext-host{display:none!important}}'); document.adoptedStyleSheets = [...document.adoptedStyleSheets, ps]; } catch (e) {}
  addEventListener('beforeprint', () => { host.style.display = 'none'; });
  addEventListener('afterprint', () => { host.style.display = ''; });

  const $ = (id) => root.getElementById(id);
  const panel = $('panel'), fab = $('fab'), tip = $('tip'), xb = $('x'), shield = $('shield');
  const alive = () => { try { return !!(chrome.runtime && chrome.runtime.id); } catch (e) { return false; } };
  const store = (k, v) => { try { if (alive()) chrome.storage.local.set({ [k]: v }); } catch (e) {} };
  let open = false, frame = null, big = false;
  // Vị trí logo: tính từ cạnh phải – dưới (giữ nguyên khi đổi cỡ cửa sổ)
  let pos = { r: 22, b: 22 };
  let panelPos = null;               // vị trí cửa sổ do người dùng kéo (left/top), null = tự đặt cạnh logo

  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  function vw() { return document.documentElement.clientWidth || innerWidth; }
  function vh() { return document.documentElement.clientHeight || innerHeight; }
  function fixPos() { pos.r = clamp(pos.r, M, vw() - FAB - M); pos.b = clamp(pos.b, M, vh() - FAB - M); }
  function fabXY() { return { x: vw() - pos.r - FAB, y: vh() - pos.b - FAB }; }
  function layout() {
    fixPos();
    const { x, y } = fabXY();
    fab.style.transform = ''; fab.style.left = x + 'px'; fab.style.top = y + 'px';
    xb.style.left = (x + FAB - 16) + 'px'; xb.style.top = (y - 4) + 'px';
    const leftSide = x + FAB / 2 < vw() / 2;
    tip.style.top = (y + FAB / 2 - 15) + 'px';
    tip.style.left = leftSide ? (x + FAB + 10) + 'px' : 'auto';
    tip.style.right = leftSide ? 'auto' : (vw() - x + 10) + 'px';
    placePanel();
  }
  function placePanel() {
    if (big) { Object.assign(panel.style, { left: '10px', top: '10px', width: 'calc(100vw - 20px)', height: 'calc(100vh - 20px)' }); return; }
    panel.style.width = ''; panel.style.height = '';
    const pw = panel.offsetWidth || Math.min(1100, vw() - 24), ph = panel.offsetHeight || Math.min(vh() - 110, 900);
    let L, T;
    if (panelPos) { L = panelPos.x; T = panelPos.y; }
    else {
      const { x, y } = fabXY();
      L = (x + FAB / 2 > vw() / 2) ? x + FAB - pw : x;          // canh theo phía của logo
      T = (y + FAB / 2 > vh() / 2) ? y - ph - 12 : y + FAB + 12; // mở lên trên nếu logo ở nửa dưới
    }
    L = clamp(L, M, vw() - pw - M); T = clamp(T, M, vh() - ph - M);
    panel.style.left = L + 'px'; panel.style.top = T + 'px';
    panel.style.transformOrigin = `${clamp(fabXY().x + FAB / 2 - L, 0, pw)}px ${clamp(fabXY().y + FAB / 2 - T, 0, ph)}px`;
  }
  function ensureFrame() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.src = chrome.runtime.getURL('app.html');
    frame.allow = 'clipboard-read; clipboard-write; fullscreen';
    frame.addEventListener('load', () => { const l = $('load'); if (l) l.remove(); });
    panel.appendChild(frame);
  }
  function setOpen(v) {
    if (v && !alive()) { host.remove(); return; }
    open = v; if (v) { ensureFrame(); placePanel(); }
    panel.classList.toggle('hide', !v); fab.classList.toggle('open', v);
    tip.textContent = v ? '— Bấm để thu nhỏ' : '👁️ Khoa Mắt – bấm để mở';
  }
  function setBig(v) { big = v; $('size').innerHTML = v ? '⤡ <span class="lb">Thu về</span>' : '⤢ <span class="lb">Phóng to</span>'; placePanel(); }

  /* Kéo logo: dùng lớp phủ để không mất sự kiện khi chuột đi qua iframe/ra ngoài */
  let drag = null;
  function startDrag(e, kind) {
    if (e.button !== undefined && e.button !== 0) return;
    const r = panel.getBoundingClientRect();
    drag = { kind, sx: e.clientX, sy: e.clientY, r: pos.r, b: pos.b, px: r.left, py: r.top, moved: false, id: e.pointerId };
    shield.classList.add('on'); try { (kind === 'fab' ? fab : $('bar')).setPointerCapture(e.pointerId); } catch (_) {}
  }
  function moveDrag(e) {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true;
    if (drag.kind === 'fab') { fab.classList.add('dragging'); tip.classList.remove('on'); pos.r = drag.r - dx; pos.b = drag.b - dy; layout(); }
    else { if (big) return; panelPos = { x: drag.px + dx, y: drag.py + dy }; placePanel(); }
  }
  function endDrag(e) {
    if (!drag) return;
    const d = drag; drag = null; shield.classList.remove('on'); fab.classList.remove('dragging');
    try { (d.kind === 'fab' ? fab : $('bar')).releasePointerCapture(d.id); } catch (_) {}
    if (d.kind === 'fab') { if (d.moved) { layout(); store('km_fab', { r: pos.r, b: pos.b }); } else setOpen(!open); }
  }
  fab.addEventListener('pointerdown', (e) => { e.preventDefault(); startDrag(e, 'fab'); });
  $('bar').addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; startDrag(e, 'bar'); });
  [fab, $('bar'), shield].forEach((el) => { el.addEventListener('pointermove', moveDrag); el.addEventListener('pointerup', endDrag); el.addEventListener('pointercancel', endDrag); el.addEventListener('lostpointercapture', endDrag); });
  fab.addEventListener('click', (e) => e.preventDefault());
  fab.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!open); } });
  fab.addEventListener('pointerenter', () => { if (!drag) { tip.classList.add('on'); xb.classList.add('on'); } });
  fab.addEventListener('pointerleave', () => { tip.classList.remove('on'); setTimeout(() => { if (!xb.matches(':hover')) xb.classList.remove('on'); }, 600); });
  xb.addEventListener('pointerleave', () => xb.classList.remove('on'));

  /* Bấm ra ngoài cửa sổ (trên trang web) → thu nhỏ */
  document.addEventListener('pointerdown', (e) => { if (open && !drag && !e.composedPath().includes(host)) setOpen(false); }, true);
  addEventListener('blur', () => { /* bấm vào iframe khác của trang không tính */ });

  $('min').onclick = () => setOpen(false);
  $('size').onclick = () => setBig(!big);
  $('tab').onclick = () => { try { chrome.runtime.sendMessage({ t: 'km-open-tab' }); } catch (e) {} setOpen(false); };
  xb.onclick = (e) => { e.stopPropagation(); host.remove(); };
  $('bar').addEventListener('dblclick', (e) => { if (!e.target.closest('button')) { panelPos = null; setBig(!big); } });
  addEventListener('resize', () => { layout(); });
  try { chrome.runtime.onMessage.addListener((m, s, reply) => { if (m && m.t === 'km-toggle') { setOpen(!open); reply && reply({ ok: true }); } }); } catch (e) {}
  document.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (e.shiftKey) { pos = { r: 22, b: 22 }; panelPos = null; layout(); store('km_fab', pos); } // Alt+Shift+K: đưa logo về góc phải dưới
      else setOpen(!open);
    }
    if (e.key === 'Escape' && open) setOpen(false);
  });
  try { chrome.storage.local.get('km_fab', (r) => { if (r && r.km_fab && isFinite(r.km_fab.r) && isFinite(r.km_fab.b)) pos = { r: +r.km_fab.r, b: +r.km_fab.b }; layout(); }); } catch (e) { layout(); }
  layout();
})();
