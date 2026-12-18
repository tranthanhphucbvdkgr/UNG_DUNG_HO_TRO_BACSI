'use strict';
/* ====================== TIỆN ÍCH CHUNG ====================== */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>(s||'').toString().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
function toast(m,ms=2600){const t=$('toast');t.innerHTML=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),ms)}
function copyText(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('📋 Đã sao chép')).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy');toast('📋 Đã sao chép')}catch(e){toast('Không sao chép được')}a.remove()})}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function csv(rows){return '\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n')}
function b64blob(b,type){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type})}
function openModal(title,body,foot){$('mTitle').textContent=title;$('mBody').innerHTML=body;$('mFoot').innerHTML='';(foot||[]).forEach(b=>$('mFoot').append(b));$('modal').classList.add('on')}
document.addEventListener('click',e=>{if(e.target.matches&&e.target.matches('summary input[type=checkbox]'))e.stopPropagation()},true);
function closeModal(){$('modal').classList.remove('on')}
function btn(label,cls,fn){const b=document.createElement('button');b.innerHTML=label;if(cls)b.className=cls;b.onclick=fn;return b}
const today=()=>new Date().toLocaleDateString('vi-VN');

/* ====================== LƯU TRỮ ====================== */
const LS_KEY='khoamat_app_v2';
let STORE={procs:null,drvLog:[],wrkLog:[],savedAt:0};
let dirHandle=null,dirOK=false;
const HAS_CS=(()=>{try{return !!(window.chrome&&chrome.storage&&chrome.storage.local&&chrome.runtime&&chrome.runtime.id)}catch(e){return false}})();
const EMBED=(()=>{try{return window.top!==window}catch(e){return true}})();
function loadLocal(){try{const s=JSON.parse(localStorage.getItem(LS_KEY)||'null');if(s)STORE=Object.assign(STORE,s)}catch(e){}}
let saveT=null;
function save(){STORE.savedAt=Date.now();try{localStorage.setItem(LS_KEY,JSON.stringify(STORE))}catch(e){if(!HAS_CS)toast('⚠️ Bộ nhớ trình duyệt không lưu được – hãy sao lưu ra tệp')}if(HAS_CS){try{chrome.storage.local.set({[LS_KEY]:STORE})}catch(e){}}clearTimeout(saveT);saveT=setTimeout(writeDir,400);renderStore()}
const IDB={db:null,open(){return new Promise((ok,no)=>{if(!window.indexedDB)return no();const r=indexedDB.open('khoamat_fs',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>{this.db=r.result;ok()};r.onerror=no})},
 get(k){return new Promise(ok=>{try{const t=this.db.transaction('h').objectStore('h').get(k);t.onsuccess=()=>ok(t.result);t.onerror=()=>ok(null)}catch(e){ok(null)}})},
 set(k,v){return new Promise(ok=>{try{const t=this.db.transaction('h','readwrite');t.objectStore('h').put(v,k);t.oncomplete=ok;t.onerror=ok}catch(e){ok()}})}};
async function writeDir(){if(!dirHandle||!dirOK)return;try{const fh=await dirHandle.getFileHandle('KhoaMat_DuLieu.json',{create:true});const w=await fh.createWritable();await w.write(JSON.stringify(Object.assign({app:'KhoaMat',ver:APP_VER},STORE),null,1));await w.close()}catch(e){dirOK=false;renderStore()}}
async function readDir(){try{const fh=await dirHandle.getFileHandle('KhoaMat_DuLieu.json',{create:false});const f=await fh.getFile();const d=JSON.parse(await f.text());return d}catch(e){return null}}
async function afterDirConnected(){dirOK=true;const d=await readDir();if(d&&(d.savedAt||0)>(STORE.savedAt||0)){STORE=Object.assign(STORE,{procs:d.procs??STORE.procs,drvLog:d.drvLog||[],wrkLog:d.wrkLog||[],savedAt:d.savedAt});try{localStorage.setItem(LS_KEY,JSON.stringify(STORE))}catch(e){}refreshAll();toast('📁 Đã nạp dữ liệu từ thư mục')}else{await writeDir()}renderStore()}
async function pickDir(){if(EMBED){toast('📁 Chọn thư mục cần mở ứng dụng ở cửa sổ lớn – đang mở tab mới…',3500);window.open(location.href,'_blank');return}if(!window.showDirectoryPicker){toast('Trình duyệt này không hỗ trợ chọn thư mục – hãy dùng Chrome/Edge hoặc dùng Sao lưu .json',4200);return}
 try{let h=await window.showDirectoryPicker({id:'khoamat',mode:'readwrite'});dirHandle=h;await IDB.set('dir',h);await afterDirConnected();toast('✅ Đã kết nối thư mục "'+esc(h.name)+'"')}catch(e){if(e.name!=='AbortError')toast('Không kết nối được thư mục')}}
async function reconnectDir(){if(!dirHandle)return pickDir();try{const p=await dirHandle.requestPermission({mode:'readwrite'});if(p==='granted'){await afterDirConnected();toast('✅ Đã kết nối lại thư mục')}}catch(e){pickDir()}}
async function initDir(){try{await IDB.open();const h=await IDB.get('dir');if(h){dirHandle=h;const p=await h.queryPermission({mode:'readwrite'});if(p==='granted')await afterDirConnected()}}catch(e){}renderStore()}
function renderStore(){const n=(STORE.procs||BUILTIN_PROCS).length;const s=dirHandle?(dirOK?`<span class="dot on"></span> Thư mục dữ liệu: <b>${esc(dirHandle.name)}</b> (tự động lưu)`:`<span class="dot"></span> Thư mục "${esc(dirHandle.name)}" chưa cấp quyền – bấm Kết nối lại`):`<span class="dot"></span> Đang lưu trong bộ nhớ trình duyệt (chưa kết nối thư mục)`;
 [$('pStore'),$('hStore')].forEach(e=>e&&(e.innerHTML=s));$('hReconn').style.display=dirHandle&&!dirOK?'':'none'}

/* ====================== DỮ LIỆU ICD (THÔNG TƯ 06/2026/TT-BYT) ====================== */
const CK=EYE.ck,ENR=EYE.enr,CH=FULL.ch,BLK=FULL.blk,SB=FULL.sb||[];
const REMOVED={};(FULL.removed||[]).forEach(r=>REMOVED[r[0]]=r[1]);
const CKICON={MI:['😌','#ffe9d6'],KG:['💧','#dff1ff'],BD:['🌈','#f3e6ff'],TTT:['🔍','#e6f5ff'],GL:['🌀','#e3f7f1'],DM:['🎯','#ffe3e3'],TK:['🧠','#f6e8ff'],LAC:['👀','#fff3cf'],KX:['👓','#e7f0ff'],CT:['🩹','#ffe8e0'],UB:['🎗️','#ffe6f0'],BT:['👶','#fff0d9'],TT:['🩺','#e6f7ea'],NC:['⚙️','#eef1f5'],Z:['📋','#eef3e8']};
const CHICON=['🦠','🎗️','🩸','⚗️','🧠','⚡','👁️','👂','❤️','🫁','🍽️','🧴','🦴','🫘','🤰','👶','🧬','🌡️','🩹','🚑','📋','🧪'];
const CHCOL=['#ffe8e0','#ffe6f0','#ffe3e3','#fff3cf','#f3e6ff','#f6e8ff','#dff1ff','#e6f5ff','#ffe3e3','#e3f7f1','#fff0d9','#ffe9d6','#eef1f5','#e7f0ff','#ffe6f0','#fff0d9','#f3e6ff','#fff3cf','#ffe8e0','#eef1f5','#eef3e8','#e6f7ea'];
/* Cờ chính thức – Phụ lục TT 06/2026: bit0=cột24 … bit5=cột29 */
const F_NOMAIN=1,F_NOPREF=2,F_NOUSE=4,F_DEATH=8,F_FEMALE=16,F_MALE=32;
const DB=[],BY={};
FULL.codes.forEach(r=>{const raw=r[0],c=raw.replace(/[†*]/g,'');const x={c,raw,n:r[1],en:r[2],b:r[3],ch:BLK[r[3]][1],lv:r[4],fl:r[5]||0,g:r[6]||'',s1:r[7],s2:r[8],kids:[]};
 x.star=/\*$/.test(raw);x.dagger=/†$/.test(raw);const e=ENR[c];if(e){x.eye=1;x.cn=e[0];x.k=e[1];x.s=e[2];x.d=e[3];x.r=e[4];x.w=e[5];x.ef=e[6]}else{x.r=[];x.ef=[]}
 DB.push(x);BY[c]=x});
DB.forEach(x=>{const p=x.lv===4?x.c.slice(0,3):x.lv===5?x.c.slice(0,5):null;x.p=p&&BY[p]?p:null;if(x.p)BY[x.p].kids.push(x.c)});
DB.forEach(x=>{x.parent=x.kids.length>0;x.cnt=!!(x.fl&F_NOUSE);
 x._n=norm([x.c,x.c.replace('.',''),x.n,x.en,x.cn||'',x.w||'',x.s||''].join(' '));x._g=norm(x.g);x._c=norm(x.c).replace('.','')});
const NCODE=DB.length;
const has=(x,f)=>{switch(f){case'parent':return x.cnt;case'nomain':return !!(x.fl&F_NOMAIN);case'nopref':return !!(x.fl&F_NOPREF);case'death':return !!(x.fl&F_DEATH);
 case'female':return !!(x.fl&F_FEMALE);case'male':return !!(x.fl&F_MALE);case'star':return x.star;case'dagger':return x.dagger;
 case'unspec':return /\.9\d?$/.test(x.c)||/không (đặc hiệu|xác định|rõ)/i.test(x.n);
 case'ext':return /^[VWXY]\d/.test(x.c);case'exam':return /^Z(0[0-9]|1[0-3])/.test(x.c)||x.ef.includes('exam');
 case'symptom':return /^R/.test(x.c)||x.ef.includes('symptom');case'status':return /^Z(2[0-9]|3[0-9]|4[0-9]|5[0-9]|7[0-9]|8[0-9]|9[0-9])/.test(x.c)&&!x.ef.includes('exam')||x.ef.includes('status');
 case'inj':return /^[ST]/.test(x.c);case'newborn':return /^P/.test(x.c)||x.ef.includes('newborn');case'preg':return /^O/.test(x.c);
 default:return x.ef.includes(f)}};
const TT='<b>TT 06/2026</b> – ';
function warnings(x){const W=[];const rel=(x.r||[]).map(c=>BY[c]).filter(Boolean);
 /* --- Quy tắc chính thức của Thông tư 06/2026/TT-BYT (cột 24–29 Phụ lục) --- */
 if(has(x,'parent'))W.push(['red','⛔',TT+'cột 26: mã KHÔNG được sử dụng vì đã có mã 4 hoặc 5 ký tự cụ thể hơn. Chọn mã chi tiết'+(x.kids.length?': '+x.kids.slice(0,12).join(', ')+(x.kids.length>12?'…':''):'')+'.']);
 if(has(x,'nomain')){const m=x.n.match(/\(([A-Z]\d\d[^)]*†)\)/);const dg=rel.filter(r=>r.dagger).map(r=>r.c);W.push(['red','⛔',TT+'cột 24: mã KHÔNG được dùng là bệnh chính'+(x.star?' (mã biểu hiện *, ghi ở bệnh kèm theo cùng mã nguyên nhân †'+(dg.length?': '+dg.join(', '):m?': '+m[1]:'')+')':'')+'.'])}
 if(has(x,'nopref'))W.push(['amber','⚠️',TT+'cột 25: mã KHÔNG khuyến khích dùng là bệnh chính – ưu tiên mã bệnh xác định cụ thể hơn.']);
 if(has(x,'death'))W.push(['red','⚰️',TT+'cột 27: mã CHỈ sử dụng để mã hóa nguyên nhân tử vong – không dùng ghi chẩn đoán khám, chữa bệnh.']);
 if(has(x,'female'))W.push(['blue','♀️',TT+'cột 28: mã bệnh chỉ có hoặc chủ yếu có ở nữ giới.']);
 if(has(x,'male'))W.push(['blue','♂️',TT+'cột 29: mã bệnh chỉ có hoặc chủ yếu có ở nam giới.']);
 if(x.star&&!has(x,'nomain'))W.push(['amber','✳','Mã biểu hiện (dấu *) – thường đi kèm mã nguyên nhân (dấu †).']);
 if(!has(x,'parent')&&x.parent)W.push(['amber','🔢','Có các mã chi tiết hơn ('+x.kids.slice(0,6).join(', ')+(x.kids.length>6?'…':'')+') – nên dùng khi xác định được.']);
 if(has(x,'dagger')){const m=x.n.match(/\(([A-Z]\d\d[^)]*\*)\)/);const st=rel.filter(r=>r.star).map(r=>r.c).join(', ')||(m?m[1]:'');W.push(['amber','†','Mã nguyên nhân (dấu †) – nên ghi kèm mã biểu hiện (*)'+(st?': '+st:'')+'.'])}
 /* --- Quy định BHYT & lưu ý tham khảo (ngoài Thông tư 06) --- */
 if(has(x,'exam'))W.push(['red','💳','Khám sức khỏe, sàng lọc, khám không có bệnh, đo – lắp kính: không thuộc phạm vi BHYT chi trả (Luật BHYT). Thu theo giá dịch vụ.']);
 if(has(x,'nonbhyt'))W.push(['red','💳','Mắt giả và vật tư thay thế tương tự không thuộc phạm vi BHYT chi trả.']);
 if(has(x,'kx'))W.push(['amber','👓','Điều trị lác, tật khúc xạ: BHYT chi trả cho người DƯỚI 18 tuổi (Luật 51/2024/QH15, từ 01/7/2025). Người từ đủ 18 tuổi không được BHYT thanh toán; kính mắt không thuộc phạm vi chi trả.']);
 if(has(x,'presby'))W.push(['amber','👓','Lão thị gặp ở người lớn tuổi → không thuộc đối tượng BHYT chi trả điều trị tật khúc xạ.']);
 if(has(x,'ext')&&!has(x,'nomain'))W.push(['amber','ℹ️','Mã nguyên nhân bên ngoài (Chương XX) – thường ghi ở bệnh kèm theo, đi cùng mã chấn thương/ngộ độc.']);
 if(has(x,'unspec')&&!has(x,'parent')&&!has(x,'nopref'))W.push(['blue','ℹ️','Mã không xác định chi tiết – chỉ dùng khi hồ sơ chưa đủ thông tin; nên dùng mã cụ thể nếu đã xác định.']);
 if(has(x,'inj'))W.push(['blue','🩹','Chấn thương, ngộ độc: ghi thêm mã nguyên nhân bên ngoài (V01–Y98) ở bệnh kèm theo.']);
 if(has(x,'aged'))W.push(['blue','👴','Đục TTT tuổi già – dùng cho người lớn tuổi; người trẻ dùng H26.0, bẩm sinh dùng Q12.0.']);
 if(has(x,'infant'))W.push(['blue','👶','Chỉ dùng cho trẻ sinh non / nhũ nhi.']);
 if(!W.some(w=>w[0]==='red'))W.unshift(['green','✅',(has(x,'nopref')?'Mã hợp lệ nhưng không khuyến khích làm bệnh chính.':'Mã hợp lệ – dùng được làm bệnh chính')+' (danh mục TT 06/2026/TT-BYT).']);
 return W}
