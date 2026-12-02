// 오토매티 알림 소리 재생용 숨은 페이지 (background.js 가 chrome.offscreen 으로 열고, 다 재생하면 닫음)
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (!msg || msg['action'] !== 'T82_OFFSCREEN_PLAY') return;
    try {
        const a = new Audio(chrome.runtime.getURL(String(msg['src'] || '')));
        a.volume = 1;
        a.onended = () => { try { chrome.runtime.sendMessage({ 'action': 'T82_OFFSCREEN_DONE' }); } catch (e) {} };
        a.onerror = () => { try { chrome.runtime.sendMessage({ 'action': 'T82_OFFSCREEN_DONE' }); } catch (e) {} };
        a.play().then(() => sendResponse({ 'played': true })).catch((e) => sendResponse({ 'played': false, 'error': String(e) }));
    } catch (e) {
        sendResponse({ 'played': false, 'error': String(e) });
    }
    return true;
});
