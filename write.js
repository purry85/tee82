// 크게 쓰기 (휴대폰): 옆 패널에서 키패드가 자꾸 닫힐 때 일반 탭에서 쓰고, 쓴 글은 저장소로 오토매티 입력칸에 전달
(function () {
    const KEY = 'v2_savedInputText';
    const box = document.getElementById('box');
    box.value = localStorage.getItem(KEY) || '';
    const save = () => { try { localStorage.setItem(KEY, box.value); } catch (e) {} };
    box.addEventListener('input', save);
    document.getElementById('clear').addEventListener('click', () => { box.value = ''; save(); box.focus(); });
    document.getElementById('done').addEventListener('click', () => {
        save();
        try { chrome.tabs.getCurrent(t => { if (t) chrome.tabs.remove(t.id); else window.close(); }); } catch (e) { window.close(); }
    });
})();