function badges(x){const b=[];if(has(x,'parent'))b.push('<span class="bd red">Đã có mã chi tiết</span>');if(has(x,'nomain'))b.push('<span class="bd red">Không làm bệnh chính</span>');if(has(x,'nopref'))b.push('<span class="bd amber">Không khuyến khích</span>');if(has(x,'death'))b.push('<span class="bd red">Chỉ nguyên nhân tử vong</span>');
 if(has(x,'female'))b.push('<span class="bd blue">♀ Nữ</span>');if(has(x,'male'))b.push('<span class="bd blue">♂ Nam</span>');
 if(x.dagger)b.push('<span class="bd amber">† Nguyên nhân</span>');if(x.star)b.push('<span class="bd amber">* Biểu hiện</span>');if(has(x,'exam')||has(x,'nonbhyt'))b.push('<span class="bd red">Ngoài BHYT</span>');
 if(has(x,'kx'))b.push('<span class="bd amber">&lt;18 tuổi BHYT</span>');if(x.eye)b.push('<span class="bd green">👁️ Nhãn khoa</span>');return b.join('')}
const isRed=x=>warnings(x).some(w=>w[0]==='red');
/* giai đoạn / mức độ gợi ý theo nhóm */
const STAGE=[
 [/^(E1[0-4]\.3|H36\.0)/,'Phân độ bệnh võng mạc ĐTĐ (ICDR/ETDRS): Chưa có bệnh võng mạc → Không tăng sinh nhẹ – vừa – nặng → Tăng sinh. Ghi riêng phù hoàng điểm ĐTĐ (không / có, liên quan trung tâm hay không).'],
 [/^H35\.0/,'Bệnh võng mạc tăng huyết áp: phân độ Keith–Wagener–Barker I–IV (I: hẹp tiểu động mạch; II: bắt chéo động–tĩnh mạch; III: xuất huyết, xuất tiết; IV: phù gai thị).'],
 [/^H35\.1/,'ROP: giai đoạn 1–5, vùng I–III, có/không bệnh plus; ROP cần điều trị theo tiêu chuẩn chuyên môn.'],
 [/^H35\.3/,'Thoái hóa hoàng điểm tuổi già (AREDS): sớm – trung gian – muộn (teo địa lý / tân mạch hắc mạc). Lỗ hoàng điểm: giai đoạn 1–4 (Gass).'],
 [/^H40\.[0-9]/,'Glôcôm: giai đoạn theo thị trường (Hodapp–Parrish–Anderson: sớm MD > −6 dB; trung bình −6 đến −12 dB; nặng < −12 dB) kết hợp C/D, OCT RNFL. Góc đóng: nghi góc đóng – góc đóng – glôcôm góc đóng; cơn cấp / mạn tính.'],
 [/^Q15\.0/,'Glôcôm bẩm sinh: ghi nhãn áp, đường kính giác mạc, C/D, độ đục giác mạc trước và sau điều trị.'],
 [/^H2[56]\.|^H28\.0|^Q12\.0/,'Đục TTT: đục bắt đầu – đục chưa hoàn toàn – đục hoàn toàn (chín) – quá chín; độ cứng nhân (Buratto/LOCS III độ 1–5); ghi thị lực chỉnh kính tối đa và mức ảnh hưởng sinh hoạt.'],
 [/^H11\.0/,'Mộng thịt: Độ I – đầu mộng tại vùng rìa; Độ II – giữa rìa và bờ đồng tử; Độ III – tới bờ đồng tử; Độ IV – vượt bờ đồng tử. Thể: tiến triển (thân dày, nhiều mạch) / xơ (mỏng, ít mạch); nguyên phát / tái phát.'],
 [/^H16\.0|^E50\.3/,'Loét giác mạc: nhẹ (ổ < 2 mm, sâu < 1/3) – vừa (2–5 mm, 1/3–2/3) – nặng (> 5 mm, > 2/3, mủ tiền phòng), dọa thủng / thủng.'],
 [/^A71|^B94\.0/,'Mắt hột (WHO giản lược): TF – viêm hột; TI – viêm nặng; TS – sẹo; TT – lông quặm; CO – đục giác mạc.'],
 [/^H02\.4|^Q10\.0/,'Sụp mi: nhẹ (1–2 mm), vừa (3 mm), nặng (≥ 4 mm). Chức năng cơ nâng mi: tốt ≥ 8 mm, khá 5–7 mm, kém ≤ 4 mm.'],
 [/^H52\.1|^H44\.2/,'Cận thị: nhẹ (≤ −3 D) – trung bình (−3 đến −6 D) – nặng (> −6 D); cận thị bệnh lý khi có tổn thương hắc võng mạc.'],
 [/^H52\.[02367]/,'Ghi độ cầu, độ trụ, trục từng mắt; thị lực không kính và chỉnh kính tối đa; trẻ em ghi kết quả sau liệt điều tiết.'],
 [/^H53\.0/,'Nhược thị: nhẹ – trung bình (thị lực chỉnh kính khoảng 2/10 – 5/10) – nặng (< 2/10); một mắt / hai mắt; theo dõi đáp ứng điều trị che mắt.'],
 [/^H54\./,'Phân loại khiếm thị WHO (mắt tốt hơn, có chỉnh kính): nhẹ < 5/10 – ≥ 3/10; trung bình < 3/10 – ≥ 1/10; nặng < 1/10 – ≥ 1/20; mù < 1/20 hoặc thị trường < 10°.'],
 [/^H33\.[045]/,'Bong võng mạc: hoàng điểm còn áp / đã bong; số – vị trí vết rách; tăng sinh dịch kính võng mạc (PVR) độ A–C.'],
 [/^H20|^H22|^H30|^H32/,'Viêm màng bồ đào (SUN): vị trí (trước/trung gian/sau/toàn bộ); tế bào – flare tiền phòng 0 → 4+; khởi phát đột ngột / âm thầm; diễn biến cấp – tái phát – mạn; hoạt động / không hoạt động.'],
 [/^H05\.0|^L03\.2/,'Phân loại Chandler: I viêm trước vách – II viêm tổ chức hốc mắt – III áp-xe dưới màng xương – IV áp-xe hốc mắt – V huyết khối xoang hang.'],
 [/^H04\.1|^H16\.2|^H19\.3/,'Khô mắt (DEWS): mức 1–4 dựa trên triệu chứng (OSDI), TBUT, Schirmer, nhuộm giác mạc – kết mạc.'],
 [/^T26\.[1267]/,'Bỏng mắt (Roper-Hall/Dua): độ I–IV (VI) theo mức thiếu máu vùng rìa (số giờ) và tổn thương kết mạc; ghi pH trước – sau rửa.'],
 [/^S05|^T15/,'Chấn thương mắt: phân loại BETT (nhãn cầu kín/hở; đụng dập, rách lớp, vỡ, xuyên, dị vật nội nhãn); Ocular Trauma Score (OTS) để tiên lượng.'],
 [/^H18\.6/,'Giác mạc hình chóp: Amsler–Krumeich độ I–IV; ghi Kmax, độ dày mỏng nhất, tiến triển.'],
 [/^H49|^H50|^H51/,'Lác: góc lác (độ Hirschberg / diop lăng kính) nhìn xa – gần; liên tục / từng lúc; mắt định thị; thị giác hai mắt; mức hạn chế vận nhãn.'],
 [/^H46|^H47\.0/,'Thần kinh thị giác: giai đoạn cấp – bán cấp – hồi phục – di chứng; ghi thị lực, sắc giác, RAPD, thị trường.'],
 [/^H43\.1|^H45\.0/,'Xuất huyết dịch kính: độ 1 (soi rõ đáy mắt) – độ 2 (thấy mạch máu lớn) – độ 3 (chỉ ánh đồng tử đỏ) – độ 4 (không ánh đồng tử đỏ).'],
 [/^H44\.0|^H44\.1|^H45\.1/,'Viêm nội nhãn: sau phẫu thuật (cấp < 6 tuần / muộn) – sau chấn thương – nội sinh; thị lực (BT/ĐNT/ST+) quyết định hướng xử trí.'],
 [/^H10|^B30|^H13\.1/,'Viêm kết mạc: cấp (< 4 tuần) / mạn; nhẹ – vừa – nặng (giả mạc, tổn thương giác mạc kèm theo).'],
 [/^H34\.[18]/,'Tắc mạch võng mạc: thể thiếu máu / không thiếu máu; theo dõi tân mạch mống mắt – góc tiền phòng và phù hoàng điểm.']];
function stageFor(x){for(const [re,t] of STAGE)if(re.test(x.c))return t;return 'Đánh giá và ghi nhận theo mức độ tổn thương, phạm vi ảnh hưởng chức năng thị giác và biến chứng tại thời điểm khám. Chỉ ghi giai đoạn cụ thể khi có tiêu chí chuyên môn hoặc kết quả cận lâm sàng phù hợp; nếu chưa đủ căn cứ, ghi "chưa xác định". Với bệnh mạn tính ghi rõ giai đoạn theo phân loại chuyên ngành đang áp dụng (VD: GOLD, KDIGO, NYHA, TNM).'}

const EYEW={'':'','MP':'mắt phải','MT':'mắt trái','2M':'hai mắt'};
function courseText(x,eye){const e=EYEW[eye]?' – '+EYEW[eye]:'';
 return `Chẩn đoán: ${x.n}${e} (ICD-10: ${x.raw}).\n\nBiểu hiện bệnh lý: ${x.s||'[ghi theo thực tế]'}\n\nĐặc điểm bệnh / lưu ý chuyên môn: ${x.d||'[ghi theo thực tế]'}\n\nBệnh sử cần bổ sung theo thực tế: thời điểm khởi phát [ghi rõ]; hoàn cảnh xuất hiện [ghi rõ]; thời gian mắc bệnh [ghi rõ]; diễn biến [ổn định / tiến triển / tái phát / thuyên giảm]; điều trị đã thực hiện và đáp ứng [ghi rõ].`+(x.c[0]==='H'||x.eye?`\n\nKhám hiện tại: thị lực MP [..] – MT [..]; nhãn áp MP [..] – MT [..] mmHg; tổn thương chính${e} [mô tả].`:`\n\nKhám hiện tại: [mô tả triệu chứng thực thể, dấu hiệu sinh tồn, cận lâm sàng liên quan].`)}

/* ---- Bộ lọc + gợi ý ---- */
let selected=null,curCk='',LIMIT=300;
function fillFilters(){$('fCh').innerHTML='<option value="">📚 Tất cả 22 chương</option>'+CH.map((c,i)=>`<option value="${i}">${CHICON[i]} Chương ${c[0]} (${c[1]}) – ${esc(c[2])}</option>`).join('');
 const cnt={};DB.forEach(x=>{if(x.eye)cnt[x.k]=(cnt[x.k]||0)+1});
 $('fCk').innerHTML='<option value="">👁️ Chuyên khoa mắt: tất cả</option>'+Object.keys(CK).map(k=>`<option value="${k}">${CKICON[k][0]} ${esc(CK[k])} (${cnt[k]||0})</option>`).join('');
 $('ckChips').innerHTML=`<span class="chip on" data-ch=""><span class="e" style="--c:#e8f2ff">🏥</span>Tất cả <small>${NCODE}</small></span>`+CH.map((c,i)=>`<span class="chip" data-ch="${i}" title="${esc(c[2])}"><span class="e" style="--c:${CHCOL[i]}">${CHICON[i]}</span>${c[0]} · ${c[1]} <small>${DB.filter(x=>x.ch===i).length}</small></span>`).join('')+`<span class="chip" data-eye="1"><span class="e" style="--c:#dff1ff">👁️</span>Nhãn khoa chuyên sâu <small>${Object.keys(ENR).length}</small></span>`;
 $('ckChips').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{if(c.dataset.eye){$('fCh').value='';$('fCk').value=$('fCk').value||'';curEyeOnly=true}else{curEyeOnly=false;$('fCk').value='';$('fCh').value=c.dataset.ch}onCh()})}
let curEyeOnly=false;
function onCh(){const ch=$('fCh').value;if(ch!=='')curEyeOnly=false;if($('fCk').value)curEyeOnly=true;
 $('ckChips').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',curEyeOnly?!!c.dataset.eye:(c.dataset.ch===ch&&!c.dataset.eye)));
 const bl=BLK.map((b,i)=>[b,i]).filter(([b])=>ch===''||b[1]===+ch);$('fGrp').innerHTML='<option value="">📂 Tất cả nhóm bệnh'+(ch!==''?' của chương':'')+'</option>'+bl.map(([b,i])=>`<option value="${i}">${b[0]} – ${esc(b[2])}</option>`).join('');LIMIT=300;render()}
function score(x,q,qc){if(!q)return 1;if(qc&&x._c.startsWith(qc))return 100-x._c.length;const toks=q.split(/\s+/);if(!toks.every(t=>x._n.includes(t)))return toks.every(t=>x._n.includes(t)||x._g.includes(t))?5:0;const nn=norm(x.n);return (nn.startsWith(q)?60:nn.includes(q)?40:20)+(x.eye?5:0)-x.lv}
function filtered(){const q=norm($('q').value.trim()),qc=/^[a-z]\d/.test(q.replace(/\s/g,''))?q.replace(/[\s.]/g,''):'';const ch=$('fCh').value,g=$('fGrp').value,wf=$('fWarn').value,ck=$('fCk').value;
 let L=[];for(const x of DB){if(ch!==''&&x.ch!==+ch)continue;if(g!==''&&x.b!==+g)continue;if(curEyeOnly&&!x.eye)continue;if(ck&&x.k!==ck)continue;const s=score(x,q,qc);if(!s)continue;
  if(wf&&!(wf==='ok'?!isRed(x):wf==='red'?isRed(x):wf==='nomain'?has(x,'nomain'):wf==='nopref'?has(x,'nopref'):wf==='nouse'?has(x,'parent'):wf==='death'?has(x,'death'):wf==='female'?has(x,'female'):wf==='male'?has(x,'male'):wf==='star'?(x.star||x.dagger):wf==='unspec'?has(x,'unspec')&&!has(x,'parent'):wf==='kx'?has(x,'kx'):wf==='exam'?(has(x,'exam')||has(x,'nonbhyt')):wf==='eye'?x.eye:true))continue;L.push([s,x])}
 if(q)L.sort((a,b)=>b[0]-a[0]);return L.map(a=>a[1])}
function render(){const L=filtered();$('count').textContent=`🔢 ${L.length.toLocaleString('vi-VN')} mã phù hợp / ${NCODE.toLocaleString('vi-VN')} mã (TT 06/2026/TT-BYT)`;$('shown').textContent=L.length>LIMIT?`hiển thị ${LIMIT}/${L.length}`:`${L.length} dòng`;
 const box=$('list');box.innerHTML='';if(!L.length){const qq=fixCode($('q').value);if(REMOVED[qq]){box.innerHTML=`<div class="empty">⛔ Mã <b>${esc(qq)}</b> đã bị hủy theo Thông tư 06/2026/TT-BYT.</div>`;showRemoved(qq);return}box.innerHTML='<div class="empty">🙈 Không tìm thấy mã phù hợp.<br>Thử từ khóa khác hoặc bỏ bộ lọc.</div>';return}
 const frag=document.createDocumentFragment();L.slice(0,LIMIT).forEach(x=>frag.append(itemEl(x)));box.append(frag);
 if(L.length>LIMIT){const m=document.createElement('div');m.className='empty';m.innerHTML=`<button>⬇ Hiển thị thêm ${Math.min(300,L.length-LIMIT)} mã</button>`;m.querySelector('button').onclick=()=>{LIMIT+=300;render()};box.append(m)}
 if(!selected||!L.includes(selected)){selected=L.find(x=>!has(x,'parent'))||L[0];detail(selected);const a=[...box.querySelectorAll('.item')].find(e=>e.dataset.c===selected.c);if(a)a.classList.add('active')}}
