// 골프탑 스마트뷰 깜빡임 없애기 (2026-12-18)
//   페이지가 그려지기 전에 실행됨(document_start). 지난번에 스마트뷰가 켜져 있었으면
//   원래 화면이 잠깐 보였다가 바뀌는 대신, 스마트뷰 정리가 끝날 때까지 화면을 가려 둠.
//   스마트뷰(golftop_smartview.js)가 정리를 끝내면 이 가림막(#t82_sv_cloak)을 걷어냄.
//   혹시 못 걷어도 2.5초 뒤에는 무조건 다시 보이게 함.
(function () {
    try {
        if (window.top !== window) return;
        if (!/\/manage\/main\/?$/i.test(location.pathname || '')) return;
        if (localStorage.getItem('t82_sv_cloak') !== '1') return;
        if (document.getElementById('t82_sv_cloak')) return;
        const st = document.createElement('style');
        st.id = 't82_sv_cloak';
        st.textContent = 'body{visibility:hidden!important;}';
        (document.head || document.documentElement).appendChild(st);
        setTimeout(() => { try { st.remove(); } catch (e) {} }, 2500);
    } catch (e) {}
})();
