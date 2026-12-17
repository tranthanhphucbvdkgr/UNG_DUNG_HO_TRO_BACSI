// Bấm biểu tượng tiện ích trên thanh công cụ: bật/tắt cửa sổ trên trang; nếu trang không hỗ trợ thì mở tab riêng.
chrome.action.onClicked.addListener(async (tab) => {
  try { await chrome.tabs.sendMessage(tab.id, { t: 'km-toggle' }); }
  catch (e) { chrome.tabs.create({ url: chrome.runtime.getURL('app.html') }); }
});
chrome.runtime.onMessage.addListener((m) => {
  if (m && m.t === 'km-open-tab') chrome.tabs.create({ url: chrome.runtime.getURL('app.html') });
});