function itemEl(x){const d=document.createElement('div');d.dataset.c=x.c;d.className='item'+(has(x,'parent')?' parent':'')+(selected&&selected.c===x.c?' active':'');const ic=x.eye?CKICON[x.k]:[CHICON[x.ch],CHCOL[x.ch]];
 d.innerHTML=`<div class="av" style="--c:${ic[1]}">${has(x,'parent')?'📂':ic[0]}</div><div><div class="code">${esc(x.raw)}</div><div class="name">${esc(x.n)}</div><div class="sub">Chương ${CH[x.ch][0]} · ${BLK[x.b][0]}${x.eye?' · '+esc(CK[x.k]):''}</div><div>${badges(x)}</div></div>`;
 d.onclick=()=>{selected=x;document.querySelectorAll('#list .item.active').forEach(e=>e.classList.remove('active'));d.classList.add('active');detail(x)};return d}
/* gợi ý khi gõ */
let sugIdx=-1,sugL=[];
function suggest(){const q=$('q').value.trim();const box=$('sug');if(!q){box.style.display='none';return}const qn=norm(q),qc=/^[a-z]\d/.test(qn.replace(/\s/g,''))?qn.replace(/[\s.]/g,''):'';
 const L=[];for(const x of DB){const s=score(x,qn,qc);if(s)L.push([s,x])}L.sort((a,b)=>b[0]-a[0]);sugL=L.slice(0,10).map(a=>a[1]);sugIdx=-1;
 if(!sugL.length){box.innerHTML='<div class="sg empty" style="padding:10px">Không có gợi ý</div>';box.style.display='block';return}
 const hl=s=>{let h=esc(s);qn.split(/\s+/).filter(t=>t.length>1).forEach(t=>{const n=norm(s);const i=n.indexOf(t);if(i>=0){const raw=s.substr(i,t.length);h=h.replace(esc(raw),'<mark>'+esc(raw)+'</mark>')}});return h};
 box.innerHTML=sugL.map((x,i)=>`<div class="sg" data-i="${i}"><b>${esc(x.raw)}</b><span>${hl(x.n)}</span><small>${x.eye?'👁️':CHICON[x.ch]} ${esc(BLK[x.b][0])}${has(x,'parent')?' · nhóm':''}${x.star?' · *':''}${x.dagger?' · †':''}</small></div>`).join('')+`<div class="sg foot">↑↓ chọn · Enter mở · Esc đóng · có ${L.length.toLocaleString('vi-VN')} kết quả</div>`;
 box.style.display='block';box.querySelectorAll('.sg[data-i]').forEach(e=>e.onmousedown=ev=>{ev.preventDefault();pickSug(+e.dataset.i)})}
function pickSug(i){const x=sugL[i];if(!x)return;$('sug').style.display='none';selected=x;render();detail(x);const a=[...document.querySelectorAll('#list .item')].find(e=>e.dataset.c===x.c);if(a){a.scrollIntoView({block:'nearest'})}}
function sugKey(e){const box=$('sug');if(box.style.display!=='block')return;const items=box.querySelectorAll('.sg[data-i]');
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sugIdx=(sugIdx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items.forEach((el,i)=>el.classList.toggle('on',i===sugIdx));items[sugIdx]?.scrollIntoView({block:'nearest'})}
 else if(e.key==='Enter'){e.preventDefault();pickSug(sugIdx<0?0:sugIdx)}else if(e.key==='Escape'){box.style.display='none'}}
function showRemoved(c){$('detail').innerHTML=`<div class="dcode">ICD-10: ${esc(c)}</div><h2>${esc(REMOVED[c])}</h2><div class="alerts"><div class="al red"><span>⛔</span><span>Mã <b>${esc(c)}</b> có trong danh mục cũ (QĐ 4469/QĐ-BYT) nhưng <b>KHÔNG còn</b> trong danh mục ban hành kèm Thông tư 06/2026/TT-BYT (bị hủy, áp dụng từ 01/7/2026). Hãy chọn mã thay thế phù hợp trong cùng nhóm.</span></div></div>`;const sib=DB.filter(y=>y.c.slice(0,3)===c.slice(0,3)).slice(0,20);if(sib.length){$('detail').innerHTML+=`<div class="section"><h3>🔗 Các mã hiện hành cùng nhóm ${esc(c.slice(0,3))}</h3><div class="related">${sib.map(y=>`<button data-code="${y.c}">${esc(y.raw)} · ${esc(y.n.slice(0,40))}</button>`).join('')}</div></div>`;$('detail').querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>goCode(b.dataset.code))}}
function goCode(c){c=String(c).replace(/[†*]/g,'');const x=BY[c];if(!x){$('q').value=c;render();if(REMOVED[c])showRemoved(c);return}$('q').value=x.c;$('fCh').value='';$('fCk').value='';curEyeOnly=false;$('fWarn').value='';onCh();selected=x;render();detail(x);$('sug').style.display='none';showPage('icd')}
function detail(x){if(!x){$('detail').innerHTML='<div class="empty">Chọn một mã ở danh sách.</div>';return}const W=warnings(x);
 const procs=getProcs().filter(p=>(p.icd||[]).includes(x.c));const chn=CH[x.ch],bl=BLK[x.b];
 let h=`<div class="dcode">ICD-10: ${esc(x.raw)}</div><h2>${esc(x.n)}</h2><div class="sub" style="font-style:italic">${esc(x.en)}</div>
 <span class="tag" style="background:${CHCOL[x.ch]};color:#24405f">${CHICON[x.ch]} Chương ${chn[0]} (${chn[1]}) – ${esc(chn[2])}</span><span class="tag">📂 ${bl[0]} – ${esc(bl[2])}</span>${x.s1>=0&&SB[x.s1]?`<span class="tag">🗂️ ${esc(SB[x.s1][0])} – ${esc(SB[x.s1][1])}</span>`:''}${x.s2>=0&&SB[x.s2]?`<span class="tag">🗂️ ${esc(SB[x.s2][0])} – ${esc(SB[x.s2][1])}</span>`:''}${x.p?`<span class="tag" style="cursor:pointer" data-code="${x.p}">⬆ Mã cha ${esc(BY[x.p].raw)}</span>`:''}${x.eye?`<span class="tag">${CKICON[x.k][0]} ${esc(CK[x.k])}</span>`:''}
 <div class="alerts">${W.map(w=>`<div class="al ${w[0]}"><span>${w[1]}</span><span>${w[2]}</span></div>`).join('')}</div>`;
 if(x.kids.length)h+=`<div class="section"><h3>📑 Các mã chi tiết (${x.kids.length})</h3>${x.kids.map(c=>`<div class="kid" data-code="${c}"><b>${esc(BY[c].raw)}</b> ${esc(BY[c].n)}</div>`).join('')}</div>`;
 if(!has(x,'parent')){h+=`<div class="section noprint"><h3>✍️ Ghi chẩn đoán</h3><div class="row">${x.c[0]==='H'||x.eye?`<label>Mắt bệnh:</label><select id="eyeSel"><option value="">— không ghi —</option><option value="MP">Mắt phải (MP)</option><option value="MT">Mắt trái (MT)</option><option value="2M">Hai mắt</option></select>`:'<select id="eyeSel" hidden><option value=""></option></select>'}<button class="sm" id="cpDx">📋 Sao chép "Mã – Tên"</button><button class="sm" id="cpCode">📋 Sao chép mã</button><button class="sm" id="cpName">📋 Sao chép tên</button></div></div>
 ${x.s?`<div class="section"><h3>🩻 Triệu chứng / biểu hiện lâm sàng thường gặp</h3><p>${esc(x.s)}</p></div>`:''}
 <div class="section"><h3>📈 Giai đoạn – mức độ bệnh (gợi ý ghi hồ sơ)</h3><p>${esc(stageFor(x))}</p></div>
 <div class="section"><h3>📝 Quá trình bệnh lý – nội dung gợi ý</h3><textarea id="courseSuggestion" rows="8"></textarea><div class="row noprint" style="margin-top:6px"><button class="sm" id="cpCourse">📋 Sao chép nội dung</button><span class="sub">Chỉnh sửa theo bệnh sử thực tế trước khi đưa vào hồ sơ.</span></div></div>
 ${x.d?`<div class="section"><h3>💡 Mô tả bệnh và lưu ý mã hóa</h3><p>${esc(x.d)}</p>${x.cn&&norm(x.cn)!==norm(x.n)?`<p class="sub" style="margin-top:4px">Tên thường dùng: ${esc(x.cn)}</p>`:''}</div>`:''}`}
 const rel=(x.r||[]).filter(c=>BY[c]);const sib=x.p?BY[x.p].kids.filter(c=>c!==x.c).slice(0,10):[];
 if(rel.length||sib.length)h+=`<div class="section"><h3>🔗 ${rel.length?'Mã liên quan cần xem xét':'Các mã cùng nhóm'}</h3><div class="related">${(rel.length?rel:sib).map(c=>`<button data-code="${c}" title="${esc(BY[c].n)}">${esc(BY[c].raw)} · ${esc(BY[c].n.slice(0,34))}${BY[c].n.length>34?'…':''}</button>`).join('')}</div>${rel.length?'<p class="sub" style="margin-top:6px">Chỉ để tham khảo phân biệt hoặc mã hóa phối hợp; không tự động áp dụng đồng thời.</p>':''}</div>`;
 if(procs.length)h+=`<div class="section"><h3>🩺 Quy trình thủ thuật liên quan</h3><div class="related">${procs.map(p=>`<button data-proc="${p.id}">${p.icon||'🩺'} ${esc(p.title)}</button>`).join('')}</div></div>`;
 if(x.g)h+=`<div class="section"><h3>📘 Hướng dẫn mã hóa bổ sung (WHO 2019 – Phụ lục TT 06/2026)</h3><p style="white-space:pre-line">${esc(x.g.replace(/\s+-\s+/g,'\n- '))}</p></div>`;
 if(x.w)h+=`<div class="section"><h3>🏷️ Từ khóa tra cứu</h3><p class="sub">${esc(x.w)}</p></div>`;
 $('detail').innerHTML=h;
 $('detail').querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>goCode(b.dataset.code));
 $('detail').querySelectorAll('[data-proc]').forEach(b=>b.onclick=()=>{showPage('proc');selProc(b.dataset.proc)});
 if(!has(x,'parent')){const upd=()=>{$('courseSuggestion').value=courseText(x,$('eyeSel').value)};upd();$('eyeSel').onchange=upd;
  $('cpDx').onclick=()=>copyText(`${x.c} – ${x.n}${EYEW[$('eyeSel').value]?' '+EYEW[$('eyeSel').value]:''}`);$('cpCode').onclick=()=>copyText(x.c);$('cpName').onclick=()=>copyText(x.n+(EYEW[$('eyeSel').value]?' '+EYEW[$('eyeSel').value]:''));$('cpCourse').onclick=()=>copyText($('courseSuggestion').value)}}
function exportIcd(){const L=filtered();const yn=(x,f)=>has(x,f)?'x':'';const rows=[['Ma ICD10','Ten benh (Viet)','Ten benh (Anh)','Chuong','Nhom','Khong dung la benh chinh (c24)','Khong khuyen khich (c25)','Co ma cu the hon (c26)','Chi ma hoa tu vong (c27)','Nu (c28)','Nam (c29)','Huong dan ma hoa bo sung','Canh bao khac','Trieu chung (nhan khoa)']];L.forEach(x=>rows.push([x.raw,x.n,x.en,CH[x.ch][0]+' '+CH[x.ch][1],BLK[x.b][0]+' - '+BLK[x.b][2],yn(x,'nomain'),yn(x,'nopref'),yn(x,'parent'),yn(x,'death'),yn(x,'female'),yn(x,'male'),x.g,warnings(x).filter(w=>w[0]!=='green'&&!/TT 06/.test(w[2])).map(w=>w[2]).join(' | '),x.s||'']));download('Danh_muc_ICD10_TT06_'+L.length+'_ma.csv',new Blob([csv(rows)],{type:'text/csv;charset=utf-8'}));toast(`⬇ Đã xuất ${L.length} mã đang lọc`)}

