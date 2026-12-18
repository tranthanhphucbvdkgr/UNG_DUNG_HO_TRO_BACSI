(() => {
  if (window.top !== window) return;
  const VER = chrome.runtime.getManifest().version;
  const old = document.getElementById('khoamat-ext-host');
  if (old) { if (old.dataset.v === VER) return; old.remove(); }
  const host = document.createElement('div');
  host.id = 'khoamat-ext-host'; host.dataset.v = VER;
  host.style.cssText = 'all:initial;position:fixed;z-index:2147483647;right:0;bottom:0;width:0;height:0;';
  const root = host.attachShadow({ mode: 'open' });
  const LOGO = chrome.runtime.getURL('logo.png');
  const CSS = `
:host{all:initial}
*{box-sizing:border-box;font-family:"Segoe UI",Arial,sans-serif}
.fab{position:fixed;right:22px;bottom:22px;width:68px;height:68px;border-radius:50%;cursor:pointer;border:3px solid #fff;
 background:radial-gradient(circle at 30% 25%,#2a71c0,#0e2546);box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 0 rgba(35,100,170,.55);
 display:grid;place-items:center;padding:0;overflow:hidden;transition:transform .18s,box-shadow .18s;animation:pulse 2.6s infinite;user-select:none;touch-action:none}
.fab img{width:100%;height:100%;object-fit:cover;pointer-events:none;border-radius:50%}
.fab:hover{transform:scale(1.07)}
.fab.open{animation:none;box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 4px #ffd166}
.badge{position:absolute;right:-2px;top:-2px;background:#ff5a5f;color:#fff;font-size:11px;font-weight:800;border-radius:10px;padding:1px 6px;border:2px solid #fff;pointer-events:none}
.tip{position:fixed;right:98px;bottom:40px;background:#14325a;color:#fff;font-size:13px;font-weight:600;padding:6px 11px;border-radius:9px;white-space:nowrap;opacity:0;transform:translateX(6px);transition:.15s;pointer-events:none;box-shadow:0 4px 14px #0004}
.wrapfab:hover .tip{opacity:1;transform:none}
.x{position:fixed;right:18px;bottom:84px;width:20px;height:20px;border-radius:50%;background:#fff;color:#a12020;border:1px solid #e3c3c3;font-size:12px;line-height:17px;text-align:center;cursor:pointer;opacity:0;transition:.15s;font-weight:800}
.wrapfab:hover .x{opacity:1}
@keyframes pulse{0%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 0 rgba(35,100,170,.55)}70%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 16px rgba(35,100,170,0)}100%{box-shadow:0 8px 24px rgba(11,34,61,.45),0 0 0 0 rgba(35,100,170,0)}}
.panel{position:fixed;right:22px;bottom:102px;width:min(1240px,calc(100vw - 44px));height:min(90vh - 110px,940px);min-height:320px;background:#f2f6fb;border-radius:18px;
 box-shadow:0 24px 70px rgba(8,25,48,.45);overflow:hidden;display:flex;flex-direction:column;transform-origin:100% 100%;transition:transform .22s ease,opacity .22s ease;border:1px solid #c9d6e6}
.panel.hide{transform:scale(.06);opacity:0;pointer-events:none}
.bar{height:40px;flex:0 0 40px;background:linear-gradient(120deg,#0e2546,#1b5aa6 60%,#0b6f86);color:#fff;display:flex;align-items:center;gap:8px;padding:0 8px 0 12px;cursor:move;user-select:none}
.bar img{width:26px;height:26px;border-radius:50%;border:2px solid #fff;object-fit:cover}
.bar b{font-size:14px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar button{all:unset;cursor:pointer;color:#fff;font-size:13px;font-weight:700;padding:5px 10px;border-radius:8px;background:rgba(255,255,255,.14)}
.bar button:hover{background:rgba(255,255,255,.28)}
iframe{flex:1;width:100%;border:0;background:#f2f6fb}
.load{flex:1;display:grid;place-items:center;color:#14325a;font-size:15px;font-weight:600}
`;
  try { const sh = new CSSStyleSheet(); sh.replaceSync(CSS); root.adoptedStyleSheets = [sh]; } catch (e) { const st = document.createElement('style'); st.textContent = CSS; root.appendChild(st); }
  root.innerHTML += `

<div class="panel hide" id="panel"><div class="bar" id="bar"><img src="${LOGO}" alt=""><b>👁️ Khoa Mắt – ICD-10 · Khám sức khỏe · Quy trình thủ thuật</b>
<button id="size" title="Phóng to / thu về">⤢ Phóng to</button><button id="tab" title="Mở trong tab riêng (dùng được chọn thư mục dữ liệu)">↗ Mở tab riêng</button><button id="min" title="Thu nhỏ">— Thu nhỏ</button></div>
<div class="load" id="load">⏳ Đang mở ứng dụng…</div></div>
<div class="wrapfab"><button class="fab" id="fab" title="Khoa Mắt"><img src="${LOGO}" alt="Logo Trần Thanh Phúc"></button><span class="tip" id="tip">👁️ Khoa Mắt – bấm để mở</span><span class="x" id="x" title="Ẩn nút trên trang này">✕</span></div>`;
  (document.body || document.documentElement).appendChild(host);
  const $ = (id) => root.getElementById(id);
  const panel = $('panel'), fab = $('fab');
  let open = false, frame = null, big = false;
  function ensureFrame() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.src = chrome.runtime.getURL('app.html');
    frame.allow = 'clipboard-read; clipboard-write';
    frame.addEventListener('load', () => { const l = $('load'); if (l) l.remove(); });
    panel.appendChild(frame);
  }
  function setOpen(v) {
    open = v; if (v) ensureFrame();
    panel.classList.toggle('hide', !v); fab.classList.toggle('open', v);
    $('tip').textContent = v ? '— Bấm để thu nhỏ' : '👁️ Khoa Mắt – bấm để mở';
    
  }
  function setBig(v) {
    big = v;
    Object.assign(panel.style, v ? { right: '10px', bottom: '10px', width: 'calc(100vw - 20px)', height: 'calc(100vh - 20px)' } : { right: '22px', bottom: '102px', width: '', height: '' });
    $('size').textContent = v ? '⤡ Thu về' : '⤢ Phóng to';
  }
  // Kéo nút logo để đổi vị trí (bấm không kéo = mở/thu nhỏ)
  let drag = null;
  fab.addEventListener('pointerdown', (e) => { if (!chrome.runtime || !chrome.runtime.id) { host.remove(); return; } drag = { x: e.clientX, y: e.clientY, r: parseInt(getComputedStyle(fab).right), b: parseInt(getComputedStyle(fab).bottom), moved: false }; fab.setPointerCapture(e.pointerId); });
  fab.addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    if (drag.moved) { const r = Math.min(Math.max(4, drag.r - dx), innerWidth - 76), b = Math.min(Math.max(4, drag.b - dy), innerHeight - 76); place(r, b); }
  });
  fab.addEventListener('pointerup', () => {
    if (!drag) return; const moved = drag.moved; drag = null;
    if (moved) { try { chrome.storage.local.set({ km_fab: { r: parseInt(fab.style.right), b: parseInt(fab.style.bottom) } }); } catch (e) {} }
    else setOpen(!open);
  });
  function place(r, b) { fab.style.right = r + 'px'; fab.style.bottom = b + 'px'; $('tip').style.right = (r + 76) + 'px'; $('tip').style.bottom = (b + 18) + 'px'; $('x').style.right = (r - 4) + 'px'; $('x').style.bottom = (b + 62) + 'px'; if (!big) { panel.style.right = Math.max(10, Math.min(r, innerWidth - 400)) + 'px'; panel.style.bottom = Math.min(b + 80, innerHeight - 330) + 'px'; } }
  try { chrome.storage.local.get('km_fab', (r) => { if (r && r.km_fab) place(r.km_fab.r, r.km_fab.b); else place(22, 22); }); } catch (e) { place(22, 22); }
  $('min').onclick = () => setOpen(false);
  $('size').onclick = () => setBig(!big);
  $('tab').onclick = () => { try { chrome.runtime.sendMessage({ t: 'km-open-tab' }); } catch (e) {} setOpen(false); };
  $('x').onclick = (e) => { e.stopPropagation(); host.remove(); };
  $('bar').addEventListener('dblclick', () => setBig(!big));
  chrome.runtime.onMessage.addListener((m, s, reply) => { if (m && m.t === 'km-toggle') { setOpen(!open); reply && reply({ ok: true }); } });
  document.addEventListener('keydown', (e) => { if (e.altKey && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); setOpen(!open); } });
})();
