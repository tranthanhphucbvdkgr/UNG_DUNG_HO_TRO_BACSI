/* Cầu nối Android (chỉ chạy trong app Doctors Support): tải file, mở link ngoài, in phiếu, chép bộ nhớ tạm. */
(function(){var A=window.AndroidApp;if(!A)return;
function b64(bl){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(String(f.result).split(',')[1]||'')};f.readAsDataURL(bl)})}
var oc=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){var h=this.href||'';
 if(this.download&&(h.indexOf('blob:')===0||h.indexOf('data:')===0)){var n=this.download;fetch(h).then(function(r){return r.blob()}).then(function(bl){return b64(bl).then(function(d){A.saveFile(n,d,bl.type||'application/octet-stream')})}).catch(function(){});return}
 if(/^https?:/i.test(h)){A.openUrl(h);return}
 return oc.call(this)};
window.open=function(u){u=u?String(u):'';
 if(u&&u!=='about:blank'){try{A.openUrl(new URL(u,location.href).href)}catch(e){}return{closed:false,close:function(){},focus:function(){}}}
 var buf='';return{closed:false,document:{write:function(h){buf+=h},writeln:function(h){buf+=h+'\n'},open:function(){},close:function(){}},focus:function(){},close:function(){},print:function(){A.printHtml(buf)}}};
var wt=function(t){A.copy(String(t));return Promise.resolve()};
try{if(navigator.clipboard)navigator.clipboard.writeText=wt;else Object.defineProperty(navigator,'clipboard',{value:{writeText:wt}})}catch(e){}
document.addEventListener('DOMContentLoaded',function(){document.documentElement.classList.add('android-app')});
})();