/* ====================== KIỂM TRA MÃ ====================== */
const RULES=['<b>TT 06/2026 cột 24</b>: mã không được dùng là bệnh chính → lỗi nếu đặt ở bệnh chính.','<b>TT 06/2026 cột 25</b>: mã không khuyến khích dùng là bệnh chính → cảnh báo.','<b>TT 06/2026 cột 26</b>: mã không được sử dụng vì đã có mã 4 hoặc 5 ký tự cụ thể hơn → lỗi ở mọi vị trí.','<b>TT 06/2026 cột 27</b>: mã chỉ dùng mã hóa nguyên nhân tử vong → lỗi khi ghi chẩn đoán khám, chữa bệnh.','<b>TT 06/2026 cột 28, 29</b>: mã chỉ có/chủ yếu có ở nữ hoặc nam → lỗi nếu không khớp giới tính người bệnh.','Mã phải có trong danh mục TT 06/2026; mã bị hủy so với QĐ 4469 → lỗi.','Mã biểu hiện (*) cần có mã nguyên nhân (†) đi kèm trong bộ mã.','BHYT: khám sức khỏe/sàng lọc/lắp kính không thuộc phạm vi chi trả; lác, tật khúc xạ chỉ chi trả cho người dưới 18 tuổi (Luật 51/2024/QH15).','Mã chấn thương, ngộ độc (S, T) nên có mã nguyên nhân bên ngoài (V01–Y98) ở bệnh kèm theo; mã bị lặp; bệnh võng mạc ĐTĐ dùng H36.0* (kèm E1x.3†).'];
function fixCode(s){let c=s.trim().toUpperCase().replace(/[,\s]/g,'.').replace(/\.+$/,'').replace(/[*†]/g,'');if(/^[A-Z]\d{3,4}$/.test(c))c=c.slice(0,3)+'.'+c.slice(3);return c}
function runCheck(){const main=fixCode($('cMain').value),subs=$('cSub').value.split(/[;\n]+/).map(fixCode).filter(Boolean),age=$('cAge').value===''?null:+$('cAge').value,type=$('cType').value,sex=$('cSex').value;
 if(!main){$('cOut').innerHTML='<div class="al amber"><span>⚠️</span><span>Chưa nhập mã bệnh chính.</span></div>';return}
 const all=[main,...subs],items=[];const add=(l,i,t)=>items.push([l,i,t]);const X=c=>BY[c];const T6='<b>TT 06/2026</b> ';
 all.forEach((c,i)=>{const x=X(c),role=i===0?'Bệnh chính':'Bệnh kèm';if(!/^[A-Z]\d\d(\.\d{1,2})?$/.test(c)){add('red','⛔',`<b>${esc(c)}</b> (${role}): sai định dạng mã ICD-10.`);return}
  if(!x){if(REMOVED[c])add('red','⛔',`<b>${c}</b> (${role}): mã đã bị HỦY – không còn trong danh mục Thông tư 06/2026/TT-BYT (áp dụng từ 01/7/2026). Tên cũ: ${esc(REMOVED[c])}.`);else add('red','❓',`<b>${c}</b> (${role}): KHÔNG có trong danh mục ICD-10 theo Thông tư 06/2026/TT-BYT – kiểm tra lại mã.`);return}
  if(has(x,'parent'))add('red','⛔',`${T6}cột 26 – <b>${x.raw}</b> (${role}): không được sử dụng vì đã có mã cụ thể hơn: ${x.kids.slice(0,6).join(', ')}${x.kids.length>6?'…':''}.`);
  if(has(x,'death'))add('red','⚰️',`${T6}cột 27 – <b>${x.raw}</b>: chỉ dùng mã hóa nguyên nhân tử vong.`);
  if(i===0){if(has(x,'nomain'))add('red','⛔',`${T6}cột 24 – <b>${x.raw}</b>: KHÔNG được dùng là bệnh chính${x.star?' (mã biểu hiện * – bệnh chính phải là mã nguyên nhân †)':''}.`);
   if(has(x,'nopref'))add('amber','⚠️',`${T6}cột 25 – <b>${x.raw}</b>: không khuyến khích dùng là bệnh chính.`)}
  if(sex==='M'&&has(x,'female'))add('red','♀️',`${T6}cột 28 – <b>${x.raw}</b>: mã chỉ có/chủ yếu có ở NỮ – không phù hợp người bệnh nam.`);
  if(sex==='F'&&has(x,'male'))add('red','♂️',`${T6}cột 29 – <b>${x.raw}</b>: mã chỉ có/chủ yếu có ở NAM – không phù hợp người bệnh nữ.`);
  if(!sex&&(has(x,'female')||has(x,'male')))add('blue','⚧',`<b>${x.raw}</b>: mã giới hạn giới tính (${has(x,'female')?'nữ':'nam'}) – chọn giới tính để kiểm tra.`);
  if((has(x,'exam')||has(x,'nonbhyt'))&&type==='bhyt')add('red','💳',`<b>${c}</b>: không thuộc phạm vi BHYT chi trả.`);
  if(has(x,'kx')&&type==='bhyt'){if(age===null)add('amber','👓',`<b>${c}</b>: điều trị lác/tật khúc xạ – nhập tuổi để kiểm tra (BHYT chỉ chi trả &lt; 18 tuổi).`);else if(age>=18)add('red','👓',`<b>${c}</b>: người ${age} tuổi – điều trị lác/tật khúc xạ KHÔNG được BHYT thanh toán (chỉ &lt; 18 tuổi).`);else add('green','👓',`<b>${c}</b>: người ${age} tuổi – thuộc đối tượng BHYT chi trả điều trị lác/tật khúc xạ.`)}
  if(age!==null){if(has(x,'aged')&&age<40)add('amber','👴',`<b>${c}</b>: đục TTT tuổi già ở người ${age} tuổi – cân nhắc H26.0.`);if(has(x,'presby')&&age<35)add('amber','👓',`<b>${c}</b>: lão thị ở người ${age} tuổi – kiểm tra lại.`);if(/^P/.test(c)&&age>=1)add('amber','👶',`<b>${c}</b>: mã chu sinh – chỉ dùng cho bệnh khởi phát thời kỳ chu sinh.`);if(has(x,'infant')&&age>=3)add('amber','👶',`<b>${c}</b>: mã ROP – chỉ dùng cho trẻ sinh non/nhũ nhi.`);if(has(x,'preg')&&(age<10||age>60))add('amber','🤰',`<b>${c}</b>: mã thai nghén ở người ${age} tuổi – kiểm tra lại.`)}});
 const xs=all.map(X).filter(Boolean);
 xs.filter(x=>x.star).forEach(s=>{const ds=xs.filter(d=>d.dagger);const rel=ds.filter(d=>(s.r||[]).includes(d.c)||(d.r||[]).includes(s.c)||s.n.includes(d.c.slice(0,3))||d.n.includes(s.c.slice(0,3)));
  if(!ds.length)add('amber','⚠️',`<b>${s.raw}</b>: mã biểu hiện (*) – kiểm tra đã ghi mã nguyên nhân (†) đi kèm${(s.n.match(/\(([^)]*†)\)/)||[])[1]?' – gợi ý: '+s.n.match(/\(([^)]*†)\)/)[1]:''}.`);else if(!rel.length)add('amber','⚠️',`<b>${s.raw}</b>: kiểm tra mã (†) ${ds.map(d=>d.raw).join(', ')} có đúng là nguyên nhân của biểu hiện này không.`)});
 xs.filter(x=>x.dagger).forEach(d=>{if(!xs.some(x=>x.star))add('blue','†',`<b>${d.raw}</b>: có thể ghi thêm mã biểu hiện (*) tương ứng${(d.n.match(/\(([^)]*\*)\)/)||[])[1]?' – gợi ý: '+d.n.match(/\(([^)]*\*)\)/)[1]:''}.`)});
 if(xs.some(x=>has(x,'inj'))&&!all.some(c=>/^[VWXY]\d/.test(c)))add('amber','🩹','Có mã chấn thương/ngộ độc nhưng chưa có mã nguyên nhân bên ngoài (V01–Y98) ở bệnh kèm theo.');
 if(all.some(c=>/^E1[0-4]\.3/.test(c))&&all.includes('H35.0'))add('amber','⚠️','Bệnh võng mạc ĐTĐ nên mã H36.0* (kèm E1x.3†), không dùng H35.0.');
 if(xs.some(x=>/^H25\./.test(x.c))&&xs.some(x=>x.c==='H26.0'))add('amber','⚠️','Đồng thời H25.- và H26.0 – mâu thuẫn nhóm tuổi đục TTT.');
 const dup=all.filter((c,i)=>all.indexOf(c)!==i);if(dup.length)add('amber','♊',`Mã bị lặp: ${[...new Set(dup)].join(', ')}.`);
 const red=items.filter(i=>i[0]==='red').length,amb=items.filter(i=>i[0]==='amber').length;
 const head=red?`<div class="result no"><h3>⛔ Có ${red} lỗi cần sửa${amb?` · ${amb} cảnh báo`:''}</h3></div>`:amb?`<div class="result na" style="background:var(--amberbg);border-color:#f3d79f"><h3>⚠️ Không có lỗi chặn, ${amb} cảnh báo cần xem lại</h3></div>`:`<div class="result ok"><h3>✅ Bộ mã hợp lệ theo Thông tư 06/2026/TT-BYT và các quy tắc kiểm tra</h3></div>`;
 $('cOut').innerHTML=head+`<div class="alerts">${items.map(w=>`<div class="al ${w[0]}"><span>${w[1]}</span><span>${w[2]}</span></div>`).join('')}</div><div class="sub" style="margin-top:6px">Bộ mã: <b>${all.map(c=>`<a href="#" data-go="${c}">${BY[c]?esc(BY[c].raw):c}</a>${BY[c]?' – '+esc(BY[c].n):REMOVED[c]?' – (đã hủy) '+esc(REMOVED[c]):''}`).join('<br>')}</b></div>`;
 $('cOut').querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();goCode(a.dataset.go)})}

/* ====================== THỊ LỰC ====================== */
/* Quy đổi thị lực: thập phân (1,0 = 10/10). ĐNT ở d mét ≈ d/60; BBT ≈ 0,005; ST(+)/PXAS(+) ≈ 0,002; ST(−) = 0 */
const VA_LOW=[['0.083','ĐNT 5m'],['0.067','ĐNT 4m'],['0.05','ĐNT 3m'],['0.033','ĐNT 2m'],['0.025','ĐNT 1,5m'],['0.017','ĐNT 1m'],['0.008','ĐNT 0,5m'],['0.005','BBT (bóng bàn tay)'],['0.002','ST(+) / PXAS(+) – còn cảm nhận ánh sáng'],['0','ST(−) / PXAS(−) – mù hoàn toàn']];
const VA_OPTS=[['','—'],['1.0','10/10'],['0.9','9/10'],['0.8','8/10'],['0.7','7/10'],['0.6','6/10'],['0.5','5/10'],['0.4','4/10'],['0.3','3/10'],['0.2','2/10'],['0.1','1/10'],...VA_LOW];
function fillVA(){document.querySelectorAll('select.va').forEach(s=>s.innerHTML=VA_OPTS.map(o=>`<option value="${o[0]}">${o[1].split(' – ')[0]}${+o[0]>0&&+o[0]<0.1?' (≈'+fmt10(+o[0])+')':''}</option>`).join(''))}
const fmtDec=v=>(+v).toLocaleString('vi-VN',{maximumFractionDigits:3});
const fmt10=v=>{const x=v*10;return (x>=0.1?Math.round(x*10)/10:Math.round(x*100)/100).toLocaleString('vi-VN')+'/10'};
const fmt5=v=>v>0?'5/'+Math.round(5/v):'—';
const vaTxt=v=>{if(v===''||v==null)return '—';const o=VA_OPTS.find(o=>+o[0]===+v&&o[0]!=='');if(!o)return fmtDec(v);const lb=o[1].split(' – ')[0];return +v>=0.1?lb:lb+(+v>0?' (≈'+fmt10(+v)+' – '+fmt5(+v)+')':'')};
const logmar=v=>v>0?-Math.log10(v):null;
function whoCat(v){if(v===null)return '';if(v>=0.5)return 'Không/nhẹ (≥ 5/10)';if(v>=0.3)return 'Khiếm thị nhẹ (< 5/10 – ≥ 3/10)';if(v>=0.1)return 'Khiếm thị trung bình (< 3/10 – ≥ 1/10)';if(v>=0.05)return 'Khiếm thị nặng (< 1/10 – ≥ 1/20)';return 'Mù (< 1/20)'}
function vaConvert(){const t=$('vcType').value;let v=null;const n=parseFloat(String($('vcVal').value).replace(',','.'));
 if(t==='dec')v=n;else if(t==='p10')v=n/10;else if(t==='s20')v=20/n;else if(t==='s5')v=5/n;else if(t==='s6')v=6/n;else if(t==='logmar')v=Math.pow(10,-n);else if(t==='dnt')v=n/60;else v=+t;
 if(v===null||!isFinite(v)||isNaN(v)){$('vcOut').innerHTML='<span class="sub">Nhập giá trị để quy đổi.</span>';return}
 const lm=logmar(v);$('vcOut').innerHTML=`<div class="grid3" style="gap:8px">${[['Phân số /10',(v<0.1&&v>0?'≈ ':'')+fmt10(v)],['Bảng 5 m (5/x)',(v<0.1&&v>0?'≈ ':'')+fmt5(v)],['Thập phân',fmtDec(v)],['logMAR',lm===null?'—':lm.toFixed(2).replace('.',',')],['Snellen 20/x · 6/x',v>0?'20/'+Math.round(20/v)+' · 6/'+Math.round(6/v):'—'],['Mức khiếm thị (WHO)',whoCat(v)]].map(a=>`<div class="vcbox"><small>${a[0]}</small><b>${a[1]}</b></div>`).join('')}</div>`}
const num=id=>{const v=$(id).value;return v===''?null:+v};

/* ====================== LÁI XE ====================== */
function drvGroup(c){if(!c)return 0;if(['A1','B1','XMCD'].includes(c))return 1;if(['A','B'].includes(c))return 2;return 3}
function drvEval(){const cls=$('dCls').value,g=drvGroup(cls);if(!g){$('dOut').innerHTML='<div class="al amber" style="margin-top:10px"><span>⚠️</span><span>Chọn hạng giấy phép lái xe.</span></div>';return null}
 const R=Math.max(num('dRn')??-1,num('dRc')??-1),L=Math.max(num('dLn')??-1,num('dLc')??-1),Bm=Math.max(num('dBn')??-1,num('dBc')??-1);
 const one=$('dOne').checked;const bin=Bm>=0?Bm:Math.max(R,L);const fail=[],ok=[],miss=[];
 const col=$('dCol').value,dip=+$('dDip').value;
 if(g===1||g===2){const lim=g===1?0.4:0.5;
  if(one){const v=Math.max(R,L);if(v<0)miss.push('thị lực mắt còn lại');else if(v<lim)fail.push(`Chỉ còn một mắt, thị lực ${vaTxt(v)} &lt; ${lim*10}/10 (kể cả chỉnh kính)`);else ok.push(`Còn một mắt, thị lực ${vaTxt(v)} ≥ ${lim*10}/10`)}
  else{if(bin<0)miss.push('thị lực nhìn xa hai mắt');else if(bin<lim)fail.push(`Thị lực nhìn xa hai mắt ${vaTxt(bin)} &lt; ${lim*10}/10 (kể cả chỉnh kính)`);else ok.push(`Thị lực hai mắt ${vaTxt(bin)} ≥ ${lim*10}/10`)}
  if(col!=='bt')fail.push('Rối loạn nhận biết 3 màu cơ bản (đỏ, vàng, xanh lá cây)');else ok.push('Sắc giác bình thường');
  if(g===2){if(dip)fail.push('Song thị (kể cả có điều chỉnh bằng lăng kính)');else ok.push('Không song thị')}}
 else{if(one)fail.push('Chỉ còn một mắt – không đáp ứng tiêu chuẩn thị lực từng mắt Nhóm 3');
  if(R<0||L<0)miss.push('thị lực từng mắt');else{const good=Math.max(R,L),bad=Math.min(R,L);if(good<0.8)fail.push(`Mắt tốt ${vaTxt(good)} &lt; 8/10 (kể cả chỉnh kính)`);if(bad<0.5)fail.push(`Mắt kém ${vaTxt(bad)} &lt; 5/10 (kể cả chỉnh kính)`);if(good>=0.8&&bad>=0.5)ok.push(`Thị lực từng mắt: mắt tốt ${vaTxt(good)}, mắt kém ${vaTxt(bad)}`)}
  const sp=[num('dSR'),num('dSL')].filter(v=>v!==null);sp.forEach(v=>{if(v>5)fail.push(`Tật khúc xạ ${v>0?'+':''}${v} D &gt; +5 diop`);if(v<-8)fail.push(`Tật khúc xạ ${v} D &gt; −8 diop`)});if(sp.length&&sp.every(v=>v<=5&&v>=-8))ok.push('Số kính trong giới hạn (+5 / −8 D)');
  const vh=num('dVH'),vr=num('dVR'),vl=num('dVL'),vu=num('dVU'),vd=num('dVD');
  if(vh!==null&&vh<160)fail.push(`Thị trường ngang hai mắt ${vh}° &lt; 160°`);if(vr!==null&&vr<70)fail.push(`Thị trường mở rộng bên phải ${vr}° &lt; 70°`);if(vl!==null&&vl<70)fail.push(`Thị trường mở rộng bên trái ${vl}° &lt; 70°`);
  if(vu!==null&&vu<30)fail.push(`Thị trường đứng phía trên ${vu}° &lt; 30°`);if(vd!==null&&vd<30)fail.push(`Thị trường đứng phía dưới ${vd}° &lt; 30°`);
  if([vh,vr,vl,vu,vd].every(v=>v===null)){if($('dVF').value==='hc')fail.push('Thị trường hạn chế (đối chiếu) – cần đo thị trường kế để xác định');else if($('dVF').value==='bt')ok.push('Thị trường bình thường (đối chiếu)');else miss.push('thị trường')}else if(!fail.some(f=>f.includes('Thị trường')))ok.push('Thị trường trong giới hạn');
  if($('dHemi').value==='1')fail.push('Bán manh, ám điểm góc');if(col!=='bt')fail.push('Rối loạn nhận biết 3 màu cơ bản (đỏ, vàng, xanh lá cây)');else ok.push('Sắc giác bình thường');
  if(dip)fail.push('Song thị');else ok.push('Không song thị');if($('dGlare').value==='1')fail.push('Bệnh chói sáng');if($('dNight').value==='1')fail.push('Giảm thị lực lúc chập tối (quáng gà)')}
 const pass=!fail.length&&!miss.length,res=fail.length?'KHÔNG ĐỦ':(miss.length?'CHƯA ĐỦ DỮ LIỆU':'ĐỦ');
 const colTxt={bt:'Bình thường',all:'Mù màu toàn bộ',r:'Mù màu đỏ',g:'Mù màu xanh lá cây',y:'Mù màu vàng'}[col];
 const vfTxt=(()=>{const vh=num('dVH'),vu=num('dVU'),vd=num('dVD');if(vh!==null||vu!==null||vd!==null){return `ngang ${vh!==null&&vh<160||num('dVR')!==null&&num('dVR')<70||num('dVL')!==null&&num('dVL')<70?'hạn chế':'bình thường'}${vh!==null?' ('+vh+'°)':''}; đứng ${vu!==null&&vu<30||vd!==null&&vd<30?'hạn chế':'bình thường'}`}return $('dVF').value==='hc'?'hạn chế':$('dVF').value==='bt'?'bình thường':'—'})();
 const text=`MẮT:\n- Thị lực nhìn xa từng mắt: Không kính: Mắt phải ${vaTxt($('dRn').value)}; Mắt trái ${vaTxt($('dLn').value)}. Có kính: Mắt phải ${vaTxt($('dRc').value)}; Mắt trái ${vaTxt($('dLc').value)}.\n- Thị lực nhìn xa hai mắt: Không kính ${vaTxt($('dBn').value)}; Có kính ${vaTxt($('dBc').value)}.${(num('dSR')!==null||num('dSL')!==null)?`\n- Số kính: MP ${num('dSR')??'—'} D; MT ${num('dSL')??'—'} D.`:''}\n- Thị trường: ${vfTxt}.\n- Sắc giác: ${colTxt}.${dip?'\n- Song thị: có.':''}\n- Các bệnh về mắt (nếu có): ${$('dDis').value||'Không'}${one?'; còn một mắt':''}${$('dHemi').value==='1'?'; bán manh/ám điểm góc':''}${$('dGlare').value==='1'?'; bệnh chói sáng':''}${$('dNight').value==='1'?'; quáng gà':''}.\n- Kết luận chuyên khoa Mắt: ${fail.length?'Không đủ':'Đủ'} tiêu chuẩn sức khỏe về mắt để lái xe hạng ${cls==='XMCD'?'xe máy chuyên dùng':cls} (Nhóm ${g} – TT 36/2024/TT-BYT)${fail.length?' do: '+fail.map(f=>f.replace(/&lt;/g,'<').replace(/&gt;/g,'>')).join('; '):''}.`;
 $('dOut').innerHTML=`<div class="result ${fail.length?'no':pass?'ok':'na'}"><h3>${fail.length?'⛔':pass?'✅':'❔'} ${res} tiêu chuẩn sức khỏe mắt – hạng ${cls==='XMCD'?'xe máy chuyên dùng':cls} (Nhóm ${g})</h3>
 ${fail.length?`<b>Lý do không đạt:</b><ul>${fail.map(f=>`<li>${f}</li>`).join('')}</ul>`:''}${miss.length?`<b>Chưa nhập:</b> ${miss.join(', ')}.`:''}${ok.length?`<div class="sub" style="margin-top:6px">Đạt: ${ok.join(' · ')}</div>`:''}</div>
 <div class="section"><h3>🧾 Nội dung ghi giấy khám (mục Mắt – Phụ lục II)</h3><textarea id="dText" rows="9">${esc(text)}</textarea>
 <div class="row noprint" style="margin-top:6px"><button class="sm" id="dCopy">📋 Sao chép</button><button class="sm" id="dPrint">🖨 In phiếu</button><button class="sm green" id="dSave">💾 Lưu vào sổ</button></div><p class="sub">Kết quả là gợi ý hỗ trợ; kết luận cuối cùng do bác sĩ chuyên khoa ký.</p></div>`;
 $('dCopy').onclick=()=>copyText($('dText').value);$('dPrint').onclick=()=>printBox('PHIẾU KẾT QUẢ KHÁM MẮT – NGƯỜI LÁI XE',($('dName').value?'Họ tên: '+$('dName').value+(num('dYob')?' – Năm sinh: '+num('dYob'):'')+'\n':'')+'Hạng GPLX: '+(cls==='XMCD'?'Xe máy chuyên dùng':cls)+' – Ngày khám: '+today()+'\n\n'+$('dText').value);
 $('dSave').onclick=()=>{STORE.drvLog.unshift({t:today(),name:$('dName').value,yob:$('dYob').value,cls,grp:g,R:`KK ${vaTxt($('dRn').value)} · CK ${vaTxt($('dRc').value)}`,L:`KK ${vaTxt($('dLn').value)} · CK ${vaTxt($('dLc').value)}`,col:colTxt,res:fail.length?'Không đủ':(miss.length?'Thiếu dữ liệu':'Đủ'),why:fail.join('; ').replace(/&lt;/g,'<').replace(/&gt;/g,'>'),text:$('dText').value});save();renderLogs();toast('💾 Đã lưu vào sổ')};
 return pass}
