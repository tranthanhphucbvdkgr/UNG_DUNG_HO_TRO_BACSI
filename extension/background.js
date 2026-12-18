// Gắn tiện ích vào các tab đã mở sẵn (khi cài, cập nhật hoặc mở lại trình duyệt) – không cần tải lại trang.
async function injectAll() {
  const tabs = await chrome.tabs.query({ url: ['http://*/*', 'https://*/*'] });
  for (const t of tabs) {
    if (t.discarded) continue;
    try { await chrome.scripting.executeScript({ target: { tabId: t.id }, files: ['content.js'] }); } catch (e) { /* trang không cho phép */ }
  }
}
chrome.runtime.onInstalled.addListener(async (d) => {
  await injectAll();
  if (d.reason === 'install') chrome.tabs.create({ url: chrome.runtime.getURL('app.html?chao-mung=1') });
});
chrome.runtime.onStartup.addListener(injectAll);

// Bấm biểu tượng tiện ích: bật/tắt cửa sổ trên trang; nếu trang không cho phép (trang mới, cài đặt…) thì mở tab riêng.
chrome.action.onClicked.addListener(async (tab) => {
  try { await chrome.tabs.sendMessage(tab.id, { t: 'km-toggle' }); return; } catch (e) {}
  if (/^https?:/.test(tab.url || '')) {
    try {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      await chrome.tabs.sendMessage(tab.id, { t: 'km-toggle' }); return;
    } catch (e) {}
  }
  chrome.tabs.create({ url: chrome.runtime.getURL('app.html') });
});
chrome.runtime.onMessage.addListener((m) => {
  if (m && m.t === 'km-open-tab') chrome.tabs.create({ url: chrome.runtime.getURL('app.html') });
});