function printBox(title,text){const w=window.open('','_blank');if(!w){toast('Trình duyệt chặn cửa sổ in');return}w.document.write(`<html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:15px/1.6 "Times New Roman",serif;margin:30px}h2{text-align:center;font-size:18px}pre{white-space:pre-wrap;font:inherit}.h{display:flex;justify-content:space-between;font-weight:bold}.s{margin-top:40px;display:flex;justify-content:flex-end;text-align:center}</style></head><body><div class="h"><div>TRUNG TÂM Y TẾ GIỒNG RIỀNG<br>KHOA MẮT</div><div>Ngày ${today()}</div></div><h2>${esc(title)}</h2><pre>${esc(text)}</pre><div class="s"><div>BÁC SĨ KHÁM<br><i>(Ký, ghi rõ họ tên)</i><br><br><br><br></div></div></body></html>`);w.document.close();w.focus();setTimeout(()=>{try{w.print()}catch(e){}},400)}

/* ====================== NGƯỜI LAO ĐỘNG ====================== */
const ROMAN=['','I','II','III','IV','V'];
function vaClass(r,l){r=Math.min(r*10,10);l=Math.min(l*10,10);r=Math.min(r,10);l=Math.min(l,10);const t=r+l,good=Math.max(r,l);const bt=t>=19?1:t>=16?2:t>=14?3:t>=11?4:5;const bg=good>=10?1:good>=9?2:good>=7?3:good>=6?4:5;return {c:Math.max(bt,bg),t,good}}
function wrkEval(){const form=$('wForm').value,age=num('wAge');let text='',out='';
 if(form==='1'){const a=$('w1a').value,b=$('w1b').value,c=$('w1c').value,d=$('w1d').value;const ab=[a!=='Cân đối',b!=='Bình thường',c!=='Tròn đều, phản xạ ánh sáng tốt',d==='Có'].some(Boolean);
  text=`KHÁM MẮT (Mẫu số 01 – trẻ dưới 06 tuổi):\n- Vị trí hai mắt: ${a}\n- Mí mắt và kết mạc: ${b}\n- Đồng tử: ${c}\n- Lác mắt: ${d}`;
  out=`<div class="result ${ab?'no':'ok'}"><h3>${ab?'⚠️ Có bất thường – chuyển khám chuyên khoa mắt':'✅ Khám mắt bình thường'}</h3>${c==='Ánh đồng tử trắng'?'<b>Ánh đồng tử trắng: chuyển KHẨN loại trừ u nguyên bào võng mạc (C69.2), đục TTT bẩm sinh (Q12.0).</b>':''}${d==='Có'?'<div>Lác ở trẻ: khám khúc xạ, phòng nhược thị (H50.-, H53.0) – BHYT chi trả điều trị lác cho trẻ dưới 18 tuổi.</div>':''}</div>`}
 else{const Rn=num('wRn'),Ln=num('wLn'),Rc=num('wRc'),Lc=num('wLc');
  const base=`- Thị lực: Không kính: Mắt phải ${vaTxt($('wRn').value)}; Mắt trái ${vaTxt($('wLn').value)}. Có kính: Mắt phải ${vaTxt($('wRc').value)}; Mắt trái ${vaTxt($('wLc').value)}.\n- Các bệnh về mắt (nếu có): ${$('wDis').value||'Không'}.`;
  if(form==='2'){text=`MẮT (Mẫu số 02 – từ 06 đến dưới 18 tuổi):\n${base}`;const low=[Rn,Ln].some(v=>v!==null&&v<1);
   out=`<div class="result ${low?'na':'ok'}"><h3>${low?'👓 Thị lực không kính dưới 10/10 – đề nghị khám, đo khúc xạ':'✅ Thị lực bình thường'}</h3>${low?'<div class="sub">Người dưới 18 tuổi được BHYT chi trả điều trị tật khúc xạ, lác (Luật 51/2024/QH15). Mẫu 02 không có ô phân loại riêng cho mắt.</div>':''}</div>`}
  else{if(Rn===null||Ln===null){$('wOut').innerHTML='<div class="al amber" style="margin-top:10px"><span>⚠️</span><span>Nhập thị lực không kính hai mắt.</span></div>';return}
   const kx=$('w_kx').value==='1';const crit=[];const v0=vaClass(Rn,Ln);let vbase=v0.c;crit.push([`Thị lực không kính (tổng ${fmtDec(v0.t)}/10, mắt tốt ${fmtDec(v0.good)}/10)`,v0.c]);
   if(kx){const rc=Rc??Rn,lc=Lc??Ln;const v1=vaClass(rc,lc);vbase=Math.min(5,v1.c+1);crit.push([`Tật khúc xạ: thị lực có kính (tổng ${fmtDec(v1.t)}/10) loại ${ROMAN[v1.c]}, hạ 1 loại`,vbase]);crit[0][1]=null}
   const down=n=>Math.min(5,vbase+n);const s=id=>$(id).value;
   if(s('w_mong')==='1')crit.push(['Mộng thịt độ I–II: xếp theo thị lực',vbase]);if(s('w_mong')==='3')crit.push(['Mộng thịt độ III',3]);if(s('w_mong')==='4')crit.push(['Mộng thịt mổ tái phát gây dính',3]);
   if(s('w_seo')==='1')crit.push(['Sẹo giác mạc đơn thuần ngoài trung tâm: hạ 1 loại',down(1)]);if(s('w_seo')==='2')crit.push(['Sẹo giác mạc có dính mống mắt: xếp theo thị lực (đối chiếu bản gốc)',vbase]);
   if(s('w_hot')==='1')crit.push(['Mắt hột chưa biến chứng',2]);if(s('w_hot')==='2')crit.push(['Mắt hột có lông quặm: hạ 1 loại',down(1)]);
   if(s('w_le')==='1')crit.push(['Viêm tắc lệ đạo mạn tính',3]);
   if(s('w_lac')==='1')crit.push(['Lác không ảnh hưởng chức năng: hạ 1 loại',down(1)]);if(s('w_lac')==='2')crit.push(['Lác ảnh hưởng thị lực: hạ ít nhất 1 loại (đối chiếu bản gốc)',down(1)]);
   if(s('w_hong')==='4')crit.push(['Hỏng một mắt, mắt còn lại 10/10',4]);if(s('w_hong')==='5')crit.push(['Hỏng một mắt, mắt còn lại < 10/10',5]);
   if(s('w_sac')==='1')crit.push(['Rối loạn sắc giác',3]);if(s('w_day')==='1')crit.push(['Bệnh đáy mắt (VM do thận/THA/VM sắc tố)',5]);if(s('w_bong')==='1')crit.push(['Bong võng mạc / teo gai thị',5]);
   if(s('w_khac')==='1')crit.push(['Tăng nhãn áp/đục TTT/lệch TTT/VMBĐ dính bít/bệnh mi ổn định: hạ 1 loại',down(1)]);
   const fin=Math.max(...crit.map(c=>c[1]||0));
   text=`MẮT (Mẫu số 03 – từ đủ 18 tuổi):\n${base}\n- Phân loại: Loại ${ROMAN[fin]}.`;
   const col=fin<=2?'ok':fin===3?'na':'no';
   out=`<div class="result ${col}"><h3>🏅 Gợi ý phân loại chuyên khoa Mắt: <span class="pill" style="background:#fff">Loại ${ROMAN[fin]}</span></h3><table class="t" style="background:#fff;margin-top:6px"><tr><th>Chỉ tiêu</th><th style="width:70px">Loại</th></tr>${crit.map(c=>`<tr><td>${esc(c[0])}</td><td>${c[1]?ROMAN[c[1]]:'(thay bằng có kính)'}</td></tr>`).join('')}</table><div class="sub" style="margin-top:6px">Loại chung = chỉ tiêu thấp nhất (QĐ 1613/BYT-QĐ). Kết quả là gợi ý; bác sĩ kết luận.</div></div>`}}
 $('wOut').innerHTML=out+`<div class="section"><h3>🧾 Nội dung ghi hồ sơ khám sức khỏe</h3><textarea id="wText" rows="7">${esc(text)}</textarea><div class="row noprint" style="margin-top:6px"><button class="sm" id="wCopy">📋 Sao chép</button><button class="sm" id="wPrint">🖨 In</button><button class="sm green" id="wSave">💾 Lưu vào sổ</button></div></div>`;
 $('wCopy').onclick=()=>copyText($('wText').value);$('wPrint').onclick=()=>printBox('KẾT QUẢ KHÁM SỨC KHỎE – CHUYÊN KHOA MẮT',($('wName').value?'Họ tên: '+$('wName').value+(age!==null?' – Tuổi: '+age:'')+'\n\n':'')+$('wText').value);
 $('wSave').onclick=()=>{const m=$('wText').value.match(/Loại (I|II|III|IV|V)\b/);STORE.wrkLog.unshift({t:today(),name:$('wName').value,age:age??'',form:'Mẫu 0'+form,R:`KK ${vaTxt($('wRn').value)} · CK ${vaTxt($('wRc').value)}`,L:`KK ${vaTxt($('wLn').value)} · CK ${vaTxt($('wLc').value)}`,cls:m?m[1]:'',text:$('wText').value});save();renderLogs();toast('💾 Đã lưu vào sổ')}}
function renderLogs(){const D=STORE.drvLog||[],W=STORE.wrkLog||[];
 $('dLog').innerHTML=D.length?`<table class="t"><tr><th>#</th><th>Ngày</th><th>Họ tên</th><th>Năm sinh</th><th>Hạng</th><th>MP (KK/CK)</th><th>MT (KK/CK)</th><th>Sắc giác</th><th>Kết quả</th><th></th></tr>${D.map((r,i)=>`<tr><td>${D.length-i}</td><td>${esc(r.t)}</td><td>${esc(r.name)}</td><td>${esc(r.yob)}</td><td>${esc(r.cls==='XMCD'?'XMCD':r.cls)}</td><td>${esc(r.R)}</td><td>${esc(r.L)}</td><td>${esc(r.col)}</td><td><b style="color:${r.res==='Đủ'?'var(--green)':'var(--red)'}">${esc(r.res)}</b>${r.why?`<div class="sub">${esc(r.why)}</div>`:''}</td><td><button class="sm" data-dv="${i}">👁</button><button class="sm danger" data-dd="${i}">✕</button></td></tr>`).join('')}</table>`:'<div class="empty">📭 Chưa có lượt khám nào được lưu.</div>';
 $('wLog').innerHTML=W.length?`<table class="t"><tr><th>#</th><th>Ngày</th><th>Họ tên</th><th>Tuổi</th><th>Mẫu</th><th>MP (KK/CK)</th><th>MT (KK/CK)</th><th>Phân loại</th><th></th></tr>${W.map((r,i)=>`<tr><td>${W.length-i}</td><td>${esc(r.t)}</td><td>${esc(r.name)}</td><td>${esc(r.age)}</td><td>${esc(r.form)}</td><td>${esc(r.R)}</td><td>${esc(r.L)}</td><td><b>${esc(r.cls)}</b></td><td><button class="sm" data-wv="${i}">👁</button><button class="sm danger" data-wd="${i}">✕</button></td></tr>`).join('')}</table>`:'<div class="empty">📭 Chưa có lượt khám nào được lưu.</div>';
 document.querySelectorAll('[data-dv]').forEach(b=>b.onclick=()=>openModal('🧾 '+(D[b.dataset.dv].name||'Lượt khám'),`<pre style="white-space:pre-wrap;font:14px/1.6 inherit">${esc(D[b.dataset.dv].text)}</pre>`,[btn('📋 Sao chép','',()=>copyText(D[b.dataset.dv].text))]));
 document.querySelectorAll('[data-wv]').forEach(b=>b.onclick=()=>openModal('🧾 '+(W[b.dataset.wv].name||'Lượt khám'),`<pre style="white-space:pre-wrap;font:14px/1.6 inherit">${esc(W[b.dataset.wv].text)}</pre>`,[btn('📋 Sao chép','',()=>copyText(W[b.dataset.wv].text))]));
 document.querySelectorAll('[data-dd]').forEach(b=>b.onclick=()=>{if(confirm('Xóa lượt khám này?')){STORE.drvLog.splice(+b.dataset.dd,1);save();renderLogs()}});
 document.querySelectorAll('[data-wd]').forEach(b=>b.onclick=()=>{if(confirm('Xóa lượt khám này?')){STORE.wrkLog.splice(+b.dataset.wd,1);save();renderLogs()}})}

/* ====================== QUY TRÌNH THỦ THUẬT ====================== */
const getProcs=()=>STORE.procs||BUILTIN_PROCS;
function setProcs(a){STORE.procs=a;save()}
let curProc=null,doneSteps={},procEye='';let stepMode=false;try{stepMode=localStorage.getItem('km_stepmode')==='1'}catch(e){}
const PICONS=['🩺','💧','🔬','🧲','💎','🪶','💉','🧵','✂️','🪡','🎗️','🩹','🫧','🚿','👁️','🔦','🧪','🧴','💊','🩸','🧫','📏','⚕️','🌡️'];
function eyeize(s){const rep=procEye?{MP:'MP',MT:'MT','2M':'2 mắt'}[procEye]:null;return esc(s).replace(/\b(MP\/MT|MP|MT)\b/g,m=>`<span class="eye">${rep||m}</span>`)}
function renderProcList(){const q=norm($('pq').value.trim()),g=$('pGrp').value,P=getProcs();
 const groups=[...new Set(P.map(p=>p.group||'Khác'))].sort();const cur=$('pGrp').value;$('pGrp').innerHTML='<option value="">📂 Tất cả nhóm</option>'+groups.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
 const L=P.filter(p=>(!g||(p.group||'Khác')===g)&&(!q||norm([p.title,p.group,(p.icd||[]).join(' '),p.prep,p.note,...p.steps].join(' ')).includes(q)));
 $('pCount').textContent=`🩺 ${P.length} quy trình (${P.filter(p=>!p.builtin).length} do người dùng thêm/nhập)`;$('pShown').textContent=L.length+' kết quả';
 $('pList').innerHTML=L.length?L.map(p=>`<div class="pcard${curProc===p.id?' active':''}" data-id="${p.id}"><div class="pi">${p.icon||'🩺'}</div><div><div class="name">${esc(p.title)}</div><div class="sub">${esc(p.group||'Khác')} · ${p.steps.length} bước${(p.icd||[]).length?' · '+p.icd.join(', '):''}${p.builtin?'':' · <span class="bd green">Bổ sung</span>'}</div></div></div>`).join(''):'<div class="empty">🙈 Không có quy trình phù hợp.</div>';
 $('pList').querySelectorAll('.pcard').forEach(c=>c.onclick=()=>selProc(c.dataset.id));
 if(!curProc||!P.some(p=>p.id===curProc)){if(L[0])selProc(L[0].id);else $('pDetail').innerHTML='<div class="empty">Chưa có quy trình.</div>'}}
function selProc(id){curProc=id;doneSteps={};document.querySelectorAll('#pList .pcard').forEach(c=>c.classList.toggle('active',c.dataset.id===id));renderProc()}
function renderProc(){const p=getProcs().find(x=>x.id===curProc);if(!p)return;
 $('pDetail').innerHTML=`<div class="row" style="justify-content:space-between;align-items:flex-start"><div class="sec-title" style="margin:0"><div class="big" style="background:linear-gradient(135deg,#e7f6ff,#e9fbef)">${p.icon||'🩺'}</div><div><h2>${esc(p.title)}</h2><p>${esc(p.group||'Khác')} · ${p.steps.length} bước</p></div></div>
 <div class="row noprint"><button class="sm" id="pEdit">✏️ Sửa</button><button class="sm" id="pDup">⧉ Nhân bản</button><button class="sm danger" id="pDel">🗑 Xóa</button></div></div>
 <div class="row noprint" style="margin:10px 0"><label>👁️ Mắt thực hiện:</label>${[['','Giữ nguyên'],['MP','Mắt phải'],['MT','Mắt trái'],['2M','Hai mắt']].map(o=>`<button class="sm${procEye===o[0]?' primary':''}" data-eye="${o[0]}">${o[1]}</button>`).join('')}<button class="sm" id="pResetDone">↺ Bỏ đánh dấu</button></div>
 ${(p.icd||[]).length?`<div class="section"><h3>🔗 Mã ICD-10 liên quan</h3><div class="related">${p.icd.map(c=>`<button data-code="${esc(c)}">${esc(c)}${BY[c]?' · '+esc(BY[c].n.slice(0,30)):''}</button>`).join('')}</div></div>`:''}
 ${p.prep?`<div class="section"><h3>🧰 Chuẩn bị</h3><p>${eyeize(p.prep)}</p></div>`:''}
 <div class="section"><div class="row" style="justify-content:space-between;margin-bottom:6px"><h3 style="margin:0">🪜 Các bước thực hiện</h3><div class="row noprint"><button class="sm" id="pMode">${stepMode?'📄 Xem dạng 1 ô':'☑ Đánh dấu từng bước'}</button><button class="sm primary" id="pCopyAll">📋 Sao chép tất cả cùng lúc</button></div></div>${stepMode?`<ol class="steps">${p.steps.map((s,i)=>`<li data-i="${i}" class="${doneSteps[i]?'done':''}" title="Bấm vào số thứ tự để đánh dấu đã làm">${eyeize(s)}<button class="cp" data-cp="${i}" title="Sao chép bước này" aria-label="Sao chép bước này"></button></li>`).join('')}</ol><div class="sub" id="pProg"></div>`:`<textarea id="pBox" class="stepbox" spellcheck="false" readonly></textarea><div class="sub" id="pProg">Bấm vào ô để chọn toàn bộ · Ctrl+C để sao chép · đổi định dạng ở góc trên</div>`}</div>
 ${p.note?`<div class="section"><h3>📌 Ghi chú</h3><p>${eyeize(p.note)}</p></div>`:''}
 <div class="section"><p class="sub">📄 ${esc(p.src||'')}${p.updated?' · Cập nhật '+esc(p.updated):''}</p></div>`;
 const fillBox=()=>{const b=$('pBox');if(!b)return;b.value=procText(p,$('pFmt').value==='steps'?'steps':$('pFmt').value);b.style.height='auto';b.style.height=(b.scrollHeight+6)+'px'};fillBox();if($('pBox')){$('pBox').onfocus=()=>setTimeout(()=>$('pBox').select(),0);$('pBox').onclick=()=>$('pBox').select()}$('pMode').onclick=()=>{stepMode=!stepMode;try{localStorage.setItem('km_stepmode',stepMode?'1':'')}catch(e){}renderProc()};
 const prog=()=>{if(!stepMode)return;const n=Object.values(doneSteps).filter(Boolean).length;$('pProg').textContent=n?`✔ Đã thực hiện ${n}/${p.steps.length} bước`+(n===p.steps.length?' – hoàn tất 🎉':''):''};prog();
 $('pDetail').querySelectorAll('.steps li').forEach(li=>li.onclick=e=>{if(e.target.dataset.cp!==undefined){copyText(eyeTxt(p.steps[+e.target.dataset.cp]));return}if(e.clientX-li.getBoundingClientRect().left>48)return;const i=li.dataset.i;doneSteps[i]=!doneSteps[i];li.classList.toggle('done',doneSteps[i]);prog()});
 $('pDetail').querySelectorAll('[data-eye]').forEach(b=>b.onclick=()=>{procEye=b.dataset.eye;renderProc()});$('pResetDone').onclick=()=>{doneSteps={};renderProc()};$('pCopyAll').onclick=()=>copyText(procText(p));
 $('pDetail').querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>goCode(b.dataset.code));
 $('pEdit').onclick=()=>editProc(p);$('pDup').onclick=()=>{const c=JSON.parse(JSON.stringify(p));c.id='nd-'+Date.now();c.title+=' (bản sao)';c.builtin=false;c.src='Nhân bản từ: '+p.title;c.updated=today();setProcs([...getProcs(),c]);curProc=c.id;renderProcList();toast('⧉ Đã nhân bản')};
 $('pDel').onclick=()=>{if(confirm('Xóa quy trình "'+p.title+'"?')){setProcs(getProcs().filter(x=>x.id!==p.id));curProc=null;renderProcList();toast('🗑 Đã xóa')}}}
const eyeTxt=t=>t.replace(/\b(MP\/MT|MP|MT)\b/g,m=>procEye?{MP:'MP',MT:'MT','2M':'2 mắt'}[procEye]:m);
function procText(p,fmt){fmt=fmt||($('pFmt')?$('pFmt').value:'dash');const st=p.steps.map(eyeTxt);
 const body=fmt==='num'?st.map((s,i)=>`${i+1}. ${s}`).join('\n'):fmt==='para'?st.map(s=>s.replace(/[.;,\s]+$/,'')).join('; ')+'.':st.map(s=>`- ${s}`).join('\n');
 if(fmt==='steps')return st.map(s=>`- ${s}`).join('\n');
 return `${p.title}${procEye?' – '+{MP:'mắt phải',MT:'mắt trái','2M':'hai mắt'}[procEye]:''}\n${p.prep?'Chuẩn bị: '+eyeTxt(p.prep)+'\n':''}${body}${p.note?'\nGhi chú: '+eyeTxt(p.note):''}`}
function editProc(p){const isNew=!p;p=p||{id:'nd-'+Date.now(),title:'',icon:'🩺',group:'',icd:[],prep:'',note:'',steps:[],builtin:false,src:'Người dùng thêm'};
 openModal(isNew?'➕ Thêm quy trình':'✏️ Sửa quy trình',`<div class="grid2"><div class="fld">Tên quy trình <input type="text" id="eT" value="${esc(p.title)}"></div><div class="fld">Nhóm <input type="text" id="eG" value="${esc(p.group)}" list="eGL"><datalist id="eGL">${[...new Set(getProcs().map(x=>x.group))].map(g=>`<option>${esc(g)}</option>`).join('')}</datalist></div></div>
 <div class="fld" style="margin-top:8px">Biểu tượng <div class="row" id="eIc">${PICONS.map(i=>`<button class="sm${i===p.icon?' primary':''}" data-ic="${i}" style="font-size:18px">${i}</button>`).join('')}</div></div>
 <div class="grid2" style="margin-top:8px"><div class="fld">Mã ICD-10 liên quan (cách nhau ; ) <input type="text" id="eI" value="${esc((p.icd||[]).join('; '))}"></div><div class="fld">Chuẩn bị <input type="text" id="eP" value="${esc(p.prep)}"></div></div>
 <div class="fld" style="margin-top:8px">Các bước thực hiện (mỗi dòng một bước) <textarea id="eS" rows="10">${esc(p.steps.join('\n'))}</textarea></div>
 <div class="fld" style="margin-top:8px">Ghi chú <input type="text" id="eN" value="${esc(p.note)}"></div>`,
 [btn('Hủy','',closeModal),btn('💾 Lưu','green',()=>{const t=$('eT').value.trim(),st=$('eS').value.split('\n').map(s=>s.replace(/^\s*([-•+*]|\d+[.)])\s*/,'').trim()).filter(Boolean);if(!t||!st.length){toast('Nhập tên và ít nhất một bước');return}
  const np=Object.assign({},p,{title:t,group:$('eG').value.trim()||'Khác',icon:$('eIc').querySelector('.primary')?.dataset.ic||p.icon,icd:$('eI').value.split(/[;,\s]+/).map(fixCode).filter(Boolean),prep:$('eP').value.trim(),note:$('eN').value.trim(),steps:st,updated:today()});
  if(p.builtin&&!isNew){np.builtin=false;np.src=(p.src||'')+' (đã chỉnh sửa)'}
  const P=getProcs().slice();const i=P.findIndex(x=>x.id===p.id);if(i>=0)P[i]=np;else P.push(np);setProcs(P);curProc=np.id;closeModal();renderProcList();toast('💾 Đã lưu quy trình')})]);
 $('eIc').querySelectorAll('[data-ic]').forEach(b=>b.onclick=()=>{$('eIc').querySelectorAll('.primary').forEach(x=>x.classList.remove('primary'));b.classList.add('primary')})}

/* ---- Đọc file ZIP (docx/xlsx) không cần thư viện ---- */
async function unzip(buf){const dv=new DataView(buf),u8=new Uint8Array(buf);let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-70000);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw new Error('Không phải tệp Office (.docx/.xlsx) hợp lệ');
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={};const td=new TextDecoder();
 for(let k=0;k<n;k++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),fl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);const name=td.decode(u8.subarray(p+46,p+46+fl));
  const lfl=dv.getUint16(lo+26,true),lxl=dv.getUint16(lo+28,true);const start=lo+30+lfl+lxl;files[name]={m,data:u8.subarray(start,start+cs)};p+=46+fl+xl+cl}
 return {async text(name){const f=files[name];if(!f)return null;if(f.m===0)return new TextDecoder().decode(f.data);if(typeof DecompressionStream==='undefined')throw new Error('Trình duyệt quá cũ – hãy cập nhật Chrome/Edge');const ds=new Response(new Blob([f.data]).stream().pipeThrough(new DecompressionStream('deflate-raw')));return new TextDecoder().decode(await ds.arrayBuffer())},names:Object.keys(files)}}
const W_NS='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const META_RE=/^(nhóm|nhom|mã\s*icd[- ]?10|ma\s*icd|icd[- ]?10|icd|chuẩn bị|chuan bi|ghi chú|ghi chu|chỉ định|chi dinh)\s*:\s*(.*)$/i;
function applyMeta(cur,k,v){k=norm(k);if(k.startsWith('nhom'))cur.group=v;else if(k.includes('icd'))cur.icd=v.split(/[;,\s]+/).map(fixCode).filter(Boolean);else if(k.startsWith('chuan'))cur.prep=v;else if(k.startsWith('chi dinh'))cur.note=(cur.note?cur.note+' ':'')+'Chỉ định: '+v;else cur.note=(cur.note?cur.note+' ':'')+v}
async function parseDocx(buf,fname){const z=await unzip(buf);const xml=await z.text('word/document.xml');if(!xml)throw new Error('Không đọc được nội dung Word');const doc=new DOMParser().parseFromString(xml,'application/xml');
 const body=doc.getElementsByTagNameNS(W_NS,'body')[0];const out=[];let cur=null;let skip=false;
 const ptext=p=>{let s='';p.querySelectorAll('*').forEach(n=>{if(n.namespaceURI!==W_NS)return;if(n.localName==='t')s+=n.textContent;else if(n.localName==='tab')s+=' ';else if(n.localName==='br')s+=' '});return s.replace(/\s+/g,' ').trim()};
 const isBold=p=>{const rs=[...p.getElementsByTagNameNS(W_NS,'r')].filter(r=>[...r.getElementsByTagNameNS(W_NS,'t')].some(t=>t.textContent.trim()));if(!rs.length)return false;return rs.every(r=>{const b=r.getElementsByTagNameNS(W_NS,'b')[0];return b&&b.getAttributeNS(W_NS,'val')!=='0'&&b.getAttributeNS(W_NS,'val')!=='false'})};
 const style=p=>{const s=p.getElementsByTagNameNS(W_NS,'pStyle')[0];return s?s.getAttributeNS(W_NS,'val')||'':''};
 const isList=(p,t)=>p.getElementsByTagNameNS(W_NS,'numPr').length>0||/^([-•+*–]|\d+[.)])\s/.test(t)||/list|bullet|danhsach/i.test(style(p));
 const upper=t=>/[A-ZÀ-Ỹ]/.test(t)&&t===t.toUpperCase();
 const pushStep=t=>{t=t.replace(/^([-•+*–]|\d+[.)])\s*/,'').trim();if(!t||!cur)return;if(cur.steps.length&&/^[a-zà-ỹđ]/.test(t))cur.steps[cur.steps.length-1]+=' '+t;else cur.steps.push(t)};
 const newProc=t=>{cur={id:'nd-'+Date.now()+'-'+out.length,title:t.replace(/^\d+[.)]\s*/,'').replace(/\s*:$/,''),icon:'🩺',group:'',icd:[],prep:'',note:'',steps:[],builtin:false,src:'Nhập từ: '+fname,updated:today()};out.push(cur)};
 for(const el of body.children){if(el.localName==='p'){const t=ptext(el);if(!t)continue;if(/HẾT HƯỚNG DẪN/i.test(t)){skip=false;cur=null;out.length=0;continue}if(/^HƯỚNG DẪN/i.test(t)){skip=true;continue}if(skip)continue;
   const st=style(el);const m=t.match(META_RE);
   if(/^(Title|Tieude)$/i.test(st))continue;
   if(m&&cur){applyMeta(cur,m[1],m[2].trim());continue}
   const isHead=/heading|^[1-3]$|tieude|u1|u2/i.test(st)&&!/list/i.test(st);const lst=isList(el,t);
   if(isHead||(isBold(el)&&t.length<140&&(upper(t)||!lst))||(!lst&&upper(t)&&t.length<140&&t.length>3))newProc(t);
   else pushStep(t)}
  else if(el.localName==='tbl'){el.querySelectorAll('*').forEach(n=>{if(n.namespaceURI===W_NS&&n.localName==='p'){const t=ptext(n);if(!t)return;const m=t.match(META_RE);if(m&&cur)applyMeta(cur,m[1],m[2].trim());else pushStep(t)}})}}
 return out.filter(p=>p.steps.length)}
async function parseXlsx(buf,fname){const z=await unzip(buf);let ss=[];const sx=await z.text('xl/sharedStrings.xml');if(sx){const d=new DOMParser().parseFromString(sx,'application/xml');ss=[...d.getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join(''))}
 let sheet='xl/worksheets/sheet1.xml';try{const wb=new DOMParser().parseFromString(await z.text('xl/workbook.xml'),'application/xml');const rid=wb.getElementsByTagName('sheet')[0].getAttribute('r:id')||wb.getElementsByTagName('sheet')[0].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');const rel=new DOMParser().parseFromString(await z.text('xl/_rels/workbook.xml.rels'),'application/xml');const r=[...rel.getElementsByTagName('Relationship')].find(r=>r.getAttribute('Id')===rid);if(r){let t=r.getAttribute('Target');sheet=t.startsWith('/')?t.slice(1):'xl/'+t}}catch(e){}
 const d=new DOMParser().parseFromString(await z.text(sheet),'application/xml');const rows=[];
 [...d.getElementsByTagName('row')].forEach(r=>{const row=[];[...r.getElementsByTagName('c')].forEach(c=>{const ref=c.getAttribute('r')||'';const col=ref.replace(/\d+/g,'').split('').reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1;const t=c.getAttribute('t');let v='';if(t==='s')v=ss[+c.getElementsByTagName('v')[0]?.textContent]??'';else if(t==='inlineStr')v=[...c.getElementsByTagName('t')].map(x=>x.textContent).join('');else v=c.getElementsByTagName('v')[0]?.textContent??'';row[col>=0?col:row.length]=v});rows.push(row.map(x=>x??''))});
 return rowsToProcs(rows,fname)}
function parseCsv(text,fname){const rows=[];let row=[],f='',q=false;for(let i=0;i<text.length;i++){const ch=text[i];if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===','||ch===';'&&!text.slice(0,200).includes(',')){row.push(f);f=''}else if(ch==='\n'){row.push(f);rows.push(row);row=[];f=''}else if(ch!=='\r')f+=ch}if(f||row.length){row.push(f);rows.push(row)}return rowsToProcs(rows,fname)}
function rowsToProcs(rows,fname){const hi=rows.findIndex(r=>r.some(c=>/quy trinh|ten thu thuat/.test(norm(c))));const H=(rows[hi]||[]).map(norm);
 const col=(...ks)=>H.findIndex(h=>ks.some(k=>h.includes(k)));const cT=hi>=0?col('ten quy trinh','quy trinh','thu thuat'):0,cS=hi>=0?col('noi dung','buoc thuc hien','cac buoc'):2,cN=hi>=0?col('stt'):1,cG=col('nhom'),cI=col('icd'),cP=col('chuan bi'),cO=col('ghi chu');
 const stepCol=cS>=0?cS:(H.findIndex((h,i)=>i!==cT&&h.includes('buoc')));const out=[];let cur=null;
 rows.slice(hi+1).forEach(r=>{const t=String(r[cT]??'').trim(),s=String(r[stepCol]??'').trim();if(!t&&!s)return;
  if(t&&(!cur||t!==cur.title)){cur={id:'nd-'+Date.now()+'-'+out.length,title:t,icon:'🩺',group:'',icd:[],prep:'',note:'',steps:[],builtin:false,src:'Nhập từ: '+fname,updated:today()};out.push(cur)}
  if(!cur)return;const v=i=>i>=0?String(r[i]??'').trim():'';if(v(cG))cur.group=v(cG);if(v(cI))cur.icd=v(cI).split(/[;,\s]+/).map(fixCode).filter(Boolean);if(v(cP))cur.prep=v(cP);if(v(cO))cur.note=(cur.note?cur.note+' ':'')+v(cO);if(s)cur.steps.push(s.replace(/^([-•+*]|\d+[.)])\s*/,''))});
 return out.filter(p=>p.steps.length)}
function guessIcon(p){const t=norm(p.title);const M=[['le dao','💧'],['di vat giac','🧲'],['di vat','🔬'],['calci','💎'],['voi','💎'],['long xieu','🪶'],['quam','🪶'],['chap','💉'],['leo','💉'],['soi','🧵'],['cat chi','✂️'],['khau','🪡'],['u ','🎗️'],['vet thuong','🩹'],['nan','🫧'],['rua','🚿'],['tiem','💉'],['nhan ap','🌡️'],['thi luc','👁️'],['laser','🔦'],['xet nghiem','🧪'],['tra','🧴']];for(const [k,i] of M)if(t.includes(k))return i;return '🩺'}
async function importFiles(files){let all=[],errs=[];for(const f of files){try{const ext=f.name.split('.').pop().toLowerCase();const buf=await f.arrayBuffer();let r=[];if(ext==='docx')r=await parseDocx(buf,f.name);else if(ext==='xlsx')r=await parseXlsx(buf,f.name);else if(ext==='csv')r=parseCsv(new TextDecoder().decode(buf),f.name);else throw new Error('Chỉ hỗ trợ .docx, .xlsx, .csv');if(!r.length)throw new Error('Không nhận ra quy trình nào – kiểm tra theo hướng dẫn mẫu');r.forEach(p=>{if(!p.group)p.group='Khác';p.icon=guessIcon(p)});all=all.concat(r)}catch(e){errs.push(f.name+': '+e.message)}}
 $('pFile').value='';if(!all.length){openModal('📥 Nhập quy trình',`<div class="al red"><span>⛔</span><span>${errs.map(esc).join('<br>')||'Không có dữ liệu'}</span></div><p class="sub">Xem hướng dẫn tạo mẫu ở tab "Hướng dẫn &amp; lưu trữ" hoặc tải Mẫu Word/Excel.</p>`,[btn('Đóng','',closeModal)]);return}
 const P=getProcs();const ex=t=>P.find(p=>norm(p.title)===norm(t));
 openModal(`📥 Xem trước – ${all.length} quy trình`,`${errs.length?`<div class="al amber"><span>⚠️</span><span>${errs.map(esc).join('<br>')}</span></div>`:''}<p class="sub">Chọn quy trình cần lưu. Quy trình trùng tên có thể ghi đè hoặc thêm bản mới.</p>
 ${all.map((p,i)=>`<details ${i<3?'open':''}><summary><input type="checkbox" checked data-imp="${i}"> ${p.icon} ${esc(p.title)} <span class="sub">(${p.steps.length} bước${p.icd.length?' · '+p.icd.join(', '):''})</span>${ex(p.title)?' <span class="bd amber">Trùng tên</span>':''}</summary><div>${p.group?`<div class="sub">Nhóm: ${esc(p.group)}</div>`:''}${p.prep?`<div class="sub">Chuẩn bị: ${esc(p.prep)}</div>`:''}<ol style="margin:4px 0 0 18px;padding:0">${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${p.note?`<div class="sub">Ghi chú: ${esc(p.note)}</div>`:''}</div></details>`).join('')}
 <div class="row" style="margin-top:8px"><label>Khi trùng tên:</label><select id="impMode"><option value="over">Ghi đè quy trình cũ</option><option value="new">Thêm thành quy trình mới</option><option value="skip">Bỏ qua</option></select></div>`,
 [btn('Hủy','',closeModal),btn('💾 Lưu các quy trình đã chọn','green',()=>{const mode=$('impMode').value;let Q=getProcs().slice(),n=0;document.querySelectorAll('[data-imp]').forEach(c=>{if(!c.checked)return;const p=all[+c.dataset.imp];const i=Q.findIndex(x=>norm(x.title)===norm(p.title));if(i>=0){if(mode==='skip')return;if(mode==='over'){p.id=Q[i].id.startsWith('goc')?p.id:Q[i].id;Q[i]=p;n++;return}}Q.push(p);n++});setProcs(Q);closeModal();curProc=null;renderProcList();toast(`✅ Đã lưu ${n} quy trình`)})])}


/* ---- Tự động tổng thị lực 2 mắt + cảnh báo tức thời ---- */
const vget=id=>{const v=$(id).value;return v===''?null:+v};
const sum10=(a,b)=>a===null||b===null?null:Math.min(a,1)*10+Math.min(b,1)*10;
const fsum=v=>v===null?'—':(Math.round(v*100)/100).toLocaleString('vi-VN')+'/10';
function liveBox(id,rows,al){$(id).innerHTML=`<div class="livesum">${rows.map(r=>`<div class="vcbox"><small>${r[0]}</small><b>${r[1]}</b></div>`).join('')}</div>${al.length?`<div class="alerts">${al.map(a=>`<div class="al ${a[0]}"><span>${a[1]}</span><span>${a[2]}</span></div>`).join('')}</div>`:''}`}
function mark(ids,bad){ids.forEach(i=>$(i).classList.toggle('vabad',bad.includes(i)))}
function drvLive(){const Rn=vget('dRn'),Ln=vget('dLn'),Rc=vget('dRc'),Lc=vget('dLc');
 ['n','c'].forEach(k=>{const b=$('dB'+k),r=vget('dR'+k),l=vget('dL'+k);if(b.dataset.manual==='1')return;const best=r===null&&l===null?'':String(Math.max(r??-1,l??-1));const o=[...b.options].find(o=>o.value!==''&&+o.value===+best);b.value=o?o.value:'';b.classList.toggle('vaauto',!!o)});
 const R=Math.max(Rn??-1,Rc??-1),L=Math.max(Ln??-1,Lc??-1),cls=$('dCls').value,g=drvGroup(cls),al=[],bad=[];
 const Bn=vget('dBn'),Bc=vget('dBc'),bin=Math.max(Bn??-1,Bc??-1);
 if(R<0&&L<0){$('dLive').innerHTML='';mark(['dRn','dLn','dRc','dLc','dBn','dBc'],[]);return}
 if(g===1||g===2){const lim=g===1?0.4:0.5;if($('dOne').checked){const v=Math.max(R,L);if(v<lim)al.push(['red','⛔',`Còn một mắt, thị lực ${vaTxt(v)} &lt; ${lim*10}/10 → KHÔNG đủ (Nhóm ${g})`])}
  else if(bin>=0&&bin<lim){al.push(['red','⛔',`Thị lực hai mắt ${vaTxt(bin)} &lt; ${lim*10}/10 (kể cả chỉnh kính) → KHÔNG đủ (Nhóm ${g})`]);bad.push('dBn','dBc')}
  else if(bin>=lim)al.push(['green','✅',`Thị lực hai mắt ${vaTxt(bin)} đạt ngưỡng ≥ ${lim*10}/10 (Nhóm ${g})`])}
 if(g===3&&R>=0&&L>=0){const good=Math.max(R,L),badv=Math.min(R,L);if(good<0.8){al.push(['red','⛔',`Mắt tốt ${vaTxt(good)} &lt; 8/10 → KHÔNG đủ (Nhóm 3)`]);bad.push(R>=L?'dRc':'dLc')}if(badv<0.5){al.push(['red','⛔',`Mắt kém ${vaTxt(badv)} &lt; 5/10 → KHÔNG đủ (Nhóm 3)`]);bad.push(R<L?'dRc':'dLc')}if(good>=0.8&&badv>=0.5)al.push(['green','✅','Thị lực từng mắt đạt Nhóm 3 (mắt tốt ≥ 8/10, mắt kém ≥ 5/10)'])}
 if(!g)al.push(['amber','⚠️','Chọn hạng GPLX để so ngưỡng thị lực.']);
 const dif=(a,b)=>a!==null&&b!==null&&Math.abs(a-b)>=0.3;if(dif(Rn,Ln)||dif(Rc,Lc))al.push(['amber','👁️','Chênh lệch thị lực hai mắt ≥ 3/10 – kiểm tra lệch khúc xạ, bệnh lý một mắt.']);
 if((Rc!==null&&Rn!==null&&Rc<Rn)||(Lc!==null&&Ln!==null&&Lc<Ln))al.push(['amber','⚠️','Thị lực có kính thấp hơn không kính – kiểm tra lại số kính.']);
 if($('dBn').classList.contains('vaauto')||$('dBc').classList.contains('vaauto'))al.push(['blue','ℹ️','Ô "Hai mắt" đang tự điền theo mắt tốt hơn – nếu đo trực tiếp hai mắt, chọn lại giá trị thực đo.']);
 liveBox('dLive',[['Tổng thị lực 2 mắt – không kính',fsum(sum10(Rn,Ln))],['Tổng thị lực 2 mắt – có kính',fsum(sum10(Rc??Rn,Lc??Ln))],['Hai mắt (dùng đánh giá)',bin>=0?vaTxt(bin):'—']],al);mark(['dRn','dLn','dRc','dLc','dBn','dBc'],bad)}
function wrkLive(){const Rn=vget('wRn'),Ln=vget('wLn'),Rc=vget('wRc'),Lc=vget('wLc'),f=$('wForm').value,al=[],bad=[];
 if(Rn===null&&Ln===null&&Rc===null&&Lc===null){$('wLive').innerHTML='';mark(['wRn','wLn','wRc','wLc'],[]);return}
 const tn=sum10(Rn,Ln),tc=sum10(Rc??Rn,Lc??Ln);let loai=null;
 if(Rn!==null&&Ln!==null){const v=vaClass(Rn,Ln);loai=v.c;if(f==='3')al.push([v.c<=2?'green':v.c===3?'amber':'red',v.c<=2?'✅':'⚠️',`Theo thị lực không kính: tổng ${fsum(tn)}, mắt tốt ${fsum(Math.min(Math.max(Rn,Ln),1)*10)} → Loại ${ROMAN[v.c]} (QĐ 1613/BYT-QĐ)`])}
 [['wRn',Rn,'phải'],['wLn',Ln,'trái']].forEach(([id,v,s])=>{if(v!==null&&v<1){bad.push(id)}});
 if(bad.length)al.push(['amber','👓',`Thị lực không kính dưới 10/10 (mắt ${bad.map(i=>i==='wRn'?'phải':'trái').join(', ')}) – đề nghị đo khúc xạ${f==='2'?'; người dưới 18 tuổi được BHYT chi trả điều trị tật khúc xạ':''}.`]);
 [Rn,Ln].forEach(v=>{if(v!==null&&v<0.1)al.push(['red','⛔',`Có mắt thị lực ${vaTxt(v)} (&lt; 1/10) – cần khám chuyên khoa tìm nguyên nhân.`])});
 if(Rc!==null&&Lc!==null&&Rn!==null&&Ln!==null){const v=vaClass(Rc,Lc);if(f==='3')al.push(['blue','👓',`Nếu là tật khúc xạ: theo thị lực có kính (tổng ${fsum(tc)}) loại ${ROMAN[v.c]}, hạ 1 loại → Loại ${ROMAN[Math.min(5,v.c+1)]}.`])}
 if((Rn!==null&&Ln!==null&&Math.abs(Rn-Ln)>=0.3))al.push(['amber','👁️','Chênh lệch thị lực hai mắt ≥ 3/10 – kiểm tra lệch khúc xạ, nhược thị, bệnh lý một mắt.']);
 liveBox('wLive',[['Tổng thị lực 2 mắt – không kính',fsum(tn)],['Tổng thị lực 2 mắt – có kính',fsum(tc)],['Loại theo thị lực',f==='3'&&loai?'Loại '+ROMAN[loai]:'—']],al);mark(['wRn','wLn','wRc','wLc'],bad)}


/* ====================== HỖ TRỢ ĐIỀU DƯỠNG ====================== */
const NURSE_URL='https://tranthanhphucbvdkgr.github.io/Nursing_Support/';
let nLoaded=false;
function nurseLoad(force){const box=$('nBox');if(nLoaded&&!force)return;
 if(!navigator.onLine){box.innerHTML='<div class="empty">📴 Máy đang mất kết nối Internet – Ứng dụng hỗ trợ điều dưỡng cần mạng để mở.<br><br><button class="primary" id="nRetry">↻ Thử lại</button></div>';$('nRetry').onclick=()=>nurseLoad(true);return}
 nLoaded=true;box.innerHTML='<div class="empty" id="nWait">⏳ Đang mở Ứng dụng hỗ trợ điều dưỡng…</div>';
 const f=document.createElement('iframe');f.className='nframe';f.id='nFrame';f.title='Ứng dụng hỗ trợ điều dưỡng';f.src=NURSE_URL;
 f.allow='clipboard-read; clipboard-write; fullscreen; microphone; camera; geolocation; autoplay';f.setAttribute('allowfullscreen','');f.style.display='none';
 const to=setTimeout(()=>{const w=$('nWait');if(w)w.innerHTML='⌛ Trang tải lâu hơn bình thường… Nếu khung vẫn trống, bấm <b>↗ Mở tab riêng</b>.'},12000);
 f.onload=()=>{clearTimeout(to);const w=$('nWait');if(w)w.remove();f.style.display='block'};box.append(f)}

/* ====================== CHUNG ====================== */
function showKs(k){document.querySelectorAll('.kscard').forEach(c=>c.classList.toggle('on',c.dataset.ks===k));['drv','wrk','va'].forEach(x=>$('ks-'+x).style.display=x===k?'':'none');try{localStorage.setItem('km_ks',k)}catch(e){}}
function showPage(p){if(p==='nurse')setTimeout(()=>nurseLoad(),0);if(p==='drv'||p==='wrk'){showKs(p);p='ks'}document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.p===p));document.querySelectorAll('.page').forEach(s=>s.classList.toggle('on',s.id==='p-'+p));try{sessionStorage.setItem('km_tab',p)}catch(e){}}
function refreshAll(){renderProcList();renderLogs();renderStore()}
document.addEventListener('copy',e=>{const sel=window.getSelection();if(!sel||sel.isCollapsed)return;const pd=$('pDetail');if(!pd||!pd.contains(sel.anchorNode))return;
 const lis=[...pd.querySelectorAll('.steps li')].filter(li=>sel.containsNode(li,true));let t;
 if(lis.length>1){const p=getProcs().find(x=>x.id===curProc);t=lis.map(li=>{const i=+li.dataset.i;return '- '+eyeTxt(p.steps[i])}).join('\n')}else t=sel.toString().replace(/📋/g,'').trim();
 e.clipboardData.setData('text/plain',t);e.preventDefault();toast('📋 Đã sao chép '+(lis.length>1?lis.length+' bước':'đoạn đã chọn'))});
function initNurse(){$('nOpen').onclick=()=>window.open(NURSE_URL,'_blank','noopener');$('nReload').onclick=()=>nurseLoad(true);$('nCopy').onclick=()=>copyText(NURSE_URL);$('nFull').onclick=()=>{const f=$('nFrame');if(!f){nurseLoad(true);return}(f.requestFullscreen?f.requestFullscreen():Promise.reject()).catch(()=>window.open(NURSE_URL,'_blank','noopener'))};window.addEventListener('online',()=>{if(!nLoaded&&$('p-nurse').classList.contains('on'))nurseLoad(true)})}
function init(){initNurse();fillVA();if(EMBED)document.body.classList.add('embedded');
 ['dRn','dLn','dRc','dLc'].forEach(i=>$(i).addEventListener('change',drvLive));['dBn','dBc'].forEach(i=>$(i).addEventListener('change',()=>{$(i).dataset.manual=$(i).value===''?'':'1';$(i).classList.remove('vaauto');drvLive()}));['dCls','dOne'].forEach(i=>$(i).addEventListener('change',drvLive));
 ['wRn','wLn','wRc','wLc','wForm'].forEach(i=>$(i).addEventListener('change',wrkLive));fillFilters();onCh();
 document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>showPage(t.dataset.p));
 let qT=null;$('q').addEventListener('input',()=>{suggest();clearTimeout(qT);qT=setTimeout(()=>{LIMIT=300;render()},220)});$('q').addEventListener('keydown',sugKey);$('q').addEventListener('focus',()=>{if($('q').value.trim())suggest()});$('q').addEventListener('blur',()=>setTimeout(()=>$('sug').style.display='none',150));
 $('fCh').onchange=()=>{$('fCk').value='';curEyeOnly=false;onCh()};$('fCk').onchange=()=>{curEyeOnly=!!$('fCk').value;if(curEyeOnly)$('fCh').value='';onCh()};$('fGrp').onchange=()=>{LIMIT=300;render()};$('fWarn').onchange=()=>{LIMIT=300;render()};
 $('clear').onclick=()=>{$('q').value='';$('fWarn').value='';$('fCk').value='';$('fCh').value='';curEyeOnly=false;onCh();$('q').focus()};
 document.querySelectorAll('.kscard').forEach(c=>c.onclick=()=>showKs(c.dataset.ks));$('vcType').onchange=()=>{const t=$('vcType').value;$('vcVal').disabled=!['dec','p10','s5','s20','s6','logmar','dnt'].includes(t);vaConvert()};$('vcVal').oninput=vaConvert;$('export').onclick=exportIcd;
 $('cRun').onclick=runCheck;[$('cMain'),$('cAge')].forEach(e=>e.addEventListener('keydown',ev=>{if(ev.key==='Enter')runCheck()}));
 document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const [m,s,a,g]=b.dataset.ex.split('|');$('cMain').value=m;$('cSub').value=s;$('cAge').value=a;$('cSex').value=g||'';runCheck()});
 $('ruleList').innerHTML='<ol style="margin:0 0 0 18px;padding:0">'+RULES.map(r=>`<li>${r}</li>`).join('')+'</ol>';
 $('dCls').onchange=()=>{const g=drvGroup($('dCls').value);$('dGrpInfo').innerHTML=g?`➡️ Áp dụng tiêu chuẩn <b>Nhóm ${g}</b>${g===3?' – nhập thị lực từng mắt, số kính và thị trường':''}`:''};
 $('dRun').onclick=drvEval;$('dReset').onclick=()=>{document.querySelectorAll('#p-drv input,#p-drv select').forEach(e=>{if(e.type==='checkbox')e.checked=false;else e.value=e.tagName==='SELECT'?e.options[0].value:''});$('dOut').innerHTML='';$('dGrpInfo').innerHTML='';['dBn','dBc'].forEach(i=>{$(i).dataset.manual='';$(i).classList.remove('vaauto')});drvLive()};
 $('wForm').onchange=()=>{const f=$('wForm').value;$('wF1').style.display=f==='1'?'':'none';$('wF23').style.display=f==='1'?'none':'';$('wF3').style.display=f==='3'?'':'none';$('wOut').innerHTML=''};
 $('wAge').oninput=()=>{const a=num('wAge');if(a===null)return;$('wForm').value=a<6?'1':a<18?'2':'3';$('wForm').onchange();wrkLive()};
 $('wRun').onclick=wrkEval;$('wReset').onclick=()=>{document.querySelectorAll('#p-wrk input,#p-wrk select').forEach(e=>{if(e.id==='wForm')return;e.value=e.tagName==='SELECT'?e.options[0].value:''});$('wOut').innerHTML='';wrkLive()};
 $('dCsv').onclick=()=>download('So_kham_SK_lai_xe.csv',new Blob([csv([['Ngay','Ho ten','Nam sinh','Hang','Nhom','MP (KK/CK)','MT (KK/CK)','Sac giac','Ket qua','Ly do','Noi dung'],...STORE.drvLog.map(r=>[r.t,r.name,r.yob,r.cls,r.grp,r.R,r.L,r.col,r.res,r.why,r.text])])],{type:'text/csv;charset=utf-8'}));
 $('wCsv').onclick=()=>download('So_kham_SK_nguoi_lao_dong.csv',new Blob([csv([['Ngay','Ho ten','Tuoi','Mau','MP (KK/CK)','MT (KK/CK)','Phan loai','Noi dung'],...STORE.wrkLog.map(r=>[r.t,r.name,r.age,r.form,r.R,r.L,r.cls,r.text])])],{type:'text/csv;charset=utf-8'}));
 $('dClr').onclick=()=>{if(STORE.drvLog.length&&confirm('Xóa toàn bộ sổ khám lái xe? (nên Xuất CSV trước)')){STORE.drvLog=[];save();renderLogs()}};$('wClr').onclick=()=>{if(STORE.wrkLog.length&&confirm('Xóa toàn bộ sổ khám người lao động? (nên Xuất CSV trước)')){STORE.wrkLog=[];save();renderLogs()}};
 $('pq').addEventListener('input',renderProcList);$('pGrp').onchange=renderProcList;$('pAdd').onclick=()=>editProc(null);$('pImp').onclick=()=>$('pFile').click();$('pFile').onchange=e=>importFiles([...e.target.files]);
 $('pTplW').onclick=()=>download('Mau_quy_trinh_thu_thuat.docx',b64blob(TPL.docx,'application/vnd.openxmlformats-officedocument.wordprocessingml.document'));$('pTplX').onclick=()=>download('Mau_quy_trinh_thu_thuat.xlsx',b64blob(TPL.xlsx,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'));
 $('pPrint').onclick=()=>{const p=getProcs().find(x=>x.id===curProc);if(p)printBox('QUY TRÌNH: '+p.title,procText(p,'num'))};$('pCopy').onclick=()=>{const p=getProcs().find(x=>x.id===curProc);if(p)copyText(procText(p))};try{const f=localStorage.getItem('km_pfmt');if(f)$('pFmt').value=f}catch(e){}$('pFmt').onchange=()=>{try{localStorage.setItem('km_pfmt',$('pFmt').value)}catch(e){}if(curProc)renderProc()};
 const P=$('p-proc');P.addEventListener('dragover',e=>{e.preventDefault()});P.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files.length)importFiles([...e.dataTransfer.files])});
 $('hPick').onclick=pickDir;$('hReconn').onclick=reconnectDir;$('hBackup').onclick=()=>download('KhoaMat_SaoLuu_'+new Date().toISOString().slice(0,10)+'.json',new Blob([JSON.stringify(Object.assign({app:'KhoaMat',ver:APP_VER},STORE),null,1)],{type:'application/json'}));
 $('hRestore').onclick=()=>$('hRestoreFile').click();$('hRestoreFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.app!=='KhoaMat')throw 0;if(!confirm('Khôi phục sẽ thay dữ liệu hiện tại bằng dữ liệu trong tệp sao lưu. Tiếp tục?'))return;STORE.procs=d.procs??null;STORE.drvLog=d.drvLog||[];STORE.wrkLog=d.wrkLog||[];save();refreshAll();toast('♻️ Đã khôi phục dữ liệu')}catch(x){toast('Tệp sao lưu không hợp lệ')}e.target.value=''};
 $('hResetProc').onclick=()=>{if(confirm('Đưa danh mục quy trình về 14 quy trình gốc? Các quy trình bổ sung/chỉnh sửa sẽ bị xóa (nên Sao lưu trước).')){STORE.procs=null;save();curProc=null;renderProcList();toast('↩︎ Đã khôi phục quy trình gốc')}};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();showPage('icd');$('q').focus()}});
 $('mClose').onclick=closeModal;document.querySelectorAll('[data-imp]').length;$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
 refreshAll();initDir();if(/chao-mung/.test(location.search))setTimeout(()=>openModal('🎉 Đã cài tiện ích Khoa Mắt thành công',`<div class="sec-title"><div class="big">👁️</div><div><h2>Logo nổi đã sẵn sàng</h2><p>Phiên bản ${esc(APP_VER)}</p></div></div>
<ol style="margin:0 0 0 18px;padding:0;line-height:1.9"><li>Mở <b>một trang web bất kỳ</b> (VD: google.com, cổng BHYT, trang bệnh viện) – logo tròn hiện ở <b>góc phải dưới</b>. Các tab đã mở sẵn cũng tự có logo, không cần tải lại.</li>
<li>Bấm logo để <b>mở cửa sổ làm việc</b>, bấm lần nữa để <b>thu nhỏ</b>. Phím tắt <span class="kbd">Alt + K</span>.</li>
<li><b>Trang mới (New tab), trang Cài đặt, Cửa hàng tiện ích</b>: trình duyệt không cho tiện ích hiển thị ở đây – hãy bấm <b>biểu tượng tiện ích trên thanh công cụ</b> để mở ứng dụng.</li>
<li>Nên <b>ghim</b> tiện ích: bấm biểu tượng mảnh ghép 🧩 trên thanh công cụ → bấm 📌 cạnh "Khoa Mắt".</li>
<li>Trang mở từ tệp trên máy (file://): vào trang quản lý tiện ích → Chi tiết → bật "Cho phép truy cập vào URL của tệp".</li></ol>`,[btn('👌 Bắt đầu dùng','primary',closeModal)]),300);try{showKs(localStorage.getItem('km_ks')||'drv')}catch(e){showKs('drv')}try{if(window.TTMod&&$('ttRoot'))TTMod.mount($('ttRoot'),{key:'km_tt',importLabel:'⤵ Lấy từ tab Kiểm tra mã BHYT',importPatient:()=>{const icd=[$('cMain').value,...$('cSub').value.split(/[;,\n]/)].map(x=>x.trim()).filter(Boolean);const age=$('cAge').value,sex=$('cSex').value;return(icd.length||age||sex)?{age,sex,icd}:null},printText:(t,x)=>printBox(t,x)})}catch(e){console.error(e)}let t='icd';try{t=sessionStorage.getItem('km_tab')||'icd'}catch(e){}showPage(t)}
async function boot(){loadLocal();if(HAS_CS){try{const r=await chrome.storage.local.get(LS_KEY);const d=r&&r[LS_KEY];if(d&&(d.savedAt||0)>=(STORE.savedAt||0))STORE=Object.assign(STORE,d)}catch(e){}}init()}
boot();
