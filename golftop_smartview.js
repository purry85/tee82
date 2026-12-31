/**
 * 골프탑 스마트뷰 - 오토매티 내장판 (자동 생성 파일, 직접 고치지 말 것)
 * 원본: golftop_smartview/smartview_content.js  →  생성: tools/make_smartview_embed.js
 */
(async function __t82SmartViewEmbedded() {
    if (window.__t82SmartViewEmbeddedLoaded) return;
    window.__t82SmartViewEmbeddedLoaded = true;

    // 1) 오토매티 설정 확인 - 기본 켜짐. 사용자가 오토매티에서 직접 끈 경우(false 로 저장)만 동작 안 함
    let __opt = {};
    try { __opt = await new Promise(r => chrome.storage.local.get(['v2_smartviewEnabled', 't82_smartview_plan_block'], r)); } catch (e) {}
    // 베이직 요금제(t82_smartview_plan_block)도 꺼진 것과 같이 처리
    if (__opt && (__opt.v2_smartviewEnabled === false || __opt.t82_smartview_plan_block === true)) {
        // 꺼져 있으면 다음에 열 때 화면을 미리 가리지 않게 기억을 지우고, 지금 가려 둔 것도 바로 걷음
        try { localStorage.removeItem('t82_sv_cloak'); const c = document.getElementById('t82_sv_cloak'); if (c) c.remove(); } catch (e) {}
        // 꺼진 상태로 열려 있던 골프탑 탭: 오토매티에서 스마트뷰를 켜면 이 탭을 자동 새로고침해서 바로 적용
        //   (맨 위 화면만, 골프탑 자동등록이 이 탭에서 돌고 있으면 끝날 때까지 기다렸다가 새로고침)
        if (window.top === window) {
            try {
                chrome.storage.onChanged.addListener((ch, area) => {
                    if (area !== 'local' || !(ch.v2_smartviewEnabled || ch.t82_smartview_plan_block)) return;
                    if (ch.v2_smartviewEnabled && ch.v2_smartviewEnabled.newValue === false) return;
                    if (ch.t82_smartview_plan_block && ch.t82_smartview_plan_block.newValue === true) return;
                    const reloadWhenIdle = () => {
                        if (document.documentElement.getAttribute('data-tee82-active') === 'true') { setTimeout(reloadWhenIdle, 2000); return; }
                        location.reload();
                    };
                    reloadWhenIdle();
                });
            } catch (e) {}
        }
        return;
    }

    // 2) 단독 스마트뷰 확장과 중복 실행 방지 (먼저 자리를 잡은 쪽만 동작)
    const __root = document.documentElement;
    if (__root.dataset.gtpSmartviewOwner && __root.dataset.gtpSmartviewOwner !== 'automatee') return;
    __root.dataset.gtpSmartviewOwner = 'automatee';
    // 오른쪽 아래 켜기/끄기 카드는 쓰지 않음: 만들어지는 순간부터 안 보이게 미리 숨김 (페이지 열 때 잠깐 보였다 사라지는 것 방지)
    //   카드 안의 로고 그림은 '가까운 구장' 카드가 빌려 쓰므로 카드 자체는 만들어 두고 화면에서만 감춤
    try {
        const __hideSt = document.createElement('style');
        __hideSt.id = 'gtp_sv_float_hide';
        __hideSt.textContent = '#gtp_smartview_float_wrap{visibility:hidden!important;opacity:0!important;pointer-events:none!important;}';
        (document.head || document.documentElement).appendChild(__hideSt);
    } catch (e) {}
    // ⚡ 예전엔 0.4초 기다렸음 → 0.05초 (단독 스마트뷰 확장이 먼저 화면을 만들었는지만 확인, 2026-12-18)
    await new Promise(r => setTimeout(r, 50));
    if (document.getElementById('gtp_smartview_float_wrap')) { try { const c = document.getElementById('t82_sv_cloak'); if (c) c.remove(); } catch (e) {} return; } // 예전 단독 스마트뷰가 이미 화면을 만든 경우

    // ===================== 원본 스마트뷰 시작 =====================
    /**
     * 골프탑 스마트뷰 (Golftop SmartView) - 독립형 확장프로그램 콘텐츠 스크립트
     * Ver 1.1
     */

    if (typeof sleep === 'undefined') {
        window.sleep = (ms) => new Promise(r => setTimeout(r, ms));
    }

    async function humanClick(el) {
        if (!el) return;
        try {
            el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
        } catch (e) {}
        const rect = el.getBoundingClientRect();
        const x = (rect.width > 0 && rect.left >= 0) ? (rect.left + rect.width / 2) : 100;
        const y = (rect.height > 0 && rect.top >= 0) ? (rect.top + rect.height / 2) : 100;

        ['pointerover', 'mouseover', 'pointerdown', 'mousedown'].forEach(t => {
            el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y }));
        });
        await sleep(20);
        ['pointerup', 'mouseup'].forEach(t => {
            el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y }));
        });
        try { el.click(); } catch (e) {}
    }

    chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
        if (!msg || !msg.action) return false;
        if (msg.action === 'SET_GOLFTOP_SMART_LAYOUT') {
            if (msg.onlyMain !== undefined) {
                try { localStorage.setItem(GTP_ONLY_MAIN_STORAGE_KEY, String(msg.onlyMain)); } catch(e) {}
            }
            if (!isTargetGolftopAllowedPage()) {
                applyGolftopSmartLayout(false);
                sendResponse({ success: true, notTargetPage: true });
                return true;
            }
            const enabled = !!msg.enabled;
            setGolftopSmartLayoutEnabled(enabled);
            applyGolftopSmartLayout(enabled);
            sendResponse({ success: true, enabled: enabled });
            return true;
        } else if (msg.action === 'GET_GOLFTOP_SMART_LAYOUT_STATUS') {
            const isTarget = isTargetGolftopAllowedPage();
            const isEnabled = isTarget && document.body.classList.contains('gtp-smart-layout-active');
            sendResponse({ success: true, enabled: isEnabled, isTargetPage: isTarget });
            return true;
        } else if (msg.action === 'RESET_GOLFTOP_SMART_ZOOM') {
            if (!isTargetGolftopAllowedPage()) {
                sendResponse({ success: false, notTargetPage: true });
                return true;
            }
            try {
                localStorage.removeItem('gtp_smart_custom_zoom');
            } catch (e) {}
            if (typeof applyGolftopResponsiveScale === 'function') {
                applyGolftopResponsiveScale(false);
            }
            sendResponse({ success: true });
            return true;
        }
        return false;
    });

    // =========================================================================================
    // ⛳ GolftopSmartLayoutManager: 골프탑 모바일/분할화면 스마트 레이아웃 최적화 (골프락 스타일)
    // - [할인 그린피 / 골프장 특이사항] 단일 탭(Tab) 컨테이너로 통합 (독립 열 제거로 가로 250px 확보)
    // - [골프장 선택 버튼] 말줄임표(...) 강제 제거 및 2줄 줄바꿈 보장 (구장명 100% 식별)
    // - 원클릭 실시간 ON / OFF 플로팅 스위치 및 상태 자동 영구 저장
    // =========================================================================================

    const GTP_LAYOUT_STORAGE_KEY = 'gtp_smart_layout_enabled';
    const GTP_CUSTOM_ZOOM_STORAGE_KEY = 'gtp_smart_custom_zoom_ratio';
    const GTP_LAYOUT_STYLE_ID = 'gtp_smart_layout_injected_style';

    function getStoredGolftopZoomRatio() {
        try {
            const val = localStorage.getItem(GTP_CUSTOM_ZOOM_STORAGE_KEY);
            if (val) {
                const num = parseFloat(val);
                if (!isNaN(num) && num >= 0.5 && num <= 3.0) return num;
            }
        } catch (e) {}
        return 1.0;
    }

    function setStoredGolftopZoomRatio(ratio) {
        try {
            localStorage.setItem(GTP_CUSTOM_ZOOM_STORAGE_KEY, String(ratio));
        } catch (e) {}
    }
    let __gtp_smart_layout_observer = null;
    let __gtp_is_layout_updating = false;
    let __gtp_layout_debounce_timer = null;

    const GTP_ONLY_MAIN_STORAGE_KEY = 'gtp_smart_only_main_pc1';

    function isOnlyMainPc1ModeEnabled() {
        try {
            const localVal = localStorage.getItem(GTP_ONLY_MAIN_STORAGE_KEY);
            if (localVal !== null) return localVal === 'true';
        } catch (e) {}
        return true; // 기본값: 체크됨 (Manage/Main?pc=1 전용)
    }

    function isGolftopLoginPage() {
        try {
            if (/\/(login|signin|join|register)\b/i.test(window.location.pathname || '')) return true;
            if (document.body && document.body.classList.contains('login-page')) return true;
        } catch (e) {}
        return false;
    }

    // 모바일 기기에서 지금 화면이 골프탑 PC 화면인지 (한 번 확인되면 그 페이지에선 계속 PC 화면으로 봄)
    let __gtp_mobile_pc_layout_seen = false;
    function gtpPageShowsPcLayout() {
        if (__gtp_mobile_pc_layout_seen) return true;
        try {
            if (!document.body) return false;
            if (document.body.classList.contains('gtp-smart-layout-active')) { __gtp_mobile_pc_layout_seen = true; return true; }
            const cols = findGolftopColumns();
            if (!cols || !cols.colDate || !cols.colCourse) return false;
            const a = cols.colDate.getBoundingClientRect();
            const b = cols.colCourse.getBoundingClientRect();
            if (a.width > 0 && b.width > 0 && b.left >= a.right - 8 && Math.abs(a.top - b.top) < 80) {
                __gtp_mobile_pc_layout_seen = true;
                return true;
            }
        } catch (e) {}
        return false;
    }

    function isTargetGolftopAllowedPage() {
        // 로그인(가입) 화면은 스마트뷰 화면 맞춤에서 제외 (원래 화면 그대로)
        if (isGolftopLoginPage()) return false;
        const onlyMain = isOnlyMainPc1ModeEnabled();
        if (!onlyMain) {
            // 체크 해제 시: 골프탑 전체 도메인 허용
            return true;
        }
        // 체크 시: 예약/대기/홍보 신청 화면(/Manage/Main) 전용
        //   - ?pc=1 이 붙은 주소(모바일에서 PC 화면 보기)는 항상 적용
        //   - 주소에 pc 가 없는 경우(PC 에서 메뉴로 들어가면 /Manage/Main 만 붙음)는 PC(모바일 기기가 아님)일 때 적용
        //     (예전에는 ?pc=1 일 때만 적용해서, 메뉴로 들어간 PC 사용자는 스마트뷰가 안 떴음)
        try {
            const pathname = window.location.pathname || '';
            const search = window.location.search || '';
            if (!pathname.toLowerCase().includes('/manage/main')) return false;
            const params = new URLSearchParams(search);
            const pc = params.get('pc');
            if (pc === '1') return true;
            if (pc === null || pc === '') {
                if (!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) return true;
                // 모바일 기기라도 골프탑이 ?pc=1 없이 PC 화면(날짜·골프장 선택이 옆으로 나란히)을 보여주면 적용
                return gtpPageShowsPcLayout();
            }
            return false;
        } catch (e) {
            return false;
        }
    }

    function isGolftopSmartLayoutEnabled() {
        if (!isTargetGolftopAllowedPage()) {
            return Promise.resolve(false);
        }
        return new Promise(resolve => {
            try {
                chrome.storage.local.get([GTP_LAYOUT_STORAGE_KEY, GTP_ONLY_MAIN_STORAGE_KEY], (res) => {
                    if (res && res[GTP_ONLY_MAIN_STORAGE_KEY] !== undefined) {
                        try { localStorage.setItem(GTP_ONLY_MAIN_STORAGE_KEY, String(res[GTP_ONLY_MAIN_STORAGE_KEY])); } catch(e) {}
                    }
                    if (!isTargetGolftopAllowedPage()) {
                        resolve(false);
                        return;
                    }
                    if (chrome.runtime.lastError || res[GTP_LAYOUT_STORAGE_KEY] === undefined) {
                        const localVal = localStorage.getItem(GTP_LAYOUT_STORAGE_KEY);
                        resolve(localVal === null ? true : localVal === 'true'); // 기본값: 켜짐(true)
                    } else {
                        resolve(!!res[GTP_LAYOUT_STORAGE_KEY]);
                    }
                });
            } catch (e) {
                const localVal = localStorage.getItem(GTP_LAYOUT_STORAGE_KEY);
                resolve(localVal === null ? true : localVal === 'true');
            }
        });
    }

    function setGolftopSmartLayoutEnabled(enabled) {
        try {
            chrome.storage.local.set({ [GTP_LAYOUT_STORAGE_KEY]: enabled });
        } catch (e) {}
        try {
            localStorage.setItem(GTP_LAYOUT_STORAGE_KEY, String(enabled));
        } catch (e) {}
    }

    function injectGolftopSmartLayoutStyles() {
        let style = document.getElementById(GTP_LAYOUT_STYLE_ID);
        if (!style) {
            style = document.createElement('style');
            style.id = GTP_LAYOUT_STYLE_ID;
            document.head.appendChild(style);
        }
        style.textContent = `
            /* ===== 골프탑 골프락 완벽 일치 스마트 레이아웃 CSS ===== */
            html:has(body.gtp-smart-layout-active),
            html.gtp-smart-html-active,
            body.gtp-smart-layout-active {
                height: auto !important;
                min-height: 100% !important;
                max-height: none !important;
                overflow-y: auto !important;
                overflow-x: auto !important;
                -webkit-overflow-scrolling: touch !important;
                touch-action: pan-x pan-y pinch-zoom !important;
                -webkit-text-size-adjust: none !important;
                padding-bottom: 70px !important;
            }

            body.gtp-smart-layout-active form,
            body.gtp-smart-layout-active #form1,
            body.gtp-smart-layout-active .main_content,
            body.gtp-smart-layout-active .content-wrapper,
            body.gtp-smart-layout-active div[class*="content"] {
                height: auto !important;
                min-height: 100% !important;
                max-height: none !important;
                overflow: visible !important;
            }

            /* 전체 창 세로 스크롤바 명확하게 표시 */
            html::-webkit-scrollbar,
            body.gtp-smart-layout-active::-webkit-scrollbar {
                width: 10px !important;
                height: 10px !important;
                display: block !important;
            }
            html::-webkit-scrollbar-track,
            body.gtp-smart-layout-active::-webkit-scrollbar-track {
                background: #f1f5f9 !important;
            }
            html::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active::-webkit-scrollbar-thumb {
                background: #64748b !important;
                border-radius: 5px !important;
                border: 2px solid #f1f5f9 !important;
            }
            html::-webkit-scrollbar-thumb:hover,
            body.gtp-smart-layout-active::-webkit-scrollbar-thumb:hover {
                background: #475569 !important;
            }

            /* 0. 테이블 및 tbody display block 변환 (flex 자식의 멀티라인 줄바꿈 높이 붕괴 원천 방지) */
            body.gtp-smart-layout-active table:has(.gtp-smart-top-row),
            body.gtp-smart-layout-active tbody:has(.gtp-smart-top-row) {
                display: block !important;
                width: 100% !important;
                height: auto !important;
                min-height: 0px !important;
                max-height: none !important;
                overflow: visible !important;
                margin-top: 0px !important;
                margin-bottom: 2px !important;
                padding-top: 0px !important;
                padding-bottom: 0px !important;
            }
            body.gtp-smart-layout-active div:has(> table .gtp-smart-top-row),
            body.gtp-smart-layout-active div:has(> .gtp-smart-top-row) {
                height: auto !important;
                min-height: 0px !important;
                max-height: none !important;
                overflow: visible !important;
                margin-top: 0px !important;
                margin-bottom: 2px !important;
                padding-top: 0px !important;
                padding-bottom: 0px !important;
            }

            /* 1. 상단 행: 달력(좌) + 필터(중) + 특이사항/할인그린피(우) 3카드 나란히 배치 */
            body.gtp-smart-layout-active .gtp-smart-top-row,
            body.gtp-smart-layout-active tr.gtp-smart-top-row {
                display: flex !important;
                flex-wrap: nowrap !important;
                width: 100% !important;
                box-sizing: border-box !important;
                align-items: flex-start !important;
                gap: 6px !important;
                height: 235px !important;
                min-height: 235px !important;
                max-height: 235px !important;
                overflow: visible !important;
                margin-top: 0px !important;
                margin-bottom: 2px !important;
            }

            /* [상단 좌측 전체 컨테이너]: 달력 및 잔여타임 필터 래퍼 (Column 1) */
            body.gtp-smart-layout-active .gtp-smart-col-date,
            body.gtp-smart-layout-active tr.gtp-smart-top-row > td.gtp-smart-col-date {
                order: 1 !important;
                display: flex !important;
                flex-direction: row !important;
                gap: 6px !important;
                flex: 0 0 auto !important;
                width: auto !important;
                max-width: none !important;
                height: 235px !important;
                min-height: 235px !important;
                max-height: 235px !important;
                background: transparent !important;
                border: none !important;
                padding: 0 !important;
                box-shadow: none !important;
                overflow: visible !important;
                box-sizing: border-box !important;
            }

            /* [상단 1A]: 📅 달력 카드 (맨 위 좌측) */
            body.gtp-smart-layout-active #gtp_smart_cal_box,
            body.gtp-smart-layout-active .gtp-smart-cal-card {
                flex: 0 0 220px !important;
                width: 220px !important;
                max-width: 220px !important;
                min-width: 220px !important;
                height: 235px !important;
                max-height: 235px !important;
                background: #ffffff !important;
                border: 1px solid #cbd5e1 !important;
                border-radius: 8px !important;
                padding: 4px 6px !important;
                box-sizing: border-box !important;
                overflow-y: auto !important;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
            }

            /* [상단 1B]: 🔍 필터선택 카드 (달력 우측 - '잔여타임 필터 중복 허용 초기화' 1줄 표시를 위해 268px로 확장) */
            body.gtp-smart-layout-active #gtp_smart_filter_box,
            body.gtp-smart-layout-active .gtp-smart-filter-card {
                flex: 0 0 170px !important;
                width: 170px !important;
                max-width: 170px !important;
                min-width: 170px !important;
                height: 235px !important;
                max-height: 235px !important;
                background: #ffffff !important;
                border: 1px solid #cbd5e1 !important;
                border-radius: 8px !important;
                padding: 4px 6px !important;
                box-sizing: border-box !important;
                overflow-y: auto !important;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
            }

            /* 필터 카드 내부 텍스트/헤더 줄바꿈 방지 (잔여타임 필터 / 중복 허용 / 초기화 한 줄 고정) */
            body.gtp-smart-layout-active #gtp_smart_filter_box span,
            body.gtp-smart-layout-active #gtp_smart_filter_box b,
            body.gtp-smart-layout-active #gtp_smart_filter_box strong,
            body.gtp-smart-layout-active #gtp_smart_filter_box label,
            body.gtp-smart-layout-active #gtp_smart_filter_box button,
            body.gtp-smart-layout-active #gtp_smart_filter_box a,
            body.gtp-smart-layout-active #gtp_smart_filter_box h1,
            body.gtp-smart-layout-active #gtp_smart_filter_box h2,
            body.gtp-smart-layout-active #gtp_smart_filter_box h3,
            body.gtp-smart-layout-active #gtp_smart_filter_box h4,
            body.gtp-smart-layout-active #gtp_smart_filter_box h5,
            body.gtp-smart-layout-active #gtp_smart_filter_box h6 {
                white-space: nowrap !important;
                word-break: keep-all !important;
            }

            /* [상단 우측 2]: 📝 할인그린피 / 골프장특이사항 카드 (필터 우측) */
            body.gtp-smart-layout-active .gtp-smart-col-detail,
            body.gtp-smart-layout-active tr.gtp-smart-top-row > td.gtp-smart-col-detail {
                order: 2 !important;
                flex: 1 1 0 !important;
                min-width: 150px !important;
                width: auto !important;
                max-width: none !important;
                height: 235px !important;
                min-height: 235px !important;
                max-height: 235px !important;
                box-sizing: border-box !important;
                margin-left: 0 !important;
                padding: 4px 6px !important;
                background: #ffffff !important;
                border-radius: 8px !important;
                border: 1px solid #cbd5e1 !important;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
                display: flex !important;
                flex-direction: column !important;
                visibility: visible !important;
                overflow-y: auto !important;
            }

            body.gtp-smart-layout-active .gtp-smart-col-detail > * {
                max-width: 100% !important;
                width: 100% !important;
                visibility: visible !important;
            }

            /* 특이사항 헤더 뱃지 숨김 (사용자 요청: 제목 안넣어도 됨) */
            body.gtp-smart-layout-active #gtp_smart_detail_header,
            body.gtp-smart-layout-active .gtp-detail-header-styled {
                display: none !important;
            }

            /* [중단/하단 전체폭]: ⛳ 골프장 선택 목록 (상단 행과 하단 예약 폼 사이에 독립 블록으로 물리적 배치) */
            body.gtp-smart-layout-active #gtp_smart_course_wrapper,
            body.gtp-smart-layout-active #gtp_smart_course_tr,
            body.gtp-smart-layout-active .gtp-smart-col-course,
            body.gtp-smart-layout-active td.gtp-smart-col-course,
            body.gtp-smart-layout-active tr.gtp-smart-top-row > td.gtp-smart-col-course {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
                min-width: 100% !important;
                box-sizing: border-box !important;
                margin-top: 2px !important;
                margin-bottom: 2px !important;
                padding: 4px 6px !important;
                background: #ffffff !important;
                border-radius: 8px !important;
                border: 1px solid #cbd5e1 !important;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04) !important;
                height: auto !important;
                max-height: none !important;
                overflow: visible !important;
                clear: both !important;
                position: relative !important;
                z-index: 10 !important;
                visibility: visible !important;
            }

            body.gtp-smart-layout-active #gtp_smart_course_wrapper {
                padding: 0 !important;
                border: none !important;
                background: transparent !important;
                box-shadow: none !important;
            }

            body.gtp-smart-layout-active #gtp_smart_course_tr {
                display: table-row !important;
                height: auto !important;
                max-height: none !important;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                padding: 0 !important;
            }

            body.gtp-smart-layout-active #gtp_smart_course_tr > td {
                display: table-cell !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
                height: auto !important;
                background: transparent !important;
            }

            /* 중단/하단 예약/대기/홍보 신청 폼 컴팩트 여백 보장 */
            body.gtp-smart-layout-active .gtp-smart-resv-container,
            body.gtp-smart-layout-active table:has(.gtp-smart-top-row) + *,
            body.gtp-smart-layout-active .gtp-smart-top-row + * {
                clear: both !important;
                position: relative !important;
                margin-top: 2px !important;
                margin-bottom: 2px !important;
                padding-top: 0px !important;
                padding-bottom: 0px !important;
                z-index: 1 !important;
            }

            /* 골프장 선택 내부 모든 래퍼 100% 가로폭 강제 (250px 좁힘 차단) */
            body.gtp-smart-layout-active .gtp-smart-col-course > div,
            body.gtp-smart-layout-active .gtp-smart-col-course form,
            body.gtp-smart-layout-active .gtp-smart-col-course section,
            body.gtp-smart-layout-active .gtp-smart-col-course div[class*="body"],
            body.gtp-smart-layout-active .gtp-smart-col-course div[id*="scroll"],
            body.gtp-smart-layout-active #gtp_smart_regions_grid {
                width: 100% !important;
                max-width: 100% !important;
                min-width: 100% !important;
                box-sizing: border-box !important;
            }

            /* 2. 골프장 선택 목록: 골프락처럼 3개 열로 나란히 배치:
               [열1]: [경기북부] -> [강원도] -> [제주도]
               [열2]: [경기남부] (하단 확장) -> [경상도]
               [열3]: [충청도]   (하단 확장) -> [전라도]
               - 각 지역 카드는 구장 수에 따라 하단으로 자연스럽게 늘어나며 내부 스크롤이 없음!
               - 전체 그리드 우측에만 단일 스크롤바가 매끄럽게 동작!
            */
            body.gtp-smart-layout-active #gtp_smart_regions_grid,
            body.gtp-smart-layout-active .gtp-regions-grid {
                display: grid !important;
                grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                gap: 6px !important;
                width: 100% !important;
                max-width: 100% !important;
                min-width: 100% !important;
                box-sizing: border-box !important;
                align-items: start !important;
                max-height: 340px !important;
                overflow-y: auto !important;
                -webkit-overflow-scrolling: touch !important;
                overscroll-behavior-y: contain !important;
                touch-action: pan-x pan-y pinch-zoom !important;
                padding: 2px 2px 16px 2px !important;
            }

            /* 3개 독립 세로 열 컨테이너 (각 열별로 카드가 위에서 아래로 물 흐르듯 자연스럽게 배치) */
            body.gtp-smart-layout-active .gtp-region-col {
                display: flex !important;
                flex-direction: column !important;
                gap: 6px !important;
                width: 100% !important;
                min-width: 0 !important;
                box-sizing: border-box !important;
                padding-bottom: 24px !important;
            }

            /* 권역별 카드 스타일 (골프락 스타일 - 구장 수에 맞춰 하단으로 자연스럽게 늘어남, 내부 스크롤 없음) */
            body.gtp-smart-layout-active .gtp-region-card {
                background: #f8fafc !important;
                border: 1px solid #cbd5e1 !important;
                border-radius: 6px !important;
                padding: 4px 6px !important;
                box-sizing: border-box !important;
                display: flex !important;
                flex-direction: column !important;
                min-width: 0 !important;
                width: 100% !important;
                height: auto !important;
                max-height: none !important;
                overflow: visible !important;
                box-shadow: 0 1px 2px rgba(0,0,0,0.03) !important;
            }

            /* 권역 제목 스타일 (녹색 뱃지 헤더) */
            body.gtp-smart-layout-active .gtp-region-header-styled {
                font-size: 14.5px !important;
                font-weight: 800 !important;
                color: #064e3b !important;
                background: #d1fae5 !important;
                padding: 3px 6px !important;
                border-radius: 4px !important;
                margin-bottom: 3px !important;
                text-align: center !important;
                border: 1px solid #6ee7b7 !important;
                display: block !important;
                visibility: visible !important;
                box-shadow: 0 1px 2px rgba(0,0,0,0.04) !important;
                user-select: none !important;
                flex-shrink: 0 !important;
            }

            /* 권역 내부의 버튼 그리드 (3개씩 배치, 내부 스크롤 없이 하단으로 100% 펼쳐짐) */
            body.gtp-smart-layout-active .gtp-region-buttons-wrap {
                display: grid !important;
                grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                gap: 3px !important;
                width: 100% !important;
                min-width: 100% !important;
                box-sizing: border-box !important;
                height: auto !important;
                max-height: none !important;
                overflow: visible !important;
                padding-right: 0px !important;
                align-content: start !important;
            }

            /* 골프장 선택 버튼 2줄 줄바꿈 및 가독성 대폭 강화 (폴드/모바일 선명도 향상) */
            body.gtp-smart-layout-active .gtp-smart-course-btn {
                white-space: pre-line !important;
                word-break: keep-all !important;
                text-overflow: clip !important;
                line-height: 1.15 !important;
                font-size: 14.5px !important;
                font-weight: 700 !important;
                letter-spacing: -0.3px !important;
                min-height: 36px !important;
                height: auto !important;
                padding: 2px 2px !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                text-align: center !important;
                box-sizing: border-box !important;
                border-radius: 4px !important;
                background: #ffffff !important;
                border: 1px solid #94a3b8 !important;
                color: #0f172a !important;
                cursor: pointer !important;
                transition: all 0.1s ease !important;
                width: 100% !important;
                min-width: 0 !important;
            }
            body.gtp-smart-layout-active .gtp-smart-course-btn:hover {
                background: #f1f5f9 !important;
                border-color: #64748b !important;
            }

            /* 잔여타임 필터 조건 매칭으로 불이 들어온 구장 상태 (스마트뷰 OFF의 노란색 하이라이트 100% 재현) */
            body.gtp-smart-layout-active .gtp-smart-course-btn.gtp-filter-lit {
                background: #fde68a !important;
                border: 1.5px solid #d97706 !important;
                color: #0f172a !important;
                font-weight: 800 !important;
                box-shadow: 0 1px 3px rgba(217, 119, 6, 0.28) !important;
            }

            /* 구장 선택 활성화(active/selected) 상태 */
            body.gtp-smart-layout-active .gtp-smart-course-btn.active,
            body.gtp-smart-layout-active .gtp-smart-course-btn.selected {
                background: #2563eb !important;
                border-color: #1d4ed8 !important;
                color: #ffffff !important;
                font-weight: 800 !important;
            }
            body.gtp-smart-layout-active .gtp-smart-course-btn.gtp-filter-lit.active,
            body.gtp-smart-layout-active .gtp-smart-course-btn.gtp-filter-lit.selected {
                background: #fde68a !important;
                border: 2px solid #2563eb !important;
                color: #0f172a !important;
                font-weight: 800 !important;
                box-shadow: 0 0 0 1.5px rgba(37, 99, 235, 0.35) !important;
            }

            /* ===== 폴드/모바일 및 전체 화면 글자 가독성(선명도/크기/굵기/명암비) 대폭 강화 ===== */
            body.gtp-smart-layout-active {
                -webkit-font-smoothing: antialiased !important;
                text-rendering: optimizeLegibility !important;
            }

            /* 1) 상단 좌측 달력 및 필터 카드 가독성 강화 */
            body.gtp-smart-layout-active #gtp_smart_cal_box td,
            body.gtp-smart-layout-active #gtp_smart_cal_box th,
            body.gtp-smart-layout-active #gtp_smart_cal_box span,
            body.gtp-smart-layout-active #gtp_smart_cal_box b,
            body.gtp-smart-layout-active #gtp_smart_cal_box strong {
                font-weight: 700 !important;
            }
            body.gtp-smart-layout-active #gtp_smart_filter_box label,
            body.gtp-smart-layout-active #gtp_smart_filter_box label span {
                font-size: 14.5px !important;
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            /* 2) 상단 우측 할인그린피 / 골프장특이사항 가독성 강화 */
            body.gtp-smart-layout-active .gtp-smart-col-detail th {
                font-size: 14px !important;
                font-weight: 800 !important;
                color: #0f172a !important;
                background: #f1f5f9 !important;
            }
            body.gtp-smart-layout-active .gtp-smart-col-detail td,
            body.gtp-smart-layout-active .gtp-smart-col-detail p,
            body.gtp-smart-layout-active .gtp-smart-col-detail div {
                font-size: 14px !important;
                font-weight: 700 !important;
                color: #0f172a !important;
                line-height: 1.35 !important;
            }

            /* 3) 중단 예약/대기/홍보 신청 폼 가독성 강화 및 좌측 입력칸 확장·상하 초슬림 압축 */
            body.gtp-smart-layout-active .gtp-smart-resv-container table {
                width: 100% !important;
                table-layout: auto !important;
                border-collapse: collapse !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container tr {
                height: auto !important;
                min-height: 0px !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container th,
            body.gtp-smart-layout-active .gtp-smart-resv-container td:first-child,
            body.gtp-smart-layout-active .gtp-smart-resv-container dt {
                font-size: 14px !important;
                font-weight: 800 !important;
                color: #0f172a !important;
                width: 74px !important;
                min-width: 70px !important;
                max-width: 80px !important;
                padding: 2px 5px !important;
                line-height: 1.15 !important;
                white-space: nowrap !important;
                vertical-align: middle !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container td {
                font-size: 14px !important;
                font-weight: 700 !important;
                padding: 2px 6px !important;
                line-height: 1.15 !important;
                vertical-align: middle !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container td:nth-child(2) {
                width: auto !important;
                min-width: 470px !important;
                max-width: none !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container td:nth-child(3) {
                width: auto !important;
                min-width: 70px !important;
                max-width: none !important;
                white-space: normal !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container label,
            body.gtp-smart-layout-active .gtp-smart-resv-container span {
                font-size: 14.5px !important;
                font-weight: 700 !important;
                line-height: 1.15 !important;
                white-space: nowrap !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container label {
                margin-right: 3px !important;
                margin-left: 0px !important;
                margin-top: 0px !important;
                margin-bottom: 0px !important;
                padding-right: 0px !important;
                display: inline-flex !important;
                align-items: center !important;
                gap: 2px !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container input[type="radio"],
            body.gtp-smart-layout-active .gtp-smart-resv-container input[type="checkbox"] {
                margin: 0px 1.5px 0px 0px !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container input[type="text"],
            body.gtp-smart-layout-active .gtp-smart-resv-container input[type="number"],
            body.gtp-smart-layout-active .gtp-smart-resv-container input[type="tel"],
            body.gtp-smart-layout-active .gtp-smart-resv-container select {
                font-size: 14px !important;
                font-weight: 700 !important;
                color: #0f172a !important;
                height: 22px !important;
                min-height: 22px !important;
                padding: 1px 5px !important;
                margin-top: 0px !important;
                margin-bottom: 0px !important;
                box-sizing: border-box !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container textarea {
                font-size: 14px !important;
                font-weight: 700 !important;
                color: #0f172a !important;
                height: 24px !important;
                min-height: 24px !important;
                max-height: 30px !important;
                padding: 2px 6px !important;
                margin-top: 0px !important;
                margin-bottom: 0px !important;
                box-sizing: border-box !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container button,
            body.gtp-smart-layout-active .gtp-smart-resv-container .btn {
                font-weight: 800 !important;
            }
            body.gtp-smart-layout-active .gtp-smart-resv-container td button,
            body.gtp-smart-layout-active .gtp-smart-resv-container td .btn,
            body.gtp-smart-layout-active .gtp-smart-resv-container td a {
                font-size: 11.5px !important;
                font-weight: 800 !important;
                height: 20px !important;
                min-height: 20px !important;
                padding: 1px 6px !important;
                line-height: 1 !important;
                margin-top: 0px !important;
                margin-bottom: 0px !important;
                white-space: nowrap !important;
                flex-shrink: 0 !important;
            }

            /* 4) 우측 잔여타임 및 외 잔여타임 테이블 가독성 대폭 강화 */
            body.gtp-smart-layout-active [data-gtp-right-stretched="true"] th {
                font-size: 14.5px !important;
                font-weight: 800 !important;
                color: #0f172a !important;
                background: #f1f5f9 !important;
            }
            body.gtp-smart-layout-active [data-gtp-right-stretched="true"] td {
                font-size: 14.5px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                letter-spacing: -0.2px !important;
            }
            body.gtp-smart-layout-active [data-gtp-right-stretched="true"] td button,
            body.gtp-smart-layout-active [data-gtp-right-stretched="true"] td a,
            body.gtp-smart-layout-active [data-gtp-right-stretched="true"] td .btn {
                font-size: 14px !important;
                font-weight: 800 !important;
            }

            /* 세로 스크롤바 커스텀 스타일 (더 뚜렷하고 매끄럽게) */
            body.gtp-smart-layout-active .gtp-regions-grid::-webkit-scrollbar,
            body.gtp-smart-layout-active .gtp-region-buttons-wrap::-webkit-scrollbar,
            body.gtp-smart-layout-active .gtp-smart-col-detail::-webkit-scrollbar,
            body.gtp-smart-layout-active #gtp_smart_cal_box::-webkit-scrollbar,
            body.gtp-smart-layout-active #gtp_smart_filter_box::-webkit-scrollbar,
            body.gtp-smart-layout-active .gtp-smart-col-date::-webkit-scrollbar {
                width: 5px !important;
            }
            body.gtp-smart-layout-active .gtp-regions-grid::-webkit-scrollbar-track,
            body.gtp-smart-layout-active .gtp-region-buttons-wrap::-webkit-scrollbar-track,
            body.gtp-smart-layout-active .gtp-smart-col-detail::-webkit-scrollbar-track,
            body.gtp-smart-layout-active #gtp_smart_cal_box::-webkit-scrollbar-track,
            body.gtp-smart-layout-active #gtp_smart_filter_box::-webkit-scrollbar-track,
            body.gtp-smart-layout-active .gtp-smart-col-date::-webkit-scrollbar-track {
                background: #f1f5f9 !important;
                border-radius: 4px !important;
            }
            body.gtp-smart-layout-active .gtp-regions-grid::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active .gtp-region-buttons-wrap::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active .gtp-smart-col-detail::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active #gtp_smart_cal_box::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active #gtp_smart_filter_box::-webkit-scrollbar-thumb,
            body.gtp-smart-layout-active .gtp-smart-col-date::-webkit-scrollbar-thumb {
                background: #94a3b8 !important;
                border-radius: 4px !important;
            }
        `;
    }

    // ⛳ 골프탑 컬럼 및 버튼 정밀 탐색 & 제어 캐시
    let __gtp_cached_row = null;
    let __gtp_cached_date_col = null;
    let __gtp_cached_course_col = null;
    let __gtp_cached_detail_col = null;
    let __gtp_cached_common_parent = null;
    let __gtp_cached_form_container = null;
    let __gtp_cached_resv_blocks = [];
    let __gtp_cached_detected_regions = [];
    let __gtp_cached_optimized_btns = [];
    let __gtp_cached_orig_scroll_el = null;

    // 구장명 2줄 줄바꿈 및 말줄임표 풀네임 변환 함수 (줄바꿈 \n 활용)
    function formatCourseButtonText(rawTxt, titleVal) {
        let text = rawTxt;
        if (titleVal && titleVal.length > rawTxt.length && !titleVal.includes('클릭')) {
            text = titleVal;
        }
        const clean = text.replace(/\s+/g, ' ').trim();

        if (clean.includes('남양주')) {
            return '남양주cc\n(9홀)';
        }
        if (clean.includes('골프존') && clean.includes('천안')) {
            return '골프존\n천안';
        }
        if (clean.includes('골프존') && clean.includes('진천')) {
            return '골프존\n진천';
        }
        if (clean.includes('골프존') && clean.includes('화랑')) {
            return '골프존\n화랑';
        }
        if (clean.includes('골프존') && clean.includes('안성H')) {
            return '골프존\n안성H';
        }
        if (clean.includes('골프존') && (clean.includes('안성W') || clean.includes('안성w') || clean.includes('안성'))) {
            return '골프존\n안성W';
        }
        if (clean.includes('골프존') && clean.includes('이')) {
            return '골프존\n이천';
        }
        if (clean.includes('골프존') && clean.includes('송도')) {
            return '골프존\n송도';
        }
        if (clean.includes('베어즈')) {
            return '베어즈\n베스트';
        }
        if (clean.includes('비에이비스') && (clean.includes('...') || clean.includes('…') || clean.includes('P') || clean.includes('p') || clean.includes('퍼블릭'))) {
            return '비에이비스타\n(P)';
        }
        if (clean === '비에이비스타' || clean.startsWith('비에이비스타')) {
            return '비에이\n비스타';
        }
        if (clean.includes('캐슬렉스')) {
            return '캐슬렉스\n하남';
        }
        if (clean.includes('클럽72') && clean.includes('오션')) {
            return '클럽72\n(오션)';
        }
        if (clean.includes('클럽72') && clean.includes('하늘')) {
            return '클럽72\n(하늘)';
        }
        if (clean.includes('썬밸리') && (clean.includes('여주') || clean.includes('경기'))) {
            return '썬밸리\n여주';
        }
        if (clean.includes('썬밸리') && (clean.includes('음성') || clean.includes('충청'))) {
            return '썬밸리\n음성';
        }
        if (clean.includes('레인보우')) {
            return '레인보우\n힐스';
        }
        if (clean.includes('보령')) {
            return '보령\n베이스';
        }
        if (clean.includes('모카')) {
            return '모카\n(구:떼제베)';
        }
        if (clean.includes('임페리얼')) {
            return '임페리얼\n레이크';
        }
        if (clean.includes('대영베이스')) {
            return '대영\n베이스cc';
        }
        if (clean.includes('대영힐스')) {
            return '대영\n힐스cc';
        }
        if (clean.includes('로얄포레')) {
            return '로얄\n포레cc';
        }
        if (clean.includes('속리산')) {
            return '속리산\ncc';
        }
        if (clean.includes('솔라고')) {
            return '솔라고\ncc';
        }
        if (clean.includes('올데이')) {
            return '올데이\ncc';
        }
        if (clean.includes('플라밍고')) {
            return '플라밍고\ncc';
        }
        if (clean.includes('히든밸리')) {
            return '히든\n밸리cc';
        }
        if (clean.includes('베스트밸리')) {
            return '베스트\n밸리cc';
        }
        if (clean.includes('비전힐스')) {
            return '비전\n힐스cc';
        }
        if (clean.includes('서울한양')) {
            return '서울\n한양cc';
        }
        if (clean.includes('포레스트힐')) {
            return '포레스트\n힐cc';
        }
        if (clean.includes('한양파인')) {
            return '한양\n파인cc';
        }
        if (clean.includes('강남300')) {
            return '강남\n300cc';
        }
        if (clean.includes('그린힐')) {
            return '그린힐\ncc';
        }
        if (clean.includes('크로스비')) {
            return '더\n크로스비';
        }
        if (clean.includes('라비돌')) {
            return '라비돌\ncc';
        }
        if (clean.includes('리베라')) {
            return '리베라\ncc';
        }
        if (clean.includes('세현')) {
            return '세현\ncc';
        }
        if (clean.includes('신라')) {
            return '신라\ncc';
        }
        if (clean.includes('신안')) {
            return '신안\ncc';
        }
        if (clean.includes('양평TPC') || clean.includes('양평tpc')) {
            return '양평\nTPC';
        }
        if (clean.includes('용인cc') || clean === '용인') {
            return '용인\ncc';
        }
        if (clean.includes('지산cc') || clean === '지산') {
            return '지산\ncc';
        }
        if (clean.includes('크리스밸리')) {
            return '크리스\n밸리';
        }
        if (clean.includes('태광')) {
            return '태광\ncc';
        }
        if (clean.includes('영광')) {
            return '영광\ncc';
        }
        if (clean.includes('파인크리크')) {
            return '파인\n크리크';
        }
        if (clean.includes('한원')) {
            return '한원\ncc';
        }
        if (clean.includes('해솔리아')) {
            return '해솔리아\ncc';
        }
        if (clean.includes('(')) {
            return clean.replace('(', '\n(');
        }
        if (clean.includes('_')) {
            return clean.replace('_', '\n');
        }
        if (clean.length >= 6 && clean.endsWith('cc')) {
            return clean.slice(0, -2) + '\ncc';
        }
        return clean;
    }

    /**
     * ⛳ 골프탑 컬럼 정밀 탐색 함수
     * - Column 1: 날짜 선택 (달력/필터)
     * - Column 2: 골프장 선택 (지역별/구장목록)
     * - Column 3: 내용/작성일 (골프장 특이사항/할인그린피)
     */
    function findGolftopColumns() {
        // 1. 이미 네이티브 식별 속성이 마킹된 요소가 유효하게 존재하면 즉시 반환 (SPA 리렌더링 및 모바일 안정성 극대화)
        const cachedCourse = document.querySelector('[data-gtp-native-course="true"]');
        const cachedDate = document.querySelector('[data-gtp-native-date="true"]');
        const cachedDetail = document.querySelector('[data-gtp-native-detail="true"]');
        const cachedRow = document.querySelector('[data-gtp-native-row="true"]');
        if (cachedCourse && cachedDate && cachedRow && cachedDetail && document.body.contains(cachedRow)) {
            return {
                rowContainer: cachedRow,
                colDate: cachedDate,
                colCourse: cachedCourse,
                colDetail: cachedDetail
            };
        }

        const allHeaders = Array.from(document.querySelectorAll('th, td, div, span, h1, h2, h3, h4, h5, h6, b, strong, p'));
        const courseHeader = allHeaders.find(el => {
            if (el.closest('#gtp_smart_regions_grid')) return false;
            const t = (el.textContent || '').trim().replace(/\s+/g, '');
            return t === '골프장선택' || t === '골프장선택지역별' || (t.startsWith('골프장선택') && t.length <= 15);
        });

        if (!courseHeader) {
            return null;
        }

        let cur = courseHeader;
        let rowContainer = null;
        let colDate = null;
        let colCourse = null;
        let colDetail = null;

        for (let step = 0; step < 8 && cur && cur.parentElement && cur.parentElement !== document.body; step++) {
            const parent = cur.parentElement;
            const children = Array.from(parent.children);

            const dateChild = children.find(c => {
                const txt = c.textContent || '';
                return (txt.includes('날짜 선택') || txt.includes('날짜선택')) && !txt.includes('골프장 선택');
            });

            const courseChild = children.find(c => {
                const txt = c.textContent || '';
                return (txt.includes('골프장 선택') || txt.includes('골프장선택') || txt.includes('경기북부')) && !txt.includes('날짜 선택');
            });

            if (dateChild && courseChild) {
                rowContainer = parent;
                colDate = dateChild;
                colCourse = courseChild;

                // 네이티브 요소 태깅
                try {
                    rowContainer.dataset.gtpNativeRow = "true";
                    colDate.dataset.gtpNativeDate = "true";
                    colCourse.dataset.gtpNativeCourse = "true";
                } catch (e) {}

                const detailChild = children.find(c => {
                    if (c === colDate || c === colCourse) return false;
                    const txt = c.textContent || '';
                    return (txt.includes('내용') && txt.includes('작성일')) || txt.includes('골프장을 선택') || txt.includes('골프장을선택') || txt.includes('특이사항') || txt.includes('할인');
                });

                if (detailChild) {
                    colDetail = detailChild;
                    try { colDetail.dataset.gtpNativeDetail = "true"; } catch (e) {}
                } else {
                    // In Golftop native rowContainer, children are [colDate, colCourse, colDetail]
                    // Any child that is neither colDate nor colCourse is colDetail!
                    const otherChild = children.find(c => c !== colDate && c !== colCourse);
                    if (otherChild) {
                        colDetail = otherChild;
                        try { colDetail.dataset.gtpNativeDetail = "true"; } catch (e) {}
                    }
                }
                break;
            }
            cur = parent;
        }

        // Fallback: If colDetail is null or invalid, search rowContainer descendants for '내용' and '작성일'
        if (!colDetail && rowContainer) {
            const candidates = Array.from(rowContainer.querySelectorAll('td, div, section')).filter(el => {
                if (el === colDate || el === colCourse) return false;
                if (colDate && colDate.contains(el)) return false;
                if (colCourse && colCourse.contains(el)) return false;
                const t = el.textContent || '';
                return ((t.includes('내용') && t.includes('작성일')) || t.includes('골프장을 선택') || t.includes('골프장을선택')) && !t.includes('잔여타임');
            });
            if (candidates.length > 0) {
                let best = candidates[0];
                while (best.parentElement && best.parentElement !== rowContainer) {
                    best = best.parentElement;
                }
                colDetail = best;
                try { colDetail.dataset.gtpNativeDetail = "true"; } catch (e) {}
            }
        }

        if (colDetail) {
            const dTxt = colDetail.textContent || '';
            if (colDetail === colDate || colDetail === colCourse || dTxt.includes('경기북부') || dTxt.includes('경기남부')) {
                colDetail = null;
            }
        }

        return { rowContainer, colDate, colCourse, colDetail };
    }

    /**
     * [달력]과 [필터선택] 분리 헬퍼
     * - Col 1(colDate) 내부에서 '잔여타임 필터' 요소를 기점으로 달력 영역과 필터 영역을 2개 카드로 분리
     */
    function styleGolftopFilterBoxHeader(filterBox) {
        if (!filterBox) return;
        const hdrRow = Array.from(filterBox.querySelectorAll('div, p, header, section')).find(el => {
            const t = (el.innerText || el.textContent || '').replace(/\s+/g, '');
            return t.includes('잔여타임필터') && t.includes('초기화') && !el.querySelector('input[type="checkbox"]');
        });
        if (hdrRow) {
            hdrRow.style.setProperty('display', 'flex', 'important');
            hdrRow.style.setProperty('flex-direction', 'row', 'important');
            hdrRow.style.setProperty('flex-wrap', 'nowrap', 'important');
            hdrRow.style.setProperty('align-items', 'center', 'important');
            hdrRow.style.setProperty('justify-content', 'space-between', 'important');
            hdrRow.style.setProperty('gap', '4px', 'important');
            hdrRow.style.setProperty('padding', '4px 6px', 'important');
            hdrRow.style.setProperty('white-space', 'nowrap', 'important');
            Array.from(hdrRow.querySelectorAll('*')).forEach(ch => {
                ch.style.setProperty('white-space', 'nowrap', 'important');
                ch.style.setProperty('word-break', 'keep-all', 'important');
                ch.style.setProperty('flex-shrink', '0', 'important');
            });
        }
    }

    function separateGolftopDateAndFilter(colDate) {
        if (!colDate) return null;

        let calBox = colDate.querySelector('#gtp_smart_cal_box');
        let filterBox = colDate.querySelector('#gtp_smart_filter_box');
        if (calBox && filterBox) {
            calBox.style.setProperty('display', 'block', 'important');
            filterBox.style.setProperty('display', 'block', 'important');
            styleGolftopFilterBoxHeader(filterBox);
            return { calBox, filterBox };
        }

        // colDate 내부에서 '잔여타임 필터' 텍스트를 포함하는 헤더/컨테이너 탐색
        const allDescendants = Array.from(colDate.querySelectorAll('div, table, section, form, p, span, h1, h2, h3, h4, h5, h6, b, strong'));
        const filterHeader = allDescendants.find(el => {
            if (el.children.length > 3) return false;
            const txt = (el.innerText || el.textContent || '').trim().replace(/\s+/g, '');
            return txt.includes('잔여타임필터') || txt.includes('필터중복허용') || (txt.includes('필터') && (txt.includes('중복') || txt.includes('허용') || txt.includes('초기화')));
        });

        if (!filterHeader) {
            console.warn("[골프탑 스마트뷰] ⚠️ 잔여타임 필터 헤더를 찾지 못함");
            return null;
        }

        // colDate의 직계 자식 수준에서 분할 기준 요소 결정
        let container = colDate;
        let filterTopChild = filterHeader;
        while (filterTopChild.parentElement && filterTopChild.parentElement !== colDate) {
            filterTopChild = filterTopChild.parentElement;
        }

        // colDate가 1개의 래퍼 div만을 가지고 있다면 그 내부 컨테이너에서 분할
        if (colDate.children.length === 1 && filterTopChild === colDate.firstElementChild) {
            let inner = filterHeader;
            while (inner.parentElement && inner.parentElement !== colDate.firstElementChild) {
                inner = inner.parentElement;
            }
            container = colDate.firstElementChild;
            filterTopChild = inner;
        }

        const children = Array.from(container.children);
        const filterIdx = children.indexOf(filterTopChild);
        if (filterIdx < 0) return null;

        calBox = document.createElement('div');
        calBox.id = 'gtp_smart_cal_box';
        calBox.className = 'gtp-smart-cal-card';

        filterBox = document.createElement('div');
        filterBox.id = 'gtp_smart_filter_box';
        filterBox.className = 'gtp-smart-filter-card';

        // 필터 이전 요소들은 달력 카드로 이동
        for (let i = 0; i < filterIdx; i++) {
            calBox.appendChild(children[i]);
        }
        // 필터 및 그 이후 요소들은 필터 카드로 이동
        for (let i = filterIdx; i < children.length; i++) {
            filterBox.appendChild(children[i]);
        }

        container.appendChild(calBox);
        container.appendChild(filterBox);

        container.style.setProperty('display', 'flex', 'important');
        container.style.setProperty('flex-direction', 'row', 'important');
        container.style.setProperty('gap', '6px', 'important');
        container.style.setProperty('align-items', 'flex-start', 'important');
        container.style.setProperty('width', 'auto', 'important');
        container.style.setProperty('max-width', 'none', 'important');
        container.style.setProperty('height', '235px', 'important');
        container.style.setProperty('min-height', '235px', 'important');
        container.style.setProperty('max-height', '235px', 'important');

        if (container !== colDate) {
            colDate.style.setProperty('display', 'flex', 'important');
            colDate.style.setProperty('flex-direction', 'row', 'important');
            colDate.style.setProperty('gap', '6px', 'important');
            colDate.style.setProperty('width', 'auto', 'important');
            colDate.style.setProperty('max-width', 'none', 'important');
            colDate.style.setProperty('height', '235px', 'important');
            colDate.style.setProperty('min-height', '235px', 'important');
            colDate.style.setProperty('max-height', '235px', 'important');
        }

        styleGolftopFilterBoxHeader(filterBox);
        console.log("[골프탑 스마트뷰] 📅 달력 및 🔍 필터선택 2개 카드 좌우 분할 완료");
        return { calBox, filterBox };
    }

    /**
     * 달력 및 필터 카드 원상 복원
     */
    function restoreGolftopDateAndFilter(colDate) {
        if (!colDate) return;
        const calBox = colDate.querySelector('#gtp_smart_cal_box');
        const filterBox = colDate.querySelector('#gtp_smart_filter_box');
        if (calBox && filterBox) {
            const parent = calBox.parentElement;
            while (calBox.firstChild) {
                parent.insertBefore(calBox.firstChild, calBox);
            }
            while (filterBox.firstChild) {
                parent.insertBefore(filterBox.firstChild, filterBox);
            }
            calBox.remove();
            filterBox.remove();
            parent.style.removeProperty('display');
            parent.style.removeProperty('flex-direction');
            parent.style.removeProperty('gap');
            parent.style.removeProperty('align-items');
            parent.style.removeProperty('height');
            parent.style.removeProperty('min-height');
            parent.style.removeProperty('max-height');
        }
    }

    /**
     * 2열(골프장 선택) 내부의 실제 세로 스크롤 컨테이너 탐색
     */
    function findCourseScrollElement(colCourse) {
        if (!colCourse) return null;
        if (__gtp_cached_orig_scroll_el && colCourse.contains(__gtp_cached_orig_scroll_el)) {
            return __gtp_cached_orig_scroll_el;
        }
        const candidates = Array.from(colCourse.querySelectorAll('div, ul, section, table'));
        let best = null;
        for (const el of candidates) {
            // ★ 스마트 그리드 내부는 절대 매칭하지 않음 (모바일 증발 원천 차단)
            if (el.id === 'gtp_smart_regions_grid' || el.closest('#gtp_smart_regions_grid')) continue;
            const txt = el.textContent || '';
            if (txt.includes('경기북부') && txt.includes('경기남부')) {
                if (!best || best.contains(el)) {
                    best = el;
                }
            }
        }
        if (best) {
            __gtp_cached_orig_scroll_el = best;
        }
        return best;
    }

    /**
     * 2열(골프장 선택) 내부의 실제 구장 선택 버튼들만 정밀 탐색
     */
    function findCourseButtons(colCourse) {
        if (!colCourse) return [];
        // colCourse 내부의 모든 클릭 가능한 후보 요소 직접 탐색 (그리드 내부 제외)
        const candidateElements = Array.from(colCourse.querySelectorAll('button, a, [role="button"], input[type="button"], .btn, span, td, div, li, label'))
            .filter(el => !el.closest('#gtp_smart_regions_grid'));

        const uniqueSet = new Set();
        const result = [];

        candidateElements.forEach(el => {
            if (el.children.length >= 3) return; // 컨테이너 제외

            const btn = el.closest('button, a, [role="button"], input[type="button"], .btn') || el;
            if (uniqueSet.has(btn)) return;

            const rawTxt = (btn.dataset.gtpOrigText || btn.textContent || '').trim();
            if (rawTxt.length < 2 || rawTxt.length > 30) return;

            const cleanT = rawTxt.replace(/\s+/g, '');
            // 헤더 및 타이틀 제외
            if (cleanT.includes('골프장선택') || cleanT.includes('지역별') || cleanT === '골프장선택지역별') return;
            if (cleanT.includes('작성일') || cleanT.includes('내용')) return;

            const normRegion = cleanT.replace(/[\s\[\]\-:_]/g, '');
            if (['경기북부', '경기남부', '충청도', '강원도', '경상도', '전라도', '제주도', '충청', '강원', '전라', '경상', '제주', '조회', '초기화', '필터', '달력', '기간'].includes(normRegion)) {
                return;
            }

            uniqueSet.add(btn);
            result.push(btn);
        });

        return result;
    }

    /**
     * ⛳ 골프장 선택 권역 그리드 (골프락 스타일) 빌더:
     * [열1]: [경기북부] -> [강원도] -> [제주도]
     * [열2]: [경기남부] (구장 수만큼 하단 확장) -> [경상도]
     * [열3]: [충청도]   (구장 수만큼 하단 확장) -> [전라도]
     * - 지역별 내부 스크롤 완전 제거!
     * - 우측 전체 단일 스크롤바로 매끄럽게 통일
     */
    function buildGolftopRegionsGrid(colCourse) {
        if (!colCourse) return 0;

        // ★ 1. 구장 버튼 탐색을 먼저 수행! (버튼이 없으면 DOM을 절대 숨기지 않고 원본 유지)
        const allBtns = findCourseButtons(colCourse);
        if (allBtns.length === 0) {
            console.warn("[골프탑 스마트뷰] ⚠️ 구장 버튼을 찾지 못하여 원본 유지");
            return 0;
        }

        // 2. 원본 세로 스크롤 컨테이너 탐색 및 안전한 오프스크린 숨김 (DOM, 가시성 및 스타일 연산 100% 보존)
        const scrollEl = findCourseScrollElement(colCourse);
        if (scrollEl && scrollEl !== colCourse) {
            if (!scrollEl.__gtp_orig_style) {
                scrollEl.__gtp_orig_style = {
                    position: scrollEl.style.position || '',
                    width: scrollEl.style.width || '',
                    opacity: scrollEl.style.opacity || '',
                    height: scrollEl.style.height || '',
                    maxHeight: scrollEl.style.maxHeight || '',
                    overflow: scrollEl.style.overflow || '',
                    margin: scrollEl.style.margin || '',
                    padding: scrollEl.style.padding || '',
                    border: scrollEl.style.border || '',
                    pointerEvents: scrollEl.style.pointerEvents || '',
                    zIndex: scrollEl.style.zIndex || ''
                };
            }
            scrollEl.style.setProperty('position', 'absolute', 'important');
            scrollEl.style.setProperty('width', '1px', 'important');
            scrollEl.style.setProperty('opacity', '0', 'important');
            scrollEl.style.setProperty('height', '1px', 'important');
            scrollEl.style.setProperty('max-height', '1px', 'important');
            scrollEl.style.setProperty('overflow', 'hidden', 'important');
            scrollEl.style.setProperty('margin', '0px', 'important');
            scrollEl.style.setProperty('padding', '0px', 'important');
            scrollEl.style.setProperty('border', 'none', 'important');
            scrollEl.style.setProperty('pointer-events', 'none', 'important');
            scrollEl.style.setProperty('z-index', '-1', 'important');
        }

        // colCourse 내부의 다른 불필요 요소 숨김 (원본 구장 버튼을 포함한 컨테이너는 display:none 대신 1px 오프스크린 처리하여 필터 하이라이트 스타일 연산 유지!)
        Array.from(colCourse.children).forEach(child => {
            if (child !== scrollEl && child.id !== 'gtp_smart_regions_grid') {
                if (scrollEl && child.contains(scrollEl)) return;
                const txt = (child.textContent || '').trim();
                const isHeader = (txt.includes('골프장 선택') || txt.includes('골프장선택')) && !txt.includes('경기북부') && !txt.includes('경기남부');
                if (!isHeader) {
                    const hasOrigBtns = allBtns.some(b => child.contains(b));
                    if (hasOrigBtns) {
                        child.style.setProperty('position', 'absolute', 'important');
                        child.style.setProperty('width', '1px', 'important');
                        child.style.setProperty('height', '1px', 'important');
                        child.style.setProperty('max-height', '1px', 'important');
                        child.style.setProperty('opacity', '0', 'important');
                        child.style.setProperty('overflow', 'hidden', 'important');
                        child.style.setProperty('pointer-events', 'none', 'important');
                        child.style.setProperty('z-index', '-1', 'important');
                    } else {
                        if (child.__gtp_orig_display === undefined) {
                            child.__gtp_orig_display = child.style.display || '';
                        }
                        child.style.display = 'none';
                    }
                }
            }
        });

        let gridContainer = colCourse.querySelector('#gtp_smart_regions_grid');
        if (!gridContainer) {
            gridContainer = document.createElement('div');
            gridContainer.id = 'gtp_smart_regions_grid';
            gridContainer.className = 'gtp-regions-grid';
        }

        gridContainer.style.setProperty('display', 'grid', 'important');
        gridContainer.style.setProperty('grid-template-columns', 'repeat(3, minmax(0, 1fr))', 'important');
        gridContainer.style.setProperty('gap', '6px', 'important');
        gridContainer.style.setProperty('width', '100%', 'important');
        gridContainer.style.setProperty('max-width', '100%', 'important');
        gridContainer.style.setProperty('min-width', '100%', 'important');
        gridContainer.style.setProperty('box-sizing', 'border-box', 'important');
        gridContainer.style.setProperty('align-items', 'start', 'important');
        if (!gridContainer.dataset.gtpDynamicMaxH) {
            gridContainer.style.setProperty('max-height', '480px', 'important');
        }
        gridContainer.style.setProperty('overflow-y', 'auto', 'important');
        gridContainer.style.setProperty('-webkit-overflow-scrolling', 'touch', 'important');
        gridContainer.style.setProperty('overscroll-behavior-y', 'contain', 'important');
        gridContainer.style.setProperty('touch-action', 'pan-x pan-y pinch-zoom', 'important');
        gridContainer.style.setProperty('padding', '2px 2px 24px 2px', 'important');

        // 모바일(폴드 등)에서 body zoom 적용 시에도 구장 그리드 한 손가락 터치 스크롤이 끝까지 매끄럽게 동작하도록 보강
        if (gridContainer.dataset.gtpTouchScrollAttached !== 'true') {
            gridContainer.dataset.gtpTouchScrollAttached = 'true';
            let tStartY = 0;
            let tStartX = 0;
            let tStartScroll = 0;
            let tIsDragging = false;

            gridContainer.addEventListener('touchstart', (e) => {
                if (!e.touches || e.touches.length !== 1) {
                    tIsDragging = false;
                    return;
                }
                tStartY = e.touches[0].clientY;
                tStartX = e.touches[0].clientX;
                tStartScroll = gridContainer.scrollTop;
                tIsDragging = false;
            }, { passive: true });

            gridContainer.addEventListener('touchmove', (e) => {
                if (!e.touches || e.touches.length !== 1) return;
                const dy = tStartY - e.touches[0].clientY;
                const dx = Math.abs(e.touches[0].clientX - tStartX);
                if (!tIsDragging && Math.abs(dy) > 7 && Math.abs(dy) > dx) {
                    tIsDragging = true;
                }
                if (tIsDragging) {
                    const curZoom = parseFloat(document.body.style.zoom) || 1;
                    const nextScroll = Math.max(0, tStartScroll + (dy / curZoom));
                    if (Math.abs(gridContainer.scrollTop - nextScroll) > 3) {
                        gridContainer.scrollTop = nextScroll;
                    }
                    if (e.cancelable) e.preventDefault();
                }
            }, { passive: false });

            const finishTouchDrag = () => {
                if (tIsDragging) {
                    gridContainer.dataset.gtpJustScrolled = 'true';
                    setTimeout(() => { delete gridContainer.dataset.gtpJustScrolled; }, 140);
                }
                tIsDragging = false;
            };
            gridContainer.addEventListener('touchend', finishTouchDrag, { passive: true });
            gridContainer.addEventListener('touchcancel', finishTouchDrag, { passive: true });
        }

        // 3개 독립 세로 열 구성 정의
        const colDefs = [
            { colIndex: 1, regions: ['경기북부', '강원도', '제주도'] },
            { colIndex: 2, regions: ['경기남부', '경상도'] },
            { colIndex: 3, regions: ['충청도', '전라도'] }
        ];

        const regionCardsMap = new Map();

        colDefs.forEach(cDef => {
            let colEl = gridContainer.querySelector(`.gtp-region-col[data-gtp-col="${cDef.colIndex}"]`);
            if (!colEl) {
                colEl = document.createElement('div');
                colEl.className = 'gtp-region-col';
                colEl.dataset.gtpCol = String(cDef.colIndex);
                colEl.style.setProperty('display', 'flex', 'important');
                colEl.style.setProperty('flex-direction', 'column', 'important');
                colEl.style.setProperty('gap', '6px', 'important');
                colEl.style.setProperty('width', '100%', 'important');
                colEl.style.setProperty('min-width', '0', 'important');
                colEl.style.setProperty('box-sizing', 'border-box', 'important');
                gridContainer.appendChild(colEl);
            }

            cDef.regions.forEach(regName => {
                let card = colEl.querySelector(`.gtp-region-card[data-gtp-region="${regName}"]`);
                let headerBadge;
                let btnsWrap;

                if (!card) {
                    card = document.createElement('div');
                    card.className = 'gtp-region-card';
                    card.dataset.gtpRegion = regName;

                    headerBadge = document.createElement('div');
                    headerBadge.className = 'gtp-region-header-styled';
                    headerBadge.innerText = `[${regName}]`;
                    card.appendChild(headerBadge);

                    btnsWrap = document.createElement('div');
                    btnsWrap.className = 'gtp-region-buttons-wrap';
                    card.appendChild(btnsWrap);

                    colEl.appendChild(card);
                } else {
                    headerBadge = card.querySelector('.gtp-region-header-styled');
                    if (!headerBadge) {
                        headerBadge = document.createElement('div');
                        headerBadge.className = 'gtp-region-header-styled';
                        headerBadge.innerText = `[${regName}]`;
                        card.insertBefore(headerBadge, card.firstChild);
                    }
                    btnsWrap = card.querySelector('.gtp-region-buttons-wrap');
                    if (!btnsWrap) {
                        btnsWrap = document.createElement('div');
                        btnsWrap.className = 'gtp-region-buttons-wrap';
                        card.appendChild(btnsWrap);
                    }
                }

                // 헤더 뱃지 100% 가시성 보장
                headerBadge.style.setProperty('display', 'block', 'important');
                headerBadge.style.setProperty('visibility', 'visible', 'important');
                headerBadge.innerText = `[${regName}]`;

                // 지역 이름을 누르면 원래 화면처럼 그 지역 전체 잔여타임을 보여 줌
                //   (골프탑 원래 지역 제목 h3[onclick="select_area(this)"] 를 대신 눌러 줌)
                if (headerBadge.dataset.gtpAreaClick !== 'true') {
                    headerBadge.dataset.gtpAreaClick = 'true';
                    headerBadge.style.setProperty('cursor', 'pointer', 'important');
                    headerBadge.title = `${regName} 전체 잔여타임 보기`;
                    headerBadge.addEventListener('click', (ev) => {
                        ev.preventDefault();
                        ev.stopPropagation();
                        const norm = (s) => String(s || '').replace(/[\s\[\]]/g, '');
                        const orig = Array.from(document.querySelectorAll('.mm-place-group h3, h3[onclick*="select_area"]'))
                            .find(h => !h.closest('#gtp_smart_regions_grid') && norm(h.textContent) === norm(regName));
                        if (orig) orig.click();
                    });
                }

                // 카드는 구장 수에 맞춰 하단으로 자유롭게 늘어남 (내부 스크롤 제거!)
                card.style.setProperty('width', '100%', 'important');
                card.style.setProperty('min-width', '0', 'important');
                card.style.setProperty('box-sizing', 'border-box', 'important');
                card.style.setProperty('height', 'auto', 'important');
                card.style.setProperty('max-height', 'none', 'important');
                card.style.setProperty('overflow', 'visible', 'important');

                // 버튼 그리드는 3열로 하단으로 100% 펼쳐짐 (내부 스크롤 제거!)
                btnsWrap.style.setProperty('display', 'grid', 'important');
                btnsWrap.style.setProperty('grid-template-columns', 'repeat(3, minmax(0, 1fr))', 'important');
                btnsWrap.style.setProperty('gap', '3px', 'important');
                btnsWrap.style.setProperty('width', '100%', 'important');
                btnsWrap.style.setProperty('min-width', '100%', 'important');
                btnsWrap.style.setProperty('box-sizing', 'border-box', 'important');
                btnsWrap.style.setProperty('align-content', 'start', 'important');
                btnsWrap.style.setProperty('height', 'auto', 'important');
                btnsWrap.style.setProperty('max-height', 'none', 'important');
                btnsWrap.style.setProperty('overflow', 'visible', 'important');

                regionCardsMap.set(regName, { card, btnsWrap });
            });
        });

        // ★ 원본 골프탑 화면의 지역 헤더(충청도/강원도 등) 위치 기준으로 권역 판정 (원본 분류 그대로 따름)
        const REGION_ALIAS = {
            '경기북부': '경기북부', '경기남부': '경기남부',
            '충청도': '충청도', '충청': '충청도',
            '강원도': '강원도', '강원': '강원도',
            '경상도': '경상도', '경상': '경상도',
            '전라도': '전라도', '전라': '전라도',
            '제주도': '제주도', '제주': '제주도'
        };
        const origRegionHeaders = [];
        {
            const searchRoot = scrollEl || colCourse;
            Array.from(searchRoot.querySelectorAll('*')).forEach(el => {
                if (el.closest('#gtp_smart_regions_grid')) return;
                if (el.children.length > 1) return;
                const norm = (el.textContent || '').replace(/[\s\[\]\-:_]/g, '');
                const reg = REGION_ALIAS[norm];
                if (!reg) return;
                if (el.children.length === 1 && REGION_ALIAS[(el.children[0].textContent || '').replace(/[\s\[\]\-:_]/g, '')]) return;
                origRegionHeaders.push({ el, reg });
            });
        }
        function getRegionFromOrigDom(btn) {
            let found = null;
            for (const h of origRegionHeaders) {
                if (h.el === btn || h.el.contains(btn)) continue;
                if (h.el.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING) {
                    found = h.reg;
                }
            }
            return found;
        }

        // 구장명 기반 권역 매칭 함수 (원본 DOM 판정 실패 시 폴백)
        function getRegionForButton(btn) {
            const domReg = getRegionFromOrigDom(btn);
            if (domReg) return domReg;
            const rawTxt = (btn.dataset.gtpOrigText || btn.textContent || '').trim().replace(/\s+/g, '');
            if (rawTxt.includes('알프스대영')) return '강원도';
            if (rawTxt.includes('영광')) return '전라도';
            if (rawTxt.includes('스프링데일') || rawTxt.includes('엘리시안') || rawTxt.includes('라온') || rawTxt.includes('타미우스') || rawTxt.includes('에코랜드') || rawTxt.includes('제주')) return '제주도';
            if (rawTxt.includes('벨라스톤') || rawTxt.includes('블랙밸리') || rawTxt.includes('샤인데일') || rawTxt.includes('동원썬밸리') || rawTxt.includes('썬밸리') || rawTxt.includes('비콘힐스') || rawTxt.includes('설악') || rawTxt.includes('알펜시아') || rawTxt.includes('에스파크남한강') || rawTxt.includes('옥스필드') || rawTxt.includes('웰리힐리') || rawTxt.includes('파인밸리')) return '강원도';
            if (rawTxt.includes('가산') || rawTxt.includes('에스파크밀양') || rawTxt.includes('엠스클럽') || rawTxt.includes('스톤비치') || rawTxt.includes('스프링힐') || rawTxt.includes('클럽디거창') || rawTxt.includes('마우나')) return '경상도';
            if (rawTxt.includes('골프존진천') || rawTxt.includes('골프존천안') || rawTxt.includes('골프존화랑') || rawTxt.includes('대영') || rawTxt.includes('로얄포레') || rawTxt.includes('속리산') || rawTxt.includes('솔라고') || rawTxt.includes('올데이') || rawTxt.includes('플라밍고') || rawTxt.includes('히든밸리') || rawTxt.includes('레인보우') || rawTxt.includes('보령') || rawTxt.includes('모카') || rawTxt.includes('임페리얼') || rawTxt.includes('진천') || rawTxt.includes('천안') || rawTxt.includes('화랑') || rawTxt.includes('떼제베') || rawTxt.includes('클럽디보은') || rawTxt.includes('감곡') || rawTxt.includes('그랜드청주') || rawTxt.includes('동촌') || rawTxt.includes('로얄링스') || rawTxt.includes('마론뉴데이') || rawTxt.includes('백제') || rawTxt.includes('블랙스톤벨포레') || rawTxt.includes('세레니티') || rawTxt.includes('아름다운')) return '충청도';
            if (rawTxt.includes('고양') || rawTxt.includes('남양주') || rawTxt.includes('베스트밸리') || rawTxt.includes('비전힐스') || rawTxt.includes('서울한양') || rawTxt.includes('파주') || rawTxt.includes('포레스트힐') || rawTxt.includes('한양파인') || rawTxt.includes('리싸') || rawTxt.includes('리앤리') || rawTxt.includes('베뉴지') || rawTxt.includes('삼발라') || rawTxt.includes('서서울') || rawTxt.includes('스마트KU') || rawTxt.includes('썬힐') || rawTxt.includes('자유로') || rawTxt.includes('제이퍼블릭') || rawTxt.includes('크리스탈밸리') || rawTxt.includes('포천힐스') || rawTxt.includes('필로스') || rawTxt.includes('한림광릉')) return '경기북부';

            return '경기남부';
        }

        // 기존 버튼 초기화 후 프록시 버튼 생성 (중복 방지)
        regionCardsMap.forEach(regData => {
            regData.btnsWrap.innerHTML = '';
        });

        const createdBtns = [];
        allBtns.forEach(origBtn => {
            const rawTxt = (origBtn.dataset.gtpOrigText || origBtn.textContent || '').trim();
            const regName = getRegionForButton(origBtn);
            const regData = regionCardsMap.get(regName);
            if (!regData) return;

            const titleVal = origBtn.getAttribute('title');
            const formatted = formatCourseButtonText(rawTxt, titleVal);

            const gridBtn = document.createElement('button');
            gridBtn.type = 'button';
            gridBtn.className = 'gtp-smart-course-btn';
            gridBtn.innerText = formatted;
            gridBtn.setAttribute('title', titleVal || rawTxt);
            gridBtn.dataset.gtpOrigText = rawTxt;
            gridBtn.__gtp_orig_btn = origBtn;
            origBtn.__gtp_grid_btn = gridBtn;

            // 원본 요소가 이미 active/selected 상태이면 스타일 반영
            if (origBtn.classList.contains('active') || origBtn.classList.contains('selected')) {
                gridBtn.classList.add('active', 'selected');
            }

            // 구장 버튼 클릭 핸들러 (골프탑 네이티브 클릭 완벽 트리거)
            gridBtn.addEventListener('click', async (e) => {
                if (gridContainer && gridContainer.dataset.gtpJustScrolled === 'true') {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
                e.preventDefault();
                e.stopPropagation();

                // 1. UI 선택 하이라이트 반영 (필터 하이라이트는 유지하면서 선택 상태만 갱신)
                // ⚡ 선택돼 있던 버튼만 풀어 줌 (예전엔 90여 개 전부를 매번 다시 씀)
                document.querySelectorAll('.gtp-smart-course-btn.active, .gtp-smart-course-btn.selected').forEach(b => {
                    b.__gtpHlState = ''; // 여기서 직접 바꾸므로 다음 동기화 때 다시 맞추게 함
                    b.classList.remove('active', 'selected');
                    if (!b.classList.contains('gtp-filter-lit')) {
                        b.style.removeProperty('background');
                        b.style.removeProperty('color');
                        b.style.removeProperty('border-color');
                        b.style.removeProperty('border');
                    }
                });
                gridBtn.__gtpHlState = '';
                gridBtn.classList.add('active', 'selected');
                if (!gridBtn.classList.contains('gtp-filter-lit')) {
                    gridBtn.style.setProperty('background', '#2563eb', 'important');
                    gridBtn.style.setProperty('color', '#ffffff', 'important');
                    gridBtn.style.setProperty('border-color', '#1d4ed8', 'important');
                }

                // 2. 원본 구장 요소 클릭 트리거
                console.log(`[골프탑 스마트뷰] ⛳ 구장 버튼 클릭: [${rawTxt}]`);
                // 골프탑이 구장 목록을 다시 그렸으면 처음 기억해 둔 원본 칸은 화면에 없음 -> 눌러도 아무 반응 없던 문제.
                //   이때는 지금 화면의 같은 구장 칸(번호 data-gf_place_seq 또는 이름)을 다시 찾아서 누름
                let origBtn = gridBtn.__gtp_orig_btn;
                if (!origBtn || !document.contains(origBtn)) {
                    const seq = origBtn && origBtn.dataset ? origBtn.dataset.gf_place_seq : '';
                    const key = normalizeGolftopCourseKey(rawTxt);
                    const cur = (seq && document.querySelector('td[data-gf_place_seq="' + seq + '"]'))
                        || Array.from(document.querySelectorAll('td[data-gf_place_seq]')).find(td => normalizeGolftopCourseKey(td.dataset.place_nm || td.textContent) === key)
                        || null;
                    if (cur) {
                        origBtn = cur;
                        gridBtn.__gtp_orig_btn = cur;
                        cur.__gtp_grid_btn = gridBtn;
                    }
                }
                if (origBtn) {
                    if (typeof origBtn.onclick === 'function') {
                        try { origBtn.onclick.call(origBtn, e); } catch (err) {}
                    }
                    const href = origBtn.getAttribute('href');
                    if (href && href.startsWith('javascript:')) {
                        try {
                            const code = href.replace(/^javascript:/i, '');
                            const script = document.createElement('script');
                            script.textContent = code;
                            document.body.appendChild(script);
                            script.remove();
                        } catch (err) {}
                    }
                    await humanClick(origBtn);
                    // ⚡ 예전엔 0.2초·0.5초 뒤 무조건 오른쪽 칸 전체를 다시 맞춤(클릭마다 두 번 멈춤) → 필요할 때만 맞추는 확인으로 바꿈 (2026-12-18)
                    [200, 500].forEach(ms => setTimeout(() => {
                        if (document.body.classList.contains('gtp-smart-layout-active')) {
                            syncGolftopCourseButtonHighlights();
                            scheduleGolftopRightColumnRefresh();
                        }
                    }, ms));
                }
            });

            regData.btnsWrap.appendChild(gridBtn);
            createdBtns.push(gridBtn);
        });

        __gtp_cached_optimized_btns = createdBtns;
        __gtp_cached_common_parent = colCourse;

        if (gridContainer.parentElement !== colCourse) {
            colCourse.appendChild(gridContainer);
        }

        syncGolftopCourseButtonHighlights();
        initGolftopFilterHighlightListeners();

        console.log(`[골프탑 스마트뷰] ✅ 골프락 스타일 권역 그리드 생성 완료 (3개 세로 열, 내부 스크롤 없음, 구장 ${createdBtns.length}개)`);
        return createdBtns.length;
    }

    let __gtp_filter_highlight_listeners_attached = false;

    function normalizeGolftopCourseKey(name) {
        if (!name) return '';
        return String(name)
            .trim()
            .replace(/\(\s*9\s*홀\s*x\s*2\s*\)/gi, '')
            .replace(/\(\s*9\s*홀\s*\)/gi, '')
            .replace(/\(\s*18\s*홀\s*\)/gi, '')
            .replace(/\(\s*구[.:]?\s*[^)]*\)/gi, '')
            .replace(/\.{2,}|…/g, '')
            .replace(/cc|gc|컨트리클럽|골프클럽/gi, '')
            .replace(/[\s_\-]/g, '')
            .toLowerCase();
    }

    function parseGolftopRgbColor(str) {
        if (!str) return null;
        const m = String(str).match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
        if (!m) return null;
        return {
            r: Number(m[1]),
            g: Number(m[2]),
            b: Number(m[3]),
            a: m[4] !== undefined ? Number(m[4]) : 1
        };
    }

    /**
     * 우측 잔여타임 테이블의 개별 행(tr)이 현재 체크된 잔여타임 필터 조건에 실제로 부합하는지 정밀 판별
     */
    function doesGolftopRowMatchCheckedFilters(tr, checkedLabels) {
        if (!tr || !checkedLabels || checkedLabels.length === 0) return false;
        if (tr.offsetHeight === 0) return false;
        const trCs = getComputedStyle(tr);
        if (trCs.display === 'none' || trCs.visibility === 'hidden' || parseFloat(trCs.opacity) === 0) return false;

        const tds = Array.from(tr.querySelectorAll('td'));
        if (tds.length < 2) return false;

        const timeTxt = (tds[1]?.textContent || '').trim();
        const noteTxt = (tds[4]?.textContent || '').trim().replace(/\s+/g, '');
        const btnEl = (tds[5] && tds[5].querySelector('button, a, .btn, span')) || tds[5] || tr;
        const actionTxt = (tds[5]?.textContent || '').trim().replace(/\s+/g, '');

        // 행의 타임 유형 판별: 실시간('신청'), 확정타임(빨간색 + '보기'), 대기(초록색 + '보기')
        const isRealtime = actionTxt.includes('신청');
        let isConfirmed = false;
        let isWaiting = false;
        if (actionTxt.includes('보기')) {
            const sampleCell = tds[0] || tds[1] || tr;
            const cRgb = parseGolftopRgbColor(getComputedStyle(sampleCell).color);
            const bRgb = btnEl ? parseGolftopRgbColor(getComputedStyle(btnEl).backgroundColor) : null;
            if ((cRgb && cRgb.r >= 160 && (cRgb.r - cRgb.g) >= 30) || (bRgb && bRgb.r >= 160 && (bRgb.r - bRgb.g) >= 30)) {
                isConfirmed = true;
            } else if (cRgb && cRgb.g >= 110 && (cRgb.g - cRgb.r) >= 15) {
                isWaiting = true;
            } else {
                isConfirmed = true;
            }
        }

        // 1) 구분 필터 체크 확인 ('실시간만', '확정타임만', '대기만', '실+확정+대', '실+확정')
        const typeFilters = checkedLabels.filter(l => ['실시간만', '확정타임만', '대기만', '실+확정+대', '실+확정'].includes(l));
        if (typeFilters.length > 0) {
            let typeMatched = false;
            for (const tf of typeFilters) {
                if (tf === '실시간만' && isRealtime) typeMatched = true;
                else if (tf === '확정타임만' && isConfirmed) typeMatched = true;
                else if (tf === '대기만' && isWaiting) typeMatched = true;
                else if (tf === '실+확정' && (isRealtime || isConfirmed)) typeMatched = true;
                else if (tf === '실+확정+대' && (isRealtime || isConfirmed || isWaiting)) typeMatched = true;
            }
            if (!typeMatched) return false;
        }

        // 2) 부제 필터 체크 확인 ('1부잔여', '2부잔여', '3부잔여')
        const partFilters = checkedLabels.filter(l => ['1부잔여', '2부잔여', '3부잔여'].includes(l));
        if (partFilters.length > 0) {
            const hm = timeTxt.match(/(\d{1,2}):(\d{2})/);
            if (hm) {
                const hour = Number(hm[1]);
                let partMatched = false;
                for (const pf of partFilters) {
                    if (pf === '1부잔여' && hour < 10) partMatched = true;
                    else if (pf === '2부잔여' && hour >= 10 && hour < 16) partMatched = true;
                    else if (pf === '3부잔여' && hour >= 16) partMatched = true;
                }
                if (!partMatched) return false;
            }
        }

        // 3) 성별/인원 조건 필터 확인 ('남여대기', '남남대기', '3인가능')
        if (checkedLabels.includes('남여대기') && !checkedLabels.includes('남남대기')) {
            if (!noteTxt.includes('남여')) return false;
        } else if (checkedLabels.includes('남남대기') && !checkedLabels.includes('남여대기')) {
            if (!noteTxt.includes('남남')) return false;
        } else if (checkedLabels.includes('남여대기') && checkedLabels.includes('남남대기')) {
            if (!noteTxt.includes('남여') && !noteTxt.includes('남남')) return false;
        }
        if (checkedLabels.includes('3인가능')) {
            if (!noteTxt.includes('3인')) return false;
        }

        return true;
    }

    /**
     * 잔여타임 필터 체크 시(또는 날짜 변경 시) 해당 필터 조건의 잔여타임이 있는 구장 버튼에만 불이 들어오도록(노란색 하이라이트) 정밀 동기화
     */
    function syncGolftopCourseButtonHighlights() {
        try {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            if (!__gtp_cached_optimized_btns || __gtp_cached_optimized_btns.length === 0) return;

            // 1. 현재 잔여타임 필터 체크박스가 1개 이상 체크되어 있는지 및 체크된 필터명 수집
            const filterBox = document.getElementById('gtp_smart_filter_box') || __gtp_cached_date_col;
            const checkedFilterInputs = filterBox
                ? Array.from(filterBox.querySelectorAll('input[type="checkbox"]:checked'))
                : [];
            const anyFilterChecked = checkedFilterInputs.length > 0;

            const checkedFilterLabels = checkedFilterInputs.map(inp => {
                const lbl = inp.closest('label') || inp.parentElement;
                return (lbl ? (lbl.innerText || lbl.textContent || '') : '').replace(/\s+/g, '').trim();
            }).filter(Boolean);

            // 2. 필터가 체크된 경우 우측 '잔여타임' 및 '외 잔여타임' 테이블에서 화면에 실제로 보이고(display !== 'none') 필터 조건에 부합하는 구장명만 수집
            const matchedTableCourseKeys = new Set();
            if (anyFilterChecked) {
                const panels = findRightTimePanels(__gtp_cached_row);
                const boxes = [panels?.mainBox, panels?.otherBox].filter(Boolean);
                boxes.forEach(box => {
                    Array.from(box.querySelectorAll('tbody tr, table tr')).forEach(tr => {
                        const firstCell = tr.querySelector('td');
                        if (!firstCell) return;
                        const txt = (firstCell.textContent || '').trim();
                        if (!txt || txt.includes('조회된 내용이 없습니다') || txt.includes('골프장명')) return;
                        if (!doesGolftopRowMatchCheckedFilters(tr, checkedFilterLabels)) return;
                        const key = normalizeGolftopCourseKey(txt);
                        if (key && key.length >= 2) {
                            matchedTableCourseKeys.add(key);
                        }
                    });
                });
            }

            // 3. 모든 스마트뷰 구장 버튼에 대해 원본 버튼(origBtn) 노란색 하이라이트 상태 및 필터 매칭 테이블 상태 반영
            __gtp_cached_optimized_btns.forEach(gridBtn => {
                const origBtn = gridBtn.__gtp_orig_btn;
                if (!origBtn) return;

                let isOrigFilterLit = false;
                let isOrigSelected = false;

                const checkTargets = [origBtn];
                if (origBtn.firstElementChild) checkTargets.push(origBtn.firstElementChild);
                if (origBtn.parentElement && origBtn.parentElement.children.length <= 2 && origBtn.parentElement !== __gtp_cached_orig_scroll_el) {
                    checkTargets.push(origBtn.parentElement);
                }

                for (const el of checkTargets) {
                    const cls = String(el.className || '').toLowerCase();
                    if (anyFilterChecked && /\b(yellow|highlight|has[_-]?time|filter[_-]?on|match|exist|point|bg[_-]?yellow|bg[_-]?warn|btn[_-]?warning)\b/.test(cls)) {
                        isOrigFilterLit = true;
                    }
                    const cs = getComputedStyle(el);
                    const rgb = parseGolftopRgbColor(cs.backgroundColor);
                    if (rgb && rgb.a >= 0.08) {
                        const maxC = Math.max(rgb.r, rgb.g, rgb.b);
                        const minC = Math.min(rgb.r, rgb.g, rgb.b);
                        const isNeutralWhiteOrGray = (rgb.r >= 225 && rgb.g >= 225 && rgb.b >= 225 && (maxC - minC) <= 20);
                        if (!isNeutralWhiteOrGray) {
                            // 파란색 또는 초록색(골프탑 구장 클릭 선택 색상)은 '선택된 구장(isOrigSelected)'이지 필터 노란불이 아님!
                            if ((rgb.b >= 160 && (rgb.b - rgb.r) >= 30) || (rgb.g >= 120 && (rgb.g - rgb.r) >= 20)) {
                                isOrigSelected = true;
                            } else if (anyFilterChecked && rgb.r >= 215 && rgb.g >= 165 && rgb.b <= 205 && (rgb.r - rgb.b) >= 35 && rgb.r >= rgb.g) {
                                // 정확히 노란색/호박색(#fde68a, #fcd34d 등) 배경일 때만 필터 하이라이트로 인정!
                                isOrigFilterLit = true;
                            }
                        }
                    }
                }

                // 우측 잔여타임 테이블에서 실제 필터 조건에 매칭된 구장인지 확인
                let isTableFilterLit = false;
                if (anyFilterChecked && matchedTableCourseKeys.size > 0) {
                    const fullKey = normalizeGolftopCourseKey(gridBtn.innerText);
                    const origKey = normalizeGolftopCourseKey(gridBtn.dataset.gtpOrigText);
                    if ((fullKey && matchedTableCourseKeys.has(fullKey)) || (origKey && matchedTableCourseKeys.has(origKey))) {
                        isTableFilterLit = true;
                    }
                }

                const isFilterLit = anyFilterChecked && (isOrigFilterLit || isTableFilterLit);
                const isSelected = isOrigSelected || gridBtn.classList.contains('selected') || origBtn.classList.contains('selected');
                // ⚡ 상태가 그대로면 손대지 않음 (예전엔 클릭마다 버튼 90여 개의 class·style 을 다시 써서 화면 변화 감지가 계속 깨어남, 2026-12-18)
                const hlState = (isFilterLit ? 'F' : '-') + (isSelected ? 'S' : '-');
                if (gridBtn.__gtpHlState === hlState) return;
                gridBtn.__gtpHlState = hlState;

                if (isFilterLit) {
                    gridBtn.classList.add('gtp-filter-lit');
                    gridBtn.style.setProperty('background', '#fde68a', 'important');
                    gridBtn.style.setProperty('color', '#0f172a', 'important');
                    gridBtn.style.setProperty('font-weight', '800', 'important');
                    if (isSelected) {
                        gridBtn.style.setProperty('border', '2px solid #2563eb', 'important');
                    } else {
                        gridBtn.style.setProperty('border', '1.5px solid #d97706', 'important');
                    }
                } else {
                    gridBtn.classList.remove('gtp-filter-lit');
                    if (isSelected) {
                        gridBtn.classList.add('active', 'selected');
                        gridBtn.style.setProperty('background', '#2563eb', 'important');
                        gridBtn.style.setProperty('color', '#ffffff', 'important');
                        gridBtn.style.setProperty('border', '1px solid #1d4ed8', 'important');
                    } else {
                        gridBtn.classList.remove('active', 'selected');
                        gridBtn.style.removeProperty('background');
                        gridBtn.style.removeProperty('color');
                        gridBtn.style.removeProperty('border-color');
                        gridBtn.style.removeProperty('border');
                    }
                }
            });
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 구장 필터 하이라이트 동기화 오류:', e);
        }
    }

    function triggerGolftopFilterHighlightSyncBurst() {
        syncGolftopCourseButtonHighlights();
        [40, 120, 280, 550, 950].forEach(ms => {
            setTimeout(() => {
                if (document.body && document.body.classList.contains('gtp-smart-layout-active')) {
                    syncGolftopCourseButtonHighlights();
                }
            }, ms);
        });
    }

    function initGolftopFilterHighlightListeners() {
        if (__gtp_filter_highlight_listeners_attached) return;
        __gtp_filter_highlight_listeners_attached = true;

        document.addEventListener('change', (e) => {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            const t = e.target;
            if (t && t.closest && t.closest('#gtp_smart_filter_box, #gtp_smart_cal_box, .gtp-smart-col-date')) {
                triggerGolftopFilterHighlightSyncBurst();
            }
        }, true);

        document.addEventListener('click', (e) => {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            const t = e.target;
            if (t && t.closest && t.closest('#gtp_smart_filter_box, #gtp_smart_cal_box, .gtp-smart-col-date')) {
                triggerGolftopFilterHighlightSyncBurst();
            }
        }, true);
    }

    /**
     * 권역 그리드 해제 및 원상 복원
     */
    function restoreGolftopRegionsGrid() {
        const grid = document.getElementById('gtp_smart_regions_grid');
        if (grid) {
            grid.remove();
        }

        const colCourse = __gtp_cached_course_col || (findGolftopColumns() || {}).colCourse;
        if (colCourse) {
            // 1. colCourse 내부의 모든 하위 요소를 전수 검사하여 숨김/0px 스타일 완전 해제
            const allDescendants = colCourse.querySelectorAll('*');
            allDescendants.forEach(el => {
                if (el.__gtp_orig_style) {
                    const s = el.style;
                    const o = el.__gtp_orig_style;
                    s.position = o.position || '';
                    s.width = o.width || '';
                    s.opacity = o.opacity || '';
                    s.height = o.height || '';
                    s.maxHeight = o.maxHeight || '';
                    s.overflow = o.overflow || '';
                    s.margin = o.margin || '';
                    s.padding = o.padding || '';
                    s.border = o.border || '';
                    s.pointerEvents = o.pointerEvents || '';
                    s.zIndex = o.zIndex || '';
                    delete el.__gtp_orig_style;
                }
                if (el.__gtp_orig_display !== undefined) {
                    el.style.display = el.__gtp_orig_display;
                    delete el.__gtp_orig_display;
                }
                if (el.style.position === 'absolute') el.style.removeProperty('position');
                if (el.style.width === '1px') el.style.removeProperty('width');
                if (el.style.opacity === '0') el.style.removeProperty('opacity');
                if (el.style.height === '0px' || el.style.height === '1px') el.style.removeProperty('height');
                if (el.style.maxHeight === '0px' || el.style.maxHeight === '1px') el.style.removeProperty('max-height');
                if (el.style.overflow === 'hidden') el.style.removeProperty('overflow');
                if (el.style.pointerEvents === 'none') el.style.removeProperty('pointer-events');
                if (el.style.zIndex === '-1') el.style.removeProperty('z-index');
                if (el.style.display === 'none') el.style.removeProperty('display');
            });

            // 2. 직계 자식 display 복원
            Array.from(colCourse.children).forEach(child => {
                if (child.__gtp_orig_display !== undefined) {
                    child.style.display = child.__gtp_orig_display;
                    delete child.__gtp_orig_display;
                } else if (child.style.display === 'none') {
                    child.style.removeProperty('display');
                }
                if (child.style.position === 'absolute') child.style.removeProperty('position');
                if (child.style.width === '1px') child.style.removeProperty('width');
                if (child.style.height === '1px') child.style.removeProperty('height');
                if (child.style.maxHeight === '1px') child.style.removeProperty('max-height');
                if (child.style.opacity === '0') child.style.removeProperty('opacity');
                if (child.style.pointerEvents === 'none') child.style.removeProperty('pointer-events');
                if (child.style.zIndex === '-1') child.style.removeProperty('z-index');
            });
        }

        if (__gtp_cached_orig_scroll_el && __gtp_cached_orig_scroll_el.__gtp_orig_style) {
            const s = __gtp_cached_orig_scroll_el.style;
            const o = __gtp_cached_orig_scroll_el.__gtp_orig_style;
            s.position = o.position || '';
            s.width = o.width || '';
            s.opacity = o.opacity || '';
            s.height = o.height || '';
            s.maxHeight = o.maxHeight || '';
            s.overflow = o.overflow || '';
            s.margin = o.margin || '';
            s.padding = o.padding || '';
            s.border = o.border || '';
            s.pointerEvents = o.pointerEvents || '';
            s.zIndex = o.zIndex || '';
            delete __gtp_cached_orig_scroll_el.__gtp_orig_style;
        }

        __gtp_cached_optimized_btns = [];
        __gtp_cached_detected_regions = [];
        __gtp_cached_common_parent = null;
        __gtp_cached_orig_scroll_el = null;
    }

    /**
     * 예약 섹션의 첫 시작 라벨('신청구분', '예약/대기', '신청일자' 등) 정밀 탐색
     */
    let __gtpResvLabelCache = null;
    function findReservationLabel() {
        // ⚡ 성능: 지난번에 찾은 라벨이 아직 화면에 있으면 그대로 사용 (기간 조회 때 수만 개 칸을 다시 훑지 않게)
        if (__gtpResvLabelCache && __gtpResvLabelCache.isConnected) return __gtpResvLabelCache;
        const found = findReservationLabelScan_();
        if (found) __gtpResvLabelCache = found;
        return found;
    }
    function findReservationLabelScan_() {
        // 레이아웃을 강제하지 않는 textContent 로 먼저 거름
        const quick = (el, word) => { const q = el.textContent || ""; return q.length <= 40 && q.indexOf(word.charAt(0)) !== -1; };
        const all = Array.from(document.querySelectorAll('th, td, label, div, span, p, b, strong, dt, dd, button, a'))
            .filter(el => {
                if (el.children.length > 2 || !quick(el, '신')) return false;
                const t = (el.innerText || el.textContent || '').trim().replace(/[\s\-_/]/g, '');
                return t === '신청구분' || t.startsWith('신청구분');
            });
        if (all.length > 0) return all[0];

        const btns = Array.from(document.querySelectorAll('button, .btn, a, [role="button"], span'))
            .filter(el => {
                if (!quick(el, '예')) return false;
                const t = (el.innerText || el.textContent || '').trim().replace(/[\s\-_/]/g, '');
                return t === '예약/대기' || t === '예약대기';
            });
        if (btns.length > 0) return btns[0];

        const dateLabels = Array.from(document.querySelectorAll('th, td, label, div, span, p, b, strong'))
            .filter(el => {
                if (el.children.length > 2 || !quick(el, '신')) return false;
                const t = (el.innerText || el.textContent || '').trim().replace(/[\s\-_/]/g, '');
                return t === '신청일자' || t.startsWith('신청일자');
            });
        return dateLabels.length > 0 ? dateLabels[0] : null;
    }

    /**
     * 예약 섹션 최하단 요소 탐색 ('매니저비고', '조건선택', '캐디유무', '[예약신청]', '[대기신청]' 등)
     */
    function findReservationBottomElement() {
        const candidates = Array.from(document.querySelectorAll('button, input[type="submit"], input[type="button"], a, textarea, th, td, label'))
            .filter(el => {
                const t = (el.innerText || el.textContent || el.value || '').trim().replace(/\s+/g, '');
                return t === '매니저비고' || t === '조건선택' || t === '캐디유무' || (t.includes('예약신청') && !t.includes('예약/대기/홍보')) || (t.includes('대기신청') && !t.includes('확정타임/대기신청'));
            });
        if (candidates.length === 0) return null;

        let best = candidates[0];
        let maxTop = -1;
        for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            if (rect.bottom > maxTop) {
                maxTop = rect.bottom;
                best = el;
            }
        }
        return best;
    }

    /**
     * 예약 섹션을 이루는 모든 직계 블록('신청구분'부터 '매니저비고'/하단 버튼까지) 정밀 수집
     */
    function findReservationSectionBlocks(rowContainer) {
        const startEl = findReservationLabel();
        if (!startEl) return [];

        const bottomEl = findReservationBottomElement();
        const topTable = rowContainer ? (rowContainer.closest('table') || rowContainer) : null;

        let topBlock = topTable;
        while (topBlock && topBlock.parentElement && 
               topBlock.parentElement !== document.body && 
               topBlock.parentElement.tagName !== 'FORM' && 
               (!topBlock.parentElement.id || !topBlock.parentElement.id.includes('form')) && 
               topBlock.parentElement.children.length === 1) {
            topBlock = topBlock.parentElement;
        }

        const commonParent = topBlock ? topBlock.parentElement : (startEl.closest('form, div[class*="content"]') || document.body);

        // commonParent의 직계 자식 중 startEl을 포함하는 블록 찾기
        let startBlock = startEl;
        while (startBlock && startBlock.parentElement && startBlock.parentElement !== commonParent) {
            startBlock = startBlock.parentElement;
        }

        // commonParent의 직계 자식 중 bottomEl을 포함하는 블록 찾기
        let endBlock = bottomEl || startEl;
        while (endBlock && endBlock.parentElement && endBlock.parentElement !== commonParent) {
            endBlock = endBlock.parentElement;
        }

        if (!startBlock || startBlock.parentElement !== commonParent) {
            const single = startEl.closest('table, div[class*="content"], div[class*="main"], div') || startEl;
            return [single];
        }

        if (!endBlock || endBlock.parentElement !== commonParent) {
            endBlock = startBlock;
        }

        // commonParent 내에서 startBlock부터 endBlock까지의 모든 직계 형제 수집
        const blocks = [];
        let cur = startBlock;
        while (cur) {
            if (cur.id !== 'gtp_smart_course_wrapper' && cur !== topBlock && !cur.contains(topBlock)) {
                blocks.push(cur);
            }
            if (cur === endBlock) break;
            cur = cur.nextElementSibling;
        }

        return blocks.length > 0 ? blocks : [startBlock];
    }
    const findReservationSectionBlock = (rowContainer) => {
        const blocks = findReservationSectionBlocks(rowContainer);
        return blocks.length > 0 ? blocks[0] : null;
    };
    const findReservationSectionContainer = findReservationSectionBlock;
    const findReservationSectionStart = findReservationSectionBlock;

    /**
     * 중단 예약 신청란(신청일자 ~ 매니저비고 및 상/하단 버튼)의 좌측 입력칸(2열)을 넓히고
     * [복사] / [+ 추가] / [삭제] / [타임리셋] 버튼을 각 줄 우측에 1줄로 정렬하여 상하 높이를 대폭 축소
     */
    // 예약 폼 2열 폭 = 가장 긴 줄(라디오/입력 + 우측 복사·삭제 버튼)이 한 줄로 들어가는 최소 폭
    function gtpFitResvCol2(block, rowPairs) {
        const pairs = (rowPairs || []).filter(p => p.col2 && p.col2.tagName === 'TD');
        if (!pairs.length) return;
        const tables = Array.from(new Set(pairs.map(p => p.col2.closest('table')).filter(Boolean)));
        const setW = (el, w) => {
            el.style.setProperty('width', w, 'important');
            el.style.setProperty('min-width', w, 'important');
            el.style.setProperty('max-width', w === 'auto' ? 'none' : w, 'important');
        };
        const col2Cols = tables.map(t => Array.from(t.querySelectorAll('col'))[1]).filter(Boolean);
        // ⚡ 성능: 폼 내용·화면 폭·배율이 같으면 지난번 측정값 그대로 사용 (측정은 화면 전체를 다시 계산하게 해서 기간 조회 때 매우 느림)
        const cacheKey = pairs.length + '|' + (document.body.style.zoom || '') + '|' + pairs.map(p => (p.col2.textContent || '').replace(/\s+/g, '').length).join(',');
        if (__gtpFitCol2Cache && __gtpFitCol2Cache.key === cacheKey) {
            const pxC = __gtpFitCol2Cache.px;
            pairs.forEach(p => { if (p.col2.style.width !== pxC) setW(p.col2, pxC); });
            col2Cols.forEach(c => { if (c.style.width !== pxC) setW(c, pxC); });
            gtpFitResvCol3(pairs, tables);
            return;
        }
        // 넓게 펼쳐서 줄바꿈 없는 상태로 측정
        pairs.forEach(p => setW(p.col2, '1400px'));
        col2Cols.forEach(c => setW(c, '1400px'));
        let need = 0;
        pairs.forEach(({ col2 }) => {
            const cr = col2.getBoundingClientRect();
            if (cr.width < 10) return;
            const k = (col2.offsetWidth > 0 ? cr.width / col2.offsetWidth : 1) || 1; // 화면 배율(zoom) 보정
            const cs = getComputedStyle(col2);
            const left = cr.left + (parseFloat(cs.paddingLeft) || 0);
            const isAction = (el) => {
                const a = el.closest ? el.closest('a, button, .btn') : null;
                return !!(a && col2.contains(a) && getComputedStyle(a).float === 'right');
            };
            let right = left, floats = 0;
            Array.from(col2.querySelectorAll('a, button, .btn')).forEach(b => {
                if (getComputedStyle(b).float !== 'right') return;
                const bs = getComputedStyle(b);
                floats += b.getBoundingClientRect().width + (parseFloat(bs.marginLeft) || 0) + (parseFloat(bs.marginRight) || 0);
            });
            const walker = document.createTreeWalker(col2, NodeFilter.SHOW_TEXT);
            let n;
            while ((n = walker.nextNode())) {
                if (!n.nodeValue.trim() || !n.parentElement || isAction(n.parentElement)) continue;
                const rg = document.createRange(); rg.selectNodeContents(n);
                Array.from(rg.getClientRects()).forEach(r => { if (r.width > 0) right = Math.max(right, r.right); });
            }
            col2.querySelectorAll('input, select').forEach(el => {
                if (isAction(el) || el.type === 'hidden') return;
                const r = el.getBoundingClientRect();
                if (r.width > 0) right = Math.max(right, r.right);
            });
            const w = (right - left) / k + floats / k + 12 + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
            need = Math.max(need, w);
        });
        if (need < 200) { // 숨겨진 상태 등 측정 불가: 원래대로
            pairs.forEach(p => setW(p.col2, 'auto'));
            col2Cols.forEach(c => setW(c, 'auto'));
            return;
        }
        const px = Math.ceil(Math.min(need, 1000)) + 'px';
        __gtpFitCol2Cache = { key: cacheKey, px };
        pairs.forEach(p => setW(p.col2, px));
        col2Cols.forEach(c => setW(c, px));
        gtpFitResvCol3(pairs, tables);
    }
    let __gtpFitCol2Cache = null;
    // 3열(구장명)은 남는 폭 전부. 긴 이름은 줄바꿈
    function gtpFitResvCol3(pairs, tables) {
        pairs.forEach(p => {
            if (!p.col3) return;
            p.col3.style.setProperty('width', 'auto', 'important');
            p.col3.style.setProperty('max-width', 'none', 'important');
            p.col3.style.setProperty('white-space', 'normal', 'important');
        });
        tables.forEach(t => {
            const c3 = Array.from(t.querySelectorAll('col'))[2];
            if (c3) { c3.style.setProperty('width', 'auto', 'important'); c3.style.setProperty('max-width', 'none', 'important'); }
        });
    }

    function compactGolftopReservationForm(resvBlocks) {
        if (!resvBlocks || resvBlocks.length === 0) return;

        const markCompacted = (el) => {
            if (el && el.dataset) el.dataset.gtpResvCompacted = 'true';
        };

        const RESV_ROW_LABELS = [
            '신청일자', '광고유/무', '광고유무', '결제구분', '희망시간',
            '현장결제', '선결제', '인원', '요청성별', '예약자명',
            '연락처', '조건선택', '캐디유무', '매니저비고'
        ];

        resvBlocks.forEach(block => {
            if (!block) return;

            // 1) 테이블 및 colgroup 열 너비 재조정 (1열 라벨 축소, 2열 입력/옵션칸 대폭 확장, 3열 구장명 여백 축소)
            Array.from(block.querySelectorAll('table')).forEach(table => {
                markCompacted(table);
                table.style.setProperty('width', '100%', 'important');
                table.style.setProperty('table-layout', 'auto', 'important');
                table.style.setProperty('border-collapse', 'collapse', 'important');

                const cols = Array.from(table.querySelectorAll('colgroup > col, col'));
                if (cols.length >= 2) {
                    markCompacted(cols[0]);
                    cols[0].removeAttribute('width');
                    cols[0].style.setProperty('width', '74px', 'important');
                    cols[0].style.setProperty('min-width', '70px', 'important');
                    cols[0].style.setProperty('max-width', '80px', 'important');

                    markCompacted(cols[1]);
                    cols[1].removeAttribute('width');
                    cols[1].style.setProperty('width', 'auto', 'important');
                    cols[1].style.setProperty('min-width', '470px', 'important');
                    cols[1].style.setProperty('max-width', 'none', 'important');

                    if (cols[2]) {
                        markCompacted(cols[2]);
                        cols[2].removeAttribute('width');
                        cols[2].style.setProperty('width', 'auto', 'important');
                        cols[2].style.setProperty('min-width', '70px', 'important');
                        cols[2].style.setProperty('max-width', 'none', 'important');
                    }
                }
            });

            // 2) 예약 폼 행(tr 또는 div 행) 수집
            const rowPairs = [];
            const seenCol2 = new Set();

            Array.from(block.querySelectorAll('tr')).forEach(tr => {
                const cells = Array.from(tr.children).filter(c => c.tagName === 'TH' || c.tagName === 'TD');
                if (cells.length >= 2) {
                    const rowLabel = (cells[0].textContent || '').trim().replace(/\s+/g, '');
                    seenCol2.add(cells[1]);
                    rowPairs.push({ rowEl: tr, col1: cells[0], col2: cells[1], col3: cells[2] || null, rowLabel });
                }
            });

            Array.from(block.querySelectorAll('th, td, dt, div, span, label, p, b, strong')).forEach(el => {
                if (el.children.length > 2) return;
                const clean = (el.textContent || '').trim().replace(/\s+/g, '');
                if (!RESV_ROW_LABELS.includes(clean)) return;

                let col1 = el;
                while (col1.parentElement && col1.parentElement !== block) {
                    const p = col1.parentElement;
                    const pClean = (p.textContent || '').trim().replace(/\s+/g, '');
                    const pHasCtrl = p.querySelector('input, select, textarea, button');
                    if (pClean === clean && !pHasCtrl) {
                        col1 = p;
                    } else {
                        break;
                    }
                }
                const rowEl = col1.parentElement;
                if (!rowEl || rowEl === block) return;
                const col2 = col1.nextElementSibling;
                if (!col2 || seenCol2.has(col2)) return;
                seenCol2.add(col2);
                const col3 = col2.nextElementSibling || null;
                rowPairs.push({ rowEl, col1, col2, col3, rowLabel: clean });
            });

            // 3) 각 행의 열 폭 및 우측 액션 버튼([복사], [+ 추가], [삭제], [타임리셋]) 1줄 정렬 처리
            rowPairs.forEach(({ rowEl, col1, col2, col3 }) => {
                markCompacted(rowEl);
                rowEl.removeAttribute('height');
                rowEl.style.setProperty('height', 'auto', 'important');
                rowEl.style.setProperty('min-height', '0px', 'important');
                if (rowEl.tagName !== 'TR') {
                    const rCs = getComputedStyle(rowEl);
                    if (rCs.display === 'flex' || rCs.display === 'grid') {
                        rowEl.style.setProperty('display', 'flex', 'important');
                        rowEl.style.setProperty('flex-direction', 'row', 'important');
                        rowEl.style.setProperty('flex-wrap', 'nowrap', 'important');
                    }
                }

                markCompacted(col1);
                col1.removeAttribute('width');
                col1.style.setProperty('width', '74px', 'important');
                col1.style.setProperty('min-width', '70px', 'important');
                col1.style.setProperty('max-width', '80px', 'important');
                col1.style.setProperty('flex', '0 0 74px', 'important');
                col1.style.setProperty('padding', '2px 5px', 'important');
                col1.style.setProperty('line-height', '1.15', 'important');
                col1.style.setProperty('white-space', 'nowrap', 'important');

                markCompacted(col2);
                col2.removeAttribute('width');
                col2.style.setProperty('width', 'auto', 'important');
                col2.style.setProperty('min-width', '470px', 'important');
                col2.style.setProperty('max-width', 'none', 'important');
                col2.style.setProperty('flex', '1 1 495px', 'important');
                col2.style.setProperty('padding', '1px 5px', 'important');
                col2.style.setProperty('line-height', '1.15', 'important');

                if (col3) {
                    markCompacted(col3);
                    col3.removeAttribute('width');
                    col3.style.setProperty('width', 'auto', 'important');
                    col3.style.setProperty('white-space', 'normal', 'important');
                    col3.style.setProperty('min-width', '70px', 'important');
                    col3.style.setProperty('max-width', 'none', 'important');
                    col3.style.setProperty('flex', '0 1 90px', 'important');
                    col3.style.setProperty('padding', '1px 5px', 'important');
                    col3.style.setProperty('line-height', '1.15', 'important');
                }

                // col2 내부의 강제 줄바꿈(<br>) 제거
                Array.from(col2.querySelectorAll('br')).forEach(br => {
                    markCompacted(br);
                    br.style.setProperty('display', 'none', 'important');
                });

                // col2 내부의 우측 액션 버튼([복사], [+ 추가], [삭제], [타임리셋]) 탐색 및 슬림화
                const actionBtns = Array.from(col2.querySelectorAll('button, a, input[type="button"], .btn, [role="button"]')).filter(b => {
                    const t = (b.textContent || b.value || '').trim().replace(/\s+/g, '');
                    return t.includes('복사') || t.includes('추가') || t.includes('삭제') || t.includes('타임리셋') || t.includes('리셋');
                });

                // col2 내부의 라벨/스팬 좌우 간격 타이트하게 압축 (요청성별·캐디유무 등 6개 라디오도 1줄에 모두 들어가도록)
                Array.from(col2.querySelectorAll('label, span')).forEach(ls => {
                    if (actionBtns.includes(ls) || actionBtns.some(b => b.contains(ls))) return;
                    markCompacted(ls);
                    ls.style.setProperty('margin-right', '3px', 'important');
                    ls.style.setProperty('margin-left', '0px', 'important');
                    ls.style.setProperty('padding-right', '0px', 'important');
                    ls.style.setProperty('padding-left', '0px', 'important');
                });

                actionBtns.forEach(btn => {
                    markCompacted(btn);
                    btn.style.setProperty('height', '20px', 'important');
                    btn.style.setProperty('min-height', '20px', 'important');
                    btn.style.setProperty('padding', '1px 6px', 'important');
                    btn.style.setProperty('font-size', '11.5px', 'important');
                    btn.style.setProperty('line-height', '1', 'important');
                    btn.style.setProperty('margin-top', '0px', 'important');
                    btn.style.setProperty('margin-bottom', '0px', 'important');
                    btn.style.setProperty('white-space', 'nowrap', 'important');
                    btn.style.setProperty('flex-shrink', '0', 'important');
                    btn.style.setProperty('display', 'inline-flex', 'important');
                    btn.style.setProperty('align-items', 'center', 'important');
                    btn.style.setProperty('justify-content', 'center', 'important');
                });

                const ta = col2.querySelector('textarea');
                if (ta) {
                    markCompacted(ta);
                    ta.style.setProperty('height', '24px', 'important');
                    ta.style.setProperty('min-height', '24px', 'important');
                    ta.style.setProperty('max-height', '30px', 'important');
                    ta.style.setProperty('width', 'calc(100% - 62px)', 'important');
                    ta.style.setProperty('max-width', '400px', 'important');
                    ta.style.setProperty('padding', '2px 6px', 'important');
                    ta.style.setProperty('vertical-align', 'middle', 'important');
                }

                const innerFlex = (col2.tagName !== 'TD' && col2.tagName !== 'TH')
                    ? col2
                    : (col2.children.length === 1 && col2.firstElementChild.tagName === 'DIV' ? col2.firstElementChild : null);

                if (innerFlex) {
                    markCompacted(innerFlex);
                    innerFlex.style.setProperty('display', 'flex', 'important');
                    innerFlex.style.setProperty('flex-direction', 'row', 'important');
                    innerFlex.style.setProperty('flex-wrap', 'nowrap', 'important');
                    innerFlex.style.setProperty('align-items', 'center', 'important');
                    innerFlex.style.setProperty('justify-content', 'flex-start', 'important');
                    innerFlex.style.setProperty('gap', '4px', 'important');
                    innerFlex.style.setProperty('width', '100%', 'important');

                    let firstRightAssigned = false;
                    Array.from(innerFlex.children).forEach(ch => {
                        if (ch.tagName === 'BR') return;
                        const isBtnOrBtnWrap = actionBtns.includes(ch) || (actionBtns.some(b => ch.contains(b)) && !ch.querySelector('input[type="radio"], input[type="checkbox"], input[type="text"], input[type="number"], input[type="tel"], select, textarea'));
                        if (isBtnOrBtnWrap) {
                            markCompacted(ch);
                            ch.style.setProperty('flex', '0 0 auto', 'important');
                            ch.style.setProperty('display', 'inline-flex', 'important');
                            ch.style.setProperty('align-items', 'center', 'important');
                            ch.style.setProperty('gap', '3px', 'important');
                            ch.style.setProperty('margin-top', '0px', 'important');
                            ch.style.setProperty('margin-bottom', '0px', 'important');
                            if (!firstRightAssigned) {
                                ch.style.setProperty('margin-left', 'auto', 'important');
                                firstRightAssigned = true;
                            }
                        } else if (ch.tagName === 'DIV' || ch.tagName === 'P' || ch.tagName === 'SPAN') {
                            markCompacted(ch);
                            ch.style.setProperty('display', 'inline-flex', 'important');
                            ch.style.setProperty('flex-direction', 'row', 'important');
                            ch.style.setProperty('flex-wrap', 'wrap', 'important');
                            ch.style.setProperty('align-items', 'center', 'important');
                            ch.style.setProperty('gap', '2px 5px', 'important');
                            ch.style.setProperty('flex', '0 1 auto', 'important');
                            ch.style.setProperty('min-width', '0px', 'important');
                            ch.style.setProperty('width', 'auto', 'important');
                            ch.style.setProperty('margin', '0px', 'important');
                            ch.style.setProperty('padding', '0px', 'important');
                        }
                    });
                } else {
                    // col2가 TD이고 직계 자식이 여러 개인 경우: 내부 블록 div를 inline-flex화하고 우측 버튼을 같은 줄 우측에 배치
                    const reserveRightPx = actionBtns.length > 1 ? 112 : 58;
                    Array.from(col2.children).forEach(ch => {
                        if (ch.tagName === 'BR') return;
                        const isBtnOrBtnWrap = actionBtns.includes(ch) || (actionBtns.some(b => ch.contains(b)) && !ch.querySelector('input[type="radio"], input[type="checkbox"], input[type="text"], input[type="number"], input[type="tel"], select, textarea'));
                        if (isBtnOrBtnWrap && (ch.tagName === 'DIV' || ch.tagName === 'P' || ch.tagName === 'SPAN')) {
                            markCompacted(ch);
                            ch.style.setProperty('display', 'inline-flex', 'important');
                            ch.style.setProperty('align-items', 'center', 'important');
                            ch.style.setProperty('gap', '3px', 'important');
                            ch.style.setProperty('width', 'auto', 'important');
                            ch.style.setProperty('float', 'right', 'important');
                            ch.style.setProperty('vertical-align', 'middle', 'important');
                            ch.style.setProperty('margin', '0px', 'important');
                            ch.style.setProperty('padding', '0px', 'important');
                        } else if (!isBtnOrBtnWrap && (ch.tagName === 'DIV' || ch.tagName === 'P')) {
                            markCompacted(ch);
                            ch.style.setProperty('display', 'inline-flex', 'important');
                            ch.style.setProperty('flex-direction', 'row', 'important');
                            ch.style.setProperty('flex-wrap', 'wrap', 'important');
                            ch.style.setProperty('align-items', 'center', 'important');
                            ch.style.setProperty('gap', '2px 5px', 'important');
                            ch.style.setProperty('width', 'auto', 'important');
                            ch.style.setProperty('max-width', `calc(100% - ${reserveRightPx}px)`, 'important');
                            ch.style.setProperty('vertical-align', 'middle', 'important');
                            ch.style.setProperty('margin', '0px', 'important');
                            ch.style.setProperty('padding', '0px', 'important');
                        }
                    });

                    if (actionBtns.length === 1 && actionBtns[0].parentElement === col2) {
                        actionBtns[0].style.setProperty('float', 'right', 'important');
                        actionBtns[0].style.setProperty('margin-right', '3px', 'important'); // 복사 버튼 세로 줄맞춤
                    } else if (actionBtns.length === 2 && actionBtns[0].parentElement === col2 && actionBtns[1].parentElement === col2) {
                        actionBtns[1].style.setProperty('float', 'right', 'important');
                        actionBtns[0].style.setProperty('float', 'right', 'important');
                        actionBtns[0].style.setProperty('margin-right', '3px', 'important');
                        actionBtns[1].style.setProperty('margin-right', '6px', 'important');
                    }
                }
            });

            // 3-1) 2열(입력칸) 폭을 "모든 줄이 한 줄로 들어가는 최소 폭"으로 맞추고, 나머지는 3열(구장명)에 준다 (2026-12-03 사용자 요청)
            try { gtpFitResvCol2(block, rowPairs); } catch (e) {}

            // 4) 상단 '신청 구분' 바 및 하단 '[예약신청] [대기신청]' 버튼 영역 상하 여백/높이 슬림화
            Array.from(block.querySelectorAll('button, input[type="submit"], input[type="button"], a, .btn')).forEach(btn => {
                const t = (btn.textContent || btn.value || '').trim().replace(/\s+/g, '');
                if (t === '예약/대기' || t === '홍보' || t.includes('초기화') || t === '예약신청' || t === '대기신청') {
                    markCompacted(btn);
                    btn.style.setProperty('height', '26px', 'important');
                    btn.style.setProperty('min-height', '26px', 'important');
                    btn.style.setProperty('padding', '2px 12px', 'important');
                    btn.style.setProperty('font-size', '12.5px', 'important');
                    btn.style.setProperty('line-height', '1.1', 'important');
                    btn.style.setProperty('margin-top', '0px', 'important');
                    btn.style.setProperty('margin-bottom', '0px', 'important');

                    const p = btn.parentElement;
                    if (p && p !== block && !p.querySelector('table')) {
                        markCompacted(p);
                        p.style.setProperty('padding-top', '2px', 'important');
                        p.style.setProperty('padding-bottom', '2px', 'important');
                        p.style.setProperty('margin-top', '2px', 'important');
                        p.style.setProperty('margin-bottom', '2px', 'important');
                        p.style.setProperty('min-height', '0px', 'important');
                    }
                }
            });

            const bottomEl = findReservationBottomElement();
            if (bottomEl && block.contains(bottomEl)) {
                let cur = bottomEl.parentElement;
                while (cur && cur !== block) {
                    markCompacted(cur);
                    cur.style.setProperty('padding-top', '2px', 'important');
                    cur.style.setProperty('padding-bottom', '3px', 'important');
                    cur.style.setProperty('margin-bottom', '0px', 'important');
                    cur.style.setProperty('min-height', '0px', 'important');
                    cur = cur.parentElement;
                }
            }
        });
    }

    /**
     * 상단, 중단(골프장선택 3열 그리드), 하단(예약신청란) 섹션을 물리적으로 밀착 재배치
     * - [상단]: 📅 달력 / 🔍 잔여타임 필터 / 📝 특이사항 내용 (높이 235px)
     * - [중단]: ⛳ 골프장 선택 (지역별 3열 그리드)
     * - [하단]: 📋 예약 신청란 전체 ('신청구분' ~ '매니저비고' / 하단 버튼)
     * -> 상단과 중단 사이, 중단과 하단 사이의 빈 공간/여백을 4px로 완전 제거!
     */
    function reorganizeGolftopSections(rowContainer, colCourse) {
        if (!rowContainer) return null;

        const topTable = rowContainer.closest('table') || rowContainer;
        let topBlock = topTable;
        while (topBlock.parentElement && 
               topBlock.parentElement !== document.body && 
               topBlock.parentElement.tagName !== 'FORM' && 
               (!topBlock.parentElement.id || !topBlock.parentElement.id.includes('form')) && 
               topBlock.parentElement.children.length === 1) {
            topBlock = topBlock.parentElement;
        }

        const commonParent = topBlock.parentElement || document.body;

        // 1. colCourse 래퍼 생성 및 보존
        let wrapper = null;
        if (colCourse) {
            if (!colCourse.__gtp_orig_parent) {
                colCourse.__gtp_orig_parent = colCourse.parentElement;
                colCourse.__gtp_orig_next = colCourse.nextSibling;
            }
            wrapper = colCourse.closest('#gtp_smart_course_wrapper');
            if (!wrapper) {
                wrapper = document.createElement('div');
                wrapper.id = 'gtp_smart_course_wrapper';
                wrapper.appendChild(colCourse);
            }
        }

        // 2. 예약 섹션 전체 블록들 정밀 탐색
        const resvBlocks = findReservationSectionBlocks(rowContainer);
        __gtp_cached_resv_blocks = resvBlocks;

        // 3. [중단] 골프장 선택 목록(wrapper)을 topBlock 바로 뒤로 먼저 밀착 이동 (상단 바로 밑에 배치!)
        let lastInserted = topBlock;
        if (wrapper) {
            if (lastInserted.nextElementSibling !== wrapper) {
                lastInserted.insertAdjacentElement('afterend', wrapper);
            }
            wrapper.style.setProperty('clear', 'both', 'important');
            wrapper.style.setProperty('position', 'relative', 'important');
            if (!wrapper.dataset.gtpGapCollapsed) wrapper.style.setProperty('margin-top', '2px', 'important');
            wrapper.style.setProperty('margin-bottom', '2px', 'important');
            wrapper.style.setProperty('padding', '4px 6px', 'important');
            wrapper.style.setProperty('display', 'block', 'important');
            wrapper.style.setProperty('visibility', 'visible', 'important');
            lastInserted = wrapper;
        }

        // 4. [하단] 예약 신청란 블록들을 골프장 선택 목록(wrapper) 바로 뒤로 순서대로 밀착 이동
        resvBlocks.forEach(block => {
            if (!block.__gtp_orig_parent) {
                block.__gtp_orig_parent = block.parentElement;
                block.__gtp_orig_next = block.nextSibling;
            }
            if (lastInserted.nextElementSibling !== block) {
                lastInserted.insertAdjacentElement('afterend', block);
            }
            block.classList.add('gtp-smart-resv-container');
            block.style.setProperty('clear', 'both', 'important');
            block.style.setProperty('position', 'relative', 'important');
            if (!block.dataset.gtpGapCollapsed) block.style.setProperty('margin-top', '2px', 'important');
            block.style.setProperty('margin-bottom', '4px', 'important');
            block.style.setProperty('padding-top', '0px', 'important');
            block.style.setProperty('padding-bottom', '0px', 'important');
            block.style.setProperty('display', 'block', 'important');
            block.style.setProperty('visibility', 'visible', 'important');

            // 내부 숨겨진 요소 가시성 100% 보장
            Array.from(block.querySelectorAll('tr, td, th, div, table, button, input, select, label')).forEach(el => {
                if (el.style.display === 'none') {
                    el.style.removeProperty('display');
                }
                if (el.style.visibility === 'hidden') {
                    el.style.removeProperty('visibility');
                }
            });

            lastInserted = block;
        });

        // 5. 공통 부모 내의 남겨진 빈 스페이서/공백 요소 완전 숨김
        if (commonParent) {
            Array.from(commonParent.children).forEach(child => {
                if (child !== topBlock && !resvBlocks.includes(child) && child !== wrapper) {
                    const hasControls = child.querySelector('input, button, select, a, textarea');
                    const txt = (child.innerText || child.textContent || '').trim();
                    if (!hasControls && txt.length < 5) {
                        child.style.setProperty('display', 'none', 'important');
                        child.style.setProperty('height', '0px', 'important');
                        child.style.setProperty('margin', '0px', 'important');
                        child.style.setProperty('padding', '0px', 'important');
                    }
                }
            });
        }

        // 6. 하단 예약 신청란 가로 확장 및 상하 압축 후 실측 기반 여백 제거
        compactGolftopReservationForm(resvBlocks);
        collapseTopMiddleGap(rowContainer, topBlock, resvBlocks);

        console.log("[골프탑 스마트뷰] ✅ 3단 섹션 밀착 배치 완료 (상단 -> 중단:골프장선택 -> 하단:예약신청란)");
        return { topBlock, resvBlocks, wrapper };
    }
    const relocateCourseColumnToMiddle = reorganizeGolftopSections;

    const GTP_BASE_DESIGN_WIDTH = 1580;
    let __gtp_resize_listener_attached = false;
    let __gtp_pinch_listener_attached = false;
    let __gtp_user_pinch_scale = 1.0;
    let __gtp_is_pinching = false;
    let __gtp_last_client_width = 0;

    /**
     * 모바일 브라우저에서 핀치줌(확대) 및 핀치아웃(축소)이 가능하도록 viewport 메타태그 잠금 해제
     */
    function ensureGolftopPinchZoomViewport(enabled) {
        try {
            let vp = document.querySelector('meta[name="viewport"]');
            if (enabled) {
                if (!vp) {
                    vp = document.createElement('meta');
                    vp.name = 'viewport';
                    vp.dataset.gtpCreatedViewport = 'true';
                    if (document.head) document.head.appendChild(vp);
                } else if (vp.dataset.gtpOrigContent === undefined) {
                    vp.dataset.gtpOrigContent = vp.getAttribute('content') || '';
                }
                vp.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0, user-scalable=yes');
            } else if (vp) {
                if (vp.dataset.gtpCreatedViewport === 'true') {
                    vp.remove();
                } else if (vp.dataset.gtpOrigContent !== undefined) {
                    vp.setAttribute('content', vp.dataset.gtpOrigContent);
                    delete vp.dataset.gtpOrigContent;
                }
            }
        } catch (e) {}
    }

    /**
     * 모바일 터치 환경에서 네이티브 핀치줌이 막혀 있거나 1.0 이하로 더 줌아웃할 때도
     * 두 손가락 핀치 인/아웃으로 자유롭게 확대·축소할 수 있도록 지원
     */
    function initGolftopTouchPinchZoom() {
        if (__gtp_pinch_listener_attached) return;
        __gtp_pinch_listener_attached = true;

        let startDist = 0;
        let startPinchScale = 1.0;
        let startVvScale = 1.0;

        function getTouchDist(t1, t2) {
            const dx = t1.clientX - t2.clientX;
            const dy = t1.clientY - t2.clientY;
            return Math.hypot(dx, dy);
        }

        document.addEventListener('touchstart', (e) => {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            if (e.touches && e.touches.length === 2) {
                __gtp_is_pinching = true;
                startDist = getTouchDist(e.touches[0], e.touches[1]);
                startPinchScale = __gtp_user_pinch_scale;
                startVvScale = (window.visualViewport && window.visualViewport.scale) ? window.visualViewport.scale : 1.0;
            }
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (!__gtp_is_pinching || !e.touches || e.touches.length !== 2 || startDist <= 10) return;
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;

            const curDist = getTouchDist(e.touches[0], e.touches[1]);
            const ratio = curDist / startDist;
            const curVvScale = (window.visualViewport && window.visualViewport.scale) ? window.visualViewport.scale : 1.0;
            const nativeZoomChanged = Math.abs(curVvScale - startVvScale) > 0.04;

            // 네이티브 핀치줌이 동작하면 브라우저 기본 핀치 인/아웃(1.0~5.0)에 맡기고,
            // 네이티브 핀치줌이 막힌 환경에서만 1.0(화면 100% 꽉 참) ~ 3.5배 사이로 직접 배율 조절
            if (!nativeZoomChanged) {
                const nextScale = Math.max(1.0, Math.min(3.5, startPinchScale * ratio));
                if (Math.abs(nextScale - __gtp_user_pinch_scale) > 0.01) {
                    __gtp_user_pinch_scale = nextScale;
                    applyGolftopResponsiveScale(false);
                }
            } else if (__gtp_user_pinch_scale !== 1.0) {
                __gtp_user_pinch_scale = 1.0;
                applyGolftopResponsiveScale(false);
            }
        }, { passive: true });

        const endPinch = (e) => {
            if (!e.touches || e.touches.length < 2) {
                __gtp_is_pinching = false;
            }
        };
        document.addEventListener('touchend', endPinch, { passive: true });
        document.addEventListener('touchcancel', endPinch, { passive: true });
    }

    function getGolftopEffectiveDesignWidth() {
        const calBox = document.getElementById('gtp_smart_cal_box') || __gtp_cached_row;
        if (calBox) {
            const curZoom = parseFloat(document.body.style.zoom) || 1;
            const unzoomedLeft = calBox.getBoundingClientRect().left / curZoom;
            // 좌측 검정 사이드바가 접혀 있거나 모바일/분할화면 환경일 때
            // 기준 폭을 1200px로 최적화하여 레이아웃 비율을 완벽히 유지하면서
            // 모바일/폴드 화면의 모든 글자, 버튼, 테이블을 약 30% 더 크고 선명하게 확대 표시!
            if (unzoomedLeft >= 0 && unzoomedLeft < 140) {
                return 1150;
            }
        }
        const vw = document.documentElement.clientWidth || window.innerWidth || 1580;
        if (vw < 1350) {
            return 1150;
        }
        return 1400;
    }

    // applyGolftopResponsiveScale(false) 가 적용할 zoom 배율 (zoom 을 잠시 푼 상태에서 계산용)
    function gtpExpectedLayoutScale() {
        try {
            const designW = getGolftopEffectiveDesignWidth();
            const vw = document.documentElement.clientWidth || window.innerWidth || designW;
            const eff = __gtp_user_pinch_scale * getStoredGolftopZoomRatio();
            if (vw < designW || eff !== 1.0) {
                const baseScale = vw < designW ? Math.max(0.15, vw / designW) : 1.0;
                return Math.max(0.12, Math.min(4.0, baseScale * eff));
            }
        } catch (e) {}
        return 1;
    }

    /**
     * 창 크기(가로폭)에 맞춰 전체 레이아웃 모양은 그대로 유지하면서 비율(zoom)만 자동 축소/확대
     */
    function applyGolftopResponsiveScale(resetZoomOnly = false) {
        if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) {
            if (document.body) {
                document.body.style.removeProperty('zoom'); document.body.style.removeProperty('height');
                document.body.style.removeProperty('width');
                document.body.style.removeProperty('min-width');
                document.body.style.removeProperty('max-width');
            }
            document.documentElement.style.removeProperty('overflow-x');
            return;
        }

        const designW = getGolftopEffectiveDesignWidth();
        const vw = document.documentElement.clientWidth || window.innerWidth || designW;
        if (resetZoomOnly) {
            if (vw < designW) {
                document.body.style.setProperty('width', designW + 'px', 'important');
                document.body.style.setProperty('min-width', designW + 'px', 'important');
                document.body.style.setProperty('max-width', designW + 'px', 'important');
            } else {
                document.body.style.removeProperty('width');
                document.body.style.removeProperty('min-width');
                document.body.style.removeProperty('max-width');
            }
            document.body.style.removeProperty('zoom'); document.body.style.removeProperty('height');
            return;
        }

        document.documentElement.style.removeProperty('overflow-x');
        // ★ 모바일(특히 메시지와 분할화면)에선 100vh 가 '주소창이 숨었을 때' 높이라 실제 보이는 높이보다 큼
        //   → body 상자가 화면보다 길어져 맨 아래로 내리면 신청란 밑에 빈자리가 생김. 실제 보이는 높이(px)로 맞춤
        //   (입력 중 키보드가 올라와 높이가 줄 때는 resize 처리에서 건너뛰므로 여기 값이 키보드 높이로 줄지 않음)
        const viewH = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
        const heightFor = (s) => viewH > 100 ? (viewH / s).toFixed(2) + 'px' : (s === 1 ? '100vh' : 'calc(100vh / ' + s.toFixed(4) + ')');
        const customZoomRatio = getStoredGolftopZoomRatio();
        const effectiveUserScale = __gtp_user_pinch_scale * customZoomRatio;
        if (vw < designW || effectiveUserScale !== 1.0) {
            const baseScale = vw < designW ? Math.max(0.15, vw / designW) : 1.0;
            const scale = Math.max(0.12, Math.min(4.0, baseScale * effectiveUserScale));
            document.body.style.setProperty('width', designW + 'px', 'important');
            document.body.style.setProperty('min-width', designW + 'px', 'important');
            document.body.style.setProperty('max-width', designW + 'px', 'important');
            document.body.style.setProperty('zoom', scale.toFixed(4), 'important');
            document.documentElement.style.setProperty('--gtp-view-h', heightFor(Number(scale.toFixed(4)))); // 좁은 화면 왼쪽 아이콘 메뉴 높이용
            // 골프탑 body 는 화면 높이만큼의 스크롤 상자 → zoom 으로 줄면 아래가 비고 내용이 잘림. 줄인 비율만큼 키워 화면 높이를 꽉 채움
            document.body.style.setProperty('height', heightFor(Number(scale.toFixed(4))), 'important');
        } else {
            document.body.style.removeProperty('width');
            document.body.style.removeProperty('min-width');
            document.body.style.removeProperty('max-width');
            document.body.style.removeProperty('zoom');
            document.documentElement.style.removeProperty('--gtp-view-h');
            // 줄이지 않을 때도 body 스크롤 상자를 화면 높이에 맞춤 (높이 auto 면 상자가 화면보다 짧아져 아래가 잘림)
            document.body.style.setProperty('height', heightFor(1), 'important');
        }
    }

    /**
     * 컨테이너 내부에서 실제 화면에 보이는 콘텐츠(테두리 박스, 텍스트, 입력요소)의 최하단 Y좌표
     * - overflow로 잘린 부분, 숨김 요소, 빈 박스 높이는 제외
     */
    function computeVisibleContentBottom(container) {
        if (!container) return 0;
        let maxBottom = 0;
        const els = container.querySelectorAll('*');
        for (const el of els) {
            if (el.closest('#gtp_smart_course_wrapper')) continue;
            const rects = el.getClientRects();
            if (!rects || rects.length === 0) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) continue;
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;

            const isLeafContent = (el.children.length === 0 && (el.textContent || '').trim().length > 0) ||
                /^(INPUT|BUTTON|SELECT|TEXTAREA|IMG|LABEL)$/.test(el.tagName);
            const hasBorder = parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== 'none' &&
                cs.borderBottomColor !== 'transparent' && !/rgba\(\d+,\s*\d+,\s*\d+,\s*0\)/.test(cs.borderBottomColor);
            if (!isLeafContent && !hasBorder) continue;

            // overflow로 잘리는 조상 기준으로 클리핑
            let bottom = r.bottom;
            let p = el.parentElement;
            let clippedOut = false;
            while (p && p !== document.body) {
                const pcs = getComputedStyle(p);
                if (pcs.overflowY !== 'visible' || pcs.overflow === 'hidden') {
                    const pr = p.getBoundingClientRect();
                    if (r.top >= pr.bottom) { clippedOut = true; break; }
                    bottom = Math.min(bottom, pr.bottom);
                }
                if (p === container) break;
                p = p.parentElement;
            }
            if (clippedOut) continue;
            if (bottom > maxBottom) maxBottom = bottom;
        }
        return maxBottom;
    }

    /**
     * 상단 카드 행의 실제 하단 위치를 측정하여,
     * 1) 상단과 중단('골프장 선택') 사이를 4px 간격으로 밀착하고
     * 2) 중단('골프장 선택')과 하단('예약 신청란') 사이도 4px 간격으로 밀착
     */
    function collapseTopMiddleGap(rowContainer, topBlock, resvBlocks) {
        try {
            if (!document.body.classList.contains('gtp-smart-layout-active')) return;
            if (!rowContainer || !resvBlocks || resvBlocks.length === 0) return;
            const first = resvBlocks[0];
            if (!document.body.contains(first) || !document.body.contains(rowContainer)) return;

            // 1:1 픽셀 좌표계에서 정확한 간격 실측을 위해 일시적으로 zoom만 해제 (동일 프레임 내 복원)
            applyGolftopResponsiveScale(true);
            compactGolftopReservationForm(resvBlocks);

            const courseWrap = document.getElementById('gtp_smart_course_wrapper');
            const desired = 4;

            // 지난번 '화면 하단까지 늘리기'(5번) 효과를 먼저 되돌린 뒤 다시 잼
            if (courseWrap && courseWrap.dataset.gtpGrowExtra) {
                courseWrap.style.setProperty('margin-bottom', courseWrap.dataset.gtpGrowMb || '2px', 'important');
                delete courseWrap.dataset.gtpGrowExtra;
            }
            resvBlocks.forEach(b => {
                if (b && b.dataset && b.dataset.gtpGrowShift) {
                    b.style.removeProperty('transform');
                    delete b.dataset.gtpGrowShift;
                }
            });

            // 좌측 상단 3개 카드(달력, 필터, 특이사항)만의 하단 위치 측정 (우측 잔여타임 테이블 높이 영향 원천 차단)
            let rowBottom = 0;
            const topLeftCards = [
                document.getElementById('gtp_smart_cal_box'),
                document.getElementById('gtp_smart_filter_box'),
                rowContainer.querySelector('.gtp-smart-col-detail')
            ].filter(Boolean);
            topLeftCards.forEach(c => {
                const b = c.getBoundingClientRect().bottom;
                if (b > rowBottom) rowBottom = b;
            });
            if (!rowBottom) rowBottom = computeVisibleContentBottom(rowContainer) || rowContainer.getBoundingClientRect().bottom;

            // 1) 상단 조상 컨테이너 높이 실측 축소 (중단/하단 블록을 포함하지 않는 조상만)
            let anc = rowContainer.parentElement;
            while (anc && anc !== document.body) {
                if (resvBlocks.some(b => anc.contains(b)) || (courseWrap && anc.contains(courseWrap))) break;
                const r = anc.getBoundingClientRect();
                if (r.bottom > rowBottom + 4) {
                    const h = Math.max(0, Math.ceil(rowBottom - r.top + 2));
                    anc.dataset.gtpGapCollapsed = 'true';
                    anc.style.setProperty('height', h + 'px', 'important');
                    anc.style.setProperty('min-height', '0px', 'important');
                    anc.style.setProperty('max-height', h + 'px', 'important');
                    anc.style.setProperty('overflow', 'visible', 'important');
                    anc.style.setProperty('padding-bottom', '0px', 'important');
                    anc.style.setProperty('margin-bottom', '0px', 'important');
                }
                if (anc === topBlock) break;
                anc = anc.parentElement;
            }

            // 2) [중단: 골프장 선택] 그리드 높이 설정 및 상단 카드 바로 아래(4px 간격)로 밀착
            if (courseWrap && document.body.contains(courseWrap)) {
                let scrollAnc = courseWrap.parentElement;
                while (scrollAnc && scrollAnc !== document.body) {
                    const acs = getComputedStyle(scrollAnc);
                    if (acs.overflowY === 'hidden' || acs.overflow === 'hidden') {
                        scrollAnc.dataset.gtpGapCollapsed = 'true';
                        scrollAnc.style.setProperty('overflow-y', 'visible', 'important');
                        scrollAnc.style.setProperty('overflow', 'visible', 'important');
                    }
                    scrollAnc = scrollAnc.parentElement;
                }

                const gridContainer = document.getElementById('gtp_smart_regions_grid');
                if (gridContainer && document.body.contains(gridContainer)) {
                    const targetMaxH = 340;
                    gridContainer.dataset.gtpDynamicMaxH = String(targetMaxH);
                    gridContainer.style.setProperty('max-height', targetMaxH + 'px', 'important');
                    gridContainer.style.setProperty('height', 'auto', 'important');
                    gridContainer.style.setProperty('overflow-y', 'auto', 'important');
                    gridContainer.style.setProperty('-webkit-overflow-scrolling', 'touch', 'important');
                    gridContainer.style.setProperty('overscroll-behavior-y', 'contain', 'important');
                    gridContainer.style.setProperty('touch-action', 'pan-x pan-y pinch-zoom', 'important');
                    gridContainer.style.setProperty('padding-bottom', '16px', 'important');
                }

                let cGap = courseWrap.getBoundingClientRect().top - rowBottom;
                for (let i = 0; i < 4 && Math.abs(cGap - desired) > 1; i++) {
                    const curM = parseFloat(getComputedStyle(courseWrap).marginTop) || 0;
                    const newM = Math.round(curM - (cGap - desired));
                    courseWrap.dataset.gtpGapCollapsed = 'true';
                    courseWrap.style.setProperty('margin-top', newM + 'px', 'important');
                    courseWrap.style.setProperty('position', 'relative', 'important');
                    courseWrap.style.setProperty('z-index', '10', 'important');
                    cGap = courseWrap.getBoundingClientRect().top - rowBottom;
                }
            }

            // 3) [하단: 예약 신청란]을 중단('골프장 선택') 바로 아래(4px 간격)로 밀착
            const midBottom = (courseWrap && document.body.contains(courseWrap))
                ? courseWrap.getBoundingClientRect().bottom
                : rowBottom;

            const startEl = findReservationLabel();
            let card = first;
            if (startEl && first.contains(startEl) && startEl !== first) {
                const labelTop = startEl.getBoundingClientRect().top;
                let p = startEl;
                card = startEl;
                while (p && p !== first) {
                    const t = p.getBoundingClientRect().top;
                    if (t >= labelTop - 30) card = p; else break;
                    p = p.parentElement;
                }
                // 카드 ~ 블록 사이 조상들의 빈 형제/상단 패딩 제거
                let c = card;
                while (c && c !== first) {
                    let prev = c.previousElementSibling;
                    while (prev) {
                        const hasCtrl = prev.querySelector('input, button, select, a, textarea') || /^(INPUT|BUTTON|SELECT|A|TEXTAREA)$/.test(prev.tagName);
                        const txt = (prev.innerText || prev.textContent || '').trim();
                        if (!hasCtrl && txt.length < 5 && prev.id !== 'gtp_smart_course_wrapper') {
                            prev.dataset.gtpGapCollapsed = 'true';
                            prev.style.setProperty('display', 'none', 'important');
                        }
                        prev = prev.previousElementSibling;
                    }
                    const par = c.parentElement;
                    if (par) {
                        par.dataset.gtpGapCollapsed = 'true';
                        par.style.setProperty('padding-top', '0px', 'important');
                        par.style.setProperty('min-height', '0px', 'important');
                    }
                    c = par;
                }
            }

            const target = first;
            __gtp_last_gap_card = card;
            let gap = card.getBoundingClientRect().top - midBottom;
            for (let i = 0; i < 4 && Math.abs(gap - desired) > 1; i++) {
                const curMargin = parseFloat(getComputedStyle(target).marginTop) || 0;
                const newMargin = Math.round(curMargin - (gap - desired));
                target.dataset.gtpGapCollapsed = 'true';
                target.style.setProperty('margin-top', newMargin + 'px', 'important');
                target.style.setProperty('position', 'relative', 'important');
                gap = card.getBoundingClientRect().top - midBottom;
            }
            if (target.__gtp_last_gap_log !== Math.round(gap)) {
                target.__gtp_last_gap_log = Math.round(gap);
                console.log(`[골프탑 스마트뷰] 중단(골프장선택)-하단(예약신청) 간격 보정 완료: ${Math.round(gap)}px`);
            }

            // 4) 하단 예약신청란 내부가 잘리지 않도록 조상 컨테이너 고정 높이 해제
            const bottomEl = findReservationBottomElement();
            if (bottomEl) {
                let bp = bottomEl.parentElement;
                while (bp && bp !== document.body && first.contains(bp)) {
                    bp.dataset.gtpGapCollapsed = 'true';
                    bp.style.setProperty('height', 'auto', 'important');
                    bp.style.setProperty('max-height', 'none', 'important');
                    bp.style.setProperty('min-height', '0px', 'important');
                    bp.style.setProperty('overflow', 'visible', 'important');
                    if (bp === first) break;
                    bp = bp.parentElement;
                }
                first.dataset.gtpGapCollapsed = 'true';
                first.style.setProperty('flex', '0 0 auto', 'important');
                first.style.setProperty('height', 'auto', 'important');
                first.style.setProperty('min-height', '0px', 'important');
                first.style.setProperty('max-height', 'none', 'important');
            }

            // 5) ★ [사용자 요청] 화면 아래가 비면 그만큼 '골프장 선택' 칸을 위아래로 늘려 화면 하단까지 채움
            //    (지금은 zoom 을 잠시 푼 상태이므로, 실제 적용될 배율로 나눈 화면 높이와 비교)
            const gridEl = document.getElementById('gtp_smart_regions_grid');
            const formEnd = findReservationBottomElement() || first;
            if (gridEl && formEnd && document.body.contains(gridEl)) {
                const scale = gtpExpectedLayoutScale();
                const viewH = (window.innerHeight || document.documentElement.clientHeight || 0) / scale;
                const scrollOff = (document.body.scrollTop || 0) + (window.scrollY || 0);
                const formBottom = formEnd.getBoundingClientRect().bottom + scrollOff;
                const curH = gridEl.getBoundingClientRect().height;
                const extra = Math.floor(viewH - formBottom - 12);
                const baseH = 340;
                const newH = Math.max(baseH, Math.min(2000, Math.round(curH + extra)));
                const grow = Math.round(newH - curH);
                if (grow > 2 && courseWrap && document.body.contains(courseWrap)) {
                    // 골프탑 본문은 grid 배치라 margin 으로 옮기면 서로 끌려 다님 →
                    //  · 골프장 선택 칸은 늘린 만큼 아래 margin 을 빼서 '자리 차지 크기'는 그대로 두고
                    //  · 예약신청란은 transform 으로만(배치에 영향 없음) 늘린 만큼 아래로 내림
                    gridEl.dataset.gtpDynamicMaxH = String(newH);
                    gridEl.style.setProperty('height', newH + 'px', 'important');
                    gridEl.style.setProperty('max-height', newH + 'px', 'important');
                    const baseMb = parseFloat(getComputedStyle(courseWrap).marginBottom) || 0;
                    courseWrap.dataset.gtpGrowMb = baseMb + 'px';
                    courseWrap.dataset.gtpGrowExtra = String(grow);
                    courseWrap.style.setProperty('margin-bottom', (baseMb - grow) + 'px', 'important');
                    target.dataset.gtpGrowShift = String(grow);
                    target.style.setProperty('transform', 'translateY(' + grow + 'px)', 'important');
                }
            }
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 상단-중단-하단 여백 보정 오류:', e);
        } finally {
            applyGolftopResponsiveScale(false);
            try { gtpTrimGrowOverflow(); } catch (e) {}
            gtpClampRightBoxesToForm();
            gtpScheduleGapVerify(rowContainer, topBlock, resvBlocks);
        }
    }

    // 간격 정리가 끝난 뒤 골프탑이 우측 잔여타임 등을 늦게 채우면(본문이 grid 배치라 좌측도 같이 밀림)
    // 골프장 선택 칸이 예약신청란 윗줄을 덮을 수 있음 → 잠시 뒤 실제 간격을 다시 재서 어긋났으면 한 번 더 정리
    let __gtp_last_gap_card = null;
    let __gtp_gap_verify_timer = null;
    let __gtp_gap_verify_fixes = 0;
    let __gtp_gap_verify_running = false;
    function gtpScheduleGapVerify(rowContainer, topBlock, resvBlocks) {
        if (!__gtp_gap_verify_running) __gtp_gap_verify_fixes = 0; // 새로 정리한 경우는 재확인 횟수 초기화
        if (__gtp_gap_verify_timer) clearTimeout(__gtp_gap_verify_timer);
        __gtp_gap_verify_timer = setTimeout(() => {
            __gtp_gap_verify_timer = null;
            try {
                if (!document.body.classList.contains('gtp-smart-layout-active')) return;
                const wrap = document.getElementById('gtp_smart_course_wrapper');
                const card = __gtp_last_gap_card;
                if (!wrap || !card || !wrap.isConnected || !card.isConnected) return;
                const z = parseFloat(document.body.style.zoom) || 1;
                const k = (document.body.getBoundingClientRect().width / (document.body.offsetWidth || 1)) || z;
                const wr = wrap.getBoundingClientRect();
                const gapDesign = (card.getBoundingClientRect().top - wr.bottom) / (k || 1);
                // 상단 카드(달력·필터·특이사항) 아래 ~ 골프장 선택 칸 위 간격도 확인 (위로 올라가 달력을 덮는 경우)
                let topGapOk = true;
                const tops = [document.getElementById('gtp_smart_cal_box'), document.getElementById('gtp_smart_filter_box')].filter(Boolean);
                if (tops.length) {
                    const cardsBottom = Math.max(...tops.map(c => c.getBoundingClientRect().bottom));
                    const topGap = (wr.top - cardsBottom) / (k || 1);
                    topGapOk = topGap >= -2 && topGap <= 14;
                }
                if (gapDesign >= -2 && gapDesign <= 12 && topGapOk) { __gtp_gap_verify_fixes = 0; return; }
                if (__gtp_gap_verify_fixes >= 2) return; // 계속 어긋나면 반복 보정 중단 (무한 반복 방지)
                __gtp_gap_verify_fixes++;
                __gtp_gap_verify_running = true;
                try { collapseTopMiddleGap(rowContainer, topBlock, resvBlocks); } finally { __gtp_gap_verify_running = false; }
            } catch (e) {}
        }, 900);
    }

    // 5)번에서 '골프장 선택' 칸을 늘린 뒤, 실제 화면(배율 적용 후)에서 예약신청 버튼이 화면 아래로 넘치면 넘친 만큼 다시 줄임
    //   (모바일 분할화면·하단 도구막대 등으로 계산과 실제 보이는 높이가 다를 때 신청란이 가려지지 않게)
    function gtpTrimGrowOverflow() {
        const wrap = document.getElementById('gtp_smart_course_wrapper');
        const gridEl = document.getElementById('gtp_smart_regions_grid');
        if (!wrap || !gridEl || !wrap.dataset.gtpGrowExtra) return;
        if ((document.body.scrollTop || 0) > 2 || (window.scrollY || 0) > 2) return; // 스크롤된 상태에선 위치 계산이 부정확 → 건너뜀
        const vv = window.visualViewport;
        if (vv && vv.scale && vv.scale > 1.05) return; // 손가락 확대 중엔 건너뜀
        const formEnd = findReservationBottomElement();
        if (!formEnd) return;
        const grow = parseFloat(wrap.dataset.gtpGrowExtra) || 0;
        if (grow <= 0) return;
        const z = parseFloat(document.body.style.zoom) || 1;
        const bw = document.body.offsetWidth || 1;
        const k = (document.body.getBoundingClientRect().width / bw) || z; // 브라우저마다 zoom 좌표 기준이 달라 실측 보정
        const bottomScreen = formEnd.getBoundingClientRect().bottom * (z / k);
        const visH = Math.min(window.innerHeight || 99999, (vv && vv.height) ? vv.height : 99999);
        const overDesign = (bottomScreen - (visH - 10)) / z;
        if (overDesign <= 1) return;
        const newGrow = Math.max(0, Math.round(grow - Math.ceil(overDesign)));
        const reduce = grow - newGrow;
        const curGridH = parseFloat(gridEl.style.height) || gridEl.offsetHeight;
        const newGridH = Math.max(200, Math.round(curGridH - reduce));
        gridEl.dataset.gtpDynamicMaxH = String(newGridH);
        gridEl.style.setProperty('height', newGridH + 'px', 'important');
        gridEl.style.setProperty('max-height', newGridH + 'px', 'important');
        const baseMb = parseFloat(wrap.dataset.gtpGrowMb) || 0;
        wrap.dataset.gtpGrowExtra = String(newGrow);
        wrap.style.setProperty('margin-bottom', (baseMb - newGrow) + 'px', 'important');
        document.querySelectorAll('[data-gtp-grow-shift]').forEach(t => {
            t.dataset.gtpGrowShift = String(newGrow);
            t.style.setProperty('transform', 'translateY(' + newGrow + 'px)', 'important');
        });
    }

    /**
     * 우측 맨 아래 잔여타임 상자가 좌측 예약신청란 끝보다 길게 내려가 있으면 신청란 끝에 맞춰 줄임
     * (구장 미선택 시 '잔여타임' 하나만 있을 때, 골프장 선택 칸 높이 조정으로 신청란이 위로 올라가도
     *  우측 상자는 예전 길이 그대로 남아 맨 아래에 빈자리가 생기고 페이지가 스크롤되던 문제)
     */
    function gtpClampRightBoxesToForm() {
        try {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            const pnl = findRightTimePanels(__gtp_cached_row);
            if (!pnl || !pnl.mainBox) return;
            const hasOther = !!(pnl.otherBox && pnl.otherBox !== pnl.mainBox && pnl.otherBox.offsetHeight > 0);
            const box = hasOther ? pnl.otherBox : pnl.mainBox;
            if (!box || box.dataset.gtpRightStretched !== 'true') return;
            const formEnd = findReservationBottomElement();
            if (!formEnd) return;
            const bw = document.body.offsetWidth || 1;
            const k = (document.body.getBoundingClientRect().width / bw) || 1; // zoom 좌표 보정 (화면 px → 디자인 px)
            const over = (box.getBoundingClientRect().bottom - formEnd.getBoundingClientRect().bottom) / k - 4;
            if (over <= 2) return;
            const curH = parseFloat(box.style.height) || box.offsetHeight;
            const newH = Math.max(hasOther ? 220 : 300, Math.round(curH - over));
            if (newH >= curH - 1) return;
            stretchTimeBoxInternals(box, newH);
        } catch (e) {}
    }

    /**
     * 우측 '잔여타임' 및 '외 잔여타임' 패널 탐색 헬퍼
     */
    function findRightTimePanels(rowContainer) {
        const startEl = findReservationLabel();
        const calBox = document.getElementById('gtp_smart_cal_box');
        const courseWrap = document.getElementById('gtp_smart_course_wrapper');
        const leftMustNotContain = [rowContainer, calBox, startEl, courseWrap].filter(Boolean);

        // ⚡ 성능: 골프탑 잔여타임 상자(.mm-timebox) 제목이 있으면 그것만 봄 (기간 조회 시 수만 개 칸을 훑지 않게)
        const quickPool = document.querySelectorAll('.mm-timebox > h3, .mm-timebox > .card-title, .mm-timebox > h3 *');
        const pool = quickPool.length ? quickPool : document.querySelectorAll('h1, h2, h3, h4, h5, h6, div, span, p, b, strong, caption, th, td');
        const candidates = Array.from(pool)
            .filter(el => {
                if (el.children.length > 4) return false;
                // ⚡ 성능: 레이아웃을 강제하지 않는 textContent로 먼저 걸러냄 (기간 길게 조회 시 수천 개 td의 innerText 계산 방지)
                const quickTxt = el.textContent || '';
                if (quickTxt.length > 200 || quickTxt.indexOf('잔여타임') === -1) return false;
                if (el.closest('#gtp_smart_filter_box, #gtp_smart_cal_box, .gtp-smart-col-detail, #gtp_smart_course_wrapper, .gtp-smart-resv-container')) return false;
                const txt = ((quickPool.length ? el.textContent : (el.innerText || el.textContent)) || '').trim().replace(/\s+/g, ' ');
                return /\[\d{4}-\d{2}-\d{2}\]/.test(txt) && txt.includes('잔여타임') && txt.length < 70;
            });

        let mainHdr = null;
        let otherHdr = null;
        for (const el of candidates) {
            const txt = ((quickPool.length ? el.textContent : (el.innerText || el.textContent)) || '').trim().replace(/\s+/g, ' ');
            if (/외\s*잔여타임/.test(txt)) {
                if (!otherHdr || otherHdr.contains(el)) otherHdr = el;
            } else {
                if (!mainHdr || mainHdr.contains(el)) mainHdr = el;
            }
        }
        if (!mainHdr) return null;

        function getRightBranchBox(hdr) {
            if (!hdr) return null;
            let cur = hdr;
            let bestWithTable = null;
            let highestSafe = hdr;
            while (cur && cur.parentElement && cur.parentElement !== document.body) {
                const nextP = cur.parentElement;
                if (leftMustNotContain.some(lx => nextP.contains(lx))) {
                    highestSafe = cur;
                    break;
                }
                if (cur.querySelector('table')) bestWithTable = cur;
                cur = nextP;
                highestSafe = cur;
            }
            if (cur && cur.querySelector('table')) bestWithTable = cur;
            return bestWithTable || highestSafe;
        }

        let rightCol = null;
        let mainBox = null;
        let otherBox = null;

        if (otherHdr) {
            let p = mainHdr.parentElement;
            while (p && p !== document.body) {
                if (leftMustNotContain.some(lx => p.contains(lx))) break;
                if (p.contains(otherHdr)) {
                    rightCol = p;
                    break;
                }
                p = p.parentElement;
            }
        }

        if (rightCol) {
            let m = mainHdr;
            while (m && m.parentElement && m.parentElement !== rightCol) m = m.parentElement;
            let o = otherHdr;
            while (o && o.parentElement && o.parentElement !== rightCol) o = o.parentElement;
            mainBox = m;
            otherBox = o;
        } else {
            mainBox = getRightBranchBox(mainHdr);
            otherBox = otherHdr ? getRightBranchBox(otherHdr) : null;
            if (mainBox && mainBox.parentElement && !leftMustNotContain.some(lx => mainBox.parentElement.contains(lx))) {
                rightCol = mainBox.parentElement;
            }
        }

        return { rightCol, mainBox, otherBox, leftMustNotContain };
    }

    function stretchTimeBoxInternals(box, targetHeight) {
        if (!box || targetHeight <= 0) return;
        box.dataset.gtpRightStretched = 'true';
        box.style.setProperty('height', targetHeight + 'px', 'important');
        box.style.setProperty('min-height', targetHeight + 'px', 'important');
        box.style.setProperty('max-height', targetHeight + 'px', 'important');
        box.style.setProperty('flex-shrink', '0', 'important');
        box.style.setProperty('display', 'flex', 'important');
        box.style.setProperty('flex-direction', 'column', 'important');
        box.style.setProperty('box-sizing', 'border-box', 'important');
        box.style.setProperty('margin-bottom', '0px', 'important');

        Array.from(box.children).forEach((ch, idx) => {
            if (idx === 0 && !ch.querySelector('table') && ch.offsetHeight < 75) {
                ch.dataset.gtpRightStretched = 'true';
                ch.style.setProperty('flex', '0 0 auto', 'important');
            } else if (ch.tagName === 'TABLE') {
                // 표 자체를 상자 높이까지 늘리면 잔여타임이 몇 개 안 될 때 줄 높이가 크게 벌어짐 (예: 3줄이 칸 전체를 채움)
                //   -> 표는 원래 높이 그대로 두고, 줄이 많아 넘치면 상자에서 스크롤
                ch.dataset.gtpRightStretched = 'true';
                ch.style.setProperty('flex', '0 0 auto', 'important');
                ch.style.setProperty('height', 'auto', 'important');
                ch.style.setProperty('min-height', '0px', 'important');
                ch.style.setProperty('max-height', 'none', 'important');
                box.style.setProperty('overflow-y', 'auto', 'important');
            } else if (!ch.querySelector('table')) {
                // 표가 없는 칸(골프탑이 새로 넣은 안내·빈 칸 등)은 원래 높이만 차지
                //   (같이 늘리면 표 칸과 공간을 반씩 나눠 제목과 표 사이에 큰 빈 공간이 생김, 2026-12-10)
                ch.dataset.gtpRightStretched = 'true';
                ch.style.setProperty('flex', '0 0 auto', 'important');
            } else {
                ch.dataset.gtpRightStretched = 'true';
                ch.style.setProperty('flex', '1 1 0%', 'important');
                ch.style.setProperty('height', 'auto', 'important');
                ch.style.setProperty('min-height', '0px', 'important');
                ch.style.setProperty('max-height', 'none', 'important');
                ch.style.setProperty('overflow-y', 'auto', 'important');
            }
        });

        const table = box.querySelector('table');
        if (table) {
            table.dataset.gtpRightStretched = 'true';
            table.style.setProperty('width', '100%', 'important');
            let p = table.parentElement;
            while (p && p !== box) {
                p.dataset.gtpRightStretched = 'true';
                p.removeAttribute('height');
                p.style.setProperty('flex', '1 1 0%', 'important');
                p.style.setProperty('height', '100%', 'important');
                p.style.setProperty('min-height', '0px', 'important');
                p.style.setProperty('max-height', 'none', 'important');
                p.style.setProperty('overflow-y', 'auto', 'important');
                p = p.parentElement;
            }
        }

        Array.from(box.querySelectorAll('div, section, tbody')).forEach(el => {
            const cs = getComputedStyle(el);
            if (el.tagName === 'TBODY' && cs.display === 'block') {
                el.dataset.gtpRightStretched = 'true';
                el.style.setProperty('max-height', Math.max(150, targetHeight - 85) + 'px', 'important');
                el.style.setProperty('height', 'auto', 'important');
                el.style.setProperty('overflow-y', 'auto', 'important');
            } else if (el.querySelector('table') && (cs.overflowY === 'auto' || cs.overflowY === 'scroll' || (cs.maxHeight && cs.maxHeight !== 'none' && parseFloat(cs.maxHeight) > 50))) {
                el.dataset.gtpRightStretched = 'true';
                el.style.setProperty('flex', '1 1 0%', 'important');
                el.style.setProperty('height', '100%', 'important');
                el.style.setProperty('min-height', '0px', 'important');
                el.style.setProperty('max-height', 'none', 'important');
                el.style.setProperty('overflow-y', 'auto', 'important');
            }
        });
    }

    /**
     * 우측 '잔여타임'을 기존 '외 잔여타임' 하단(예약신청란 하단)까지 늘리고,
     * '외 잔여타임'을 그 아래(골프장 선택 영역 옆)로 내려 화면 전체를 여백 없이 채움
     */
    function optimizeGolftopRightColumn(rowContainer) {
        try {
            if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
            const baseRow = rowContainer || __gtp_cached_row;
            const panels = findRightTimePanels(baseRow);
            if (!panels || !panels.mainBox) return;

            applyGolftopResponsiveScale(true);

            const { rightCol, mainBox, otherBox, leftMustNotContain } = panels;
            const courseWrap = document.getElementById('gtp_smart_course_wrapper');
            const refTop = baseRow ? baseRow.getBoundingClientRect().top : mainBox.getBoundingClientRect().top;

            // 좌측 중단(골프장 선택) 하단 Y좌표
            const midBottom = courseWrap ? courseWrap.getBoundingClientRect().bottom : (refTop + 600);

            // 좌측 하단(예약신청란) 최하단 Y좌표
            const bottomEl = findReservationBottomElement();
            let leftBottom = midBottom + 440;
            if (bottomEl) {
                leftBottom = Math.max(midBottom + 320, bottomEl.getBoundingClientRect().bottom + 10);
            }

            const hasOther = !!(otherBox && otherBox !== mainBox && getComputedStyle(otherBox).display !== 'none' && otherBox.offsetHeight > 0);

            // 좌우 분할 컨테이너가 align-items: stretch로 좌측 컬럼을 늘리지 못하도록 차단
            let splitAnc = mainBox.parentElement;
            while (splitAnc && splitAnc !== document.body) {
                if (leftMustNotContain && leftMustNotContain.some(lx => splitAnc.contains(lx))) {
                    splitAnc.dataset.gtpRightStretched = 'true';
                    splitAnc.style.setProperty('align-items', 'flex-start', 'important');
                    break;
                }
                splitAnc = splitAnc.parentElement;
            }

            // ★ 핵심: 우측 래퍼의 레이아웃 높이는 235px로 고정하고 overflow: visible 로 설정하여
            // 우측 잔여타임이 길어져도 좌측 중단(신청구분)이나 하단(골프장선택)을 절대 아래로 밀어내지 않게 함!
            let anc = mainBox.parentElement;
            while (anc && anc !== document.body) {
                if (leftMustNotContain && leftMustNotContain.some(lx => anc.contains(lx))) break;
                anc.dataset.gtpRightStretched = 'true';
                anc.removeAttribute('height');
                anc.style.setProperty('height', '235px', 'important');
                anc.style.setProperty('min-height', '0px', 'important');
                anc.style.setProperty('max-height', '235px', 'important');
                anc.style.setProperty('overflow', 'visible', 'important');
                anc = anc.parentElement;
            }

            if (rightCol && rightCol !== mainBox && !(leftMustNotContain && leftMustNotContain.some(lx => rightCol.contains(lx)))) {
                rightCol.dataset.gtpRightStretched = 'true';
                rightCol.style.setProperty('display', 'flex', 'important');
                rightCol.style.setProperty('flex-direction', 'column', 'important');
                rightCol.style.setProperty('gap', '6px', 'important');
                rightCol.style.setProperty('height', '235px', 'important');
                rightCol.style.setProperty('min-height', '0px', 'important');
                rightCol.style.setProperty('max-height', '235px', 'important');
                rightCol.style.setProperty('overflow', 'visible', 'important');
            }

            mainBox.style.setProperty('position', 'relative', 'important');
            mainBox.style.setProperty('z-index', '5', 'important');

            if (hasOther) {
                const mainH = Math.max(360, Math.round(midBottom - refTop));
                const otherH = Math.max(300, Math.round(leftBottom - midBottom - 6));
                stretchTimeBoxInternals(mainBox, mainH);

                // otherBox의 상위 우측 래퍼도 레이아웃 높이 증가 방지
                let oAnc = otherBox.parentElement;
                while (oAnc && oAnc !== document.body && oAnc !== rightCol) {
                    if (leftMustNotContain && leftMustNotContain.some(lx => oAnc.contains(lx))) break;
                    oAnc.dataset.gtpRightStretched = 'true';
                    oAnc.style.setProperty('max-height', '235px', 'important');
                    oAnc.style.setProperty('overflow', 'visible', 'important');
                    oAnc = oAnc.parentElement;
                }

                otherBox.dataset.gtpRightStretched = 'true';
                otherBox.style.setProperty('margin-top', '0px', 'important');
                otherBox.style.removeProperty('transform');
                otherBox.style.setProperty('position', 'relative', 'important');
                otherBox.style.setProperty('z-index', '5', 'important');
                stretchTimeBoxInternals(otherBox, otherH);

                // 만약 otherBox가 rightCol 내부 flex로 자동 배치되지 않고 별도 행(mm-bottom 등)에 있다면 정확한 위치로 이동
                const targetOtherTop = midBottom + 6;
                const curOtherTop = otherBox.getBoundingClientRect().top;
                if (Math.abs(curOtherTop - targetOtherTop) > 4) {
                    const shiftY = Math.round(targetOtherTop - curOtherTop);
                    otherBox.style.setProperty('transform', `translateY(${shiftY}px)`, 'important');
                }
            } else {
                const mainH = Math.max(600, Math.round(leftBottom - refTop));
                stretchTimeBoxInternals(mainBox, mainH);
            }
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 우측 잔여타임 영역 확장 오류:', e);
        } finally {
            applyGolftopResponsiveScale(false);
            gtpClampRightBoxesToForm();
        }
    }

    /**
     * 물리적 재배치된 골프장 선택 컬럼을 원래의 rowContainer 위치로 복원
     */
    function restoreRelocatedCourseColumn(colCourse) {
        if (!colCourse) return;
        if (colCourse.__gtp_orig_parent && document.body.contains(colCourse.__gtp_orig_parent)) {
            colCourse.__gtp_orig_parent.insertBefore(colCourse, colCourse.__gtp_orig_next || null);
        }
        delete colCourse.__gtp_orig_parent;
        delete colCourse.__gtp_orig_next;

        const tr = document.getElementById('gtp_smart_course_tr');
        if (tr) tr.remove();
        const div = document.getElementById('gtp_smart_course_wrapper');
        if (div) div.remove();

        if (__gtp_cached_form_container) {
            __gtp_cached_form_container.classList.remove('gtp-smart-resv-container');
            __gtp_cached_form_container.style.removeProperty('clear');
            __gtp_cached_form_container.style.removeProperty('position');
            __gtp_cached_form_container.style.removeProperty('margin-top');
            __gtp_cached_form_container.style.removeProperty('z-index');
            __gtp_cached_form_container.style.removeProperty('width');
            __gtp_cached_form_container.style.removeProperty('display');
            __gtp_cached_form_container = null;
        }
    }

    function optimizeGolftopLayout() {
        console.log("[골프탑 스마트뷰] ⛳ 골프락 스타일 최적화 시작...");

        const cols = findGolftopColumns();
        if (!cols || !cols.colCourse) {
            console.warn("[골프탑 스마트뷰] ⚠️ 골프탑 컬럼을 식별하지 못했습니다.");
            return { success: false, buttonCount: 0 };
        }

        const { rowContainer, colDate, colCourse, colDetail } = cols;

        // 1. 상단 행 Flexbox 설정 및 상위 테이블/tbody 블록화 (달력 + 특이사항 1행 나란히 고정)
        if (rowContainer) {
            __gtp_cached_row = rowContainer;
            rowContainer.classList.add('gtp-smart-top-row');
            rowContainer.style.setProperty('display', 'flex', 'important');
            rowContainer.style.setProperty('flex-wrap', 'nowrap', 'important');
            rowContainer.style.setProperty('width', '100%', 'important');
            rowContainer.style.setProperty('gap', '6px', 'important');
            rowContainer.style.setProperty('align-items', 'flex-start', 'important');
            rowContainer.style.setProperty('margin-top', '0px', 'important');
            rowContainer.style.setProperty('margin-bottom', '2px', 'important');
            rowContainer.style.setProperty('height', '235px', 'important');
            rowContainer.style.setProperty('min-height', '235px', 'important');
            rowContainer.style.setProperty('max-height', '235px', 'important');
            rowContainer.style.setProperty('overflow', 'visible', 'important');

            // 상단 테이블 및 조상 컨테이너의 불필요한 고정 높이(height="350" 등) 및 빈 공간 완전 압축
            const topTable = rowContainer.closest('table') || rowContainer;
            let cur = topTable;
            while (cur && cur !== document.body && cur.id !== 'form1' && !cur.classList.contains('main_content')) {
                cur.removeAttribute('height');
                cur.style.setProperty('height', 'auto', 'important');
                cur.style.setProperty('min-height', '0px', 'important');
                cur.style.setProperty('max-height', 'none', 'important');
                cur.style.setProperty('margin-top', '0px', 'important');
                cur.style.setProperty('margin-bottom', '2px', 'important');
                cur.style.setProperty('padding-top', '0px', 'important');
                cur.style.setProperty('padding-bottom', '0px', 'important');
                cur = cur.parentElement;
            }

            Array.from(topTable.querySelectorAll('tr')).forEach(tr => {
                tr.removeAttribute('height');
                if (tr !== rowContainer && !rowContainer.contains(tr)) {
                    const txt = (tr.innerText || tr.textContent || '').trim();
                    const hasControls = tr.querySelector('input, button, select, a, textarea');
                    if (!hasControls && (txt === '' || txt.length < 5)) {
                        tr.style.setProperty('display', 'none', 'important');
                        tr.style.setProperty('height', '0px', 'important');
                        tr.style.setProperty('margin', '0px', 'important');
                        tr.style.setProperty('padding', '0px', 'important');
                    }
                }
            });
            Array.from(topTable.querySelectorAll('td, tbody')).forEach(el => {
                el.removeAttribute('height');
            });
        }

        // 폼 및 메인 컨테이너 고정 높이/스크롤 잠금 해제 (전체 세로 스크롤 보장)
        const formEl = document.getElementById('form1') || document.querySelector('form');
        if (formEl) {
            formEl.style.setProperty('height', 'auto', 'important');
            formEl.style.setProperty('min-height', '100%', 'important');
            formEl.style.setProperty('max-height', 'none', 'important');
            formEl.style.setProperty('overflow', 'visible', 'important');
        }
        document.querySelectorAll('.main_content, .content-wrapper, .wrapper').forEach(el => {
            el.style.setProperty('height', 'auto', 'important');
            el.style.setProperty('min-height', '100%', 'important');
            el.style.setProperty('max-height', 'none', 'important');
            el.style.setProperty('overflow', 'visible', 'important');
        });

        // 2. Col 1A(달력) + 1B(필터선택) 2개 카드로 좌우 분할
        if (colDate) {
            __gtp_cached_date_col = colDate;
            colDate.classList.add('gtp-smart-col-date');
            separateGolftopDateAndFilter(colDate);
        }

        // 3. Col 2: 할인그린피 / 골프장특이사항 (상단 우측 배치)
        if (colDetail) {
            __gtp_cached_detail_col = colDetail;
            colDetail.classList.add('gtp-smart-col-detail');
            colDetail.style.setProperty('order', '2', 'important');
            colDetail.style.setProperty('flex', '1 1 0', 'important');
            colDetail.style.setProperty('min-width', '150px', 'important');
            colDetail.style.setProperty('width', 'auto', 'important');
            colDetail.style.setProperty('max-width', 'none', 'important');
            colDetail.style.setProperty('height', '235px', 'important');
            colDetail.style.setProperty('min-height', '235px', 'important');
            colDetail.style.setProperty('max-height', '235px', 'important');
            colDetail.style.setProperty('background', '#ffffff', 'important');
            colDetail.style.setProperty('border', '1px solid #cbd5e1', 'important');
            colDetail.style.setProperty('border-radius', '8px', 'important');
            colDetail.style.setProperty('padding', '4px 6px', 'important');
            colDetail.style.setProperty('box-sizing', 'border-box', 'important');
            colDetail.style.setProperty('overflow-y', 'auto', 'important');
            colDetail.style.setProperty('box-shadow', '0 1px 3px rgba(0, 0, 0, 0.04)', 'important');
            colDetail.style.setProperty('display', 'flex', 'important');
            colDetail.style.setProperty('flex-direction', 'column', 'important');
            colDetail.style.setProperty('visibility', 'visible', 'important');

            // 사용자 요청: 할인그린피/골프장특이사항 제목 헤더는 넣지 않음
            const existingDetailHeader = colDetail.querySelector('#gtp_smart_detail_header, .gtp-detail-header-styled');
            if (existingDetailHeader) {
                existingDetailHeader.remove();
            }

            Array.from(colDetail.querySelectorAll('*')).forEach(el => {
                if (el.style.display === 'none') {
                    el.style.removeProperty('display');
                }
                el.style.setProperty('visibility', 'visible', 'important');
            });
        }

        // 4. Col 3: 골프장 선택 목록 및 3단 섹션 밀착 재배치 (상단 -> 중단:예약신청란 -> 하단:골프장선택)
        if (colCourse) {
            __gtp_cached_course_col = colCourse;

            colCourse.classList.add('gtp-smart-col-course');
            colCourse.style.setProperty('width', '100%', 'important');
            colCourse.style.setProperty('max-width', '100%', 'important');
            colCourse.style.setProperty('min-width', '100%', 'important');
            colCourse.style.setProperty('box-sizing', 'border-box', 'important');
            colCourse.style.setProperty('display', 'block', 'important');
            colCourse.style.setProperty('visibility', 'visible', 'important');
            colCourse.style.setProperty('margin-top', '2px', 'important');
            colCourse.style.setProperty('margin-bottom', '2px', 'important');
            colCourse.style.setProperty('background', '#ffffff', 'important');
            colCourse.style.setProperty('border', '1px solid #cbd5e1', 'important');
            colCourse.style.setProperty('border-radius', '8px', 'important');
            colCourse.style.setProperty('padding', '4px 6px', 'important');
            colCourse.style.setProperty('height', 'auto', 'important');
            colCourse.style.setProperty('max-height', 'none', 'important');
            colCourse.style.setProperty('overflow', 'visible', 'important');
            colCourse.style.setProperty('position', 'relative', 'important');
            colCourse.style.setProperty('z-index', '10', 'important');

            // 상단 바로 뒤 [중단: 예약신청란] -> [하단: 골프장선택]으로 물리적 밀착 재배치 (여백 완전 제거)
            reorganizeGolftopSections(rowContainer, colCourse);
        }

        // 6. 골프장 선택 권역 그리드 (골프락 스타일: 3개씩 나란히 100% 꽉 채움 + 클릭 핸들러 연동)
        const count = buildGolftopRegionsGrid(colCourse) || 0;

        // 7. 그리드 생성 완료 후 상단-중단 여백 최종 밀착 및 우측 '잔여타임'/'외 잔여타임' 확장
        collapseTopMiddleGap(rowContainer, null, __gtp_cached_resv_blocks);
        optimizeGolftopRightColumn(rowContainer);
        collapseTopMiddleGap(rowContainer, null, __gtp_cached_resv_blocks);

        applyGolftopResponsiveScale(false);
        if (__gtp_smart_layout_observer) __gtp_smart_layout_observer.takeRecords();
        console.log(`[골프탑 스마트뷰] ✅ 구장 버튼 ${count}개 2줄 줄바꿈 및 클릭 핸들러 연동 완료`);

        return { success: true, buttonCount: count };
    }

    // 스마트 레이아웃이 이미 화면에 제대로 붙어 있는지 (골프탑이 화면 일부를 새로 그려서 떨어져 나갔으면 false)
    function gtpLayoutLooksIntact() {
        const grid = document.getElementById('gtp_smart_regions_grid');
        if (!grid || !grid.isConnected || !grid.querySelector('button, a, [data-gtp-course]')) return false;
        if (!document.getElementById('gtp_smart_cal_box')) return false;
        if (!__gtp_cached_row || !__gtp_cached_row.isConnected) return false;
        if (!__gtp_cached_course_col || !__gtp_cached_course_col.isConnected) return false;
        if (!__gtp_cached_resv_blocks || !__gtp_cached_resv_blocks.length || __gtp_cached_resv_blocks.some(b => !b || !b.isConnected)) return false;
        return true;
    }

    // 간격 보정(collapseTopMiddleGap)·우측 늘리기로 넣은 고정 높이/여백만 되돌림 (재배치 전 초기화용)
    function gtpResetGapCollapse() {
        document.querySelectorAll('[data-gtp-gap-collapsed="true"]').forEach(el => {
            ['height', 'min-height', 'max-height', 'overflow', 'overflow-y', 'padding-bottom', 'margin-bottom', 'padding-top', 'margin-top', 'display', 'transform', 'flex', 'position', 'z-index'].forEach(p => el.style.removeProperty(p));
            delete el.dataset.gtpGapCollapsed;
            delete el.dataset.gtpShift;
            delete el.dataset.gtpGrowShift;
            delete el.dataset.gtpGrowExtra;
            delete el.dataset.gtpGrowMb;
        });
        const grid = document.getElementById('gtp_smart_regions_grid');
        if (grid) { grid.style.removeProperty('height'); grid.style.setProperty('max-height', '340px', 'important'); delete grid.dataset.gtpDynamicMaxH; }
        __gtpFitCol2Cache = null;
    }

    function restoreGolftopLayout() {
        console.log("[골프탑 스마트뷰] ↩️ 원래 순정 뷰 복원 시작...");
        applyGolftopResponsiveScale(false);

        // 1. 권역 그리드 해제 및 버튼 원위치 복원
        restoreGolftopRegionsGrid();

        const cols = findGolftopColumns() || {};
        const colCourse = __gtp_cached_course_col || cols.colCourse;
        const rowContainer = __gtp_cached_row || cols.rowContainer;
        const colDate = __gtp_cached_date_col || cols.colDate;
        const colDetail = __gtp_cached_detail_col || cols.colDetail;
        const formContainer = __gtp_cached_form_container;

        // 2. 예약 신청란 블록들 및 우측 확장 스타일 원위치 복원
        document.querySelectorAll('[data-gtp-right-stretched="true"]').forEach(el => {
            ['height', 'min-height', 'max-height', 'flex', 'width', 'max-width', 'display', 'flex-direction', 'align-items', 'box-sizing', 'margin-top', 'margin-bottom', 'overflow', 'overflow-y', 'gap', 'position', 'z-index', 'transform'].forEach(p => el.style.removeProperty(p));
            delete el.dataset.gtpRightStretched;
        });
        document.querySelectorAll('[data-gtp-resv-compacted="true"]').forEach(el => {
            ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'padding', 'padding-top', 'padding-bottom', 'margin', 'margin-top', 'margin-bottom', 'margin-left', 'margin-right', 'display', 'flex', 'flex-direction', 'flex-wrap', 'flex-shrink', 'align-items', 'justify-content', 'gap', 'line-height', 'font-size', 'white-space', 'vertical-align', 'float', 'table-layout', 'border-collapse'].forEach(p => el.style.removeProperty(p));
            delete el.dataset.gtpResvCompacted;
        });
        document.querySelectorAll('[data-gtp-gap-collapsed="true"]').forEach(el => {
            ['height', 'min-height', 'max-height', 'overflow', 'padding-bottom', 'margin-bottom', 'padding-top', 'margin-top', 'display', 'transform', 'flex', 'position', 'z-index'].forEach(p => el.style.removeProperty(p));
            delete el.dataset.gtpGapCollapsed;
            delete el.dataset.gtpShift;
        });
        if (__gtp_cached_resv_blocks && __gtp_cached_resv_blocks.length > 0) {
            __gtp_cached_resv_blocks.forEach(block => {
                if (block.__gtp_orig_parent && document.body.contains(block.__gtp_orig_parent)) {
                    block.__gtp_orig_parent.insertBefore(block, block.__gtp_orig_next || null);
                }
                delete block.__gtp_orig_parent;
                delete block.__gtp_orig_next;
                block.classList.remove('gtp-smart-resv-container');
                block.style.removeProperty('clear');
                block.style.removeProperty('position');
                block.style.removeProperty('margin-top');
                block.style.removeProperty('margin-bottom');
                block.style.removeProperty('padding-top');
                block.style.removeProperty('padding-bottom');
            });
            __gtp_cached_resv_blocks = [];
        }

        // 3. 물리적 재배치된 골프장 선택 영역을 원래 rowContainer 위치로 복원
        restoreRelocatedCourseColumn(colCourse);

        // 4. 달력 및 필터선택 카드 원상 복원
        if (colDate) {
            restoreGolftopDateAndFilter(colDate);
            colDate.classList.remove('gtp-smart-col-date');
            colDate.style.removeProperty('order');
            colDate.style.removeProperty('display');
            colDate.style.removeProperty('flex-direction');
            colDate.style.removeProperty('flex');
            colDate.style.removeProperty('gap');
            colDate.style.removeProperty('width');
            colDate.style.removeProperty('max-width');
            colDate.style.removeProperty('height');
            colDate.style.removeProperty('min-height');
            colDate.style.removeProperty('max-height');
            colDate.style.removeProperty('background');
            colDate.style.removeProperty('border');
            colDate.style.removeProperty('padding');
            colDate.style.removeProperty('box-shadow');
            colDate.style.removeProperty('overflow');
            colDate.style.removeProperty('box-sizing');
        }

        // 4. 상단 행 Flexbox 해제 및 원래 순정 순서/스타일 복원
        if (rowContainer) {
            rowContainer.classList.remove('gtp-smart-top-row');
            rowContainer.style.removeProperty('display');
            rowContainer.style.removeProperty('flex-wrap');
            rowContainer.style.removeProperty('width');
            rowContainer.style.removeProperty('gap');
            rowContainer.style.removeProperty('align-items');
            rowContainer.style.removeProperty('margin-bottom');
            rowContainer.style.removeProperty('height');
            rowContainer.style.removeProperty('max-height');
            rowContainer.style.removeProperty('overflow');

            // Restore parent table and tbody display
            let p = rowContainer.parentElement;
            while (p && p !== document.body) {
                if (p.tagName === 'TBODY' || p.tagName === 'TABLE') {
                    if (p.dataset.gtpOrigDisplay !== undefined) {
                        p.style.display = p.dataset.gtpOrigDisplay;
                        delete p.dataset.gtpOrigDisplay;
                    } else {
                        p.style.removeProperty('display');
                    }
                    p.style.removeProperty('width');
                    p.style.removeProperty('height');
                    p.style.removeProperty('max-height');
                    p.style.removeProperty('overflow');
                }
                p = p.parentElement;
            }
        }

        if (colDetail) {
            colDetail.classList.remove('gtp-smart-col-detail');
            const detailHeader = colDetail.querySelector('#gtp_smart_detail_header, .gtp-detail-header-styled');
            if (detailHeader) detailHeader.remove();
            colDetail.style.removeProperty('order');
            colDetail.style.removeProperty('flex');
            colDetail.style.removeProperty('min-width');
            colDetail.style.removeProperty('width');
            colDetail.style.removeProperty('max-width');
            colDetail.style.removeProperty('height');
            colDetail.style.removeProperty('min-height');
            colDetail.style.removeProperty('max-height');
            colDetail.style.removeProperty('background');
            colDetail.style.removeProperty('border');
            colDetail.style.removeProperty('border-radius');
            colDetail.style.removeProperty('padding');
            colDetail.style.removeProperty('box-sizing');
            colDetail.style.removeProperty('overflow-y');
            colDetail.style.removeProperty('overflow');
            colDetail.style.removeProperty('box-shadow');
            colDetail.style.removeProperty('display');
            colDetail.style.removeProperty('flex-direction');
            colDetail.style.removeProperty('visibility');
        }

        if (colCourse) {
            colCourse.classList.remove('gtp-smart-col-course');
            colCourse.style.removeProperty('order');
            colCourse.style.removeProperty('flex');
            colCourse.style.removeProperty('width');
            colCourse.style.removeProperty('max-width');
            colCourse.style.removeProperty('min-width');
            colCourse.style.removeProperty('box-sizing');
            colCourse.style.removeProperty('display');
            colCourse.style.removeProperty('visibility');
            colCourse.style.removeProperty('margin-top');
            colCourse.style.removeProperty('background');
            colCourse.style.removeProperty('border');
            colCourse.style.removeProperty('border-radius');
            colCourse.style.removeProperty('padding');
            colCourse.style.removeProperty('height');
            colCourse.style.removeProperty('max-height');
            colCourse.style.removeProperty('overflow');
            colCourse.style.removeProperty('position');
            colCourse.style.removeProperty('z-index');
        }

        if (formContainer) {
            formContainer.classList.remove('gtp-smart-resv-container');
            formContainer.style.removeProperty('clear');
            formContainer.style.removeProperty('position');
            formContainer.style.removeProperty('margin-top');
            formContainer.style.removeProperty('z-index');
            formContainer.style.removeProperty('width');
            formContainer.style.removeProperty('display');
        }

        // 4. 구장 버튼 인라인 스타일 및 원본 텍스트 복원
        if (__gtp_cached_optimized_btns && __gtp_cached_optimized_btns.length > 0) {
            __gtp_cached_optimized_btns.forEach(btn => {
                if (btn.dataset.gtpOrigText) {
                    btn.innerText = btn.dataset.gtpOrigText;
                    delete btn.dataset.gtpOrigText;
                }
                btn.classList.remove('gtp-smart-course-btn');
                btn.style.removeProperty('width');
                btn.style.removeProperty('min-width');
                btn.style.removeProperty('box-sizing');
                btn.style.removeProperty('min-height');
                btn.style.removeProperty('height');
                btn.style.removeProperty('font-size');
                btn.style.removeProperty('line-height');
                btn.style.removeProperty('white-space');
                btn.style.removeProperty('word-break');
                btn.style.removeProperty('padding');
                btn.style.removeProperty('display');
                btn.style.removeProperty('align-items');
                btn.style.removeProperty('justify-content');
                btn.style.removeProperty('text-align');
                btn.style.removeProperty('border-radius');
                btn.style.removeProperty('background');
                btn.style.removeProperty('border');
                btn.style.removeProperty('color');
            });
            __gtp_cached_optimized_btns = [];
        }

        __gtp_cached_row = null;
        __gtp_cached_date_col = null;
        __gtp_cached_course_col = null;
        __gtp_cached_detail_col = null;
        __gtp_cached_form_container = null;
        __gtp_cached_detected_regions = [];
        __gtp_cached_common_parent = null;
        __gtp_cached_orig_scroll_el = null;
    }

    function showGolftopLayoutToast(msg) {
        let toast = document.getElementById('gtp_layout_toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'gtp_layout_toast';
            toast.style.cssText = `
                position: fixed !important;
                bottom: 30px !important;
                left: 50% !important;
                transform: translateX(-50%) !important;
                background: rgba(15, 23, 42, 0.94) !important;
                color: #ffffff !important;
                padding: 9px 20px !important;
                border-radius: 30px !important;
                font-size: 14.5px !important;
                font-weight: 700 !important;
                z-index: 10000000 !important;
                pointer-events: none !important;
                transition: opacity 0.25s ease !important;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3) !important;
                font-family: -apple-system, BlinkMacSystemFont, "Pretendard", Roboto, sans-serif !important;
            `;
            document.body.appendChild(toast);
        }
        toast.innerText = msg;
        toast.style.opacity = '1';
        setTimeout(() => {
            if (toast) toast.style.opacity = '0';
        }, 2500);
    }

    function updateGolftopZoomDisplay() {
        const ratio = getStoredGolftopZoomRatio();
        const pct = Math.round(ratio * 100);
        const textEl = document.getElementById('gtp_zoom_val_text');
        if (textEl) {
            textEl.textContent = pct + '%';
        }
    }

    function adjustGolftopZoomRatio(delta) {
        let cur = getStoredGolftopZoomRatio();
        let next = Math.round((cur + delta) * 100) / 100;
        next = Math.max(0.6, Math.min(2.5, next));
        setStoredGolftopZoomRatio(next);
        updateGolftopZoomDisplay();
        applyGolftopResponsiveScale(false);
        showGolftopLayoutToast(`화면 배율: ${Math.round(next * 100)}%`);
    }

    function resetGolftopZoomRatio() {
        setStoredGolftopZoomRatio(1.0);
        __gtp_user_pinch_scale = 1.0;
        updateGolftopZoomDisplay();
        applyGolftopResponsiveScale(false);
        showGolftopLayoutToast('화면 배율 기본값(100%) 초기화');
    }

    function createOrUpdateGolftopTogglePill(isEnabled) {
        let container = document.getElementById('gtp_smartview_float_wrap');
        if (!container) {
            container = document.createElement('div');
            container.id = 'gtp_smartview_float_wrap';
            container.style.cssText = `
                position: fixed !important;
                bottom: 20px !important;
                right: 20px !important;
                z-index: 999999999 !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                gap: 10px !important;
                background: #ffffff !important;
                border: 1px solid #e2e8f0 !important;
                border-radius: 16px !important;
                padding: 12px 16px 14px !important;
                box-shadow: 0 12px 28px -12px rgba(15, 23, 42, 0.35) !important;
                user-select: none !important;
                font-family: -apple-system, BlinkMacSystemFont, "Pretendard", Roboto, sans-serif !important;
            `;

            // 1. GOLFTOP SMART VIEW 로고 (켜기/끄기 토글과 같은 흰 카드 안, 토글 위)
            //    배율 조절은 없앰. 예전에 바꿔 둔 사용자 배율이 남아 화면이 작게/크게 고정되지 않도록 한 번 초기화
            try { localStorage.removeItem(GTP_CUSTOM_ZOOM_STORAGE_KEY); } catch (e) {}
            const logoImg = document.createElement('img');
            logoImg.id = 'gtp_smartview_logo';
            logoImg.alt = 'GOLFTOP SMART VIEW';
            logoImg.src = 'data:image/png;base64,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';
            logoImg.style.cssText = 'width: 150px !important; height: auto !important; display: block !important; pointer-events: none !important;';
            container.appendChild(logoImg);

            // 2. 스마트뷰 [ON/OFF] 토글 알약 버튼
            const pill = document.createElement('div');
            pill.id = 'gtp_layout_toggle_pill';
            pill.title = '클릭 시 스마트뷰와 순정 골프탑 뷰를 즉시 전환합니다.';
            pill.style.cssText = `
                display: inline-block !important;
                position: relative !important;
                width: 64px !important;
                height: 34px !important;
                padding: 0 !important;
                border-radius: 999px !important;
                cursor: pointer !important;
                box-shadow: 0 4px 10px -4px rgba(15, 23, 42, 0.25) !important;
                transition: background 0.2s ease, transform 0.15s ease !important;
                line-height: 0 !important;
                box-sizing: border-box !important;
            `;
            pill.addEventListener('mouseenter', () => { pill.style.opacity = '1'; pill.style.transform = 'scale(1.03)'; });
            pill.addEventListener('mouseleave', () => { pill.style.opacity = '0.9'; pill.style.transform = 'scale(1)'; });
            pill.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const current = document.body.classList.contains('gtp-smart-layout-active');
                const next = !current;
                setGolftopSmartLayoutEnabled(next);
                applyGolftopSmartLayout(next);
                if (next) {
                    const res = optimizeGolftopLayout() || {};
                    const count = res.buttonCount || 0;
                    showGolftopLayoutToast(`골프탑 스마트 레이아웃 적용됨 (구장 ${count}개 2줄 줄바꿈)`);
                } else {
                    showGolftopLayoutToast('골프탑 원래 순정 뷰 복원됨');
                }
            });
            container.appendChild(pill);
            document.body.appendChild(container);
        }

        const pill = document.getElementById('gtp_layout_toggle_pill');
        const zoomBar = document.getElementById('gtp_zoom_control_bar');
        if (pill) {
            // 팝업과 같은 토글 스위치 모양 (켜짐: 그라데이션 + 흰 원 안 초록 체크 / 꺼짐: 회색 + 흰 원)
            // 원(knob)은 한 번만 만들고 위치만 바꿔서, 켤 때/끌 때 원이 미끄러지듯 이동하게 한다
            let knobEl = pill.querySelector('.gtp-knob');
            if (!knobEl) {
                pill.innerHTML = '<span class="gtp-knob" style="position:absolute;top:3px;left:3px;width:28px;height:28px;border-radius:50%;background:#ffffff;'
                    + 'box-shadow:0 2px 6px rgba(15,23,42,0.25);display:flex;align-items:center;justify-content:center;transition:left 0.22s ease">'
                    + '<svg class="gtp-knob-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="transition:opacity 0.2s ease;opacity:0"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
                    + '</span>';
                knobEl = pill.querySelector('.gtp-knob');
            }
            const knob = (on) => {
                knobEl.style.left = on ? '33px' : '3px';
                const chk = knobEl.querySelector('.gtp-knob-check');
                if (chk) chk.style.opacity = on ? '1' : '0';
            };
            pill.setAttribute('aria-label', isEnabled ? '스마트뷰 켜짐' : '스마트뷰 꺼짐');
            if (isEnabled) {
                pill.style.background = 'linear-gradient(90deg, #10b981, #0ea5e9 60%, #3b82f6)';
                pill.style.border = 'none';
                knob(true);
                // 배율 바는 자리를 그대로 차지한 채 보이기/숨기기만 해서, 켜고 끌 때 토글 위치가 움직이지 않게 한다
                if (zoomBar) {
                    zoomBar.style.setProperty('display', 'inline-flex', 'important');
                    zoomBar.style.setProperty('visibility', 'visible', 'important');
                    zoomBar.style.setProperty('opacity', '1', 'important');
                    zoomBar.style.setProperty('pointer-events', 'auto', 'important');
                }
            } else {
                pill.style.background = '#e2e8f0';
                pill.style.border = 'none';
                knob(false);
                if (zoomBar) {
                    zoomBar.style.setProperty('display', 'inline-flex', 'important');
                    zoomBar.style.setProperty('visibility', 'hidden', 'important');
                    zoomBar.style.setProperty('opacity', '0', 'important');
                    zoomBar.style.setProperty('pointer-events', 'none', 'important');
                }
            }
        }
        updateGolftopZoomDisplay();
    }

    // ⚡ 처음 화면 바꿀 때 깜빡임 없애기 (2026-12-18)
    //   오토매티는 페이지가 그려지기 전(document_start)에 화면을 잠깐 가려 둠(#t82_sv_cloak). 정리가 끝나면 걷어냄.
    //   켜져 있었는지는 골프탑 페이지 localStorage 't82_sv_cloak' 로 기억 (다음에 열 때 미리 가릴지 판단)
    function gtpSvUncloak(rememberOn) {
        try {
            if (rememberOn === true) localStorage.setItem('t82_sv_cloak', '1');
            else if (rememberOn === false) localStorage.removeItem('t82_sv_cloak');
        } catch (e) {}
        try { const c = document.getElementById('t82_sv_cloak'); if (c) c.remove(); } catch (e) {}
    }
    let __gtp_first_opt_done = false;
    function runGolftopOptimizationNow() {
        if (__gtp_is_layout_updating) return;
        if (__gtp_layout_debounce_timer) { clearTimeout(__gtp_layout_debounce_timer); __gtp_layout_debounce_timer = null; }
        if (!document.body.classList.contains('gtp-smart-layout-active')) return;
        __gtp_is_layout_updating = true;
        try {
            optimizeGolftopLayout();
        } catch (e) {
            console.warn("[골프탑 스마트 레이아웃 최적화 오류]:", e);
        } finally {
            if (__gtp_smart_layout_observer) __gtp_smart_layout_observer.takeRecords();
            __gtp_is_layout_updating = false;
            gtpSvUncloak(true);
        }
    }

    function safeRunOptimization() {
        if (__gtp_is_layout_updating) return;
        if (__gtp_layout_debounce_timer) clearTimeout(__gtp_layout_debounce_timer);
        
        __gtp_layout_debounce_timer = setTimeout(() => {
            if (!document.body.classList.contains('gtp-smart-layout-active')) return;
            __gtp_is_layout_updating = true;
            try {
                optimizeGolftopLayout();
            } catch (e) {
                console.warn("[골프탑 스마트 레이아웃 최적화 오류]:", e);
            } finally {
                // 자체 DOM 재배치로 발생한 변경 기록은 폐기 (무한 재실행/크기 반복 변동 차단)
                if (__gtp_smart_layout_observer) __gtp_smart_layout_observer.takeRecords();
                __gtp_is_layout_updating = false;
            }
        }, 250);
    }

    // ⚡ 성능: 하이라이트 동기화는 프레임당 1회 이하로 묶어서 실행 (변경마다 즉시 실행 시 getComputedStyle 폭주)
    let __gtp_highlight_sync_timer = null;
    let __gtp_highlight_sync_first_req = 0;
    function scheduleGolftopHighlightSync() {
        // ⚡ 성능: 대량 행 렌더링 중에는 계속 미루고(디바운스), 최대 1초마다 한 번만 실행
        const now = Date.now();
        if (!__gtp_highlight_sync_timer) __gtp_highlight_sync_first_req = now;
        else clearTimeout(__gtp_highlight_sync_timer);
        const waited = now - __gtp_highlight_sync_first_req;
        const delay = waited >= 1000 ? 0 : 200;
        __gtp_highlight_sync_timer = setTimeout(() => {
            __gtp_highlight_sync_timer = null;
            syncGolftopCourseButtonHighlights();
        }, delay);
    }

    // ⚡ 성능: 표 데이터만 바뀌었을 때는 우측 잔여타임 영역 높이만 가볍게 재계산
    let __gtp_right_refresh_timer = null;
    let __gtp_last_right_has_other = null;
    function isGolftopRightBoxStillStretched(box) {
        if (!box || !box.isConnected) return false;
        if (box.dataset.gtpRightStretched !== 'true' || !box.style.height) return false;
        const tbl = box.querySelector('table');
        if (tbl && tbl.dataset.gtpRightStretched !== 'true') return false;
        return true;
    }
    // 맨 아래 잔여타임 상자 끝이 예약신청란 끝과 맞는지 (화면 크기만 한 번 읽음). 많이 어긋나면 전체를 다시 맞춰야 함
    function gtpRightBottomMisaligned(pnl, hasOther) {
        try {
            const box = hasOther ? pnl.otherBox : pnl.mainBox;
            const formEnd = findReservationBottomElement();
            if (!box || !formEnd) return false;
            const bw = document.body.offsetWidth || 1;
            const k = (document.body.getBoundingClientRect().width / bw) || 1;
            const diff = (formEnd.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom) / k;
            return Math.abs(diff) > 16;
        } catch (e) { return false; }
    }
    let __gtp_right_followup_at = 0;
    function scheduleGolftopRightColumnRefresh() {
        if (__gtp_right_refresh_timer) clearTimeout(__gtp_right_refresh_timer);
        __gtp_right_refresh_timer = setTimeout(() => {
            __gtp_right_refresh_timer = null;
            if (!document.body.classList.contains('gtp-smart-layout-active')) return;
            if (__gtp_is_layout_updating) return;
            // ⚡ 성능: 표 내용만 바뀌고 잔여타임 박스 구조/높이 설정이 그대로면 무거운 재배치(줌 해제→재적용) 생략
            try {
                const pnl = findRightTimePanels(__gtp_cached_row);
                if (pnl && pnl.mainBox) {
                    const hasOtherNow = !!(pnl.otherBox && pnl.otherBox !== pnl.mainBox && pnl.otherBox.offsetHeight > 0);
                    const sameShape = __gtp_last_right_has_other === hasOtherNow;
                    if (sameShape && isGolftopRightBoxStillStretched(pnl.mainBox) && (!hasOtherNow || isGolftopRightBoxStillStretched(pnl.otherBox)) && !gtpRightBottomMisaligned(pnl, hasOtherNow)) {
                        syncGolftopCourseButtonHighlights();
                        return;
                    }
                    // ⚡ 상자는 그대로이고 골프탑이 안의 표만 새로 그린 경우: 상자에 이미 정해 둔 높이로 표만 다시 맞춤
                    //   (예전엔 확대 풀기 → 전체 크기 다시 재기 → 다시 확대를 매번 해서 클릭마다 0.1초 넘게 화면이 멈춤, 2026-12-18)
                    const boxKept = (b) => !!(b && b.isConnected && b.dataset.gtpRightStretched === 'true' && /px$/.test(b.style.height || '') && parseFloat(b.style.height) > 0);
                    if (sameShape && boxKept(pnl.mainBox) && (!hasOtherNow || boxKept(pnl.otherBox)) && !gtpRightBottomMisaligned(pnl, hasOtherNow)) {
                        __gtp_is_layout_updating = true;
                        try {
                            [pnl.mainBox, hasOtherNow ? pnl.otherBox : null].forEach(b => {
                                if (b && !isGolftopRightBoxStillStretched(b)) stretchTimeBoxInternals(b, parseFloat(b.style.height));
                            });
                        } finally {
                            if (__gtp_smart_layout_observer) __gtp_smart_layout_observer.takeRecords();
                            __gtp_is_layout_updating = false;
                        }
                        syncGolftopCourseButtonHighlights();
                        return;
                    }
                    __gtp_last_right_has_other = hasOtherNow;
                }
            } catch (e) {}
            __gtp_is_layout_updating = true;
            try {
                if (__gtp_cached_row) {
                    optimizeGolftopRightColumn(__gtp_cached_row);
                    // ★ 날짜 변경 등으로 우측 잔여타임 높이가 바뀌면 골프탑 본문(grid) 줄 높이가 달라져 좌측 골프장 선택 칸이
                    //   위로 올라가 달력을 덮거나 아래 신청란과 벌어짐 → 우측 정리 뒤 상하 간격도 다시 맞춤 (구장 클릭 때와 같게)
                    collapseTopMiddleGap(__gtp_cached_row, null, __gtp_cached_resv_blocks);
                }
            } catch (e) {
                console.warn('[골프탑 스마트뷰] 우측 영역 갱신 오류:', e);
            } finally {
                if (__gtp_smart_layout_observer) __gtp_smart_layout_observer.takeRecords();
                __gtp_is_layout_updating = false;
            }
            syncGolftopCourseButtonHighlights();
            // 상자 모양이 바뀐 직후(구장을 처음 고를 때 등)에는 높이가 덜 맞을 수 있어 잠시 뒤 한 번 더 확인 (2초에 한 번까지만: 무한 반복 방지)
            if (Date.now() - __gtp_right_followup_at > 2000) {
                __gtp_right_followup_at = Date.now();
                setTimeout(scheduleGolftopRightColumnRefresh, 350);
            }
        }, 40); // ⚡ 예전 0.4초 → 0.04초: 골프탑이 표를 다시 그린 직후 바로 맞춤 (0.5초 뒤 화면이 한 번 더 움직이던 것, 2026-12-18)
    }

    // 잔여타임 표 행/셀, 복사용 텍스트영역 등 레이아웃과 무관한 데이터 변경인지 판별
    function isGolftopDataOnlyMutation(m) {
        const t = m.target && m.target.nodeType === 1 ? m.target : (m.target ? m.target.parentElement : null);
        if (!t) return true;
        if (t.closest('textarea')) return true;
        // ★ 골프탑 알림창('복사되었습니다' 등 #alert_pop 모달)·배경막·복사용 임시 입력칸은 화면 배치와 무관
        //   (이걸 레이아웃 변경으로 보면 기간 조회로 표가 수천 줄일 때 전체 재배치가 돌아 수 초간 멈춤)
        const POPUP_SEL = '.modal, .modal-backdrop, #alert_pop, .swal2-container, [role="dialog"], .layer_pop, .popup';
        if (t.closest(POPUP_SEL)) return true;
        const popNodes = [...m.addedNodes, ...m.removedNodes];
        if (popNodes.length > 0 && popNodes.every(n => n.nodeType === 3 || n.nodeType === 8 ||
            (n.nodeType === 1 && (/^(TEXTAREA|INPUT|SCRIPT|STYLE|LINK)$/.test(n.tagName) || (n.matches && n.matches(POPUP_SEL)))))) return true;
        const keyEls = [__gtp_cached_course_col, __gtp_cached_row, __gtp_cached_date_col, __gtp_cached_detail_col].filter(Boolean);
        // ★ 골프탑 '타임리스트 복사'는 body 에 이름 없는 임시 DIV 를 붙였다 바로 뗌 (복사용) → 화면 배치와 무관
        //   (이걸 레이아웃 변경으로 보면 '복사되었습니다' 뒤 전체 재배치가 돌아 기간 조회 시 7초 넘게 멈춤)
        if (t === document.body && popNodes.length > 0 && popNodes.every(n => n.nodeType === 3 || n.nodeType === 8 ||
            (n.nodeType === 1 && !n.isConnected && !n.id && !n.className &&
                !keyEls.some(k => n === k || n.contains(k)) && !(n.querySelector && n.querySelector('[id^="gtp_"], [class*="gtp-"]'))))) return true;
        // 레이아웃 핵심 컨테이너를 포함하는(상위) 요소의 변경은 레이아웃 변경으로 간주
        if (keyEls.some(k => t === k || t.contains(k))) return false;
        // 잔여타임 상자(제목·표·복사칸 통째로 다시 그림)와 공지 탭 내용은 데이터 변경 (기간 조회 때 전체 재배치 방지)
        if (t.closest('.mm-timebox, .mm-tabcontent')) return true;
        // 구장 선택 영역 내부 변경은 레이아웃 변경 (구장 목록 재렌더링)
        if (__gtp_cached_course_col && __gtp_cached_course_col.contains(t)) return false;
        // 독립된 데이터 표(레이아웃 컨테이너를 포함하지 않는 표) 내부 변경
        const tbl = t.closest('table');
        if (tbl && !keyEls.some(k => tbl.contains(k))) return true;
        // 추가/삭제된 노드가 전부 표 조각/텍스트이면 데이터 변경
        const nodes = [...m.addedNodes, ...m.removedNodes];
        if (nodes.length > 0 && nodes.every(n => n.nodeType === 3 || (n.nodeType === 1 && /^(TABLE|TBODY|THEAD|TR|TD|TH|BR|SPAN|FONT|B)$/.test(n.tagName)))) return true;
        return false;
    }

    // 스마트뷰 추가 기능이 화면에 붙이는 요소들 (변화 감지에서 제외)
    const GTP_OWN_UI_SELECTOR = '#gtp_near_card, #gtp_cheap_summary, .gtp-cheap-badge, #gtp_smartview_float_wrap';

    function isGolftopSelfMutation(m) {
        const t = m.target && m.target.nodeType === 1 ? m.target : (m.target ? m.target.parentElement : null);
        if (!t) return true;
        // 스마트뷰가 직접 만든 표시(가까운 구장 카드, 종합상황판 요약·배지, 숨겨 둔 켜기/끄기 카드)가 바뀐 것은 골프탑 화면 변화가 아님
        //   -> 이걸 골프탑 변화로 보면 카드가 뜨거나 날씨가 채워질 때마다 레이아웃 전체를 다시 계산해 느려짐
        if (t.closest && t.closest('#gtp_smart_course_wrapper, #gtp_smart_regions_grid, #gtp_layout_toast, #gtp_layout_toggle_pill, #gtp_status_panel, #gtp_smart_cal_box, #gtp_smart_filter_box, ' + GTP_OWN_UI_SELECTOR)) return true;
        const nodes = [...m.addedNodes, ...m.removedNodes].filter(n => n.nodeType === 1);
        if (nodes.length > 0 && nodes.every(n => n.id === 'gtp_smart_course_wrapper' || n.id === 'gtp_smart_regions_grid' || n.id === 'gtp_layout_toast' ||
            n.id === 'gtp_smart_cal_box' || n.id === 'gtp_smart_filter_box' || n.classList.contains('gtp-smart-resv-container') ||
            n.classList.contains('gtp-smart-course-btn') || n.classList.contains('gtp-smart-col-course') || (n.matches && n.matches(GTP_OWN_UI_SELECTOR)))) return true;
        return false;
    }

    function applyGolftopSmartLayout(enabled) {
        if (!isTargetGolftopAllowedPage()) {
            gtpSvUncloak(null);
            document.body.classList.remove('gtp-smart-layout-active');
            restoreGolftopLayout();
            const existingPill = document.getElementById('gtp_layout_toggle_pill');
            if (existingPill) existingPill.remove();
            return;
        }
        injectGolftopSmartLayoutStyles();
        createOrUpdateGolftopTogglePill(enabled);
        ensureGolftopPinchZoomViewport(enabled);
        initGolftopTouchPinchZoom();

        if (!__gtp_resize_listener_attached) {
            __gtp_resize_listener_attached = true;
            window.addEventListener('resize', () => {
                if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return;
                if (__gtp_is_pinching) return;
                // visualViewport scale check omitted to ensure split-screen always resizes
                // ★ 모바일 소프트 키보드 팝업 시에는 세로(height)만 변하고 가로(width)는 그대로이므로,
                //   가로 폭 변화가 없거나 입력창 포커스 중일 때는 zoom/레이아웃 재계산을 건너뛰어 키보드가 닫히지 않게 보호!
                const activeEl = document.activeElement;
                if (activeEl && /^(INPUT|TEXTAREA|SELECT)$/.test(activeEl.tagName)) return;
                const cw = document.documentElement.clientWidth || window.innerWidth || 0;
                const ch = window.innerHeight || 0;
                // 가로가 그대로여도 세로가 크게 바뀌면(창 높이 조절) 골프장 선택 칸 높이를 다시 맞춤
                if (Math.abs(cw - __gtp_last_client_width) < 4 && Math.abs(ch - (window.__gtp_last_client_height || 0)) < 30) return;
                const widthChanged = Math.abs(cw - __gtp_last_client_width) >= 4;
                __gtp_last_client_width = cw;
                window.__gtp_last_client_height = ch;
                // ★ 가로 폭이 바뀌면(모바일 분할화면 전환 등) 예전 폭 기준으로 고정해 둔 높이/여백을 모두 지우고 처음처럼 다시 배치
                //   (안 지우면 칸 사이가 벌어지고 골프장 선택 칸이 예약신청란을 덮어 신청란이 안 보임)
                if (widthChanged) {
                    gtpResetGapCollapse();
                    safeRunOptimization();
                    return;
                }
                collapseTopMiddleGap(__gtp_cached_row, null, __gtp_cached_resv_blocks);
                optimizeGolftopRightColumn(__gtp_cached_row);
                applyGolftopResponsiveScale(false);
            });
        }

        if (enabled) {
            document.body.classList.add('gtp-smart-layout-active');
            document.documentElement.classList.add('gtp-smart-html-active');
            document.documentElement.style.setProperty('overflow-y', 'auto', 'important');
            document.documentElement.style.setProperty('height', 'auto', 'important');
            document.body.style.setProperty('overflow-y', 'auto', 'important');
            document.body.style.setProperty('height', 'auto', 'important');
            document.body.style.setProperty('padding-bottom', '70px', 'important');
            __gtp_last_client_width = document.documentElement.clientWidth || window.innerWidth || 0;
            applyGolftopResponsiveScale(false);
            // ⚡ 처음 한 번은 기다리지 않고 바로 정리 (예전엔 0.25초 뒤)
            if (!__gtp_first_opt_done) { __gtp_first_opt_done = true; runGolftopOptimizationNow(); }
            else safeRunOptimization();

            // DOM 변화 감지 (원본 구장 버튼 class/style 변화 및 잔여타임 테이블 갱신 시 구장 불 들어오기 즉시 동기화)
            if (!__gtp_smart_layout_observer) {
                __gtp_smart_layout_observer = new MutationObserver((mutations) => {
                    if (__gtp_is_layout_updating) return;
                    if (!document.body.classList.contains('gtp-smart-layout-active')) return;

                    // 원본 구장 버튼의 class/style 속성 변경이나 잔여타임 테이블 변경 시 하이라이트 즉시 동기화
                    const hasExternalChange = mutations.some(m => {
                        const t = m.target && m.target.nodeType === 1 ? m.target : (m.target ? m.target.parentElement : null);
                        if (!t) return false;
                        if (t.closest && t.closest('#gtp_smart_regions_grid, #gtp_layout_toast, #gtp_layout_toggle_pill, textarea, ' + GTP_OWN_UI_SELECTOR)) return false;
                        return true;
                    });
                    if (hasExternalChange) {
                        scheduleGolftopHighlightSync();
                    }

                    const childListMutations = mutations.filter(m => m.type === 'childList');
                    if (childListMutations.length === 0 || childListMutations.every(isGolftopSelfMutation)) return;
                    // ★ 잔여타임 표/복사 텍스트 영역 등 '데이터만' 바뀐 경우 전체 레이아웃 재구성 생략 (기간 길게 조회/복사 시 버벅임 방지)
                    const layoutMutations = childListMutations.filter(m => !isGolftopSelfMutation(m) && !isGolftopDataOnlyMutation(m));
                    if (layoutMutations.length === 0) {
                        scheduleGolftopRightColumnRefresh();
                        return;
                    }
                    safeRunOptimization();
                });
                __gtp_smart_layout_observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['class', 'style']
                });
            }
        } else {
            gtpSvUncloak(null);
            document.body.classList.remove('gtp-smart-layout-active');
            restoreGolftopLayout();

            if (__gtp_smart_layout_observer) {
                __gtp_smart_layout_observer.disconnect();
                __gtp_smart_layout_observer = null;
            }
        }
    }

    // 스토리지 변경 이벤트 실시간 감청 (사이드패널 체크박스 <-> 본문 플로팅 버튼 동기화)
    try {
        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === 'local') {
                if (changes[GTP_ONLY_MAIN_STORAGE_KEY]) {
                    const onlyMainVal = !!changes[GTP_ONLY_MAIN_STORAGE_KEY].newValue;
                    try { localStorage.setItem(GTP_ONLY_MAIN_STORAGE_KEY, String(onlyMainVal)); } catch(e) {}
                    isGolftopSmartLayoutEnabled().then(enabled => {
                        applyGolftopSmartLayout(enabled);
                    });
                }
                if (changes[GTP_LAYOUT_STORAGE_KEY]) {
                    const nextVal = !!changes[GTP_LAYOUT_STORAGE_KEY].newValue;
                    applyGolftopSmartLayout(nextVal);
                }
            }
        });
    } catch (e) {}

    // 모바일: 예약/대기/홍보 신청 화면(/Manage/Main)을 자동으로 PC 화면(?pc=1)으로 열기 (2026-12-12)
    //   골프탑은 모바일에서 이 메뉴를 누르면 자체 모바일 화면을 보여줘서, [PC화면]을 한 번 더 눌러야 스마트뷰가 나왔음
    //   - 메뉴를 누르는 순간 주소에 pc=1 을 붙이고, 그래도 pc 없이 열리면 열린 뒤 바꿈. 주소에 pc 값이 이미 있으면 그대로 둠
    //   - 스마트뷰가 꺼져 있거나 오토매티 자동등록 중이면 동작하지 않음
    (function initGtpMobilePcView() {
        const MARK = 'gtp_mobile_pc1_redirect';
        const toPcUrl = (href) => {
            try {
                const u = new URL(href, location.href);
                if (u.host !== location.host || !/^\/manage\/main\/?$/i.test(u.pathname) || u.searchParams.get('pc')) return '';
                u.searchParams.set('pc', '1');
                return u.href;
            } catch (e) { return ''; }
        };
        try {
            if (!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) return;
            const KEYS = [GTP_LAYOUT_STORAGE_KEY, 'v2_smartviewEnabled', 't82_smartview_plan_block'];
            const val = {};
            const usable = () => val[GTP_LAYOUT_STORAGE_KEY] !== false && val['v2_smartviewEnabled'] !== false && val['t82_smartview_plan_block'] !== true
                && document.documentElement.getAttribute('data-tee82-active') !== 'true';
            chrome.storage.onChanged.addListener((ch, area) => {
                if (area === 'local') KEYS.forEach(k => { if (ch[k]) val[k] = ch[k].newValue; });
            });
            chrome.storage.local.get(KEYS, (res) => {
                Object.assign(val, res || {});
                document.addEventListener('click', (e) => {
                    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                    if (!a || !usable()) return;
                    const next = /^(?:#|javascript:)/i.test(a.getAttribute('href') || '') ? '' : toPcUrl(a.href);
                    if (next) a.href = next;
                }, true);
                if (window.top !== window) return;
                const next = toPcUrl(location.href);
                if (!next) {
                    if (/[?&]pc=/i.test(location.search)) sessionStorage.removeItem(MARK);
                    return;
                }
                if (!usable()) return;
                // 골프탑이 pc=1 을 떼고 되돌려 보내는 경우 끝없이 새로 열리지 않게 함
                if (Date.now() - Number(sessionStorage.getItem(MARK) || 0) < 15000) return;
                sessionStorage.setItem(MARK, String(Date.now()));
                location.replace(next);
            });
        } catch (e) {}
    })();

    // 초기 로딩 시 레이아웃 매니저 자동 가동
    (async function initGolftopSmartLayout() {
        try {
            const enabled = await isGolftopSmartLayoutEnabled();
            const runInit = () => {
                applyGolftopSmartLayout(enabled);
                // 늦게 렌더링되는 SPA/Vue 프레임워크 대응
                // ⚡ 성능: 이미 제대로 적용돼 있으면 다시 돌리지 않음 (전체 정리 1회 0.5초 → 예전엔 로딩 때 4번 반복)
                const rerunIfBroken = () => {
                    if (!document.body.classList.contains('gtp-smart-layout-active')) return;
                    if (__gtp_is_layout_updating || gtpLayoutLooksIntact()) return;
                    optimizeGolftopLayout();
                };
                setTimeout(rerunIfBroken, 400);
                setTimeout(rerunIfBroken, 1000);
                setTimeout(rerunIfBroken, 2000);
            };
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', runInit);
            } else {
                runInit();
            }
            // 모바일 기기 + 주소에 pc=1 없음: 처음엔 화면이 덜 그려져 PC 화면인지 모를 수 있으니 조금 뒤 다시 확인
            if (!enabled && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) {
                const retry = () => {
                    if (!document.body || document.body.classList.contains('gtp-smart-layout-active')) return;
                    if (!isTargetGolftopAllowedPage()) return;
                    isGolftopSmartLayoutEnabled().then(en => {
                        if (en && !document.body.classList.contains('gtp-smart-layout-active')) applyGolftopSmartLayout(true);
                    });
                };
                [500, 1200, 2500, 5000].forEach(ms => setTimeout(retry, ms));
            }
        } catch (e) {
            console.warn("[골프탑 스마트 레이아웃] 초기화 중 예외:", e);
        }
    })();

    // ===== [가까운 구장 기능 시작] =====
    // =====================================================================
    // 가까운 구장 찾기
    //   구장을 고르면 그 날짜에 잔여타임이 있는 '가까운 구장'을 가까운 순으로 보여줌
    //   - 위치: 카카오맵 좌표(골프탑 인트라 구장 85곳, 2026-11-29 수집). 2.5 단위 = 1m 인 평면 좌표
    //   - 거리·시간: 카카오모빌리티 길찾기로 미리 계산한 표(GTP_NEAR_ROUTES). 표에 없는 먼 구장만 직선거리로 표시
    //   - 잔여타임: 골프탑 화면이 쓰는 것과 같은 요청(ajax_place2: 선택한 구장의 잔여타임)을 가까운 구장 몇 곳만 보냄
    //   - 스마트뷰가 켜져 있을 때만, 오토매티 골프탑 자동등록 중에는 동작하지 않음
    // =====================================================================
    const GTP_NEAR_COORDS = {
        '고양cc': [468748, 1149580], '남양주cc (9홀x2)': [547668, 1160984], '베스트밸리cc': [474612, 1182080],
        '비전힐스cc': [558728, 1151878], '서울한양cc': [467885, 1154853], '파주cc': [478053, 1207360],
        '포레스트힐cc': [560164, 1214992], '한양파인cc': [469821, 1153433], '강남300cc': [539488, 1079546],
        '골프존_송도': [409608, 1070953], '골프존_안성H': [575910, 999140], '골프존_안성W': [543356, 993499],
        '골프존_이글몬트': [573390, 998095], '그린힐cc': [595318, 1070992], '더크로스비': [591200, 1037618],
        '라비돌cc': [496480, 1024438], '리베라cc': [525031, 1025341], '베어즈베스트청라': [419289, 1123828],
        '비에이비스타': [592533, 1022843], '비에이비스타(P)': [592533, 1022843], '세현cc': [541801, 1024456],
        '신라cc': [654225, 1074970], '신안cc': [555857, 999659], '썬밸리_여주': [663441, 1047663],
        '양평TPC': [643883, 1089158], '용인cc': [576472, 1003419], '지산cc': [574681, 1032612],
        '캐슬렉스_서울': [537386, 1110467], '크리스밸리': [609536, 991498], '클럽72': [382550, 1106989],
        '클럽72(오션)': [382553, 1106998], '태광cc': [518883, 1051633], '파인크리크': [552418, 998091],
        '한원cc': [528995, 1016148], '해솔리아cc': [540892, 1029198], '골프존_진천': [590501, 922368],
        '골프존_천안': [569380, 918180], '골프존_화랑': [605003, 922960], '대영베이스cc': [686811, 958597],
        '대영힐스': [689205, 959617], '떼제베(동북)': [571288, 879838], '떼제베(서남)': [571288, 879838],
        '레인보우힐스cc': [644433, 980365], '로얄포레cc': [650858, 971630], '모카cc(구세일)': [650274, 978943],
        '보령베이스 (9홀x2)': [415197, 786305], '속리산cc': [675304, 819875], '솔라고cc': [348989, 889058],
        '썬밸리_음성': [603400, 982766], '올데이': [674935, 1003398], '임페리얼레이크': [693023, 981380],
        '플라밍고': [407248, 976033], '히든밸리cc': [569517, 946151], '썬밸리_동원': [674987, 1106844],
        '썬밸리_설악': [829438, 1340278], '알펜시아700': [872968, 1159588], '알펜시아cc': [867193, 1157480],
        '알프스대영': [737648, 1101877], '에스파크_남한강': [673615, 1030961], '옥스필드': [686152, 1118550],
        '웰리힐리cc': [772855, 1105713], '파인밸리cc': [988310, 1082664], '가산cc': [830852, 720718],
        '에스파크_밀양': [915391, 560185], '엠스클럽 의성': [850556, 776113], '영광cc': [366260, 516700],
        '골프존_오라(제주)': [386870, -12370], '그린필드cc(제주)': [417588, -8127], '라온cc(제주)': [332344, -41871],
        '라헨느cc(제주)': [410247, -11023], '블랙스톤cc(제주)': [339620, -43080], '사이프러스cc(제주)': [440283, -22018],
        '샤인빌cc(제주)': [450723, -41116], '서귀포팬텀cc(제주)': [404286, -50629], '시에나cc(제주)': [402873, -17430],
        '아난티(제주)': [439291, 7535], '아덴힐cc(제주)': [352674, -40096], '에버리스(제주)': [352423, -33333],
        '에코랜드cc(제주)': [422600, -10168], '엘리시안(제주)': [355955, -33210], '중문cc(제주)': [361643, -67158],
        '캐슬렉스cc(제주)': [348428, -42060], '타미우스cc(제주)': [357628, -38965], '테디밸리cc(제주)': [348298, -55270],
        '한라산cc(제주)': [394428, -13500]
    };
    const GTP_NEAR_SHOW = 5;      // 보여줄 구장 수
    const GTP_NEAR_BATCH = 12;    // 한 번에 잔여타임을 확인할 가까운 구장 수
    const GTP_NEAR_MAX = 36;      // 최대 확인 구장 수 (5곳을 못 채우면 12곳씩 더 멀리 확인)

    function gtpNearKey(name) { return String(name || '').replace(/\s+/g, ' ').trim(); }
    function gtpNearCoord(name) {
        const k = gtpNearKey(name);
        if (GTP_NEAR_COORDS[k]) return GTP_NEAR_COORDS[k];
        // 띄어쓰기만 다른 경우만 같은 구장으로 봄 (클럽72/오션, 비에이비스타/(P) 처럼 괄호가 다르면 다른 구장)
        const ks = k.replace(/\s+/g, '');
        for (const key of Object.keys(GTP_NEAR_COORDS)) {
            if (key.replace(/\s+/g, '') === ks) return GTP_NEAR_COORDS[key];
        }
        return null;
    }
    function gtpNearDistKm(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) / 2500; }

    // 자동차 거리·시간표 (카카오모빌리티 길찾기, 평일 오전 7시 출발 예측, 추천 경로) - tools/kakao_route_matrix.js 로 계산해 넣음
    //   형식: '구장A|구장B'(이름 가나다순) : [거리 0.1km 단위, 분]. 각 구장에서 가까운 30곳까지만 있음
    const GTP_NEAR_ROUTES = /*ROUTES_START*/{"골프존_안성H|용인cc":[123,22],"비에이비스타|용인cc":[213,36],"용인cc|지산cc":[194,30],"남양주cc (9홀x2)|비전힐스cc":[179,31],"고양cc|베스트밸리cc":[192,33],"강남300cc|캐슬렉스_서울":[285,50],"신라cc|양평TPC":[213,33],"대영베이스cc|로얄포레cc":[204,22],"베어즈베스트청라|클럽72":[232,22],"골프존_송도|라비돌cc":[565,85],"골프존_천안|떼제베(동북)":[266,39],"떼제베(동북)|임페리얼레이크":[869,82],"알펜시아cc|웰리힐리cc":[620,55],"고양cc|한양파인cc":[35,8],"고양cc|서울한양cc":[40,9],"고양cc|베어즈베스트청라":[290,33],"고양cc|파주cc":[394,43],"고양cc|캐슬렉스_서울":[629,80],"고양cc|남양주cc (9홀x2)":[507,56],"고양cc|비전힐스cc":[564,58],"고양cc|클럽72(오션)":[474,38],"고양cc|클럽72":[474,38],"고양cc|골프존_송도":[765,67],"강남300cc|고양cc":[632,89],"고양cc|태광cc":[553,112],"고양cc|포레스트힐cc":[738,72],"고양cc|라비돌cc":[648,109],"고양cc|리베라cc":[637,121],"고양cc|해솔리아cc":[716,132],"고양cc|세현cc":[708,131],"고양cc|한원cc":[707,130],"고양cc|그린힐cc":[902,96],"고양cc|지산cc":[980,113],"고양cc|더크로스비":[973,104],"고양cc|골프존_안성W":[875,145],"고양cc|파인크리크":[835,141],"고양cc|신안cc":[855,141],"고양cc|비에이비스타":[1052,107],"고양cc|비에이비스타(P)":[1052,107],"고양cc|용인cc":[1163,132],"고양cc|골프존_이글몬트":[1121,122],"고양cc|플라밍고":[1280,163],"남양주cc (9홀x2)|캐슬렉스_서울":[319,57],"남양주cc (9홀x2)|포레스트힐cc":[283,45],"남양주cc (9홀x2)|베스트밸리cc":[395,54],"남양주cc (9홀x2)|한양파인cc":[403,50],"남양주cc (9홀x2)|서울한양cc":[418,52],"강남300cc|남양주cc (9홀x2)":[599,67],"남양주cc (9홀x2)|파주cc":[610,56],"그린힐cc|남양주cc (9홀x2)":[604,60],"남양주cc (9홀x2)|태광cc":[625,90],"남양주cc (9홀x2)|양평TPC":[692,78],"남양주cc (9홀x2)|더크로스비":[663,82],"남양주cc (9홀x2)|지산cc":[671,91],"남양주cc (9홀x2)|해솔리아cc":[684,111],"남양주cc (9홀x2)|베어즈베스트청라":[688,76],"남양주cc (9홀x2)|세현cc":[676,110],"남양주cc (9홀x2)|신라cc":[862,85],"남양주cc (9홀x2)|리베라cc":[742,92],"남양주cc (9홀x2)|썬밸리_동원":[874,82],"남양주cc (9홀x2)|옥스필드":[850,79],"남양주cc (9홀x2)|비에이비스타":[742,88],"남양주cc (9홀x2)|비에이비스타(P)":[742,88],"남양주cc (9홀x2)|라비돌cc":[787,119],"남양주cc (9홀x2)|한원cc":[805,103],"남양주cc (9홀x2)|용인cc":[853,112],"남양주cc (9홀x2)|신안cc":[870,113],"남양주cc (9홀x2)|썬밸리_여주":[854,76],"남양주cc (9홀x2)|파인크리크":[803,118],"골프존_안성H|남양주cc (9홀x2)":[830,83],"베스트밸리cc|파주cc":[178,25],"베스트밸리cc|서울한양cc":[192,32],"베스트밸리cc|한양파인cc":[159,30],"베스트밸리cc|베어즈베스트청라":[443,55],"베스트밸리cc|비전힐스cc":[488,59],"베스트밸리cc|포레스트힐cc":[659,65],"베스트밸리cc|캐슬렉스_서울":[553,80],"베스트밸리cc|클럽72(오션)":[627,60],"베스트밸리cc|클럽72":[627,60],"강남300cc|베스트밸리cc":[807,89],"골프존_송도|베스트밸리cc":[687,101],"베스트밸리cc|태광cc":[859,114],"라비돌cc|베스트밸리cc":[789,101],"그린힐cc|베스트밸리cc":[812,80],"리베라cc|베스트밸리cc":[976,104],"베스트밸리cc|해솔리아cc":[916,127],"베스트밸리cc|세현cc":[908,125],"베스트밸리cc|한원cc":[1038,121],"베스트밸리cc|지산cc":[904,113],"더크로스비|베스트밸리cc":[885,86],"베스트밸리cc|양평TPC":[1006,109],"베스트밸리cc|비에이비스타":[976,107],"베스트밸리cc|비에이비스타(P)":[976,107],"베스트밸리cc|신안cc":[1056,136],"베스트밸리cc|파인크리크":[1036,135],"골프존_안성W|베스트밸리cc":[1074,115],"베스트밸리cc|용인cc":[1087,132],"골프존_이글몬트|베스트밸리cc":[1034,106],"비전힐스cc|캐슬렉스_서울":[318,47],"비전힐스cc|포레스트힐cc":[397,45],"강남300cc|비전힐스cc":[571,55],"그린힐cc|비전힐스cc":[594,51],"비전힐스cc|한양파인cc":[515,54],"비전힐스cc|서울한양cc":[531,56],"비전힐스cc|파주cc":[649,57],"비전힐스cc|양평TPC":[569,68],"비전힐스cc|태광cc":[624,80],"더크로스비|비전힐스cc":[667,57],"비전힐스cc|지산cc":[670,79],"비전힐스cc|신라cc":[739,76],"비전힐스cc|해솔리아cc":[682,99],"비전힐스cc|썬밸리_동원":[752,72],"비전힐스cc|세현cc":[674,97],"리베라cc|비전힐스cc":[740,69],"비전힐스cc|옥스필드":[728,69],"비에이비스타|비전힐스cc":[745,57],"비에이비스타(P)|비전힐스cc":[745,57],"비전힐스cc|한원cc":[804,93],"라비돌cc|비전힐스cc":[887,79],"베어즈베스트청라|비전힐스cc":[793,83],"비전힐스cc|썬밸리_여주":[731,65],"비전힐스cc|용인cc":[852,102],"비전힐스cc|신안cc":[869,102],"골프존_안성H|비전힐스cc":[803,71],"비전힐스cc|파인크리크":[801,108],"서울한양cc|한양파인cc":[14,3],"서울한양cc|파주cc":[399,45],"베어즈베스트청라|서울한양cc":[321,37],"서울한양cc|캐슬렉스_서울":[573,81],"서울한양cc|클럽72(오션)":[510,43],"서울한양cc|클럽72":[510,43],"골프존_송도|서울한양cc":[798,71],"강남300cc|서울한양cc":[671,94],"서울한양cc|포레스트힐cc":[682,73],"서울한양cc|태광cc":[636,117],"라비돌cc|서울한양cc":[668,82],"리베라cc|서울한양cc":[767,115],"서울한양cc|해솔리아cc":[782,137],"서울한양cc|세현cc":[774,135],"서울한양cc|한원cc":[768,135],"그린힐cc|서울한양cc":[835,79],"서울한양cc|지산cc":[924,113],"더크로스비|서울한양cc":[907,84],"서울한양cc|파인크리크":[901,146],"골프존_안성W|서울한양cc":[1096,115],"서울한양cc|신안cc":[921,147],"비에이비스타|서울한양cc":[985,84],"비에이비스타(P)|서울한양cc":[985,84],"서울한양cc|용인cc":[1107,132],"서울한양cc|양평TPC":[1026,109],"서울한양cc|플라밍고":[1281,164],"파주cc|한양파인cc":[392,38],"파주cc|포레스트힐cc":[568,51],"베어즈베스트청라|파주cc":[623,66],"캐슬렉스_서울|파주cc":[744,67],"클럽72(오션)|파주cc":[798,68],"클럽72|파주cc":[798,68],"강남300cc|파주cc":[1025,86],"골프존_송도|파주cc":[1099,101],"태광cc|파주cc":[1047,100],"그린힐cc|파주cc":[1062,86],"라비돌cc|파주cc":[955,110],"리베라cc|파주cc":[1194,103],"파주cc|해솔리아cc":[1123,128],"세현cc|파주cc":[1129,102],"파주cc|한원cc":[1245,121],"지산cc|파주cc":[1111,85],"양평TPC|파주cc":[1080,96],"더크로스비|파주cc":[1134,92],"비에이비스타|파주cc":[1030,102],"비에이비스타(P)|파주cc":[1030,102],"신라cc|파주cc":[1245,101],"썬밸리_동원|파주cc":[1262,99],"신안cc|파주cc":[1298,115],"파인크리크|파주cc":[1256,113],"골프존_안성W|파주cc":[1292,116],"캐슬렉스_서울|포레스트힐cc":[555,71],"포레스트힐cc|한양파인cc":[631,73],"강남300cc|포레스트힐cc":[928,85],"그린힐cc|포레스트힐cc":[898,76],"양평TPC|포레스트힐cc":[828,86],"썬밸리_동원|포레스트힐cc":[1010,88],"옥스필드|포레스트힐cc":[985,85],"베어즈베스트청라|포레스트힐cc":[967,96],"태광cc|포레스트힐cc":[957,94],"신라cc|포레스트힐cc":[993,90],"더크로스비|포레스트힐cc":[1006,84],"지산cc|포레스트힐cc":[1014,84],"포레스트힐cc|해솔리아cc":[1313,105],"세현cc|포레스트힐cc":[1033,97],"리베라cc|포레스트힐cc":[1097,98],"비에이비스타|포레스트힐cc":[1084,84],"비에이비스타(P)|포레스트힐cc":[1084,84],"썬밸리_여주|포레스트힐cc":[1003,81],"라비돌cc|포레스트힐cc":[1101,120],"포레스트힐cc|한원cc":[1153,112],"클럽72(오션)|포레스트힐cc":[1142,100],"클럽72|포레스트힐cc":[1142,100],"골프존_송도|포레스트힐cc":[1199,145],"알프스대영|포레스트힐cc":[1299,92],"베어즈베스트청라|한양파인cc":[305,35],"캐슬렉스_서울|한양파인cc":[520,64],"클럽72(오션)|한양파인cc":[480,38],"클럽72|한양파인cc":[480,38],"강남300cc|한양파인cc":[656,92],"골프존_송도|한양파인cc":[783,69],"태광cc|한양파인cc":[694,87],"라비돌cc|한양파인cc":[653,80],"리베라cc|한양파인cc":[752,113],"한양파인cc|해솔리아cc":[737,134],"세현cc|한양파인cc":[919,100],"한양파인cc|한원cc":[728,132],"그린힐cc|한양파인cc":[819,76],"지산cc|한양파인cc":[900,83],"더크로스비|한양파인cc":[892,82],"파인크리크|한양파인cc":[1046,110],"골프존_안성W|한양파인cc":[1081,113],"신안cc|한양파인cc":[1088,112],"비에이비스타|한양파인cc":[970,82],"비에이비스타(P)|한양파인cc":[970,82],"용인cc|한양파인cc":[1063,112],"양평TPC|한양파인cc":[1064,99],"골프존_이글몬트|한양파인cc":[1041,102],"강남300cc|태광cc":[227,39],"강남300cc|해솔리아cc":[308,58],"강남300cc|세현cc":[300,56],"강남300cc|리베라cc":[344,44],"강남300cc|그린힐cc":[363,57],"강남300cc|지산cc":[302,42],"강남300cc|한원cc":[407,59],"강남300cc|더크로스비":[419,51],"강남300cc|라비돌cc":[526,75],"강남300cc|비에이비스타":[476,63],"강남300cc|비에이비스타(P)":[476,63],"강남300cc|신안cc":[448,70],"강남300cc|파인크리크":[428,69],"강남300cc|용인cc":[485,64],"강남300cc|골프존_안성W":[467,73],"강남300cc|골프존_이글몬트":[443,54],"강남300cc|골프존_안성H":[447,54],"강남300cc|양평TPC":[592,81],"강남300cc|크리스밸리":[564,75],"강남300cc|신라cc":[677,84],"강남300cc|썬밸리_음성":[590,79],"강남300cc|썬밸리_여주":[742,75],"강남300cc|베어즈베스트청라":[712,98],"골프존_송도|클럽72":[409,46],"골프존_송도|클럽72(오션)":[409,46],"골프존_송도|베어즈베스트청라":[393,59],"골프존_송도|플라밍고":[1063,139],"골프존_송도|태광cc":[596,96],"골프존_송도|리베라cc":[662,108],"강남300cc|골프존_송도":[636,89],"골프존_송도|한원cc":[728,119],"골프존_송도|캐슬렉스_서울":[725,105],"골프존_송도|해솔리아cc":[756,119],"골프존_송도|세현cc":[772,114],"골프존_송도|골프존_안성W":[965,126],"골프존_송도|파인크리크":[881,125],"골프존_송도|신안cc":[901,126],"골프존_송도|남양주cc (9홀x2)":[977,129],"골프존_송도|지산cc":[771,113],"골프존_송도|비전힐스cc":[942,114],"골프존_송도|골프존_이글몬트":[932,126],"골프존_송도|용인cc":[932,139],"골프존_송도|골프존_안성H":[936,126],"골프존_송도|더크로스비":[887,123],"골프존_송도|그린힐cc":[885,121],"골프존_송도|비에이비스타":[944,127],"골프존_송도|비에이비스타(P)":[944,127],"골프존_안성H|골프존_이글몬트":[39,7],"골프존_안성H|신안cc":[119,22],"골프존_안성H|파인크리크":[169,27],"골프존_안성H|비에이비스타":[289,33],"골프존_안성H|비에이비스타(P)":[289,33],"골프존_안성H|썬밸리_음성":[226,32],"골프존_안성H|골프존_안성W":[232,32],"골프존_안성H|지산cc":[186,33],"골프존_안성H|크리스밸리":[200,28],"골프존_안성H|더크로스비":[267,44],"골프존_안성H|세현cc":[278,34],"골프존_안성H|해솔리아cc":[286,35],"골프존_안성H|한원cc":[297,48],"골프존_안성H|히든밸리cc":[363,51],"골프존_안성H|리베라cc":[400,54],"골프존_안성H|레인보우힐스cc":[435,47],"골프존_안성H|그린힐cc":[531,62],"골프존_안성H|모카cc(구세일)":[504,53],"골프존_안성H|태광cc":[437,54],"골프존_안성H|골프존_진천":[444,44],"골프존_안성H|로얄포레cc":[485,50],"골프존_안성H|골프존_천안":[628,67],"골프존_안성H|골프존_화랑":[483,54],"골프존_안성H|라비돌cc":[680,71],"골프존_안성H|올데이":[474,52],"골프존_안성H|썬밸리_여주":[674,63],"골프존_안성H|에스파크_남한강":[568,74],"골프존_안성H|신라cc":[695,74],"골프존_안성W|파인크리크":[110,15],"골프존_안성W|신안cc":[130,15],"골프존_안성W|한원cc":[216,34],"골프존_안성W|골프존_이글몬트":[196,34],"골프존_안성W|세현cc":[197,21],"골프존_안성W|용인cc":[325,50],"골프존_안성W|해솔리아cc":[204,22],"골프존_안성W|리베라cc":[276,39],"골프존_안성W|지산cc":[341,48],"골프존_안성W|히든밸리cc":[310,39],"골프존_안성W|라비돌cc":[515,49],"골프존_안성W|비에이비스타":[467,58],"골프존_안성W|비에이비스타(P)":[467,58],"골프존_안성W|썬밸리_음성":[404,57],"골프존_안성W|태광cc":[356,40],"골프존_안성W|더크로스비":[440,59],"골프존_안성W|크리스밸리":[378,54],"골프존_안성W|골프존_천안":[631,65],"골프존_안성W|골프존_진천":[468,59],"골프존_안성W|그린힐cc":[623,75],"골프존_안성W|골프존_화랑":[563,72],"골프존_안성W|레인보우힐스cc":[635,70],"골프존_안성W|모카cc(구세일)":[617,65],"골프존_안성W|로얄포레cc":[597,62],"골프존_안성W|떼제베(동북)":[788,73],"골프존_안성W|떼제베(서남)":[788,73],"골프존_안성W|캐슬렉스_서울":[649,72],"골프존_안성W|썬밸리_여주":[792,84],"골프존_이글몬트|용인cc":[158,27],"골프존_이글몬트|신안cc":[114,22],"골프존_이글몬트|파인크리크":[164,27],"골프존_이글몬트|비에이비스타":[323,38],"골프존_이글몬트|비에이비스타(P)":[323,38],"골프존_이글몬트|썬밸리_음성":[261,37],"골프존_이글몬트|지산cc":[181,33],"골프존_이글몬트|크리스밸리":[235,34],"골프존_이글몬트|세현cc":[273,33],"골프존_이글몬트|더크로스비":[262,47],"골프존_이글몬트|해솔리아cc":[281,35],"골프존_이글몬트|한원cc":[293,47],"골프존_이글몬트|히든밸리cc":[399,48],"골프존_이글몬트|리베라cc":[395,53],"골프존_이글몬트|레인보우힐스cc":[469,53],"골프존_이글몬트|그린힐cc":[566,67],"골프존_이글몬트|태광cc":[433,53],"골프존_이글몬트|골프존_진천":[479,50],"골프존_이글몬트|모카cc(구세일)":[539,59],"골프존_이글몬트|골프존_천안":[662,73],"골프존_이글몬트|라비돌cc":[675,69],"골프존_이글몬트|골프존_화랑":[518,60],"골프존_이글몬트|로얄포레cc":[520,56],"골프존_이글몬트|올데이":[508,58],"골프존_이글몬트|썬밸리_여주":[707,68],"골프존_이글몬트|에스파크_남한강":[602,80],"골프존_이글몬트|신라cc":[730,79],"그린힐cc|더크로스비":[225,40],"그린힐cc|지산cc":[334,51],"그린힐cc|비에이비스타":[312,49],"그린힐cc|비에이비스타(P)":[312,49],"그린힐cc|양평TPC":[332,46],"그린힐cc|신라cc":[451,54],"그린힐cc|해솔리아cc":[430,67],"그린힐cc|캐슬렉스_서울":[445,47],"그린힐cc|용인cc":[420,73],"그린힐cc|세현cc":[422,64],"그린힐cc|썬밸리_여주":[452,46],"그린힐cc|태광cc":[478,60],"그린힐cc|크리스밸리":[457,63],"그린힐cc|신안cc":[569,75],"그린힐cc|리베라cc":[493,56],"그린힐cc|파인크리크":[549,74],"그린힐cc|한원cc":[557,71],"그린힐cc|썬밸리_동원":[559,56],"그린힐cc|에스파크_남한강":[626,67],"그린힐cc|썬밸리_음성":[483,67],"그린힐cc|옥스필드":[612,63],"그린힐cc|레인보우힐스cc":[613,70],"그린힐cc|올데이":[636,54],"그린힐cc|모카cc(구세일)":[755,60],"더크로스비|비에이비스타":[97,14],"더크로스비|비에이비스타(P)":[97,14],"더크로스비|지산cc":[195,26],"더크로스비|용인cc":[205,34],"더크로스비|크리스밸리":[276,34],"더크로스비|해솔리아cc":[290,39],"더크로스비|세현cc":[283,38],"더크로스비|신안cc":[430,49],"더크로스비|파인크리크":[410,49],"더크로스비|썬밸리_음성":[302,37],"더크로스비|한원cc":[418,60],"더크로스비|리베라cc":[392,42],"더크로스비|썬밸리_여주":[360,44],"더크로스비|신라cc":[368,54],"더크로스비|태광cc":[409,44],"더크로스비|양평TPC":[424,57],"더크로스비|레인보우힐스cc":[447,59],"더크로스비|에스파크_남한강":[466,56],"더크로스비|모카cc(구세일)":[598,51],"더크로스비|로얄포레cc":[578,48],"더크로스비|올데이":[479,44],"더크로스비|캐슬렉스_서울":[518,52],"더크로스비|히든밸리cc":[632,63],"더크로스비|라비돌cc":[545,72],"더크로스비|썬밸리_동원":[616,78],"라비돌cc|리베라cc":[160,33],"라비돌cc|한원cc":[203,46],"라비돌cc|태광cc":[182,27],"라비돌cc|해솔리아cc":[341,56],"라비돌cc|세현cc":[333,55],"라비돌cc|파인크리크":[460,66],"라비돌cc|신안cc":[480,66],"라비돌cc|지산cc":[439,66],"라비돌cc|용인cc":[562,98],"라비돌cc|캐슬렉스_서울":[520,81],"라비돌cc|비에이비스타":[612,84],"라비돌cc|비에이비스타(P)":[612,84],"라비돌cc|플라밍고":[750,80],"라비돌cc|히든밸리cc":[711,74],"그린힐cc|라비돌cc":[641,84],"라비돌cc|썬밸리_음성":[771,99],"라비돌cc|크리스밸리":[744,95],"라비돌cc|베어즈베스트청라":[692,84],"골프존_천안|라비돌cc":[901,81],"골프존_진천|라비돌cc":[876,77],"라비돌cc|클럽72":[746,77],"리베라cc|한원cc":[89,24],"리베라cc|해솔리아cc":[188,41],"리베라cc|세현cc":[210,47],"리베라cc|태광cc":[157,29],"리베라cc|파인크리크":[246,49],"리베라cc|신안cc":[267,49],"리베라cc|지산cc":[292,53],"리베라cc|용인cc":[454,83],"리베라cc|비에이비스타":[466,75],"리베라cc|비에이비스타(P)":[466,75],"리베라cc|캐슬렉스_서울":[551,61],"리베라cc|썬밸리_음성":[624,88],"리베라cc|히든밸리cc":[571,78],"리베라cc|크리스밸리":[598,84],"골프존_천안|리베라cc":[749,66],"골프존_진천|리베라cc":[726,63],"레인보우힐스cc|리베라cc":[836,68],"리베라cc|플라밍고":[850,109],"골프존_화랑|리베라cc":[787,72],"리베라cc|모카cc(구세일)":[917,93],"리베라cc|양평TPC":[783,89],"베어즈베스트청라|클럽72(오션)":[251,24],"베어즈베스트청라|캐슬렉스_서울":[630,119],"베어즈베스트청라|태광cc":[731,111],"리베라cc|베어즈베스트청라":[879,103],"베어즈베스트청라|플라밍고":[1191,155],"베어즈베스트청라|한원cc":[898,124],"베어즈베스트청라|해솔리아cc":[883,128],"베어즈베스트청라|세현cc":[865,129],"골프존_안성W|베어즈베스트청라":[1061,114],"베어즈베스트청라|지산cc":[898,128],"베어즈베스트청라|파인크리크":[992,139],"그린힐cc|베어즈베스트청라":[891,116],"베어즈베스트청라|신안cc":[1013,140],"더크로스비|베어즈베스트청라":[1002,108],"베어즈베스트청라|용인cc":[1060,154],"골프존_이글몬트|베어즈베스트청라":[1043,119],"골프존_안성H|베어즈베스트청라":[1048,119],"베어즈베스트청라|비에이비스타":[1072,143],"비에이비스타|지산cc":[286,28],"비에이비스타|크리스밸리":[211,25],"비에이비스타|썬밸리_음성":[237,29],"비에이비스타|신안cc":[388,53],"비에이비스타|파인크리크":[500,51],"비에이비스타|세현cc":[373,41],"비에이비스타|해솔리아cc":[381,42],"비에이비스타|한원cc":[529,54],"레인보우힐스cc|비에이비스타":[448,44],"모카cc(구세일)|비에이비스타":[568,45],"비에이비스타|썬밸리_여주":[460,45],"로얄포레cc|비에이비스타":[547,42],"비에이비스타|태광cc":[483,43],"비에이비스타|히든밸리cc":[545,56],"비에이비스타|신라cc":[481,55],"비에이비스타|에스파크_남한강":[513,56],"비에이비스타|양평TPC":[567,60],"비에이비스타|올데이":[525,44],"골프존_진천|비에이비스타":[511,46],"골프존_화랑|비에이비스타":[519,53],"비에이비스타(P)|지산cc":[286,28],"비에이비스타(P)|용인cc":[212,35],"비에이비스타(P)|크리스밸리":[211,25],"비에이비스타(P)|썬밸리_음성":[237,29],"비에이비스타(P)|신안cc":[388,53],"비에이비스타(P)|파인크리크":[500,51],"비에이비스타(P)|세현cc":[373,41],"비에이비스타(P)|해솔리아cc":[381,42],"비에이비스타(P)|한원cc":[529,54],"레인보우힐스cc|비에이비스타(P)":[448,44],"모카cc(구세일)|비에이비스타(P)":[568,45],"비에이비스타(P)|썬밸리_여주":[460,45],"로얄포레cc|비에이비스타(P)":[547,42],"비에이비스타(P)|태광cc":[483,43],"비에이비스타(P)|히든밸리cc":[545,56],"비에이비스타(P)|신라cc":[481,55],"비에이비스타(P)|에스파크_남한강":[513,56],"비에이비스타(P)|양평TPC":[567,60],"비에이비스타(P)|올데이":[525,44],"골프존_진천|비에이비스타(P)":[511,46],"골프존_화랑|비에이비스타(P)":[519,53],"세현cc|해솔리아cc":[28,5],"세현cc|한원cc":[168,29],"세현cc|파인크리크":[159,17],"세현cc|신안cc":[180,18],"세현cc|지산cc":[179,30],"세현cc|태광cc":[208,25],"세현cc|용인cc":[273,50],"세현cc|썬밸리_음성":[416,67],"세현cc|크리스밸리":[390,64],"세현cc|히든밸리cc":[484,47],"세현cc|캐슬렉스_서울":[486,59],"골프존_천안|세현cc":[771,66],"레인보우힐스cc|세현cc":[818,64],"골프존_진천|세현cc":[708,60],"모카cc(구세일)|세현cc":[811,61],"골프존_화랑|세현cc":[769,68],"세현cc|양평TPC":[736,82],"로얄포레cc|세현cc":[790,58],"세현cc|신라cc":[651,76],"세현cc|썬밸리_여주":[629,66],"신라cc|썬밸리_여주":[183,29],"신라cc|썬밸리_동원":[290,41],"신라cc|에스파크_남한강":[418,57],"신라cc|옥스필드":[343,47],"신라cc|올데이":[532,60],"신라cc|알프스대영":[482,43],"신라cc|지산cc":[571,62],"신라cc|크리스밸리":[542,77],"레인보우힐스cc|신라cc":[512,68],"모카cc(구세일)|신라cc":[628,64],"신라cc|임페리얼레이크":[673,66],"로얄포레cc|신라cc":[607,61],"신라cc|썬밸리_음성":[569,81],"신라cc|용인cc":[557,91],"대영힐스|신라cc":[686,67],"대영베이스cc|신라cc":[689,68],"신라cc|캐슬렉스_서울":[839,75],"신라cc|해솔리아cc":[666,77],"신라cc|웰리힐리cc":[725,62],"신라cc|신안cc":[805,87],"신안cc|파인크리크":[74,13],"신안cc|용인cc":[241,40],"신안cc|한원cc":[223,33],"신안cc|해솔리아cc":[211,21],"신안cc|지산cc":[243,42],"신안cc|썬밸리_음성":[344,50],"신안cc|크리스밸리":[317,47],"신안cc|히든밸리cc":[327,32],"신안cc|태광cc":[377,36],"골프존_천안|신안cc":[705,61],"골프존_진천|신안cc":[529,52],"레인보우힐스cc|신안cc":[639,56],"골프존_화랑|신안cc":[590,61],"모카cc(구세일)|신안cc":[631,53],"로얄포레cc|신안cc":[610,50],"신안cc|캐슬렉스_서울":[656,71],"신안cc|썬밸리_여주":[791,83],"신안cc|올데이":[591,71],"떼제베(동북)|신안cc":[835,72],"썬밸리_여주|에스파크_남한강":[278,39],"썬밸리_여주|올데이":[514,49],"썬밸리_여주|양평TPC":[368,43],"썬밸리_동원|썬밸리_여주":[427,63],"레인보우힐스cc|썬밸리_여주":[491,58],"모카cc(구세일)|썬밸리_여주":[601,53],"썬밸리_여주|임페리얼레이크":[577,61],"썬밸리_여주|옥스필드":[566,49],"로얄포레cc|썬밸리_여주":[580,49],"썬밸리_여주|크리스밸리":[544,67],"썬밸리_여주|썬밸리_음성":[570,70],"썬밸리_여주|지산cc":[569,50],"대영힐스|썬밸리_여주":[667,56],"썬밸리_여주|알프스대영":[446,37],"대영베이스cc|썬밸리_여주":[670,57],"썬밸리_여주|용인cc":[567,78],"썬밸리_여주|파인크리크":[784,74],"썬밸리_여주|웰리힐리cc":[689,56],"썬밸리_여주|해솔리아cc":[665,64],"썬밸리_동원|양평TPC":[409,49],"양평TPC|옥스필드":[382,46],"양평TPC|에스파크_남한강":[486,67],"양평TPC|지산cc":[652,64],"양평TPC|올데이":[603,62],"알프스대영|양평TPC":[572,56],"양평TPC|크리스밸리":[570,82],"양평TPC|캐슬렉스_서울":[689,68],"레인보우힐스cc|양평TPC":[646,71],"양평TPC|용인cc":[627,92],"모카cc(구세일)|양평TPC":[709,68],"골프존_안성H|양평TPC":[781,79],"썬밸리_음성|양평TPC":[729,75],"골프존_이글몬트|양평TPC":[799,85],"로얄포레cc|양평TPC":[689,65],"양평TPC|임페리얼레이크":[722,71],"양평TPC|해솔리아cc":[747,80],"신안cc|양평TPC":[882,98],"양평TPC|파인크리크":[867,89],"양평TPC|웰리힐리cc":[823,76],"용인cc|파인크리크":[288,48],"썬밸리_음성|용인cc":[240,36],"용인cc|크리스밸리":[213,34],"용인cc|해솔리아cc":[281,53],"용인cc|한원cc":[416,70],"용인cc|히든밸리cc":[393,59],"레인보우힐스cc|용인cc":[450,51],"용인cc|태광cc":[473,58],"모카cc(구세일)|용인cc":[520,58],"로얄포레cc|용인cc":[500,55],"골프존_진천|용인cc":[458,51],"골프존_화랑|용인cc":[519,61],"골프존_천안|용인cc":[643,75],"올데이|용인cc":[485,58],"에스파크_남한강|용인cc":[579,79],"지산cc|해솔리아cc":[190,26],"지산cc|파인크리크":[310,36],"지산cc|한원cc":[318,48],"지산cc|크리스밸리":[296,39],"썬밸리_음성|지산cc":[320,38],"지산cc|태광cc":[310,33],"지산cc|캐슬렉스_서울":[468,45],"지산cc|히든밸리cc":[623,61],"레인보우힐스cc|지산cc":[530,53],"모카cc(구세일)|지산cc":[600,60],"로얄포레cc|지산cc":[579,57],"에스파크_남한강|지산cc":[599,60],"올데이|지산cc":[620,49],"골프존_진천|지산cc":[539,52],"캐슬렉스_서울|태광cc":[327,60],"캐슬렉스_서울|해솔리아cc":[568,71],"캐슬렉스_서울|한원cc":[607,71],"비에이비스타|캐슬렉스_서울":[596,52],"비에이비스타(P)|캐슬렉스_서울":[596,52],"캐슬렉스_서울|파인크리크":[688,81],"용인cc|캐슬렉스_서울":[631,71],"골프존_안성H|캐슬렉스_서울":[614,64],"골프존_이글몬트|캐슬렉스_서울":[609,63],"썬밸리_음성|크리스밸리":[87,14],"레인보우힐스cc|크리스밸리":[191,28],"모카cc(구세일)|크리스밸리":[261,35],"로얄포레cc|크리스밸리":[241,31],"크리스밸리|파인크리크":[414,48],"크리스밸리|히든밸리cc":[484,48],"올데이|크리스밸리":[359,43],"골프존_화랑|크리스밸리":[445,50],"골프존_진천|크리스밸리":[400,44],"에스파크_남한강|크리스밸리":[454,64],"크리스밸리|해솔리아cc":[518,53],"골프존_천안|크리스밸리":[584,67],"대영베이스cc|크리스밸리":[402,45],"임페리얼레이크|크리스밸리":[482,53],"크리스밸리|한원cc":[542,68],"대영힐스|크리스밸리":[399,44],"클럽72|플라밍고":[1242,145],"클럽72|태광cc":[775,101],"캐슬렉스_서울|클럽72":[906,94],"강남300cc|클럽72":[849,90],"리베라cc|클럽72":[965,96],"클럽72|한원cc":[952,122],"남양주cc (9홀x2)|클럽72":[872,80],"클럽72|해솔리아cc":[934,121],"세현cc|클럽72":[984,96],"비전힐스cc|클럽72":[1012,81],"골프존_안성W|클럽72":[1146,107],"클럽72|파인크리크":[1060,129],"신안cc|클럽72":[1153,106],"지산cc|클럽72":[1014,91],"그린힐cc|클럽72":[1016,108],"골프존_이글몬트|클럽72":[1170,108],"용인cc|클럽72":[1177,113],"더크로스비|클럽72":[1113,100],"솔라고cc|클럽72":[1535,136],"골프존_안성H|클럽72":[1175,109],"클럽72(오션)|플라밍고":[1242,145],"라비돌cc|클럽72(오션)":[747,77],"클럽72(오션)|태광cc":[775,101],"캐슬렉스_서울|클럽72(오션)":[906,94],"강남300cc|클럽72(오션)":[849,90],"리베라cc|클럽72(오션)":[965,96],"클럽72(오션)|한원cc":[952,122],"남양주cc (9홀x2)|클럽72(오션)":[872,80],"클럽72(오션)|해솔리아cc":[934,121],"세현cc|클럽72(오션)":[984,96],"비전힐스cc|클럽72(오션)":[1012,81],"골프존_안성W|클럽72(오션)":[1146,107],"클럽72(오션)|파인크리크":[1059,129],"신안cc|클럽72(오션)":[1153,106],"지산cc|클럽72(오션)":[1014,91],"그린힐cc|클럽72(오션)":[1016,108],"골프존_이글몬트|클럽72(오션)":[1171,108],"용인cc|클럽72(오션)":[1177,113],"더크로스비|클럽72(오션)":[1113,100],"솔라고cc|클럽72(오션)":[1535,136],"골프존_안성H|클럽72(오션)":[1175,109],"태광cc|해솔리아cc":[183,42],"태광cc|한원cc":[199,37],"태광cc|파인크리크":[316,57],"크리스밸리|태광cc":[620,55],"썬밸리_음성|태광cc":[646,59],"태광cc|히든밸리cc":[640,86],"양평TPC|태광cc":[738,86],"태광cc|플라밍고":[897,118],"파인크리크|한원cc":[181,31],"파인크리크|해솔리아cc":[169,20],"썬밸리_음성|파인크리크":[440,52],"파인크리크|히든밸리cc":[372,37],"골프존_천안|파인크리크":[684,60],"골프존_진천|파인크리크":[621,53],"골프존_화랑|파인크리크":[683,62],"레인보우힐스cc|파인크리크":[686,60],"모카cc(구세일)|파인크리크":[724,55],"로얄포레cc|파인크리크":[703,51],"떼제베(동북)|파인크리크":[815,72],"떼제베(서남)|파인크리크":[815,72],"한원cc|해솔리아cc":[150,38],"한원cc|히든밸리cc":[454,73],"썬밸리_음성|한원cc":[670,65],"골프존_천안|한원cc":[669,62],"골프존_진천|한원cc":[646,60],"골프존_화랑|한원cc":[707,68],"레인보우힐스cc|한원cc":[756,64],"모카cc(구세일)|한원cc":[748,61],"플라밍고|한원cc":[856,74],"로얄포레cc|한원cc":[727,58],"양평TPC|한원cc":[895,91],"썬밸리_음성|해솔리아cc":[544,57],"해솔리아cc|히든밸리cc":[494,49],"레인보우힐스cc|해솔리아cc":[826,66],"골프존_천안|해솔리아cc":[779,67],"골프존_진천|해솔리아cc":[716,61],"모카cc(구세일)|해솔리아cc":[818,62],"골프존_화랑|해솔리아cc":[777,70],"골프존_진천|골프존_화랑":[150,26],"골프존_진천|골프존_천안":[210,29],"골프존_진천|히든밸리cc":[179,24],"골프존_진천|떼제베(동북)":[318,44],"골프존_진천|떼제베(서남)":[318,44],"골프존_진천|썬밸리_음성":[318,42],"골프존_진천|로얄포레cc":[416,38],"골프존_진천|레인보우힐스cc":[393,47],"골프존_진천|모카cc(구세일)":[435,42],"골프존_진천|대영베이스cc":[581,54],"골프존_진천|대영힐스":[577,54],"골프존_진천|더크로스비":[577,55],"골프존_진천|올데이":[600,67],"골프존_진천|임페리얼레이크":[634,58],"골프존_진천|속리산cc":[765,58],"골프존_진천|에스파크_남한강":[717,89],"골프존_천안|히든밸리cc":[332,41],"골프존_천안|골프존_화랑":[334,49],"골프존_천안|떼제베(서남)":[266,39],"골프존_천안|썬밸리_음성":[502,66],"골프존_천안|로얄포레cc":[600,62],"골프존_천안|레인보우힐스cc":[577,72],"골프존_천안|모카cc(구세일)":[619,65],"골프존_천안|비에이비스타":[688,71],"골프존_천안|비에이비스타(P)":[688,71],"골프존_천안|지산cc":[723,77],"골프존_천안|더크로스비":[753,80],"골프존_천안|대영베이스cc":[765,76],"골프존_천안|대영힐스":[762,76],"골프존_천안|올데이":[784,92],"골프존_천안|임페리얼레이크":[818,80],"골프존_천안|태광cc":[817,80],"골프존_화랑|히든밸리cc":[258,39],"골프존_화랑|떼제베(동북)":[342,49],"골프존_화랑|떼제베(서남)":[342,49],"골프존_화랑|썬밸리_음성":[385,54],"골프존_화랑|로얄포레cc":[427,46],"골프존_화랑|레인보우힐스cc":[408,52],"골프존_화랑|모카cc(구세일)":[446,49],"골프존_화랑|대영베이스cc":[557,56],"골프존_화랑|대영힐스":[554,56],"골프존_화랑|임페리얼레이크":[657,63],"골프존_화랑|올데이":[615,72],"골프존_화랑|지산cc":[600,62],"골프존_화랑|더크로스비":[584,62],"골프존_화랑|속리산cc":[790,62],"골프존_화랑|에스파크_남한강":[732,94],"대영베이스cc|대영힐스":[12,2],"대영베이스cc|임페리얼레이크":[169,21],"대영베이스cc|모카cc(구세일)":[209,24],"대영베이스cc|올데이":[269,36],"대영베이스cc|레인보우힐스cc":[269,27],"대영베이스cc|에스파크_남한강":[453,63],"대영베이스cc|썬밸리_음성":[429,52],"대영베이스cc|비에이비스타":[713,57],"대영베이스cc|비에이비스타(P)":[713,57],"대영베이스cc|히든밸리cc":[670,60],"골프존_안성H|대영베이스cc":[645,63],"대영베이스cc|용인cc":[661,68],"골프존_이글몬트|대영베이스cc":[680,69],"대영베이스cc|더크로스비":[662,56],"대영베이스cc|지산cc":[802,60],"대영베이스cc|신안cc":[776,64],"대영베이스cc|양평TPC":[779,72],"대영베이스cc|속리산cc":[791,97],"대영베이스cc|떼제베(동북)":[769,70],"대영베이스cc|떼제베(서남)":[769,70],"대영베이스cc|파인크리크":[869,66],"그린힐cc|대영베이스cc":[819,62],"골프존_안성W|대영베이스cc":[763,77],"대영힐스|임페리얼레이크":[165,20],"대영힐스|로얄포레cc":[201,21],"대영힐스|모카cc(구세일)":[206,23],"대영힐스|올데이":[266,35],"대영힐스|레인보우힐스cc":[266,27],"대영힐스|에스파크_남한강":[449,63],"대영힐스|썬밸리_음성":[426,51],"대영힐스|비에이비스타":[710,56],"대영힐스|비에이비스타(P)":[710,56],"골프존_안성H|대영힐스":[642,63],"대영힐스|히든밸리cc":[667,60],"대영힐스|용인cc":[658,68],"골프존_이글몬트|대영힐스":[676,69],"대영힐스|더크로스비":[659,55],"대영힐스|지산cc":[798,60],"대영힐스|양평TPC":[776,71],"대영힐스|신안cc":[773,64],"대영힐스|속리산cc":[788,96],"대영힐스|파인크리크":[866,66],"대영힐스|떼제베(동북)":[766,69],"대영힐스|떼제베(서남)":[766,69],"그린힐cc|대영힐스":[816,62],"대영힐스|썬밸리_동원":[782,81],"떼제베(동북)|히든밸리cc":[494,62],"떼제베(동북)|썬밸리_음성":[670,75],"떼제베(동북)|크리스밸리":[730,70],"골프존_이글몬트|떼제베(동북)":[754,84],"골프존_안성H|떼제베(동북)":[719,78],"떼제베(동북)|속리산cc":[639,58],"떼제베(동북)|로얄포레cc":[712,65],"떼제베(동북)|용인cc":[733,84],"떼제베(동북)|레인보우힐스cc":[713,76],"떼제베(동북)|모카cc(구세일)":[731,68],"떼제베(동북)|한원cc":[800,74],"떼제베(동북)|비에이비스타":[804,72],"떼제베(동북)|비에이비스타(P)":[804,72],"떼제베(동북)|세현cc":[902,78],"떼제베(동북)|해솔리아cc":[910,79],"떼제베(동북)|리베라cc":[880,78],"떼제베(동북)|지산cc":[813,86],"더크로스비|떼제베(동북)":[858,78],"떼제베(동북)|올데이":[1027,87],"떼제베(동북)|라비돌cc":[912,103],"떼제베(서남)|히든밸리cc":[494,62],"떼제베(서남)|썬밸리_음성":[670,75],"떼제베(서남)|크리스밸리":[730,70],"골프존_이글몬트|떼제베(서남)":[754,84],"골프존_안성H|떼제베(서남)":[719,78],"떼제베(서남)|속리산cc":[639,58],"떼제베(서남)|신안cc":[835,72],"떼제베(서남)|로얄포레cc":[712,65],"떼제베(서남)|용인cc":[733,84],"떼제베(서남)|레인보우힐스cc":[713,76],"떼제베(서남)|모카cc(구세일)":[731,68],"떼제베(서남)|한원cc":[800,74],"떼제베(서남)|비에이비스타":[804,72],"떼제베(서남)|비에이비스타(P)":[804,72],"떼제베(서남)|세현cc":[902,78],"떼제베(서남)|해솔리아cc":[910,79],"떼제베(서남)|리베라cc":[880,78],"떼제베(서남)|지산cc":[813,86],"떼제베(서남)|임페리얼레이크":[869,82],"더크로스비|떼제베(서남)":[858,78],"떼제베(서남)|올데이":[1027,87],"떼제베(서남)|라비돌cc":[912,103],"레인보우힐스cc|모카cc(구세일)":[130,18],"레인보우힐스cc|로얄포레cc":[111,15],"레인보우힐스cc|올데이":[304,34],"레인보우힐스cc|썬밸리_음성":[242,35],"레인보우힐스cc|임페리얼레이크":[346,39],"레인보우힐스cc|에스파크_남한강":[421,55],"레인보우힐스cc|히든밸리cc":[491,53],"로얄포레cc|모카cc(구세일)":[50,9],"로얄포레cc|올데이":[372,32],"로얄포레cc|임페리얼레이크":[276,28],"로얄포레cc|썬밸리_음성":[267,37],"로얄포레cc|에스파크_남한강":[470,58],"로얄포레cc|히든밸리cc":[504,45],"그린힐cc|로얄포레cc":[736,58],"모카cc(구세일)|올데이":[393,36],"모카cc(구세일)|임페리얼레이크":[297,32],"모카cc(구세일)|썬밸리_음성":[286,44],"모카cc(구세일)|에스파크_남한강":[491,62],"모카cc(구세일)|히든밸리cc":[525,48],"보령베이스 (9홀x2)|솔라고cc":[747,72],"떼제베(동북)|보령베이스 (9홀x2)":[1087,101],"떼제베(서남)|보령베이스 (9홀x2)":[1087,101],"보령베이스 (9홀x2)|플라밍고":[921,79],"골프존_천안|보령베이스 (9홀x2)":[1249,99],"골프존_진천|보령베이스 (9홀x2)":[1345,108],"보령베이스 (9홀x2)|히든밸리cc":[1297,105],"골프존_화랑|보령베이스 (9홀x2)":[1496,121],"골프존_안성W|보령베이스 (9홀x2)":[1430,105],"라비돌cc|보령베이스 (9홀x2)":[1349,102],"보령베이스 (9홀x2)|파인크리크":[1321,105],"보령베이스 (9홀x2)|신안cc":[1342,105],"보령베이스 (9홀x2)|한원cc":[1366,103],"보령베이스 (9홀x2)|속리산cc":[1568,120],"리베라cc|보령베이스 (9홀x2)":[1335,136],"골프존_이글몬트|보령베이스 (9홀x2)":[1497,125],"골프존_안성H|보령베이스 (9홀x2)":[1502,126],"보령베이스 (9홀x2)|세현cc":[1408,111],"보령베이스 (9홀x2)|용인cc":[1496,138],"보령베이스 (9홀x2)|썬밸리_음성":[1576,144],"보령베이스 (9홀x2)|해솔리아cc":[1416,113],"보령베이스 (9홀x2)|영광cc":[1632,120],"보령베이스 (9홀x2)|크리스밸리":[1550,141],"골프존_송도|보령베이스 (9홀x2)":[1662,166],"보령베이스 (9홀x2)|태광cc":[1415,109],"보령베이스 (9홀x2)|지산cc":[1571,132],"보령베이스 (9홀x2)|비에이비스타":[1833,139],"보령베이스 (9홀x2)|비에이비스타(P)":[1833,139],"로얄포레cc|보령베이스 (9홀x2)":[1779,131],"레인보우힐스cc|보령베이스 (9홀x2)":[1742,137],"골프존_천안|속리산cc":[856,68],"로얄포레cc|속리산cc":[1090,73],"모카cc(구세일)|속리산cc":[1110,77],"속리산cc|임페리얼레이크":[1007,96],"레인보우힐스cc|속리산cc":[1078,79],"속리산cc|히든밸리cc":[907,85],"속리산cc|썬밸리_음성":[1142,92],"속리산cc|엠스클럽 의성":[898,65],"속리산cc|올데이":[1084,113],"속리산cc|크리스밸리":[1202,87],"가산cc|속리산cc":[974,74],"골프존_안성H|속리산cc":[1171,86],"골프존_이글몬트|속리산cc":[1205,92],"속리산cc|용인cc":[1293,99],"속리산cc|에스파크_남한강":[1187,141],"속리산cc|신안cc":[1269,89],"속리산cc|파인크리크":[1249,88],"골프존_안성W|속리산cc":[1212,87],"비에이비스타|속리산cc":[1174,81],"비에이비스타(P)|속리산cc":[1174,81],"속리산cc|썬밸리_여주":[1433,127],"더크로스비|속리산cc":[1240,90],"속리산cc|지산cc":[1373,101],"세현cc|속리산cc":[1344,93],"솔라고cc|플라밍고":[596,67],"골프존_송도|솔라고cc":[1363,164],"라비돌cc|솔라고cc":[1050,97],"솔라고cc|한원cc":[1163,97],"골프존_안성W|솔라고cc":[1131,101],"골프존_천안|솔라고cc":[1299,117],"떼제베(동북)|솔라고cc":[1235,134],"떼제베(서남)|솔라고cc":[1235,134],"리베라cc|솔라고cc":[1150,134],"솔라고cc|히든밸리cc":[1238,108],"솔라고cc|파인크리크":[1175,95],"솔라고cc|신안cc":[1195,96],"솔라고cc|태광cc":[1249,107],"세현cc|솔라고cc":[1262,109],"솔라고cc|해솔리아cc":[1269,103],"골프존_진천|솔라고cc":[1394,126],"베어즈베스트청라|솔라고cc":[1491,180],"골프존_이글몬트|솔라고cc":[1291,120],"골프존_안성H|솔라고cc":[1296,121],"솔라고cc|용인cc":[1373,134],"골프존_화랑|솔라고cc":[1552,140],"솔라고cc|지산cc":[1406,126],"강남300cc|솔라고cc":[1734,151],"솔라고cc|썬밸리_음성":[1452,140],"비에이비스타|솔라고cc":[1659,137],"비에이비스타(P)|솔라고cc":[1659,137],"솔라고cc|크리스밸리":[1426,137],"썬밸리_음성|히든밸리cc":[400,47],"썬밸리_음성|올데이":[387,44],"썬밸리_음성|에스파크_남한강":[481,65],"썬밸리_음성|임페리얼레이크":[506,52],"에스파크_남한강|올데이":[208,36],"올데이|임페리얼레이크":[148,20],"썬밸리_동원|올데이":[870,75],"옥스필드|올데이":[806,74],"알프스대영|올데이":[692,63],"올데이|히든밸리cc":[692,74],"올데이|파인크리크":[685,75],"골프존_안성W|올데이":[652,78],"세현cc|올데이":[695,65],"에스파크_남한강|임페리얼레이크":[333,45],"비에이비스타|임페리얼레이크":[644,53],"비에이비스타(P)|임페리얼레이크":[644,53],"더크로스비|임페리얼레이크":[598,53],"골프존_안성H|임페리얼레이크":[593,61],"용인cc|임페리얼레이크":[605,67],"골프존_이글몬트|임페리얼레이크":[627,67],"썬밸리_동원|임페리얼레이크":[634,72],"임페리얼레이크|히든밸리cc":[727,65],"알프스대영|임페리얼레이크":[651,61],"임페리얼레이크|지산cc":[743,60],"그린힐cc|임페리얼레이크":[756,62],"옥스필드|임페리얼레이크":[765,73],"신안cc|임페리얼레이크":[710,80],"임페리얼레이크|파인크리크":[926,72],"웰리힐리cc|임페리얼레이크":[870,80],"골프존_안성W|플라밍고":[831,81],"세현cc|플라밍고":[963,87],"플라밍고|해솔리아cc":[963,78],"파인크리크|플라밍고":[880,83],"신안cc|플라밍고":[922,84],"플라밍고|히든밸리cc":[891,84],"골프존_이글몬트|플라밍고":[992,96],"강남300cc|플라밍고":[1435,126],"골프존_안성H|플라밍고":[997,97],"용인cc|플라밍고":[1139,107],"골프존_천안|플라밍고":[931,97],"지산cc|플라밍고":[1113,105],"캐슬렉스_서울|플라밍고":[1201,141],"플라밍고|한양파인cc":[1278,124],"떼제베(동북)|플라밍고":[986,115],"떼제베(서남)|플라밍고":[986,115],"골프존_진천|플라밍고":[1026,105],"비에이비스타|플라밍고":[1360,112],"그린힐cc|히든밸리cc":[818,92],"썬밸리_동원|옥스필드":[111,14],"썬밸리_동원|알프스대영":[364,39],"썬밸리_동원|에스파크_남한강":[501,79],"썬밸리_동원|웰리힐리cc":[554,61],"비에이비스타|썬밸리_동원":[837,73],"비에이비스타(P)|썬밸리_동원":[837,73],"썬밸리_동원|지산cc":[919,77],"레인보우힐스cc|썬밸리_동원":[917,85],"모카cc(구세일)|썬밸리_동원":[980,82],"썬밸리_동원|크리스밸리":[972,92],"로얄포레cc|썬밸리_동원":[959,78],"썬밸리_동원|캐슬렉스_서울":[809,88],"강남300cc|썬밸리_동원":[818,94],"썬밸리_동원|용인cc":[992,102],"썬밸리_동원|썬밸리_음성":[998,96],"골프존_안성H|썬밸리_동원":[1051,93],"대영베이스cc|썬밸리_동원":[786,82],"골프존_이글몬트|썬밸리_동원":[1086,98],"썬밸리_동원|해솔리아cc":[1015,91],"세현cc|썬밸리_동원":[1025,95],"썬밸리_설악|알펜시아700":[1091,81],"썬밸리_설악|알펜시아cc":[1110,83],"썬밸리_설악|웰리힐리cc":[1650,115],"썬밸리_설악|알프스대영":[1752,118],"썬밸리_설악|옥스필드":[1629,125],"썬밸리_동원|썬밸리_설악":[1660,129],"썬밸리_설악|포레스트힐cc":[1987,150],"썬밸리_설악|파인밸리cc":[1491,104],"썬밸리_설악|양평TPC":[1721,140],"신라cc|썬밸리_설악":[1804,152],"비전힐스cc|썬밸리_설악":[1850,136],"남양주cc (9홀x2)|썬밸리_설악":[1989,148],"썬밸리_설악|썬밸리_여주":[1992,141],"썬밸리_설악|에스파크_남한강":[2006,152],"그린힐cc|썬밸리_설악":[1980,171],"썬밸리_설악|올데이":[2145,169],"썬밸리_설악|캐슬렉스_서울":[2065,149],"썬밸리_설악|파주cc":[2375,162],"썬밸리_설악|임페리얼레이크":[2202,164],"더크로스비|썬밸리_설악":[2311,166],"베스트밸리cc|썬밸리_설악":[2285,179],"강남300cc|썬밸리_설악":[2328,173],"비에이비스타|썬밸리_설악":[2357,166],"비에이비스타(P)|썬밸리_설악":[2357,166],"썬밸리_설악|지산cc":[2422,164],"모카cc(구세일)|썬밸리_설악":[2389,184],"레인보우힐스cc|썬밸리_설악":[2441,179],"썬밸리_설악|한양파인cc":[2277,167],"대영힐스|썬밸리_설악":[2329,178],"서울한양cc|썬밸리_설악":[2306,179],"알펜시아700|알펜시아cc":[53,8],"알펜시아700|웰리힐리cc":[635,56],"알펜시아700|파인밸리cc":[955,70],"알펜시아700|알프스대영":[736,58],"알펜시아700|옥스필드":[991,84],"썬밸리_동원|알펜시아700":[1087,91],"신라cc|알펜시아700":[1168,90],"알펜시아700|에스파크_남한강":[1181,100],"썬밸리_여주|알펜시아700":[1133,85],"알펜시아700|양평TPC":[1264,103],"알펜시아700|올데이":[1320,118],"알펜시아700|임페리얼레이크":[1343,112],"대영힐스|알펜시아700":[1476,115],"대영베이스cc|알펜시아700":[1479,116],"모카cc(구세일)|알펜시아700":[1648,113],"레인보우힐스cc|알펜시아700":[1585,116],"로얄포레cc|알펜시아700":[1628,110],"그린힐cc|알펜시아700":[1414,101],"더크로스비|알펜시아700":[1456,104],"비에이비스타|알펜시아700":[1502,104],"비에이비스타(P)|알펜시아700":[1502,104],"알펜시아700|크리스밸리":[1650,123],"비전힐스cc|알펜시아700":[1719,125],"알펜시아700|포레스트힐cc":[1991,143],"썬밸리_음성|알펜시아700":[1665,118],"알펜시아700|지산cc":[1597,113],"남양주cc (9홀x2)|알펜시아700":[1842,136],"알펜시아700|용인cc":[1670,139],"골프존_안성H|알펜시아700":[1716,123],"알펜시아cc|알프스대영":[722,57],"알펜시아cc|파인밸리cc":[965,69],"알펜시아cc|옥스필드":[977,83],"썬밸리_동원|알펜시아cc":[1070,90],"신라cc|알펜시아cc":[1151,89],"알펜시아cc|에스파크_남한강":[1167,99],"썬밸리_여주|알펜시아cc":[1116,83],"알펜시아cc|양평TPC":[1249,103],"알펜시아cc|올데이":[1305,118],"알펜시아cc|임페리얼레이크":[1328,111],"대영힐스|알펜시아cc":[1459,114],"대영베이스cc|알펜시아cc":[1462,114],"모카cc(구세일)|알펜시아cc":[1631,112],"레인보우힐스cc|알펜시아cc":[1568,114],"로얄포레cc|알펜시아cc":[1610,109],"그린힐cc|알펜시아cc":[1397,100],"더크로스비|알펜시아cc":[1439,103],"비에이비스타|알펜시아cc":[1485,103],"비에이비스타(P)|알펜시아cc":[1485,103],"알펜시아cc|크리스밸리":[1635,122],"비전힐스cc|알펜시아cc":[1702,124],"알펜시아cc|포레스트힐cc":[1976,143],"썬밸리_음성|알펜시아cc":[1648,117],"알펜시아cc|지산cc":[1582,112],"남양주cc (9홀x2)|알펜시아cc":[1825,135],"알펜시아cc|용인cc":[1655,138],"골프존_안성H|알펜시아cc":[1699,121],"알프스대영|웰리힐리cc":[297,28],"알프스대영|옥스필드":[271,28],"알프스대영|에스파크_남한강":[490,49],"그린힐cc|알프스대영":[727,55],"대영힐스|알프스대영":[790,68],"모카cc(구세일)|알프스대영":[962,66],"대영베이스cc|알프스대영":[793,69],"레인보우힐스cc|알프스대영":[899,69],"로얄포레cc|알프스대영":[941,63],"더크로스비|알프스대영":[769,58],"비에이비스타|알프스대영":[815,58],"비에이비스타(P)|알프스대영":[815,58],"알프스대영|크리스밸리":[958,76],"알프스대영|지산cc":[905,61],"썬밸리_음성|알프스대영":[978,71],"비전힐스cc|알프스대영":[1034,77],"알프스대영|용인cc":[978,85],"골프존_안성H|알프스대영":[1030,75],"골프존_이글몬트|알프스대영":[1064,81],"남양주cc (9홀x2)|알프스대영":[1156,88],"강남300cc|알프스대영":[987,89],"알프스대영|캐슬렉스_서울":[1050,78],"에스파크_남한강|옥스필드":[617,63],"신안cc|에스파크_남한강":[685,93],"에스파크_남한강|웰리힐리cc":[740,69],"에스파크_남한강|파인크리크":[814,85],"세현cc|에스파크_남한강":[682,78],"에스파크_남한강|해솔리아cc":[694,75],"에스파크_남한강|히든밸리cc":[815,96],"옥스필드|웰리힐리cc":[458,49],"더크로스비|옥스필드":[889,70],"비에이비스타|옥스필드":[935,70],"비에이비스타(P)|옥스필드":[935,70],"옥스필드|지산cc":[1024,72],"모카cc(구세일)|옥스필드":[1082,79],"레인보우힐스cc|옥스필드":[1019,81],"옥스필드|크리스밸리":[1076,88],"옥스필드|캐슬렉스_서울":[784,84],"로얄포레cc|옥스필드":[1061,76],"강남300cc|옥스필드":[871,100],"대영힐스|옥스필드":[906,80],"옥스필드|용인cc":[1096,96],"썬밸리_음성|옥스필드":[1098,84],"대영베이스cc|옥스필드":[910,81],"골프존_안성H|옥스필드":[1149,88],"골프존_이글몬트|옥스필드":[1184,94],"옥스필드|해솔리아cc":[1119,87],"올데이|웰리힐리cc":[878,86],"대영힐스|웰리힐리cc":[1032,87],"대영베이스cc|웰리힐리cc":[1036,88],"모카cc(구세일)|웰리힐리cc":[1205,85],"레인보우힐스cc|웰리힐리cc":[1142,87],"그린힐cc|웰리힐리cc":[970,73],"로얄포레cc|웰리힐리cc":[1184,82],"더크로스비|웰리힐리cc":[1012,76],"비에이비스타|웰리힐리cc":[1058,76],"비에이비스타(P)|웰리힐리cc":[1058,76],"웰리힐리cc|크리스밸리":[1177,95],"썬밸리_음성|웰리힐리cc":[1221,90],"웰리힐리cc|지산cc":[1124,80],"웰리힐리cc|파인밸리cc":[1481,101],"비전힐스cc|웰리힐리cc":[1276,96],"용인cc|웰리힐리cc":[1215,102],"골프존_안성H|웰리힐리cc":[1272,94],"골프존_이글몬트|웰리힐리cc":[1307,100],"남양주cc (9홀x2)|웰리힐리cc":[1399,107],"강남300cc|웰리힐리cc":[1229,108],"알프스대영|파인밸리cc":[1608,105],"옥스필드|파인밸리cc":[1859,127],"임페리얼레이크|파인밸리cc":[1904,168],"썬밸리_동원|파인밸리cc":[1955,138],"에스파크_남한강|파인밸리cc":[2051,144],"올데이|파인밸리cc":[2415,155],"대영힐스|파인밸리cc":[2344,162],"대영베이스cc|파인밸리cc":[2347,163],"썬밸리_여주|파인밸리cc":[2001,131],"신라cc|파인밸리cc":[2036,137],"엠스클럽 의성|파인밸리cc":[2126,156],"양평TPC|파인밸리cc":[2134,151],"모카cc(구세일)|파인밸리cc":[2516,160],"로얄포레cc|파인밸리cc":[2495,157],"레인보우힐스cc|파인밸리cc":[2453,163],"크리스밸리|파인밸리cc":[2506,162],"그린힐cc|파인밸리cc":[2282,148],"가산cc|파인밸리cc":[2407,177],"썬밸리_음성|파인밸리cc":[2532,166],"더크로스비|파인밸리cc":[2323,151],"비에이비스타|파인밸리cc":[2370,151],"비에이비스타(P)|파인밸리cc":[2370,151],"속리산cc|파인밸리cc":[2751,192],"골프존_화랑|파인밸리cc":[2814,191],"지산cc|파인밸리cc":[2454,157],"용인cc|파인밸리cc":[2526,178],"가산cc|엠스클럽 의성":[347,34],"가산cc|에스파크_밀양":[988,73],"가산cc|대영힐스":[1404,101],"가산cc|대영베이스cc":[1407,101],"가산cc|임페리얼레이크":[1517,111],"가산cc|골프존_화랑":[1640,130],"가산cc|떼제베(동북)":[1533,123],"가산cc|떼제베(서남)":[1533,123],"가산cc|로얄포레cc":[1533,110],"가산cc|골프존_진천":[1667,124],"가산cc|모카cc(구세일)":[1538,112],"가산cc|레인보우힐스cc":[1598,115],"가산cc|올데이":[1598,123],"가산cc|골프존_천안":[1753,130],"가산cc|히든밸리cc":[1845,141],"가산cc|썬밸리_음성":[1705,139],"가산cc|에스파크_남한강":[1729,144],"가산cc|크리스밸리":[1731,134],"가산cc|썬밸리_여주":[1962,140],"가산cc|골프존_안성H":[1955,152],"가산cc|골프존_이글몬트":[1990,158],"가산cc|용인cc":[1983,157],"가산cc|비에이비스타":[2014,142],"가산cc|비에이비스타(P)":[2014,142],"가산cc|웰리힐리cc":[2394,157],"가산cc|신안cc":[2171,149],"가산cc|알프스대영":[2152,138],"가산cc|파인크리크":[2151,148],"에스파크_밀양|엠스클럽 의성":[1144,101],"속리산cc|에스파크_밀양":[1862,120],"대영힐스|에스파크_밀양":[2280,144],"대영베이스cc|에스파크_밀양":[2283,145],"떼제베(동북)|에스파크_밀양":[2421,164],"떼제베(서남)|에스파크_밀양":[2421,164],"에스파크_밀양|임페리얼레이크":[2413,170],"골프존_화랑|에스파크_밀양":[2572,168],"골프존_진천|에스파크_밀양":[2548,164],"로얄포레cc|에스파크_밀양":[2408,156],"모카cc(구세일)|에스파크_밀양":[2423,158],"골프존_천안|에스파크_밀양":[2639,174],"레인보우힐스cc|에스파크_밀양":[2484,161],"에스파크_밀양|올데이":[2494,182],"에스파크_밀양|히든밸리cc":[2740,198],"썬밸리_음성|에스파크_밀양":[2586,180],"에스파크_밀양|파인밸리cc":[2829,209],"에스파크_밀양|크리스밸리":[2627,193],"에스파크_남한강|에스파크_밀양":[2619,193],"썬밸리_여주|에스파크_밀양":[2876,186],"보령베이스 (9홀x2)|에스파크_밀양":[3064,209],"에스파크_밀양|영광cc":[3120,208],"골프존_안성H|에스파크_밀양":[2853,194],"골프존_이글몬트|에스파크_밀양":[2887,200],"에스파크_밀양|용인cc":[2878,216],"에스파크_밀양|웰리힐리cc":[3192,225],"비에이비스타|에스파크_밀양":[2887,182],"비에이비스타(P)|에스파크_밀양":[2887,182],"신안cc|에스파크_밀양":[2995,192],"대영힐스|엠스클럽 의성":[1318,90],"대영베이스cc|엠스클럽 의성":[1322,91],"엠스클럽 의성|임페리얼레이크":[1433,102],"로얄포레cc|엠스클럽 의성":[1446,101],"모카cc(구세일)|엠스클럽 의성":[1461,104],"골프존_화랑|엠스클럽 의성":[1608,115],"엠스클럽 의성|올데이":[1635,108],"레인보우힐스cc|엠스클럽 의성":[1522,108],"떼제베(동북)|엠스클럽 의성":[1456,110],"떼제베(서남)|엠스클럽 의성":[1456,110],"골프존_진천|엠스클럽 의성":[1583,110],"에스파크_남한강|엠스클럽 의성":[1657,139],"골프존_천안|엠스클럽 의성":[1674,122],"썬밸리_음성|엠스클럽 의성":[1624,127],"엠스클럽 의성|크리스밸리":[1647,125],"엠스클럽 의성|히든밸리cc":[1759,133],"썬밸리_여주|엠스클럽 의성":[1874,122],"엠스클럽 의성|웰리힐리cc":[2113,136],"알프스대영|엠스클럽 의성":[1871,117],"골프존_안성H|엠스클럽 의성":[1891,140],"골프존_이글몬트|엠스클럽 의성":[1925,146],"엠스클럽 의성|용인cc":[1898,148],"비에이비스타|엠스클럽 의성":[1925,129],"비에이비스타(P)|엠스클럽 의성":[1925,129],"신라cc|엠스클럽 의성":[1941,131],"더크로스비|엠스클럽 의성":[1879,128],"솔라고cc|영광cc":[2285,164],"떼제베(동북)|영광cc":[2305,164],"떼제베(서남)|영광cc":[2305,164],"속리산cc|영광cc":[2588,178],"골프존_천안|영광cc":[2363,166],"영광cc|플라밍고":[2460,168],"골프존_진천|영광cc":[2458,175],"골프존_화랑|영광cc":[2549,182],"영광cc|히든밸리cc":[2513,173],"가산cc|영광cc":[2924,205],"골프존_안성W|영광cc":[2615,180],"영광cc|파인크리크":[2658,177],"신안cc|영광cc":[2615,178],"썬밸리_음성|영광cc":[2823,202],"골프존_이글몬트|영광cc":[2687,192],"라비돌cc|영광cc":[2645,188],"영광cc|한원cc":[2643,177],"골프존_안성H|영광cc":[2692,193],"영광cc|용인cc":[2734,204],"리베라cc|영광cc":[2687,220],"영광cc|크리스밸리":[2905,201],"로얄포레cc|영광cc":[2882,197],"세현cc|영광cc":[2746,185],"레인보우힐스cc|영광cc":[2837,200],"영광cc|해솔리아cc":[2753,185],"모카cc(구세일)|영광cc":[2869,198],"대영베이스cc|영광cc":[2870,208],"대영힐스|영광cc":[2866,207],"엠스클럽 의성|영광cc":[3093,210],"골프존_오라(제주)|한라산cc(제주)":[74,11],"골프존_오라(제주)|시에나cc(제주)":[108,15],"골프존_오라(제주)|라헨느cc(제주)":[156,21],"골프존_오라(제주)|그린필드cc(제주)":[167,21],"골프존_오라(제주)|에코랜드cc(제주)":[226,30],"골프존_오라(제주)|엘리시안(제주)":[212,26],"골프존_오라(제주)|타미우스cc(제주)":[262,30],"골프존_오라(제주)|에버리스(제주)":[209,24],"골프존_오라(제주)|서귀포팬텀cc(제주)":[430,56],"골프존_오라(제주)|아덴힐cc(제주)":[243,27],"골프존_오라(제주)|캐슬렉스cc(제주)":[255,28],"골프존_오라(제주)|사이프러스cc(제주)":[301,38],"골프존_오라(제주)|아난티(제주)":[292,41],"골프존_오라(제주)|블랙스톤cc(제주)":[322,36],"골프존_오라(제주)|테디밸리cc(제주)":[305,31],"골프존_오라(제주)|중문cc(제주)":[393,42],"골프존_오라(제주)|라온cc(제주)":[348,39],"골프존_오라(제주)|샤인빌cc(제주)":[388,49],"그린필드cc(제주)|에코랜드cc(제주)":[76,11],"그린필드cc(제주)|라헨느cc(제주)":[95,13],"그린필드cc(제주)|시에나cc(제주)":[165,21],"그린필드cc(제주)|한라산cc(제주)":[144,21],"그린필드cc(제주)|사이프러스cc(제주)":[152,18],"그린필드cc(제주)|아난티(제주)":[177,26],"그린필드cc(제주)|서귀포팬텀cc(제주)":[296,38],"그린필드cc(제주)|샤인빌cc(제주)":[253,33],"그린필드cc(제주)|엘리시안(제주)":[348,46],"그린필드cc(제주)|타미우스cc(제주)":[397,50],"그린필드cc(제주)|에버리스(제주)":[344,44],"그린필드cc(제주)|아덴힐cc(제주)":[378,47],"그린필드cc(제주)|캐슬렉스cc(제주)":[391,48],"그린필드cc(제주)|중문cc(제주)":[528,63],"그린필드cc(제주)|테디밸리cc(제주)":[440,51],"그린필드cc(제주)|블랙스톤cc(제주)":[457,56],"그린필드cc(제주)|라온cc(제주)":[483,60],"라온cc(제주)|블랙스톤cc(제주)":[79,12],"라온cc(제주)|캐슬렉스cc(제주)":[109,16],"라온cc(제주)|아덴힐cc(제주)":[117,17],"라온cc(제주)|테디밸리cc(제주)":[125,17],"라온cc(제주)|에버리스(제주)":[135,19],"라온cc(제주)|엘리시안(제주)":[154,21],"라온cc(제주)|타미우스cc(제주)":[136,20],"라온cc(제주)|중문cc(제주)":[213,28],"라온cc(제주)|한라산cc(제주)":[379,46],"라온cc(제주)|서귀포팬텀cc(제주)":[345,43],"라온cc(제주)|시에나cc(제주)":[403,49],"라온cc(제주)|라헨느cc(제주)":[461,58],"라온cc(제주)|에코랜드cc(제주)":[528,66],"라온cc(제주)|사이프러스cc(제주)":[603,73],"라온cc(제주)|아난티(제주)":[596,77],"라온cc(제주)|샤인빌cc(제주)":[577,75],"라헨느cc(제주)|시에나cc(제주)":[117,16],"라헨느cc(제주)|에코랜드cc(제주)":[118,16],"라헨느cc(제주)|한라산cc(제주)":[134,21],"라헨느cc(제주)|사이프러스cc(제주)":[193,23],"라헨느cc(제주)|아난티(제주)":[226,35],"라헨느cc(제주)|서귀포팬텀cc(제주)":[315,40],"라헨느cc(제주)|샤인빌cc(제주)":[273,35],"라헨느cc(제주)|엘리시안(제주)":[338,45],"라헨느cc(제주)|타미우스cc(제주)":[387,49],"라헨느cc(제주)|에버리스(제주)":[334,44],"라헨느cc(제주)|아덴힐cc(제주)":[368,47],"라헨느cc(제주)|캐슬렉스cc(제주)":[381,47],"라헨느cc(제주)|중문cc(제주)":[518,62],"라헨느cc(제주)|테디밸리cc(제주)":[430,51],"라헨느cc(제주)|블랙스톤cc(제주)":[447,56],"블랙스톤cc(제주)|캐슬렉스cc(제주)":[83,12],"블랙스톤cc(제주)|아덴힐cc(제주)":[110,14],"블랙스톤cc(제주)|테디밸리cc(제주)":[73,10],"블랙스톤cc(제주)|에버리스(제주)":[128,14],"블랙스톤cc(제주)|타미우스cc(제주)":[129,16],"블랙스톤cc(제주)|엘리시안(제주)":[146,17],"블랙스톤cc(제주)|중문cc(제주)":[161,20],"블랙스톤cc(제주)|한라산cc(제주)":[372,41],"블랙스톤cc(제주)|서귀포팬텀cc(제주)":[320,39],"블랙스톤cc(제주)|시에나cc(제주)":[395,44],"블랙스톤cc(제주)|에코랜드cc(제주)":[521,61],"블랙스톤cc(제주)|사이프러스cc(제주)":[595,68],"블랙스톤cc(제주)|샤인빌cc(제주)":[551,71],"블랙스톤cc(제주)|아난티(제주)":[589,72],"사이프러스cc(제주)|에코랜드cc(제주)":[143,21],"사이프러스cc(제주)|샤인빌cc(제주)":[138,20],"사이프러스cc(제주)|아난티(제주)":[241,33],"사이프러스cc(제주)|시에나cc(제주)":[210,28],"사이프러스cc(제주)|서귀포팬텀cc(제주)":[299,40],"사이프러스cc(제주)|한라산cc(제주)":[256,35],"사이프러스cc(제주)|타미우스cc(제주)":[528,64],"사이프러스cc(제주)|엘리시안(제주)":[479,60],"사이프러스cc(제주)|에버리스(제주)":[475,58],"사이프러스cc(제주)|아덴힐cc(제주)":[509,62],"사이프러스cc(제주)|중문cc(제주)":[509,70],"사이프러스cc(제주)|캐슬렉스cc(제주)":[522,62],"사이프러스cc(제주)|테디밸리cc(제주)":[571,66],"샤인빌cc(제주)|에코랜드cc(제주)":[223,30],"샤인빌cc(제주)|서귀포팬텀cc(제주)":[233,33],"샤인빌cc(제주)|아난티(제주)":[343,46],"샤인빌cc(제주)|시에나cc(제주)":[289,37],"샤인빌cc(제주)|한라산cc(제주)":[335,44],"샤인빌cc(제주)|중문cc(제주)":[444,63],"샤인빌cc(제주)|타미우스cc(제주)":[492,66],"샤인빌cc(제주)|엘리시안(제주)":[554,71],"샤인빌cc(제주)|아덴힐cc(제주)":[518,68],"샤인빌cc(제주)|에버리스(제주)":[536,68],"샤인빌cc(제주)|캐슬렉스cc(제주)":[500,66],"샤인빌cc(제주)|테디밸리cc(제주)":[501,65],"서귀포팬텀cc(제주)|시에나cc(제주)":[332,42],"서귀포팬텀cc(제주)|한라산cc(제주)":[378,49],"서귀포팬텀cc(제주)|에코랜드cc(제주)":[266,34],"서귀포팬텀cc(제주)|중문cc(제주)":[213,29],"서귀포팬텀cc(제주)|타미우스cc(제주)":[262,32],"서귀포팬텀cc(제주)|엘리시안(제주)":[323,37],"서귀포팬텀cc(제주)|아덴힐cc(제주)":[287,34],"서귀포팬텀cc(제주)|에버리스(제주)":[305,34],"서귀포팬텀cc(제주)|테디밸리cc(제주)":[270,31],"서귀포팬텀cc(제주)|캐슬렉스cc(제주)":[269,32],"서귀포팬텀cc(제주)|아난티(제주)":[429,57],"시에나cc(제주)|한라산cc(제주)":[55,10],"시에나cc(제주)|에코랜드cc(제주)":[135,18],"시에나cc(제주)|아난티(제주)":[297,40],"시에나cc(제주)|엘리시안(제주)":[279,35],"시에나cc(제주)|타미우스cc(제주)":[328,39],"시에나cc(제주)|에버리스(제주)":[275,33],"시에나cc(제주)|아덴힐cc(제주)":[309,37],"시에나cc(제주)|캐슬렉스cc(제주)":[322,37],"시에나cc(제주)|중문cc(제주)":[459,51],"시에나cc(제주)|테디밸리cc(제주)":[371,40],"아난티(제주)|에코랜드cc(제주)":[210,32],"아난티(제주)|한라산cc(제주)":[292,42],"아난티(제주)|엘리시안(제주)":[496,69],"아난티(제주)|타미우스cc(제주)":[545,73],"아난티(제주)|에버리스(제주)":[492,68],"아난티(제주)|아덴힐cc(제주)":[526,71],"아난티(제주)|캐슬렉스cc(제주)":[539,71],"아난티(제주)|중문cc(제주)":[640,89],"아난티(제주)|테디밸리cc(제주)":[588,75],"아덴힐cc(제주)|캐슬렉스cc(제주)":[37,6],"아덴힐cc(제주)|타미우스cc(제주)":[25,4],"아덴힐cc(제주)|에버리스(제주)":[41,5],"아덴힐cc(제주)|엘리시안(제주)":[60,8],"아덴힐cc(제주)|테디밸리cc(제주)":[87,9],"아덴힐cc(제주)|중문cc(제주)":[175,20],"아덴힐cc(제주)|한라산cc(제주)":[285,32],"아덴힐cc(제주)|에코랜드cc(제주)":[434,51],"에버리스(제주)|엘리시안(제주)":[26,5],"에버리스(제주)|타미우스cc(제주)":[59,7],"에버리스(제주)|캐슬렉스cc(제주)":[53,6],"에버리스(제주)|테디밸리cc(제주)":[102,9],"에버리스(제주)|중문cc(제주)":[191,20],"에버리스(제주)|한라산cc(제주)":[252,29],"에버리스(제주)|에코랜드cc(제주)":[403,48],"에코랜드cc(제주)|한라산cc(제주)":[181,27],"에코랜드cc(제주)|엘리시안(제주)":[404,51],"에코랜드cc(제주)|타미우스cc(제주)":[454,55],"에코랜드cc(제주)|캐슬렉스cc(제주)":[447,53],"에코랜드cc(제주)|중문cc(제주)":[476,66],"에코랜드cc(제주)|테디밸리cc(제주)":[497,57],"엘리시안(제주)|타미우스cc(제주)":[80,11],"엘리시안(제주)|캐슬렉스cc(제주)":[74,9],"엘리시안(제주)|테디밸리cc(제주)":[123,13],"엘리시안(제주)|중문cc(제주)":[211,23],"엘리시안(제주)|한라산cc(제주)":[254,30],"중문cc(제주)|테디밸리cc(제주)":[96,13],"중문cc(제주)|캐슬렉스cc(제주)":[157,19],"중문cc(제주)|타미우스cc(제주)":[150,22],"중문cc(제주)|한라산cc(제주)":[436,48],"캐슬렉스cc(제주)|타미우스cc(제주)":[71,9],"캐슬렉스cc(제주)|테디밸리cc(제주)":[66,7],"캐슬렉스cc(제주)|한라산cc(제주)":[313,34],"타미우스cc(제주)|테디밸리cc(제주)":[105,11],"타미우스cc(제주)|한라산cc(제주)":[303,34],"테디밸리cc(제주)|한라산cc(제주)":[347,36]}/*ROUTES_END*/;
    function gtpNearRoute(a, b) {
        const k = [gtpNearCanon(a), gtpNearCanon(b)].sort().join('|');
        const v = GTP_NEAR_ROUTES[k];
        return v ? { km: v[0] / 10, min: v[1] } : null;
    }
    // 화면의 구장 이름 -> 좌표표에 있는 이름 (띄어쓰기 차이만 맞춤)
    function gtpNearCanon(name) {
        const k = gtpNearKey(name);
        if (GTP_NEAR_COORDS[k]) return k;
        const ks = k.replace(/\s+/g, '');
        return Object.keys(GTP_NEAR_COORDS).find(key => key.replace(/\s+/g, '') === ks) || k;
    }

    // 화면 오른쪽 '[2026-11-30] 용인cc 잔여타임' 제목에서 날짜와 선택한 구장 이름 읽기
    function gtpNearReadHeader() {
        // 빠른 길: 골프탑 잔여타임 상자 제목(.mm-timebox 의 h3)만 먼저 봄 (화면 전체를 훑지 않음)
        for (const h of document.querySelectorAll('.mm-timebox h3, .mm-timebox .card-title')) {
            const t = (h.textContent || '').replace(/\s+/g, ' ');
            if (/외\s*잔여타임/.test(t)) continue;
            const m = t.match(/\[(\d{4}-\d{2}-\d{2})\]\s*(.*?)\s*잔여타임/);
            if (m) return { el: h, day: m[1], name: gtpNearKey(m[2]) };
        }
        // 화면 구조가 다를 때만 전체에서 찾음
        const els = document.querySelectorAll('h1, h2, h3, h4, h5, h6, div, span, p, b, strong, caption, th');
        let best = null;
        for (const el of els) {
            if (el.children.length > 4) continue;
            const t = el.textContent || '';
            if (t.length > 90 || t.indexOf('잔여타임') === -1 || /외\s*잔여타임/.test(t)) continue;
            if (el.closest('#gtp_near_card')) continue;
            const m = t.replace(/\s+/g, ' ').match(/\[(\d{4}-\d{2}-\d{2})\]\s*(.*?)\s*잔여타임/);
            if (!m) continue;
            if (!best || best.el.contains(el)) best = { el, day: m[1], name: gtpNearKey(m[2]) };
        }
        return best;
    }

    function gtpNearPlaceCell(name) {
        const k = gtpNearKey(name).replace(/\s+/g, '');
        return Array.from(document.querySelectorAll('td[data-gf_place_seq]'))
            .find(td => gtpNearKey(td.dataset.place_nm).replace(/\s+/g, '') === k) || null;
    }

    // 한 구장의 그날 잔여타임 수 (부별 개수 포함)
    // ⚡ 같은 날짜·구장 잔여타임 수는 1분 동안 다시 묻지 않음 (구장을 다시 누르거나 오가도 바로 표시, 2026-12-18)
    const __gtpNearCountCache = new Map();
    function gtpNearCount(td, day) {
        const k = day + '|' + (td.dataset.gf_place_seq || td.dataset.place_nm || '');
        const c = __gtpNearCountCache.get(k);
        if (c && Date.now() - c.t < 60000) return c.p;
        const p = gtpNearCountFetch(td, day);
        __gtpNearCountCache.set(k, { 't': Date.now(), 'p': p });
        p.catch(() => __gtpNearCountCache.delete(k));
        return p;
    }
    async function gtpNearCountFetch(td, day) {
        const body = new URLSearchParams({
            day: day, day_to: '', gf_place_seq: td.dataset.gf_place_seq || '',
            place_nm: td.dataset.place_nm || '', cate: '', cate_nm: ''
        });
        const res = await fetch('/Manage/Main/ajax_place2', {
            method: 'POST', body, credentials: 'include',
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const html = await res.text();
        const doc = new DOMParser().parseFromString('<table>' + html + '</table>', 'text/html');
        const parts = [0, 0, 0];
        let total = 0, sunt = 0;
        doc.querySelectorAll('tr').forEach(tr => {
            const tds = tr.querySelectorAll('td');
            if (tds.length < 5) return;
            const hm = (tds[1].textContent || '').match(/(\d{1,2}):(\d{2})/);
            if (!hm) return;
            total++;
            // 골프탑 줄 종류: class="real"(실시간 신청), "sunt"(선티, 빨간 보기), "green"(대기)
            if (tr.classList.contains('sunt')) sunt++;
            const h = Number(hm[1]);
            parts[h < 10 ? 0 : (h < 16 ? 1 : 2)]++;
        });
        return { total, parts, sunt };
    }

    let __gtpNearLastKey = '';
    let __gtpNearShownKey = '';   // 지금 카드를 띄운 '날짜|구장'
    let __gtpNearClosedKey = '';
    let __gtpNearRunId = 0;
    // 접기(▾)/펼치기(▴): 접으면 가까운 구장 목록을 숨기고 선택한 구장 줄만 남김. 다른 구장을 눌러도 접힌 상태 유지
    let __gtpNearCollapsed = false;
    try { __gtpNearCollapsed = localStorage.getItem('gtp_near_collapsed') === '1'; } catch (e) {}
    const GTP_NEAR_CHEVRON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    function gtpNearApplyCollapse(card) {
        if (!card) return;
        card.classList.toggle('gtp-near-collapsed', __gtpNearCollapsed);
        const t = card.querySelector('.gtp-near-toggle');
        if (t) { t.title = __gtpNearCollapsed ? '가까운 구장 펼치기' : '가까운 구장 접기'; t.setAttribute('aria-expanded', __gtpNearCollapsed ? 'false' : 'true'); }
    }
    function gtpNearToggleCollapse() {
        __gtpNearCollapsed = !__gtpNearCollapsed;
        try { localStorage.setItem('gtp_near_collapsed', __gtpNearCollapsed ? '1' : '0'); } catch (e) {}
        gtpNearApplyCollapse(document.getElementById('gtp_near_card'));
        gtpNearPosition();
    }
    let __gtpNearTimer = null;

    function gtpNearRemoveCard() {
        const c = document.getElementById('gtp_near_card');
        if (c) c.remove();
        __gtpNearShownKey = '';
    }

    function gtpNearIsBlocked() {
        if (!document.body || !document.body.classList.contains('gtp-smart-layout-active')) return true;
        if (document.documentElement.getAttribute('data-tee82-active') === 'true') return true; // 오토매티 자동등록 중
        return false;
    }

    // 카드는 화면 오른쪽 아래 스마트뷰 카드(로고+켜기/끄기)의 바로 왼쪽에 떠 있게 함 (골프탑 표 배치에 영향 없음)
    function gtpNearPlaceCard(card) {
        if (card.parentElement !== document.body) document.body.appendChild(card);
        gtpNearPosition();
    }
    // 위치 값이 실제로 바뀔 때만 스타일을 고침 (같은 값을 계속 다시 쓰면 스마트뷰의 화면 변화 감지가 매번 깨어나 느려짐)
    function gtpSetStyleIfChanged(el, prop, val) {
        if (el.style.getPropertyValue(prop) !== val || el.style.getPropertyPriority(prop) !== 'important') el.style.setProperty(prop, val, 'important');
    }
    function gtpFloatAnchorPos() {
        const sv = document.getElementById('gtp_smartview_float_wrap');
        const r = sv ? sv.getBoundingClientRect() : null;
        if (r && r.width > 0 && r.height > 0) {
            return { right: Math.max(8, Math.round(window.innerWidth - r.left + 10)) + 'px', bottom: Math.max(8, Math.round(window.innerHeight - r.bottom)) + 'px' };
        }
        return { right: '16px', bottom: '16px' };
    }
    function gtpNearPosition() {
        const card = document.getElementById('gtp_near_card');
        if (!card) return;
        const p = gtpFloatAnchorPos();
        gtpSetStyleIfChanged(card, 'right', p.right);
        gtpSetStyleIfChanged(card, 'bottom', p.bottom);
    }

    // 카드 맨 위 로고: SMART VIEW (2026-12-02 새 로고. 골프탑 이름 없이 스마트뷰 단독 브랜드)
    const GTP_SV_LOGO_SRC = 'data:image/png;base64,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';
    function gtpNearBrand() {
        return '<div class="gtp-near-brand"><img class="gtp-near-brand-img" src="' + GTP_SV_LOGO_SRC + '" alt="SMART VIEW"></div>';
    }

    // 구장별 코스 순서 (오토매티가 서버 구글시트 '코스순서' 탭에서 받아 chrome.storage 't82_course_order' 에 저장해 둠)
    let __gtpCourseOrders = [];
    try {
        chrome.storage.local.get(['t82_course_order'], (r) => { if (r && Array.isArray(r.t82_course_order)) __gtpCourseOrders = r.t82_course_order; });
        chrome.storage.onChanged.addListener((ch, area) => {
            if (area === 'local' && ch.t82_course_order) __gtpCourseOrders = Array.isArray(ch.t82_course_order.newValue) ? ch.t82_course_order.newValue : [];
        });
    } catch (e) {}
    // 이름 비교용: 공백·대소문자 무시, 끝의 cc/컨트리클럽 무시 (괄호 안 코스 표기는 그대로 → 클럽72(오션)·떼제베(동북) 등은 서로 섞이지 않음)
    function gtpNearOrderKey(s) {
        return String(s || '').toLowerCase().replace(/\s+/g, '').replace(/(컨트리클럽|골프클럽|c\.c|cc|gc)$/, '');
    }
    function gtpNearCourseOrderHtml(name) {
        const k = gtpNearOrderKey(name);
        if (!k || !__gtpCourseOrders.length) return '';
        const hit = __gtpCourseOrders.find(o => gtpNearOrderKey(o.name) === k);
        if (!hit || !hit.order) return '';
        return '<span class="gtp-near-order" title="' + gtpNearEsc(hit.order) + '"><b>코스</b><span>' + gtpNearEsc(hit.order) + '</span></span>';
    }

    function gtpNearEsc(s) {
        return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    async function gtpNearUpdate(force) {
        try {
            if (gtpNearIsBlocked()) { gtpNearRemoveCard(); __gtpNearLastKey = ''; return; }
            const hdr = gtpNearReadHeader();
            if (!hdr || !hdr.name) { gtpNearRemoveCard(); __gtpNearLastKey = ''; return; }
            const key = hdr.day + '|' + hdr.name;
            const existing = document.getElementById('gtp_near_card');
            if (!force && key === __gtpNearLastKey && existing && document.contains(existing)) return;
            if (key === __gtpNearClosedKey) { gtpNearRemoveCard(); return; }
            const myCoord = gtpNearCoord(hdr.name);
            if (!myCoord) { gtpNearRemoveCard(); __gtpNearLastKey = key; return; }
            __gtpNearLastKey = key;
            const runId = ++__gtpNearRunId;

            let card = existing;
            if (!card) {
                card = document.createElement('div');
                card.id = 'gtp_near_card';
            }
            card.dataset.key = key;
            card.dataset.wxReady = '0'; // 새 구장: 목록이 다 그려진 뒤에 날씨를 붙임
            __gtpNearShownKey = key;
            card.innerHTML = '<div class="gtp-near-head"><span class="gtp-near-title">' + gtpNearEsc(hdr.name) + '<small>가까운 구장</small></span></div>' +
                '<span class="gtp-near-sub">' + hdr.day + ' 잔여타임 확인 중...</span>';
            gtpNearApplyCollapse(card);
            gtpNearPlaceCard(card);

            // 가까운 순 정렬 (자기 자신 제외)
            const cells = Array.from(document.querySelectorAll('td[data-gf_place_seq]')).filter(td => gtpNearKey(td.dataset.place_nm));
            const selfKey = gtpNearKey(hdr.name).replace(/\s+/g, '');
            const list = [];
            const seen = new Set();
            for (const td of cells) {
                const nm = gtpNearKey(td.dataset.place_nm);
                const nk = nm.replace(/\s+/g, '');
                if (nk === selfKey || seen.has(nk)) continue;
                const c = gtpNearCoord(nm);
                if (!c) continue;
                seen.add(nk);
                const km = gtpNearDistKm(myCoord, c);
                list.push({ td, name: nm, km, route: km < 0.5 ? { km: 0, min: 0 } : gtpNearRoute(hdr.name, nm) });
            }
            // 내비 시간이 짧은 순. 시간표에 없는(먼) 구장은 그 뒤에 직선거리 순
            list.sort((a, b) => {
                if (a.route && b.route) return a.route.min - b.route.min || a.route.km - b.route.km;
                if (a.route) return -1;
                if (b.route) return 1;
                return a.km - b.km;
            });
            // ⚡ 날씨는 잔여타임 확인을 기다리지 않고 지금 바로 요청 (가까운 12곳 + 이 구장, 2026-12-18)
            let wxEarly = null;
            const wxPre = gtpNearWeather(hdr.day, [hdr.name, ...list.slice(0, GTP_NEAR_BATCH).map(x => x.name)], e => {
                wxEarly = e;
                const c = document.getElementById('gtp_near_card');
                if (c && c.dataset.key === key && c.dataset.wxReady === '1') gtpNearRenderWeather(c, hdr.name, e);
            }).catch(() => null);
            const selfTd = gtpNearPlaceCell(hdr.name);
            const selfPromise = selfTd ? gtpNearCount(selfTd, hdr.day).catch(() => null) : Promise.resolve(null);

            // 가까운 12곳씩 확인, 잔여타임 있는 곳이 5곳 모이면 멈춤 (최대 36곳)
            const checkList = [];
            for (let i = 0; i < Math.min(list.length, GTP_NEAR_MAX); i += GTP_NEAR_BATCH) {
                const batch = list.slice(i, i + GTP_NEAR_BATCH);
                const counts = await Promise.all(batch.map(x => gtpNearCount(x.td, hdr.day).catch(() => null)));
                if (runId !== __gtpNearRunId) return; // 그 사이 다른 구장/날짜를 골랐음
                batch.forEach((x, j) => { x.count = counts[j]; });
                checkList.push(...batch);
                if (checkList.filter(x => x.count && x.count.total > 0).length >= GTP_NEAR_SHOW) break;
                if (batch.every(x => !x.count)) break; // 요청이 모두 실패하면 더 보내지 않음
            }
            const selfCount = await selfPromise;
            if (runId !== __gtpNearRunId) return;
            const avail = checkList.filter(x => x.count && x.count.total > 0).slice(0, GTP_NEAR_SHOW);
            const failed = checkList.length > 0 && checkList.every(x => !x.count);

            const selfTxt = selfCount ? (selfCount.total > 0 ? '이 구장 잔여 ' + selfCount.total + '타임' +
                (selfCount.sunt ? ' (<b style="color:#D25C5C">확정 ' + selfCount.sunt + '</b>)' : '') : '이 구장 잔여타임 없음') : '';
            let rowsHtml = '';
            if (failed) {
                rowsHtml = '<div class="gtp-near-empty">잔여타임을 불러오지 못했습니다. 잠시 후 구장을 다시 눌러 주세요.</div>';
            } else if (!avail.length) {
                rowsHtml = '<div class="gtp-near-empty">가까운 ' + checkList.length + '곳 모두 이 날짜 잔여타임이 없습니다.</div>';
            } else {
                rowsHtml = avail.map((x, i) => {
                    const p = x.count.parts;
                    // 부별 타임 수. 날씨가 도착하면 각 부 뒤에 아이콘·비 확률이 붙음 (data-part)
                    const partTxt = ['1부', '2부', '3부'].map((lb, j) => p[j] ? '<span class="gtp-near-p" data-part="' + j + '">' + lb + ' ' + p[j] + '</span>' : '')
                        .filter(Boolean).join(' · ');
                    const fmtKm = v => (v < 10 ? v.toFixed(1) : Math.round(v)) + 'km';
                    const kmTxt = x.km < 0.5 ? '같은 골프장'
                        : (x.route ? fmtKm(x.route.km) + ' · ' + (x.route.min >= 60 ? Math.floor(x.route.min / 60) + '시간 ' + (x.route.min % 60) + '분' : x.route.min + '분')
                            : '직선 ' + fmtKm(x.km));
                    return '<button type="button" class="gtp-near-row" data-i="' + i + '" data-name="' + gtpNearEsc(x.name) + '">' +
                        '<span class="gtp-near-name">' + gtpNearEsc(x.name) + '</span>' +
                        '<span class="gtp-near-km">' + kmTxt + '</span>' +
                        '<span class="gtp-near-cnt">' + x.count.total + '타임</span>' +
                        // 확정타임(골프탑 표의 빨간 '보기' 줄)이 있으면 타임 수 아래에 빨간 배지로 표시
                        '<span class="gtp-near-part' + (x.count.sunt ? ' has-sunt' : '') + '">' + partTxt + '</span>' +
                        (x.count.sunt ? '<span class="gtp-near-sunt">확정 ' + x.count.sunt + '</span>' : '') + '</button>';
                }).join('');
            }
            card.innerHTML =
                '<div class="gtp-near-head"><span class="gtp-near-title">' + gtpNearEsc(hdr.name) + '<small>가까운 구장</small></span>' +
                gtpNearCourseOrderHtml(hdr.name) + // 코스는 '가까운 구장' 오른쪽 같은 줄에
                '<button type="button" class="gtp-near-toggle">' + GTP_NEAR_CHEVRON + '</button></div>' +
                '<span class="gtp-near-sub">' + hdr.day + (selfTxt ? ' · ' + selfTxt : '') +
                '<span class="gtp-near-wx-self"></span><span class="gtp-near-navnote"><span class="gtp-near-navrow"><span>내비 기준 · 평일 오전 7시 출발 예상</span><img class="gtp-near-navlogo" src="' + GTP_SV_LOGO_SRC + '" alt="SMART VIEW"></span></span></span>' +
                '<div class="gtp-near-list">' + rowsHtml + '</div>';
            card.querySelectorAll('.gtp-near-row').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    const x = avail[Number(btn.dataset.i)];
                    if (x && x.td && document.contains(x.td)) x.td.click();
                    else { const td = gtpNearPlaceCell(x && x.name); if (td) td.click(); }
                    gtpNearSchedule(2500);
                });
            });
            const toggleBtn = card.querySelector('.gtp-near-toggle');
            if (toggleBtn) toggleBtn.addEventListener('click', (ev) => { ev.preventDefault(); gtpNearToggleCollapse(); });
            gtpNearApplyCollapse(card);
            gtpNearPlaceCard(card);
            // 날씨는 카드를 먼저 보여 준 뒤 받아서 채움 (느려도 카드가 늦게 뜨지 않게)
            gtpNearFillWeather(card, key, hdr.day, hdr.name, avail.map(x => x.name), wxPre, () => wxEarly);
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 가까운 구장 표시 오류:', e);
        }
    }

    // ---------------------------------------------------------------------
    // 날씨 (Open-Meteo 무료 예보, 키 없음). 구장 좌표만 보내고, 카드의 구장들을 한 번에 받음
    //   부별: 1부 06~09시, 2부 10~15시, 3부 16~19시. 각 부의 가장 나쁜 날씨 아이콘 + 가장 높은 비 확률
    //   예보는 오늘부터 약 2주 뒤까지만 있음 (그 뒤 날짜는 표시 안 함). 같은 날짜·구장은 1시간 동안 다시 요청하지 않음
    // ---------------------------------------------------------------------
    const GTP_WX_PARTS = [[6, 9], [10, 15], [16, 19]];
    const __gtpWxCache = new Map(); // 'YYYY-MM-DD|구장' -> { t, v: { parts:[{code,rain}], tmin, tmax } }

    // 카카오맵 좌표(WCONGNAMUL) -> 위도·경도
    function gtpNearLatLng(c) {
        const x = c[0] / 2.5, y = c[1] / 2.5;
        const a = 6378137, f = 1 / 298.257222101, e2 = f * (2 - f), ep2 = e2 / (1 - e2);
        const lat0 = 38 * Math.PI / 180, lon0 = 127 * Math.PI / 180;
        const M = p => a * ((1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 * e2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * p)
            + (15 * e2 * e2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * p) - (35 * e2 ** 3 / 3072) * Math.sin(6 * p));
        const mu = (M(lat0) + (y - 500000)) / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256));
        const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
        const p1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu)
            + (151 * e1 ** 3 / 96) * Math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
        const C1 = ep2 * Math.cos(p1) ** 2, T1 = Math.tan(p1) ** 2;
        const N1 = a / Math.sqrt(1 - e2 * Math.sin(p1) ** 2), R1 = a * (1 - e2) / (1 - e2 * Math.sin(p1) ** 2) ** 1.5;
        const D = (x - 200000) / N1;
        const lat = p1 - (N1 * Math.tan(p1) / R1) * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24
            + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720);
        const lon = lon0 + (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / Math.cos(p1);
        return [lat * 180 / Math.PI, lon * 180 / Math.PI];
    }

    // 날씨 코드(WMO) -> 아이콘. 숫자가 클수록 대체로 나쁜 날씨
    function gtpWxIcon(code) {
        if (code === null || code === undefined) return '';
        if (code === 0) return '☀️';
        if (code <= 2) return '🌤️';
        if (code === 3) return '☁️';
        if (code <= 48) return '🌫️';
        if (code <= 57) return '🌦️';
        if (code <= 67) return '🌧️';
        if (code <= 77) return '🌨️';
        if (code <= 82) return '🌧️';
        if (code <= 86) return '🌨️';
        return '⛈️';
    }

    // ---------------------------------------------------------------------
    // 기상청 단기예보 (오늘~3일 뒤): 오토매티 서버를 거쳐 받음 (background 'T82_KMA_WEATHER')
    //   시간별 { pop: 강수확률%, pcp: '강수없음' | '1mm 미만' | '2.0mm' | '30.0~50.0mm' | '50.0mm 이상', tmp, sky(1맑음 3구름많음 4흐림), pty(0없음 1비 2비/눈 3눈 4소나기) }
    //   실패·키 없음·4일 이후는 아래 Open-Meteo 로 채움
    // ---------------------------------------------------------------------
    function gtpKmaPcp(s) {
        s = String(s == null ? '' : s).trim();
        if (!s || s === '강수없음' || s === '-' || s === '0') return { mm: 0, lt: false };
        if (/미만/.test(s)) return { mm: 0.5, lt: true };
        const m = s.match(/[\d.]+/);
        return m ? { mm: parseFloat(m[0]), lt: false } : { mm: 0, lt: false };
    }
    function gtpKmaCode(h) {
        const pty = Number(h.pty), sky = Number(h.sky);
        if (pty === 1) return 63;
        if (pty === 2) return 68;
        if (pty === 3) return 73;
        if (pty === 4) return 80;
        if (sky === 1) return 0;
        if (sky === 3) return 2;
        if (sky === 4) return 3;
        return null;
    }
    // 시간별(키 'HH') -> { parts:[{code,rain,mm,lt}], tmin, tmax }. 비어 있는 부는 null
    function gtpKmaToWx(hours) {
        if (!hours || hours.error) return null;
        const parts = GTP_WX_PARTS.map(([s, e]) => {
            let code = null, rain = null, mm = null, lt = false, any = false;
            for (let hr = s; hr <= e; hr++) {
                const h = hours[(hr < 10 ? '0' : '') + hr];
                if (!h) continue;
                any = true;
                const wc = gtpKmaCode(h);
                if (wc !== null && (code === null || wc > code)) code = wc;
                if (typeof h.pop === 'number' && (rain === null || h.pop > rain)) rain = h.pop;
                const p = gtpKmaPcp(h.pcp);
                mm = (mm || 0) + p.mm;
                if (p.lt) lt = true;
            }
            if (!any) return null;
            return { code, rain, mm, lt: lt && mm < 1 };
        });
        const temps = [];
        for (let hr = 6; hr <= 19; hr++) { const h = hours[(hr < 10 ? '0' : '') + hr]; if (h && typeof h.tmp === 'number') temps.push(h.tmp); }
        return { parts, tmin: temps.length ? Math.round(Math.min(...temps)) : null, tmax: temps.length ? Math.round(Math.max(...temps)) : null, src: 'kma' };
    }
    function gtpKmaFetch(day, pts) {
        return new Promise(resolve => {
            let done = false;
            const fin = v => { if (!done) { done = true; resolve(v); } };
            setTimeout(() => fin(null), 6000); // ⚡ 기상청이 늦으면 6초만 기다리고 Open-Meteo 로 (예전 15초)
            try {
                chrome.runtime.sendMessage({ 'type': 'T82_KMA_WEATHER', 'day': day, 'points': pts }, r => {
                    if (chrome.runtime.lastError || !r || !r.ok || !r.days) fin(null); else fin(r.days);
                });
            } catch (e) { fin(null); }
        });
    }

    async function gtpNearWeather(day, names, onEarly) {
        const out = {};
        let need = [];
        for (const n of names) {
            const c = __gtpWxCache.get(day + '|' + n);
            if (c && Date.now() - c.t < 3600 * 1000) out[n] = c.v;
            else if (GTP_NEAR_COORDS[gtpNearCanon(n)]) need.push(n);
        }
        // 오늘~15일 뒤 날짜만 예보가 있음
        const diffDays = Math.round((new Date(day + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000);
        if (!need.length || diffDays < 0 || diffDays > 15) return out;
        // ⚡ Open-Meteo 를 기상청 응답을 기다리지 않고 동시에 요청 (예전엔 기상청 → Open-Meteo 차례로, 2026-12-18)
        const omAll = gtpOmWeather(day, need.slice());
        omAll.catch(() => {});
        // ⚡ 기상청(서버 경유, 몇 초 걸림)을 기다리는 동안 Open-Meteo 결과를 먼저 화면에 보여 줌 → 기상청이 오면 바꿔 그림 (2026-12-18)
        let finalDone = false;
        if (typeof onEarly === 'function' && diffDays <= 3) {
            omAll.then(om => {
                if (finalDone) return;
                const early = Object.assign({}, out);
                need.forEach(n => { if (om[n]) early[n] = om[n]; });
                try { onEarly(early); } catch (e) {}
            }).catch(() => {});
        }
        // 1) 오늘~3일 뒤: 기상청 단기예보 먼저
        const kmaPart = {}; // 기상청으로 일부 부만 채워진 구장 (나머지 부는 Open-Meteo)
        if (diffDays <= 3) {
            const pts = need.map(n => { const ll = gtpNearLatLng(GTP_NEAR_COORDS[gtpNearCanon(n)]); return { 'name': n, 'lat': +ll[0].toFixed(4), 'lon': +ll[1].toFixed(4) }; });
            const days = await gtpKmaFetch(day.replace(/-/g, ''), pts);
            if (days) {
                need = need.filter(n => {
                    const v = gtpKmaToWx(days[n]);
                    if (!v) return true;
                    if (v.parts.every(p => p)) { __gtpWxCache.set(day + '|' + n, { t: Date.now(), v }); out[n] = v; return false; }
                    kmaPart[n] = v;
                    return true;
                });
            }
        }
        finalDone = true;
        if (!need.length) return out;
        // 2) 나머지: Open-Meteo
        try {
            const om = await omAll;
            need.forEach(n => {
                let v = om[n] || null;
                const k = kmaPart[n];
                if (k) v = { parts: k.parts.map((p, j) => p || (v ? v.parts[j] : null) || { code: null, rain: null, mm: null }), tmin: k.tmin !== null ? k.tmin : (v && v.tmin), tmax: k.tmax !== null ? k.tmax : (v && v.tmax), src: 'kma' };
                if (!v) return;
                __gtpWxCache.set(day + '|' + n, { t: Date.now(), v });
                out[n] = v;
            });
        } catch (e) {
            need.forEach(n => { if (kmaPart[n]) out[n] = { parts: kmaPart[n].parts.map(p => p || { code: null, rain: null, mm: null }), tmin: kmaPart[n].tmin, tmax: kmaPart[n].tmax, src: 'kma' }; });
            if (!Object.keys(out).length) throw e;
        }
        return out;
    }

    async function gtpOmWeather(day, need) {
        const out = {};
        const ll = need.map(n => gtpNearLatLng(GTP_NEAR_COORDS[gtpNearCanon(n)]));
        const q = new URLSearchParams({
            latitude: ll.map(v => v[0].toFixed(4)).join(','), longitude: ll.map(v => v[1].toFixed(4)).join(','),
            hourly: 'precipitation_probability,precipitation,weather_code,temperature_2m', timezone: 'Asia/Seoul', start_date: day, end_date: day
        });
        const res = await fetch('https://api.open-meteo.com/v1/forecast?' + q.toString(), { credentials: 'omit' });
        if (!res.ok) throw new Error('weather HTTP ' + res.status);
        let data = await res.json();
        if (!Array.isArray(data)) data = [data];
        need.forEach((n, i) => {
            const h = data[i] && data[i].hourly;
            if (!h || !h.time) return;
            const at = hr => h.time.findIndex(t => Number(t.slice(11, 13)) === hr);
            const parts = GTP_WX_PARTS.map(([s, e]) => {
                let code = null, rain = null, mm = null;
                for (let hr = s; hr <= e; hr++) {
                    const k = at(hr);
                    if (k < 0) continue;
                    const wc = h.weather_code ? h.weather_code[k] : null;
                    const pr = h.precipitation_probability ? h.precipitation_probability[k] : null;
                    const pm = h.precipitation ? h.precipitation[k] : null; // 그 1시간 강수량(mm)
                    if (wc !== null && (code === null || wc > code)) code = wc;
                    if (pr !== null && (rain === null || pr > rain)) rain = pr;
                    if (pm !== null && pm !== undefined) mm = (mm || 0) + pm;
                }
                return { code, rain, mm }; // mm = 그 부 시간대 강수량 합계
            });
            const temps = [];
            for (let hr = 6; hr <= 19; hr++) { const k = at(hr); if (k >= 0 && h.temperature_2m && h.temperature_2m[k] !== null) temps.push(h.temperature_2m[k]); }
            const v = { parts, tmin: temps.length ? Math.round(Math.min(...temps)) : null, tmax: temps.length ? Math.round(Math.max(...temps)) : null, src: 'om' };
            out[n] = v;
        });
        return out;
    }

    // 비가 오는 부(강수량 0.1mm 이상)는 강수량도 함께: 🌧️70% 3.5mm  (기상청 '1mm 미만'은 <1mm)
    function gtpWxMm(mm, lt) {
        if (lt) return ' <b class="gtp-near-mm">&lt;1mm</b>';
        if (mm === null || mm === undefined || mm < 0.1) return '';
        const r = Math.round(mm * 10) / 10;
        const v = r >= 10 ? String(Math.round(mm)) : r.toFixed(1);
        return ' <b class="gtp-near-mm">' + v + 'mm</b>';
    }
    function gtpWxPartTxt(w) { return w && (w.code !== null || w.rain !== null) ? gtpWxIcon(w.code) + (w.rain !== null ? w.rain + '%' : '') + gtpWxMm(w.mm, w.lt) : ''; }

    // 카드에 날씨를 그림 (이미 그려진 날씨가 있으면 새 것으로 바꿈: Open-Meteo 먼저 → 기상청으로 교체)
    function gtpNearRenderWeather(card, selfName, wx) {
        if (!card || !wx) return;
        {
            // 맨 위: 선택한 구장의 1·2·3부 날씨와 기온
            const me = wx[selfName];
            const selfEl = card.querySelector('.gtp-near-wx-self');
            if (me && selfEl) {
                const ps = ['1부', '2부', '3부'].map((lb, j) => { const t = gtpWxPartTxt(me.parts[j]); return t ? lb + ' ' + t : ''; }).filter(Boolean).join(' · ');
                const tt = me.tmin !== null ? ' · ' + me.tmin + '°~' + me.tmax + '°' : '';
                if (ps) selfEl.innerHTML = '<br><span class="gtp-near-wx" title="' + (me.src === 'kma' ? '기상청 단기예보' : 'Open-Meteo 예보') + '">날씨 ' + ps + tt + '</span>';
            }
            // 각 구장: 부별 타임 수 뒤에 아이콘·비 확률
            card.querySelectorAll('.gtp-near-row').forEach(row => {
                const w = wx[row.dataset.name];
                if (!w) return;
                row.querySelectorAll('.gtp-near-p').forEach(sp => {
                    const t = gtpWxPartTxt(w.parts[Number(sp.dataset.part)]);
                    if (!t) return;
                    const old = sp.querySelector('.gtp-near-wx');
                    if (old) { old.innerHTML = t; return; }
                    sp.insertAdjacentHTML('beforeend', ' <span class="gtp-near-wx">' + t + '</span>');
                });
            });
        }
    }
    // wxPre: 카드 계산을 시작할 때 미리 보내 둔 날씨 요청 (가까운 구장 12곳 + 이 구장). getEarly: 그 요청의 Open-Meteo 먼저 결과
    async function gtpNearFillWeather(card, key, day, selfName, names, wxPre, getEarly) {
        try {
            const alive = () => document.contains(card) && card.dataset.key === key; // 그 사이 다른 구장을 고르면 그만
            card.dataset.wxReady = '1';
            const early = getEarly ? getEarly() : null;
            if (early) gtpNearRenderWeather(card, selfName, early);
            const pre = wxPre ? await wxPre : null;
            if (!alive()) return;
            if (pre) gtpNearRenderWeather(card, selfName, pre);
            const rest = [selfName, ...names].filter(n => !(pre && pre[n]));
            if (!rest.length) return;
            const wx = await gtpNearWeather(day, rest, e => { if (alive()) gtpNearRenderWeather(card, selfName, e); });
            if (!alive()) return;
            gtpNearRenderWeather(card, selfName, wx);
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 날씨 불러오기 실패(카드는 그대로 표시):', e);
        }
    }

    function gtpNearSchedule(ms) {
        // ⚡ 예전엔 클릭 뒤 무조건 0.9초 기다림 → 0.1초마다 제목(날짜·구장)이 바뀌었는지 보고 바뀌는 즉시 계산 (2026-12-18)
        //   ms 안에 안 바뀌면 그때 한 번 계산 (예전과 같은 안전장치)
        clearTimeout(__gtpNearTimer);
        const startKey = __gtpNearLastKey;
        const until = Date.now() + ms;
        const step = () => {
            let key = '';
            try { const h = gtpNearReadHeader(); key = h && h.name ? h.day + '|' + h.name : ''; } catch (e) {}
            if ((key && key !== startKey) || Date.now() >= until) { gtpNearUpdate(false); return; }
            __gtpNearTimer = setTimeout(step, 100);
        };
        __gtpNearTimer = setTimeout(step, 60);
    }

    function gtpNearInjectStyles() {
        if (document.getElementById('gtp_near_style')) return;
        const st = document.createElement('style');
        st.id = 'gtp_near_style';
        st.textContent = `
            /* 오토매티 화면과 같은 색·모양 (보라 #5C479C, 초록 #10B981, 회색 글자 #6B7280, 테두리 #E5E7EB) */
            #gtp_near_card { position: fixed !important; z-index: 999999998 !important; right: 16px; bottom: 16px;
                width: 440px !important; max-width: calc(100vw - 32px) !important; max-height: 70vh !important; overflow-y: auto !important; overflow-x: hidden !important;
                box-sizing: border-box !important; margin: 0 !important; padding: 12px 12px 12px !important; background: #ffffff !important;
                border: 1px solid #E5E7EB !important; border-radius: 16px !important; font-size: 13px !important; color: #1F2937 !important;
                box-shadow: 0 3px 10px rgba(92, 71, 156, 0.15), 0 12px 28px -14px rgba(15, 23, 42, 0.30) !important; text-align: left !important;
                font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
            #gtp_near_card .gtp-near-brand { display: flex !important; justify-content: center !important; align-items: center !important; gap: 7px !important;
                padding: 0 0 8px !important; margin: 0 0 8px !important; border-bottom: 1px solid #F3F4F6 !important; line-height: 1 !important; }
            #gtp_near_card .gtp-near-brand-img { height: 22px !important; width: auto !important; max-width: none !important; display: block !important; pointer-events: none !important; }
            /* (예전 GOLFTOP 로고 자르기용 스타일, 지금은 안 씀) */
            #gtp_near_card .gtp-near-brand-logo { display: block !important; width: 113px !important; height: 22px !important; overflow: hidden !important; flex: 0 0 auto !important; }
            #gtp_near_card .gtp-near-brand-logo img { width: 128px !important; height: auto !important; max-width: none !important; display: block !important;
                margin: -7px 0 0 -7.5px !important; pointer-events: none !important; }
            /* 'SMART VIEW' 줄만 잘라 보임: 그림 폭 190px(배율 0.36) 기준, 글자 영역 약 106x9px */
            #gtp_near_card .gtp-near-brand-svimg { display: block !important; width: 107px !important; height: 10px !important; overflow: hidden !important;
                flex: 0 0 auto !important; margin-top: 4px !important; }
            #gtp_near_card .gtp-near-brand-svimg img { width: 190px !important; height: auto !important; max-width: none !important; display: block !important;
                margin: -51px 0 0 -41.5px !important; pointer-events: none !important; }
            #gtp_near_card .gtp-near-brand-txt { font-size: 16px !important; font-weight: 400 !important; color: #1F2937 !important; }
            #gtp_near_card .gtp-near-brand-sv { font-size: 11.5px !important; font-weight: 400 !important; letter-spacing: 1.8px !important; color: #1A9E6E !important;
                white-space: nowrap !important; padding-top: 3px !important; }
            #gtp_near_card .gtp-near-head { display: flex !important; align-items: center !important; gap: 6px !important; margin-bottom: 2px !important;
                border-left: 3px solid #5C479C !important; padding-left: 8px !important; }
            #gtp_near_card .gtp-near-title { font-size: 14px !important; font-weight: 400 !important; color: #1F2937 !important; flex: 0 0 auto !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-title small { font-size: 12px !important; font-weight: 400 !important; color: #5C479C !important; margin-left: 4px !important; }
            /* 코스: 제목 줄 오른쪽에 붙임. 그 줄에 다 안 들어가면 통째로 다음 줄로 내려감 (접기 화살표는 항상 오른쪽 위) */
            #gtp_near_card .gtp-near-head { flex-wrap: wrap !important; row-gap: 3px !important; position: relative !important; padding-right: 26px !important; }
            #gtp_near_card .gtp-near-head .gtp-near-toggle { position: absolute !important; right: 0 !important; top: -1px !important; }
            #gtp_near_card .gtp-near-order { display: inline-flex !important; gap: 5px !important; align-items: center !important; flex: 0 0 auto !important; max-width: 100% !important;
                margin-left: 4px !important; font-size: 12px !important; color: #1F2937 !important; line-height: 1.35 !important; }
            #gtp_near_card .gtp-near-order b { flex: 0 0 auto !important; font-size: 10.5px !important; font-weight: 400 !important; color: #047857 !important;
                background: #ECFDF5 !important; border: 1px solid #A7F3D0 !important; border-radius: 999px !important; padding: 1px 7px !important; }
            #gtp_near_card .gtp-near-order span { font-weight: 400 !important; word-break: keep-all !important; }
            #gtp_near_card .gtp-near-sub { display: block !important; color: #6B7280 !important; font-size: 11.5px !important; margin: 0 0 13px 11px !important; }
            /* 내비 안내 줄 오른쪽 끝에 SMART VIEW 로고 (예전에는 카드 맨 위) */
            #gtp_near_card .gtp-near-navrow { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; margin-top: 2px !important; }
            #gtp_near_card .gtp-near-navlogo { height: 20px !important; width: auto !important; max-width: none !important; display: block !important; flex: 0 0 auto !important; pointer-events: none !important; }
            #gtp_near_card .gtp-near-toggle { margin-left: auto !important; border: none !important; background: transparent !important;
                color: #6B7280 !important; cursor: pointer !important; line-height: 0 !important; padding: 3px !important; border-radius: 6px !important; }
            #gtp_near_card .gtp-near-toggle:hover { background: #F3F4F6 !important; color: #1F2937 !important; }
            #gtp_near_card .gtp-near-toggle svg { display: block !important; transition: transform .18s ease !important; }
            /* 접힌 상태: 목록·내비 안내 숨김, 화살표는 위(▴)로 */
            #gtp_near_card.gtp-near-collapsed .gtp-near-list,
            #gtp_near_card.gtp-near-collapsed .gtp-near-navrow > span { display: none !important; }
            /* 접어도 SMART VIEW 로고는 오른쪽에 남김 */
            #gtp_near_card.gtp-near-collapsed .gtp-near-navrow { justify-content: flex-end !important; }
            #gtp_near_card.gtp-near-collapsed .gtp-near-sub { margin-bottom: 0 !important; }
            #gtp_near_card.gtp-near-collapsed .gtp-near-toggle svg { transform: rotate(180deg) !important; }
            #gtp_near_card .gtp-near-list { display: flex !important; flex-direction: column !important; gap: 6px !important; }
            #gtp_near_card .gtp-near-row { display: grid !important; grid-template-columns: 1fr auto auto !important; column-gap: 6px !important; row-gap: 2px !important;
                align-items: center !important; width: 100% !important; box-sizing: border-box !important; text-align: left !important;
                background: #ffffff !important; border: 1px solid #E5E7EB !important; border-radius: 10px !important;
                padding: 7px 10px !important; cursor: pointer !important; font-size: 13px !important; color: #1F2937 !important;
                box-shadow: 0 1px 2px rgba(0,0,0,0.05) !important; transition: border-color .15s ease, background .15s ease !important; }
            #gtp_near_card .gtp-near-row:hover { border-color: #5C479C !important; background: #F5F3FF !important; }
            #gtp_near_card .gtp-near-row .gtp-near-part { grid-column: 1 / -1 !important; }
            #gtp_near_card .gtp-near-row .gtp-near-part.has-sunt { grid-column: 1 / 3 !important; }
            #gtp_near_card .gtp-near-wx { color: #0369A1 !important; font-weight: 400 !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-sub .gtp-near-wx { white-space: normal !important; }
            #gtp_near_card .gtp-near-mm { color: #1D4ED8 !important; font-weight: 400 !important; }
            #gtp_near_card .gtp-near-p { white-space: nowrap !important; }
            /* 확정(선티): 타임 수 배지와 같은 알약 모양, 색만 채도를 낮춘 빨간색 */
            #gtp_near_card .gtp-near-sunt { grid-column: 3 !important; justify-self: center !important; color: #ffffff !important; background: #E26D6D !important;
                font-weight: 400 !important; font-size: 11.5px !important; padding: 2px 8px !important; border-radius: 999px !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-name { font-weight: 400 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-km { color: #5C479C !important; background: #F5F3FF !important; font-weight: 400 !important; font-size: 11.5px !important;
                padding: 2px 7px !important; border-radius: 999px !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-cnt { color: #ffffff !important; background: #10B981 !important; font-weight: 400 !important; font-size: 11.5px !important;
                padding: 2px 8px !important; border-radius: 999px !important; white-space: nowrap !important; }
            #gtp_near_card .gtp-near-part { color: #6B7280 !important; font-size: 11.5px !important; }
            #gtp_near_card .gtp-near-empty { color: #6B7280 !important; font-size: 12.5px !important; background: #F8F9FA !important;
                border-radius: 10px !important; padding: 9px 10px !important; }
            /* 카드 글씨는 모두 보통 굵기 (사용자 요청 2026-12-03) */
            #gtp_near_card b, #gtp_near_card strong { font-weight: 400 !important; }
        `;
        (document.head || document.documentElement).appendChild(st);
    }

    (function initGolftopNearbyCourses() {
        try {
            if (window.top !== window) return; // 골프탑 본 화면에서만
            gtpNearInjectStyles();
            // 구장·날짜를 누르면 화면이 바뀐 뒤 다시 계산 (골프탑이 표를 다시 그리는 시간을 기다림)
            document.addEventListener('click', (ev) => {
                if (ev.target && ev.target.closest && ev.target.closest('#gtp_near_card')) return;
                gtpNearSchedule(2500);
            }, true);
            // 표가 다시 그려지며 카드가 사라졌거나, 스마트뷰를 켜고 끈 경우를 위한 가벼운 점검
            setInterval(() => {
                const card = document.getElementById('gtp_near_card');
                if (gtpNearIsBlocked()) { if (card) gtpNearRemoveCard(); __gtpNearLastKey = ''; return; }
                if (card) gtpNearPosition();
                // 카드를 띄웠던 구장인데 골프탑이 표를 다시 그려 카드가 사라진 경우에만 다시 붙임
                if (__gtpNearShownKey && !card && __gtpNearShownKey !== __gtpNearClosedKey) { __gtpNearLastKey = ''; gtpNearUpdate(false); }
            }, 2000);
            window.addEventListener('resize', gtpNearPosition);
            gtpNearSchedule(5000); // ⚡ 예전엔 1.5초 뒤 → 제목이 보이는 즉시
        } catch (e) {}
    })();

    // ---------------------------------------------------------------------
    // 골프탑 왼쪽 메뉴를 줄였을 때(아이콘만 보일 때) 자주 쓰는 두 메뉴에 노란 테두리 (2026-12-02)
    //   2번째 '예약/대기/홍보 신청', 6번째 '종합상황판'. 메뉴를 펼친 상태에서는 표시하지 않음
    // ---------------------------------------------------------------------
    (function gtpMenuHighlight() {
        try {
            if (window.top !== window) return;
            const WANT = [/예약\s*\/\s*대기\s*\/\s*홍보/, /종합\s*상황판/];
            const css = document.createElement('style');
            css.id = 'gtp_menu_hl_style';
            css.textContent = `
                body.sidebar-collapse .main-sidebar a.nav-link.gtp-menu-hl,
                body.sidebar-collapse .main-sidebar:not(:hover) a.nav-link.gtp-menu-hl {
                    outline: 2px solid #FBBF24 !important; outline-offset: 1px !important; border-radius: 9px !important;
                    box-shadow: 0 0 0 4px rgba(251, 191, 36, 0.22) !important;
                }`;
            const mark = () => {
                if (!document.getElementById('gtp_menu_hl_style')) (document.head || document.documentElement).appendChild(css);
                document.querySelectorAll('.main-sidebar a.nav-link').forEach(a => {
                    const p = a.querySelector('p');
                    const t = ((p && p.textContent) || a.textContent || '').replace(/\s+/g, ' ');
                    const hit = WANT.some(re => re.test(t));
                    if (hit && !a.classList.contains('gtp-menu-hl')) a.classList.add('gtp-menu-hl');
                });
            };
            mark();
            let n = 0;
            const timer = setInterval(() => { mark(); if (++n > 10) clearInterval(timer); }, 1000); // 메뉴가 늦게 그려지는 경우 대비 (10초)
        } catch (e) {}
    })();

    // ---------------------------------------------------------------------
    // 좁은 화면(휴대폰 분할화면 등)에서도 왼쪽 메뉴를 아이콘 줄로 보여 줌 (2026-12-18)
    //   골프탑은 화면 폭이 992px 미만이면 왼쪽 메뉴를 아예 숨김(display:none) → PC 처럼 접힌 아이콘 메뉴로 표시
    //   ☰ 를 눌러 펼친 상태(sidebar-open)는 골프탑 원래 모습 그대로
    // ---------------------------------------------------------------------
    (function gtpNarrowIconRail() {
        try {
            if (window.top !== window) return;
            const B = 'body.gtp-smart-layout-active:not(.sidebar-open)'; // 좁은 화면에서 새로 열면 골프탑이 sidebar-collapse 를 안 붙임
            const css = document.createElement('style');
            css.id = 'gtp_narrow_rail_style';
            css.textContent = `@media (max-width: 991.98px) {
                ${B} .main-sidebar { display: block !important; margin-left: 0 !important; width: 4.6rem !important; transform: none !important; overflow-x: hidden !important; height: var(--gtp-view-h, 100vh) !important; bottom: auto !important; }
                ${B} .main-sidebar .nav-sidebar .nav-link p, ${B} .main-sidebar .brand-text, ${B} .main-sidebar .nav-header, ${B} .main-sidebar .user-panel .info { display: none !important; }
                ${B} .main-sidebar .brand-link { width: 4.6rem !important; overflow: hidden !important; }
                ${B} .main-sidebar .brand-image { width: 17px !important; height: 54px !important; max-width: none !important; object-fit: none !important; object-position: -5px 50% !important; }
                ${B} .content-wrapper, ${B} .main-header, ${B} .main-footer { margin-left: 4.6rem !important; }
            }`;
            const add = () => { if (!document.getElementById('gtp_narrow_rail_style')) (document.head || document.documentElement).appendChild(css); };
            add();
            setTimeout(add, 1500);
        } catch (e) {}
    })();

    // ---------------------------------------------------------------------
    // 골프탑 왼쪽 메뉴 접힘 상태 유지 (2026-12-02)
    //   처음에는 접힌 상태로 시작. 접은 뒤 다른 메뉴로 이동해도(새 페이지) 계속 접힘. 펼치면 펼친 상태로 기억
    //   (넓은 화면에서만. 좁은 화면에서 골프탑이 자동으로 접는 것은 기억하지 않음)
    // ---------------------------------------------------------------------
    (function gtpKeepSidebarCollapsed() {
        try {
            if (window.top !== window || !document.body) return;
            // 기본은 접힘 (처음 들어오면 접어서 보여 줌). 사용자가 펼치면 '0' 으로 기억해서 계속 펼친 상태
            const KEY = 'gtp_sidebar_collapsed_v2';
            const wide = () => window.innerWidth >= 992;
            let saved = null;
            try { saved = localStorage.getItem(KEY); } catch (e) {}
            if (saved !== '0' && wide() && !document.body.classList.contains('sidebar-collapse')) {
                // 열렸다 접히는 움직임이 보이지 않게 잠깐 애니메이션을 끄고 접음
                const st = document.createElement('style');
                st.textContent = '.main-sidebar, .main-sidebar *, .content-wrapper, .main-header, .main-footer { transition: none !important; }';
                (document.head || document.documentElement).appendChild(st);
                document.body.classList.add('sidebar-collapse');
                setTimeout(() => st.remove(), 400);
            }
            new MutationObserver(() => {
                if (!wide()) return;
                const c = document.body.classList.contains('sidebar-collapse') ? '1' : '0';
                try { if (localStorage.getItem(KEY) !== c) localStorage.setItem(KEY, c); } catch (e) {}
            }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        } catch (e) {}
    })();
    // ===== [가까운 구장 기능 끝] =====

    // ===== [종합상황판 더 싼 인근타임 기능 시작] =====
    // =====================================================================
    // 종합상황판: 4명이 안 찬 내 예약 중, 같은 구장·같은 날 확정시간 앞뒤 1시간 안에
    //             내 확정가보다 싼 잔여타임이 있으면 그 줄에 표시
    //   - 가격 비교: (확정 또는 현장) + 선결제  vs  잔여타임의 '현장 / 선결제' 합계
    //   - 잔여타임: 예약/대기/홍보 신청 화면과 같은 요청(ajax_place2)을 구장·날짜별로 한 번씩만 보냄
    //   - 구장 번호(gf_place_seq): 예약/대기/홍보 신청 화면(/Manage/Main)의 구장 버튼에서 읽어 둠
    //   - 스마트뷰가 켜져 있을 때만, 오토매티 골프탑 자동등록 중에는 동작하지 않음
    // =====================================================================
    const GTP_CHEAP_WINDOW_MIN = 60;      // 앞뒤 몇 분까지 볼지
    const GTP_CHEAP_REFRESH_MS = 5 * 60 * 1000; // 화면을 열어 둔 동안 5분마다 다시 확인

    function gtpCheapIsStatusPage() { return /\/Manage\/Status/i.test(location.pathname); }

    // 오토매티 '특정구장 가격변경' 규칙 (예: 올데이 전타임 -1만) -> 잔여타임 표 가격에 더해서 실제 예약가로 비교
    //   판정 코드는 오토매티 popup.js 의 것을 그대로 가져와 씀 (tools/sv_nearby_append.js 가 넣음).
    //   오토매티 밖(단독 스마트뷰)에서는 규칙이 없으므로 표 가격 그대로 비교.
    const __gtpPriceRules = (function () {
        let isCoursePriceRulesActive = true;
        let customCoursePriceAdjustments = [];
        const NOTICE_COURSE_SHORT_MAP = {
        '클아': '클럽72',
        '클오': '클럽72(오션)',
        '클하': '클럽72',
        '클바': '클럽72',
        '클듄': '클럽72',
        '클레이크': '클럽72',
        '클클래식': '클럽72',
        '클오션': '클럽72(오션)',
        '오션': '클럽72(오션)',
        '오션코스': '클럽72(오션)',
        '클럽72오션': '클럽72(오션)',
        '레/클': '클럽72',
        '레클': '클럽72',
        '레이크/클래식': '클럽72',
        '클래식/레이크': '클럽72',
        '레이크클래식': '클럽72',
        '클래식레이크': '클럽72',
        '클럽72(레이크/클래식)': '클럽72',
        '클럽72(클래식/레이크)': '클럽72',
        '클럽72레이크': '클럽72',
        '클럽72클래식': '클럽72',
        '임페리얼': '임페리얼레이크',
        '서남서': '떼제베(서남)',
        '서남': '떼제베(서남)',
        '동북동': '떼제베(동북)',
        '동북': '떼제베(동북)',
        '올데이': '올데이',
        '옥스필드': '옥스필드',
        '비에이': '비에이비스타',
        '비에이cc': '비에이비스타',
        '비에이비스타': '비에이비스타',
        '비에이비스타cc': '비에이비스타',
        '비에이(회원제)': '비에이비스타',
        '비에이비스타(회원제)': '비에이비스타',
        '비에이회원제': '비에이비스타',
        '비에이비스타회원제': '비에이비스타',
        '비에이(p)': '비에이비스타(P)',
        '비에이비스타(p)': '비에이비스타(P)',
        '비에이(p9)': '비에이비스타(P)',
        '비에이비스타(p9)': '비에이비스타(P)',
        '비에이p': '비에이비스타(P)',
        '비에이비스타p': '비에이비스타(P)',
        '비에이(퍼블릭)': '비에이비스타(P)',
        '비에이비스타(퍼블릭)': '비에이비스타(P)',
        '비에이퍼블릭': '비에이비스타(P)',
        '비에이비스타퍼블릭': '비에이비스타(P)',
        '비에이(대중제)': '비에이비스타(P)',
        '비에이비스타(대중제)': '비에이비스타(P)',
        '비에이대중제': '비에이비스타(P)',
        '비에이비스타대중제': '비에이비스타(P)',
        '베어즈': '베어즈베스트청라',
        '청라': '베어즈베스트청라',
        '송도': '골프존_송도',
        '포레스트': '포레스트힐cc',
        '한양': '서울한양cc',
        '한양파인': '한양파인cc',
        '남양주': '남양주cc (9홀x2)',
        '남양주cc': '남양주cc (9홀x2)',
        '남양주(p9)': '남양주cc (9홀x2)',
        '남양주cc(p9)': '남양주cc (9홀x2)',
        '남양주(9홀)': '남양주cc (9홀x2)',
        '엠스': '엠스클럽 의성',
        '엠스클럽': '엠스클럽 의성',
        '엠스클럽의성': '엠스클럽 의성',
        '엠스클럽 의성 cc': '엠스클럽 의성',
        '엠스클럽의성cc': '엠스클럽 의성',
        '양평': '양평TPC',
        '양평tpc': '양평TPC',
        '보령': '보령베이스 (9홀x2)',
        '보령베이스': '보령베이스 (9홀x2)',
        '보령(p9)': '보령베이스 (9홀x2)',
        '보령베이스(p9)': '보령베이스 (9홀x2)',
        '오라': '골프존_오라(제주)',
        '알펜시아700': '알펜시아700',
        '알펜시아 700': '알펜시아700',
        '알펜시아700골프클럽': '알펜시아700',
        '알펜시아700gc': '알펜시아700',
        '알펜시아700cc': '알펜시아700',
        '알펜시아700(대중제)': '알펜시아700',
        '알펜700': '알펜시아700',
        '알펜시아': '알펜시아',
        '알펜시아cc': '알펜시아',
        '알펜시아 명문': '알펜시아',
        '알펜시아명문': '알펜시아',
        '알펜시아(명문)': '알펜시아',
        '알펜시아(회원제)': '알펜시아',
        '알펜(명문)': '알펜시아',
        '안성Q': '골프클럽Q',
        '안성q': '골프클럽Q',
        '안성큐': '골프클럽Q',
        '골프존안성Q': '골프클럽Q',
        '골프존안성q': '골프클럽Q',
        '골프존안성큐': '골프클럽Q',
        '골프존 안성Q': '골프클럽Q',
        '골프존 안성q': '골프클럽Q',
        '오렌지송도': '골프존_송도',
        '송도오렌지': '골프존_송도',
        '오렌지듄스송도': '골프존_송도',
        '오렌지듄스': '골프존_송도',
        '실크리버': '세레니티',
        '파가니카': '세레니티_강촌',
        '세일': '모카(구:세일)',
        '세일cc': '모카(구:세일)',
        '아트밸리': '골프존_진천',
        '진천아트밸리': '골프존_진천',
        '레스피아': '동서울(9홀)'
    };

    function timeToMinutes(tStr) {
        if (!tStr) return 0;
        const s = String(tStr).trim();
        if (/첫\s*(?:팀|티)/.test(s)) return 300; // 첫 팀 = 05:00 (300분)
        if (/막\s*(?:팀|티)|마지막\s*(?:팀|티)/.test(s)) return 1380; // 막 팀 = 23:00 (1380분)
        if (s.includes(':')) {
            const parts = s.split(':');
            let h = parseInt(parts[0], 10) || 0;
            const m = parseInt(parts[1], 10) || 0;
            // 골프 티타임 특성상 1~4시는 새벽이 없으므로 오후 13~16시로 자동 보정 (예: 1:30 -> 13:30)
            if (h >= 1 && h <= 4) h += 12;
            return h * 60 + m;
        }
        // "7시 30분", "7시30분", "7시", "18시30분", "1시", "1시30분"
        const mKor = s.match(/(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분?)?/);
        if (mKor) {
            let h = parseInt(mKor[1], 10) || 0;
            const m = mKor[2] ? (parseInt(mKor[2], 10) || 0) : 0;
            // 골프 티타임 특성상 1~4시는 새벽이 없으므로 오후 13~16시로 자동 보정 (예: 1시 -> 13:00)
            if (h >= 1 && h <= 4) h += 12;
            return h * 60 + m;
        }
        const digits = s.replace(/\D/g, '');
        if (digits.length === 4) {
            let h = parseInt(digits.substring(0, 2), 10) || 0;
            const m = parseInt(digits.substring(2, 4), 10) || 0;
            if (h >= 1 && h <= 4) h += 12;
            return h * 60 + m;
        } else if (digits.length === 3) {
            let h = parseInt(digits.substring(0, 1), 10) || 0;
            const m = parseInt(digits.substring(1, 3), 10) || 0;
            if (h >= 1 && h <= 4) h += 12;
            return h * 60 + m;
        } else if (digits.length > 0 && digits.length <= 2) {
            let h = parseInt(digits, 10) || 0;
            if (h >= 1 && h <= 4) h += 12;
            if (h <= 24) return h * 60;
        }
        return 0;
    }

    function getTimePartNumber(timeStrOrMins) {
        const mins = typeof timeStrOrMins === 'number' ? timeStrOrMins : timeToMinutes(timeStrOrMins);
        if (mins < 10 * 60) return 1;
        if (mins < 16 * 60) return 2;
        return 3;
    }

    function isDateWeekend(dateStr) {
        if (!dateStr) return false;
        const s = String(dateStr).trim();
        // 1. 문자열 내에 요일 한글이 직접 적혀있는 경우 (예: "11.4(화)", "11/8(토)")
        if (/토|일/.test(s)) return true;
        if (/월|화|수|목|금/.test(s)) return false;

        // 2. 숫자 월/일 파싱하여 실제 캘린더 요일 계산 (0: 일요일, 6: 토요일)
        const m = s.match(/(\d{1,2})[./\-](\d{1,2})/);
        if (m) {
            const month = parseInt(m[1], 10);
            const day = parseInt(m[2], 10);
            const now = new Date();
            let year = now.getFullYear();
            if (month < now.getMonth() + 1 && (now.getMonth() + 1 - month) > 6) {
                year += 1;
            }
            const d = new Date(year, month - 1, day);
            const dayOfWeek = d.getDay();
            return dayOfWeek === 0 || dayOfWeek === 6;
        }
        return false;
    }

    function normalizeCoursePriceAdjustmentItem(item) {
        if (!item) return null;
        const course = String(item.course || '').trim();
        const diff = parseFloat(item.diff) || 0;
        if (!course || isNaN(diff) || diff === 0) return null;

        const hasP1 = item.hasPart1 ?? true;
        const hasP2 = item.hasPart2 ?? true;
        const hasP3 = item.hasPart3 ?? true;
        const all = (!hasP1 && !hasP2 && !hasP3);
        const date = item.date ? String(item.date).trim() : '';

        return {
            course: course,
            diff: diff,
            hasPart1: all ? true : Boolean(hasP1),
            hasPart2: all ? true : Boolean(hasP2),
            hasPart3: all ? true : Boolean(hasP3),
            date: date
        };
    }

    function isCoursePriceExactMatch(adjCourse, golfName, rawGolfName = '', golfmonGolfName = '') {
        if (!adjCourse) return false;

        // 0. 약어 사전 변환 (예: 클오 -> 클럽72(오션), 클아 -> 클럽72, 서남서 -> 떼제베(서남), 동북동 -> 떼제베(동북))
        let normAdjCourse = String(adjCourse).trim();
        if (typeof NOTICE_COURSE_SHORT_MAP !== 'undefined' && NOTICE_COURSE_SHORT_MAP[normAdjCourse]) {
            normAdjCourse = NOTICE_COURSE_SHORT_MAP[normAdjCourse];
        }

        // 비교 대상 후보 구장명들
        const targets = [golfName, rawGolfName, golfmonGolfName].filter(Boolean);
        if (targets.length === 0) return false;

        // 실제 구분이 필요한 세부 코스 목록
        const REAL_SUB_COURSES = ['오션', '하늘', '레이크', '클래식', '서남', '동북', '회원제', '대중제', '듄스', '누리', '가람', '한울', '마루', '챌린저', '챔피언'];

        // 세부 코스/괄호 태그 추출 헬퍼 (예: "클럽72(오션)" -> "오션", "떼제베(서남)" -> "서남")
        function extractSubCourseTag(name) {
            const s = String(name).trim();
            const isClub72 = /클럽\s*72|스카이\s*72/i.test(s);

            const m = s.match(/[(\[](.*?)[)\]]/);
            if (m) {
                const tag = m[1].replace(/[\s\-_]/g, '').toLowerCase();
                // 1) 홀수/퍼블릭 표기(9홀, 9홀x2, P, P9, P10 등) 및 구명칭(구.선산 등)은 서브코스가 아니므로 제외
                if (/^\d+홀?(?:[x*]\d+)?$/i.test(tag) || /^p(?:\d+(?:홀?(?:[x*]\d+)?)?)?$/i.test(tag) || /^구[\.\s]?/i.test(m[1].trim())) {
                    return '';
                }
                // 2) 클럽72의 기본 코스인 (레이크/클래식), (클래식/레이크), (레이크), (클래식), (아일랜드)는 기본 '클럽72'와 동일 취급
                if (isClub72 && /^(?:레이크\/?클래식|클래식\/?레이크|레이크|클래식|레\/?클|아일랜드)$/i.test(tag)) {
                    return '';
                }
                // 3) 실제 세부 코스 키워드가 포함된 경우에만 서브코스 태그로 인정 (아트밸리, 제일풍경채 등 부연설명은 제외)
                for (const sw of REAL_SUB_COURSES) {
                    if (tag.includes(sw)) {
                        if (isClub72 && (sw === '레이크' || sw === '클래식')) return '';
                        return sw;
                    }
                }
                return '';
            }
            // 괄호 없이 띄어쓰기로 적힌 경우 (예: "클럽72 오션" -> "오션", "떼제베 서남" -> "서남")
            for (const sw of REAL_SUB_COURSES) {
                const re = new RegExp('(?:\\s+|^)' + sw + '(?:\\s+|$|[(\\[])', 'i');
                if (re.test(s)) {
                    if (isClub72 && (sw === '레이크' || sw === '클래식')) return '';
                    return sw;
                }
            }
            return '';
        }

        const adjSubTag = extractSubCourseTag(normAdjCourse);

        // 구장명 정규화 헬퍼 (홀수, 퍼블릭(P), cc/gc 접미사, 공백/기호 제거)
        function normalizeCourse(name, stripSubTag = false) {
            let s = String(name).trim();
            s = s.replace(/\(?p?\d+\s*홀(?:\s*[x*]\s*\d+)?\)?|\(?p\d*\)?/gi, '');
            if (stripSubTag) {
                s = s.replace(/[(\[].*?[)\]]/g, '');
                s = s.replace(/\s+(?:오션|하늘|레이크|클래식|서남|동북|회원제|대중제|듄스|누리|가람|한울|마루|챌린저|챔피언)\b/gi, '');
            }
            s = s.replace(/(?:cc|gc|골프장|골프클럽|컨트리클럽|컨트리|c\.c|g\.c)$/gi, '');
            return s.replace(/[\s\-_()\[\]]/g, '').toLowerCase();
        }

        const adjNormFull = normalizeCourse(normAdjCourse, false);
        const adjNormBase = normalizeCourse(normAdjCourse, true);
        const adjDigits = adjNormBase.match(/\d+/g)?.join('') || '';
        const isAdjClub72 = adjNormBase.includes('클럽72') || adjNormBase.includes('스카이72');

        for (const target of targets) {
            let normTarget = String(target).trim();
            if (typeof NOTICE_COURSE_SHORT_MAP !== 'undefined' && NOTICE_COURSE_SHORT_MAP[normTarget]) {
                normTarget = NOTICE_COURSE_SHORT_MAP[normTarget];
            }

            const targetSubTag = extractSubCourseTag(normTarget);

            // ★ [핵심 1] 서브 코스(오션, 하늘, 서남 등) 일치 여부 검사
            // 1) 등록 구장명에 서브코스가 지정된 경우(예: 클럽72(오션), 떼제베(서남)) -> 대상도 반드시 동일한 서브코스여야 함!
            if (adjSubTag && (!targetSubTag || adjSubTag !== targetSubTag)) {
                continue;
            }
            // 2) 등록 구장명에 서브코스가 없는 경우:
            //    - 클럽72(기본=레이크/클래식)는 클럽72(오션), 클럽72(하늘)과 별개 구장이므로 철저히 분리!
            //    - 그 외 일반 구장(예: 등록 '떼제베' vs 양도타임 '떼제베(동북)', '떼제베(서남)')은 기본 구장명 등록 시 모든 세부코스에 적용 허용!
            if (!adjSubTag && targetSubTag && isAdjClub72) {
                continue;
            }

            const targetNormFull = normalizeCourse(normTarget, false);
            const targetNormBase = normalizeCourse(normTarget, true);
            const targetDigits = targetNormBase.match(/\d+/g)?.join('') || '';

            // ★ [핵심 2] 숫자 포함 구장(클럽72, 알펜시아700, 루트52 등) 일치 필수 검사
            if (adjDigits || targetDigits) {
                if (adjDigits !== targetDigits) continue;
            }

            // ★ [핵심 3] 서브코스 포함 풀네임 완전 일치 검사
            if (adjNormFull === targetNormFull) {
                return true;
            }

            // ★ [핵심 4] 기본 구장명 완전 일치 검사 (서브코스 조건 통과 상태)
            if (adjNormBase === targetNormBase) {
                return true;
            }
        }

        return false;
    }

    function isCoursePriceDateMatch(ruleDate, rowDate) {
        if (!ruleDate || typeof ruleDate !== 'string') return true;
        const rDateClean = ruleDate.trim().replace(/\s+/g, '');
        if (!rDateClean || rDateClean === '전체' || rDateClean === '전체날짜' || rDateClean === '상시') return true;

        if (!rowDate) return false;
        const parseMD = (str) => {
            if (!str) return null;
            const m = String(str).match(/(\d{1,2})[./월\-\s](\d{1,2})/);
            if (!m) return null;
            return { m: parseInt(m[1], 10), d: parseInt(m[2], 10) };
        };

        const rowMD = parseMD(rowDate);
        if (!rowMD) return false;

        if (/주중|평일/.test(rDateClean)) {
            if (typeof isDateWeekend === 'function') return !isDateWeekend(rowDate);
            return true;
        }
        if (/주말|휴일/.test(rDateClean)) {
            if (typeof isDateWeekend === 'function') return isDateWeekend(rowDate);
            return false;
        }

        const toVal = (m, d, refM = 0) => {
            let month = m;
            if (refM >= 10 && m <= 3) month += 12;
            return month * 100 + d;
        };

        // 1. 기간 범위 (예: 11/20~11/30)
        if (rDateClean.includes('~') && !rDateClean.startsWith('~') && !rDateClean.endsWith('~')) {
            const parts = rDateClean.split('~');
            const startMD = parseMD(parts[0]);
            const endMD = parseMD(parts[1]);
            if (!startMD || !endMD) return false;

            const baseM = startMD.m;
            const sVal = toVal(startMD.m, startMD.d, baseM);
            const eVal = toVal(endMD.m, endMD.d, baseM);
            const rVal = toVal(rowMD.m, rowMD.d, baseM);
            return rVal >= sVal && rVal <= eVal;
        }

        // 2. ~까지 (예: ~11/30, 11/30까지)
        if (rDateClean.startsWith('~') || rDateClean.endsWith('까지') || rDateClean.endsWith('이전')) {
            const endMD = parseMD(rDateClean);
            if (!endMD) return false;
            const baseM = endMD.m >= 10 ? 10 : 1;
            const eVal = toVal(endMD.m, endMD.d, baseM);
            const rVal = toVal(rowMD.m, rowMD.d, baseM);
            return rVal <= eVal;
        }

        // 3. ~부터 (예: 12/1~, 12/1부터)
        if (rDateClean.endsWith('~') || rDateClean.endsWith('부터') || rDateClean.endsWith('이후')) {
            const startMD = parseMD(rDateClean);
            if (!startMD) return false;
            const baseM = startMD.m;
            const sVal = toVal(startMD.m, startMD.d, baseM);
            const rVal = toVal(rowMD.m, rowMD.d, baseM);
            return rVal >= sVal;
        }

        // 4. 단일 특정일
        const singleMD = parseMD(rDateClean);
        if (singleMD) {
            return rowMD.m === singleMD.m && rowMD.d === singleMD.d;
        }

        return false;
    }

    function getCoursePriceAdjustment(golfName, rawGolfName = '', golfmonGolfName = '', rowTime = '', rowDate = '') {
        if (!isCoursePriceRulesActive) return 0;
        if (!customCoursePriceAdjustments || customCoursePriceAdjustments.length === 0) return 0;

        const partNum = rowTime ? getTimePartNumber(rowTime) : 0;

        const matchedAdjs = [];
        for (const adj of customCoursePriceAdjustments) {
            if (!adj.course) continue;
            // 특정구장 가격변경에서는 정확히 매칭되는 구장만 변동 (클럽72 vs 클럽72(오션) 완벽 분리)
            const matched = isCoursePriceExactMatch(adj.course, golfName, rawGolfName, golfmonGolfName);
            if (!matched) continue;

            // 날짜 조건 대조 (규칙에 날짜가 명시되어 있는 경우)
            if (adj.date) {
                if (!isCoursePriceDateMatch(adj.date, rowDate)) continue;
            }

            matchedAdjs.push(adj);
        }

        if (matchedAdjs.length === 0) return 0;

        // 세부코스까지 명시한 규칙(예: 떼제베(서남))이 기본 구장명 규칙(예: 떼제베)보다 우선 적용되도록 정렬 헬퍼
        const hasExplicitSubCourse = (courseStr) => /[(\[]/.test(String(courseStr || '')) || /\s+(?:오션|하늘|서남|동북|회원제|대중제|듄스)\b/i.test(String(courseStr || ''));

        if (partNum > 0) {
            const partMatchedAdjs = matchedAdjs.filter(adj => {
                const hasP1 = adj.hasPart1 !== false;
                const hasP2 = adj.hasPart2 !== false;
                const hasP3 = adj.hasPart3 !== false;
                if (partNum === 1) return hasP1;
                if (partNum === 2) return hasP2;
                if (partNum === 3) return hasP3;
                return true;
            });

            if (partMatchedAdjs.length > 0) {
                // 우선순위 정렬:
                // 1순위: 날짜 조건이 명시된 규칙 최우선 (특정 날짜/기간 규칙이 전체 날짜 상시 규칙보다 우선!)
                // 2순위: 세부코스 명시 규칙 우선
                // 3순위: 더 구체적인(체크된 부제 개수가 적은) 규칙 우선
                partMatchedAdjs.sort((a, b) => {
                    const dateA = (a.date && a.date !== '전체') ? 0 : 1;
                    const dateB = (b.date && b.date !== '전체') ? 0 : 1;
                    if (dateA !== dateB) return dateA - dateB;

                    const subA = hasExplicitSubCourse(a.course) ? 0 : 1;
                    const subB = hasExplicitSubCourse(b.course) ? 0 : 1;
                    if (subA !== subB) return subA - subB;

                    const countA = (a.hasPart1 ? 1 : 0) + (a.hasPart2 ? 1 : 0) + (a.hasPart3 ? 1 : 0);
                    const countB = (b.hasPart1 ? 1 : 0) + (b.hasPart2 ? 1 : 0) + (b.hasPart3 ? 1 : 0);
                    return countA - countB;
                });
                return partMatchedAdjs[0].diff;
            }
            return 0; // 해당 부제에 맞는 규칙이 지정되어 있지 않으면 가감 적용 안 함
        }

        matchedAdjs.sort((a, b) => {
            const dateA = (a.date && a.date !== '전체') ? 0 : 1;
            const dateB = (b.date && b.date !== '전체') ? 0 : 1;
            if (dateA !== dateB) return dateA - dateB;
            return (hasExplicitSubCourse(a.course) ? 0 : 1) - (hasExplicitSubCourse(b.course) ? 0 : 1);
        });
        return matchedAdjs[0].diff;
    }
        return {
            set(list, active) {
                isCoursePriceRulesActive = active !== false;
                customCoursePriceAdjustments = Array.isArray(list) ? list.map(normalizeCoursePriceAdjustmentItem).filter(Boolean) : [];
            },
            // 반환: 만원 단위 가감 (예: -1)
            adj(golf, time, dateText) {
                try { return getCoursePriceAdjustment(golf, golf, golf, time, dateText) || 0; } catch (e) { return 0; }
            },
            count() { return isCoursePriceRulesActive ? customCoursePriceAdjustments.length : 0; }
        };
    })();
    async function gtpCheapLoadPriceRules() {
        try {
            if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
            const st = await new Promise(r => chrome.storage.local.get(['v2_coursePriceAdjustments', 'v2_isCoursePriceRulesActive'], r));
            __gtpPriceRules.set(st && st.v2_coursePriceAdjustments, st ? st.v2_isCoursePriceRulesActive : true);
        } catch (e) {}
    }

    function gtpCheapMan(txt, label) {
        const m = String(txt || '').replace(/\s+/g, ' ').match(new RegExp(label + '\\s*:\\s*([\\d.]+)\\s*만'));
        return m ? parseFloat(m[1]) : null;
    }
    function gtpCheapFmt(v) { return (Math.round(v * 10) / 10) + '만'; }
    function gtpCheapToMin(hm) { const m = String(hm || '').match(/(\d{1,2}):(\d{2})/); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }

    // 'MM-DD' -> 'YYYY-MM-DD' (지난달보다 앞선 달이면 내년으로 봄)
    function gtpCheapFullDate(md) {
        const m = String(md || '').match(/(\d{1,2})-(\d{1,2})/);
        if (!m) return '';
        const now = new Date();
        let y = now.getFullYear();
        const mon = Number(m[1]);
        if (mon < now.getMonth() + 1 - 1) y += 1;
        return y + '-' + String(mon).padStart(2, '0') + '-' + String(Number(m[2])).padStart(2, '0');
    }
    function gtpCheapToday() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    // 구장 이름 -> gf_place_seq (예약 신청 화면에서 한 번 읽어 하루 동안 기억)
    let __gtpCheapSeqMap = null;
    async function gtpCheapLoadSeqMap() {
        if (__gtpCheapSeqMap) return __gtpCheapSeqMap;
        try {
            const saved = JSON.parse(localStorage.getItem('gtp_cheap_seq_map') || 'null');
            if (saved && saved.t && Date.now() - saved.t < 24 * 3600 * 1000 && saved.map) { __gtpCheapSeqMap = saved.map; return __gtpCheapSeqMap; }
        } catch (e) {}
        const res = await fetch('/Manage/Main', { credentials: 'include' });
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const map = {};
        doc.querySelectorAll('td[data-gf_place_seq]').forEach(td => {
            const nm = String(td.dataset.place_nm || '').replace(/\s+/g, '');
            if (nm && td.dataset.gf_place_seq) map[nm] = { seq: td.dataset.gf_place_seq, nm: td.dataset.place_nm };
        });
        if (Object.keys(map).length) {
            __gtpCheapSeqMap = map;
            try { localStorage.setItem('gtp_cheap_seq_map', JSON.stringify({ t: Date.now(), map })); } catch (e) {}
        }
        return map;
    }

    // 한 구장·하루의 잔여타임 목록 [{min, time, total, field, pre, course, kind}]
    // 같은 구장·날짜는 1분 안에 다시 읽지 않음 + 요청 사이 0.25초 (2026-12-31)
    const __gtpCheapMemo = new Map();
    let __gtpCheapLastReq = 0;
    async function gtpCheapFetchTimes(place, day) {
        const mk = place.seq + '|' + day, mm = __gtpCheapMemo.get(mk);
        if (mm && Date.now() - mm.t < 60000) return mm.v;
        const v = await gtpCheapFetchTimesNet(place, day);
        __gtpCheapMemo.set(mk, { 't': Date.now(), 'v': v });
        if (__gtpCheapMemo.size > 400) __gtpCheapMemo.clear();
        return v;
    }
    async function gtpCheapFetchTimesNet(place, day) {
        const wait = __gtpCheapLastReq + 250 - Date.now();
        __gtpCheapLastReq = Math.max(Date.now(), __gtpCheapLastReq + 250);
        if (wait > 0) await new Promise(r => setTimeout(r, wait));
        const body = new URLSearchParams({ day, day_to: '', gf_place_seq: place.seq, place_nm: place.nm, cate: '', cate_nm: '' });
        const res = await fetch('/Manage/Main/ajax_place2', { method: 'POST', body, credentials: 'include', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const doc = new DOMParser().parseFromString('<table>' + await res.text() + '</table>', 'text/html');
        const list = [];
        doc.querySelectorAll('tr').forEach(tr => {
            const tds = tr.querySelectorAll('td');
            if (tds.length < 6) return;
            const time = (tds[1].textContent || '').trim();
            const min = gtpCheapToMin(time);
            if (min === null) return;
            const nums = (tds[2].textContent || '').match(/([\d.]+)\s*만/g) || [];
            const vals = nums.map(x => parseFloat(x));
            if (!vals.length) return;
            // 골프탑 줄 종류: class="real"(실시간 신청), "sunt"(선티, 빨간 보기), "green"(대기)
            const act = (tds[5].textContent || '').replace(/\s+/g, '');
            const kind = tr.classList.contains('real') || (!tr.classList.contains('sunt') && !tr.classList.contains('green') && act.includes('신청')) ? '실시간'
                : (tr.classList.contains('sunt') ? '선티' : '대기');
            list.push({ min, time, field: vals[0], pre: vals[1] || 0, total: vals[0] + (vals[1] || 0),
                course: (tds[3].textContent || '').trim(), note: (tds[4].textContent || '').trim(), kind });
        });
        return list;
    }

    // 종합상황판의 예약 줄 읽기
    function gtpCheapReadRows() {
        const tables = Array.from(document.querySelectorAll('table'));
        if (!tables.length) return [];
        const tb = tables.sort((a, b) => b.querySelectorAll('tr').length - a.querySelectorAll('tr').length)[0];
        const out = [];
        tb.querySelectorAll(':scope > tbody > tr').forEach(tr => {
            const c = tr.children;
            if (c.length < 10) return;
            const kind = (c[2].innerText || '').replace(/\s+/g, ' ').trim();
            if (/취소/.test(kind)) return;
            const golf = (c[3].innerText || '').replace(/\s+/g, ' ').trim();
            const day = gtpCheapFullDate(c[4].innerText);
            const time = (c[5].innerText || '').trim();
            const payTxt = c[6].innerText || '';
            const base = gtpCheapMan(payTxt, '확정') ?? gtpCheapMan(payTxt, '현장');
            const pre = gtpCheapMan(payTxt, '선결제') || 0;
            const people = ((c[9].innerText || '').match(/(\d)\s*인\s*\(/g) || []).reduce((s, x) => s + parseInt(x, 10), 0);
            if (!golf || !day || base === null || gtpCheapToMin(time) === null) return;
            out.push({ tr, golfCell: c[3], golf, day, dateText: (c[4].innerText || '').trim(), time, min: gtpCheapToMin(time), price: base + pre, people });
        });
        return out;
    }

    let __gtpCheapRunning = false;
    let __gtpCheapLastSig = '';
    let __gtpCheapBadgeCount = 0;
    // 스마트뷰가 켜져 있는지 (화면 정리 적용 여부와는 별개)
    //   화면 정리는 '메인 화면(/Manage/Main?pc=1)에만 적용' 설정(기본 켜짐)이면 종합상황판에서는 꺼져 있으므로,
    //   여기서는 설정값만 봄: 스마트뷰 스위치(gtp_smart_layout_enabled)와 오토매티의 스마트뷰 켜기(v2_smartviewEnabled)
    async function gtpCheapEnabled() {
        try {
            if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return true;
            const st = await new Promise(r => chrome.storage.local.get([GTP_LAYOUT_STORAGE_KEY, 'v2_smartviewEnabled'], r));
            if (st && st[GTP_LAYOUT_STORAGE_KEY] === false) return false;
            if (st && st.v2_smartviewEnabled === false) return false;
            return true;
        } catch (e) { return true; }
    }

    async function gtpCheapScan(force) {
        if (__gtpCheapRunning || !gtpCheapIsStatusPage()) return;
        if (!document.body) return;
        if (!(await gtpCheapEnabled())) { gtpCheapClear(); const s = document.getElementById('gtp_cheap_summary'); if (s) s.remove(); __gtpCheapLastSig = ''; return; }
        if (document.documentElement.getAttribute('data-tee82-active') === 'true') return;
        const rows = gtpCheapReadRows();
        const sig = rows.map(r => r.golf + r.day + r.time + r.price + r.people).join('|');
        // 목록이 그대로면 다시 요청하지 않음 (5분마다·요약 클릭 때는 force 로 다시 확인)
        if (!force && sig === __gtpCheapLastSig) {
            // 표가 다시 그려지며 배지가 사라졌으면 다시 붙임
            if (document.querySelectorAll('.gtp-cheap-badge').length === __gtpCheapBadgeCount && document.getElementById('gtp_cheap_summary')) return;
        }
        __gtpCheapRunning = true;
        try {
            const today = gtpCheapToday();
            const now = new Date();
            const nowMin = now.getHours() * 60 + now.getMinutes();
            const targets = rows.filter(r => r.people > 0 && r.people < 4 && (r.day > today || (r.day === today && r.min > nowMin)));
            await gtpCheapLoadPriceRules();
            const seqMap = await gtpCheapLoadSeqMap();
            const cache = {};
            // 한꺼번에 보내지 않고 3개씩, 요청 사이 0.25초 (골프탑 부하 줄이기, 2026-12-31)
            const keys = [...new Set(targets.map(r => r.golf.replace(/\s+/g, '') + '|' + r.day))];
            let ki = 0;
            const worker = async () => {
                while (ki < keys.length) {
                    const key = keys[ki++];
                    const [g, day] = key.split('|');
                    const place = seqMap[g];
                    if (!place) { cache[key] = null; continue; }
                    try { cache[key] = await gtpCheapFetchTimes(place, day); } catch (e) { cache[key] = null; }
                }
            };
            await Promise.all([worker(), worker(), worker()]);
            gtpCheapClear();
            let found = 0;
            for (const r of targets) {
                const times = cache[r.golf.replace(/\s+/g, '') + '|' + r.day];
                if (!times) continue;
                // 실제 예약가 = 표 가격 + 특정구장 가격변경(예: 올데이 -1만). 다른 매니저가 올린 확정/대기 타임은 그 가격 그대로
                const withEff = times.map(t => {
                    const adj = t.kind === '실시간' ? __gtpPriceRules.adj(r.golf, t.time, r.dateText) : 0;
                    return Object.assign({}, t, { adj, eff: Math.round((Math.max(0, t.field + adj) + t.pre) * 100) / 100 });
                });
                const cheaper = withEff.filter(t => Math.abs(t.min - r.min) <= GTP_CHEAP_WINDOW_MIN && t.min !== r.min && t.eff < r.price)
                    .sort((a, b) => a.eff - b.eff || Math.abs(a.min - r.min) - Math.abs(b.min - r.min));
                if (!cheaper.length) continue;
                found++;
                const best = cheaper[0];
                const adjTxt = t => t.adj ? ' (표 ' + gtpCheapFmt(t.total) + ', 가격변경 ' + (t.adj > 0 ? '+' : '') + t.adj + '만)' : '';
                const badge = document.createElement('div');
                badge.className = 'gtp-cheap-badge';
                badge.title = '같은 날 ' + r.time + ' 앞뒤 1시간 안의 더 싼 잔여타임 (내 확정가 ' + gtpCheapFmt(r.price) + ', ' + r.people + '명)\n' +
                    cheaper.map(t => t.time + '  ' + gtpCheapFmt(t.eff) + adjTxt(t) + (t.pre ? ' · 선결 ' + gtpCheapFmt(t.pre) + ' 포함' : '') +
                        (t.course ? '  ' + t.course : '') + '  [' + t.kind + ']' + (t.note ? '  ' + t.note : '')).join('\n');
                badge.innerHTML = '<b>▼ ' + gtpCheapFmt(r.price - best.eff) + ' 싼 타임</b><span>' + best.time + ' ' + gtpCheapFmt(best.eff) +
                    (best.adj ? ' (표 ' + gtpCheapFmt(best.total) + ')' : '') + (cheaper.length > 1 ? ' 외 ' + (cheaper.length - 1) : '') + '</span>';
                r.golfCell.appendChild(badge);
            }
            gtpCheapSummary(targets.length, found);
            __gtpCheapLastSig = sig;
            __gtpCheapBadgeCount = found;
        } catch (e) {
            console.warn('[골프탑 스마트뷰] 종합상황판 가격 확인 오류:', e);
        } finally {
            __gtpCheapRunning = false;
        }
    }

    function gtpCheapClear() {
        document.querySelectorAll('.gtp-cheap-badge').forEach(b => b.remove());
    }

    // 화면 오른쪽 위 작은 안내: 몇 건 확인했고 몇 건에 더 싼 타임이 있는지
    function gtpCheapSummary(checked, found) {
        let el = document.getElementById('gtp_cheap_summary');
        if (!el) {
            el = document.createElement('div');
            el.id = 'gtp_cheap_summary';
            el.title = '누르면 지금 다시 확인';
            el.addEventListener('click', () => { __gtpCheapLastSig = ''; gtpCheapScan(true); });
            document.body.appendChild(el);
        }
        const t = new Date();
        const hm = String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0');
        el.className = found ? 'has' : '';
        el.innerHTML = '<b>인근 더 싼 타임 ' + (found ? found + '건' : '없음') + '</b><span>빈자리 예약 ' + checked + '건 확인 · ' + hm + '</span>';
        gtpCheapPosition();
    }

    // 요약 박스는 화면 오른쪽 아래 스마트뷰 카드(로고+켜기/끄기) 바로 왼쪽, 아래쪽 맞춤 (골프탑 상단 버튼을 가리지 않게)
    function gtpCheapPosition() {
        const el = document.getElementById('gtp_cheap_summary');
        if (!el) return;
        // 값이 바뀔 때만 고침 (가까운 구장 모듈의 gtpFloatAnchorPos / gtpSetStyleIfChanged 사용)
        const p = gtpFloatAnchorPos();
        gtpSetStyleIfChanged(el, 'right', p.right);
        gtpSetStyleIfChanged(el, 'bottom', p.bottom);
    }

    function gtpCheapInjectStyles() {
        if (document.getElementById('gtp_cheap_style')) return;
        const st = document.createElement('style');
        st.id = 'gtp_cheap_style';
        st.textContent = `
            .gtp-cheap-badge { display: inline-flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 1px !important;
                margin-top: 4px !important; padding: 3px 7px !important; border-radius: 8px !important; background: #FEF2F2 !important;
                border: 1px solid #FCA5A5 !important; cursor: help !important; line-height: 1.25 !important;
                font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
            .gtp-cheap-badge b { color: #DC2626 !important; font-size: 11.5px !important; font-weight: 800 !important; white-space: nowrap !important; }
            .gtp-cheap-badge span { color: #6B7280 !important; font-size: 11px !important; white-space: nowrap !important; }
            #gtp_cheap_summary { position: fixed !important; right: 16px; bottom: 16px; z-index: 999999997 !important;
                background: #ffffff !important; border: 1px solid #E5E7EB !important; border-left: 3px solid #5C479C !important; border-radius: 10px !important;
                padding: 6px 10px !important; font-size: 12.5px !important; color: #1F2937 !important; cursor: pointer !important;
                box-shadow: 0 3px 10px rgba(92, 71, 156, 0.15) !important; display: flex !important; flex-direction: column !important; gap: 1px !important;
                font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
            #gtp_cheap_summary.has { border-left-color: #DC2626 !important; }
            #gtp_cheap_summary.has b { color: #DC2626 !important; }
            #gtp_cheap_summary span { color: #6B7280 !important; font-size: 11px !important; }
        `;
        (document.head || document.documentElement).appendChild(st);
    }

    (function initGolftopCheaperTimes() {
        try {
            if (window.top !== window || !gtpCheapIsStatusPage()) return;
            gtpCheapInjectStyles();
            // 목록이 다시 그려지면(새로고침 버튼, 필터 등) 다시 확인
            let t = null;
            const mo = new MutationObserver(muts => {
                // 이 기능이 직접 바꾼 표시(배지·요약)만 바뀐 경우는 무시 (다시 확인 -> 표시 갱신 -> 다시 확인 반복 방지)
                const own = n => n && n.nodeType === 1 && (n.id === 'gtp_cheap_summary' || n.classList.contains('gtp-cheap-badge') || !!(n.closest && n.closest('#gtp_cheap_summary, .gtp-cheap-badge')));
                if (muts.every(m => own(m.target) || Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).every(n => n.nodeType !== 1 ? own(m.target) : own(n)))) return;
                clearTimeout(t); t = setTimeout(() => gtpCheapScan(false), 1200);
            });
            mo.observe(document.body, { childList: true, subtree: true });
            setInterval(() => { __gtpCheapLastSig = ''; gtpCheapScan(true); }, GTP_CHEAP_REFRESH_MS);
            setInterval(gtpCheapPosition, 2000);
            window.addEventListener('resize', gtpCheapPosition);
            setTimeout(() => gtpCheapScan(true), 1500);
        } catch (e) {}
    })();
    // ===== [종합상황판 더 싼 인근타임 기능 끝] =====

    // ===== [골프존카운티 실시간 잔여타임 기능 시작] =====
    // =====================================================================
    // 골프존카운티 실시간 잔여타임 (2026-12-03)
    //   골프탑에 '골프존_진천' 같은 골프존카운티 구장을 눌렀는데 잔여타임이 비어 있으면
    //   골프존카운티 사이트(golfzoncounty.com)의 실제 티타임을 받아 같은 표에 보여 줌
    //   - 받는 곳: /reserve/multiple/teetime/getList (골프존카운티 로그인 필요)
    //   - 오토매티 백그라운드가 대신 받음 (메시지 'T82_GOLFZON_TEETIME'). 단독 스마트뷰에서는 동작 안 함
    //   - 사용하는 크롬이 골프존카운티에 로그인되어 있지 않으면 '로그인 필요' 안내 줄을 보여 줌
    // =====================================================================
    // 골프탑 구장명(골프존_ 뒤) -> 골프존카운티 구장 번호(golfclubSeq)
    const GTP_GZ_SEQ = {
        '진천': 4, '천안': 47, '화랑': 52, '송도': 68, '안성H': 53, '안성W': 2, '이글몬트': 64, '오라': 3, '오라(제주)': 3,
        '경남': 49, '사천': 56, '더골프': 61, '감포': 1, '구미': 50, '청통': 58, '선산': 28, '이든': 70, '영암45': 59,
        '드래곤': 55, '순천': 57, '선운': 5, '무주': 54
    };
    // 선입금(만원)이 붙는 구장: 골프탑 표처럼 '현장 / 선입' 으로 보여 주고, 복사 문구도 [현장X+선입1만] 형식 (2026-12-03 사용자 요청)
    const GTP_GZ_PREPAID = { 4: 1, 47: 1, 52: 1 }; // 진천, 천안, 화랑
    const GTP_GZ_CACHE_MS = 60 * 1000;
    const __gtpGzCache = new Map(); // 'YYYYMMDD|seq' -> { t, r }
    let __gtpGzBusy = '';

    function gtpGzSeqOf(name) {
        const n = String(name || '').replace(/\s+/g, '');
        const m = n.match(/^골프존(?:카운티)?[_\-]?(.+)$/);
        if (!m) return null;
        const k = m[1];
        if (GTP_GZ_SEQ[k]) return GTP_GZ_SEQ[k];
        const base = k.replace(/\(.*\)$/, '');
        return GTP_GZ_SEQ[base] || null;
    }
    function gtpGzEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function gtpGzMan(won) {
        const v = Number(won) || 0;
        if (!v) return '';
        const m = Math.round(v / 1000) / 10;
        return (m % 1 === 0 ? String(m) : m.toFixed(1)) + '만';
    }
    function gtpGzListUrl(ymd, seq) {
        return 'https://www.golfzoncounty.com/reserve/teetime/list?selectTimeSection=&selectDate=' + ymd + '&golfclubSeqArr=' + seq + '&selectHoleCnt=&selectPersonCnt=&selectCaddieType=';
    }
    // 골프탑 잔여타임 상자(외 잔여타임 제외)와 제목의 날짜·구장
    function gtpGzFindBox() {
        for (const h of document.querySelectorAll('.mm-timebox h3, .mm-timebox .card-title')) {
            const t = (h.textContent || '').replace(/\s+/g, ' ');
            if (/외\s*잔여타임/.test(t)) continue;
            // 하루: "[2026-12-04] 골프존_천안 잔여타임" / 기간: "[2026-12-03 ~ 2027-01-02] 골프존_천안 잔여타임"
            const m = t.match(/\[(\d{4}-\d{2}-\d{2})(?:\s*~\s*(\d{4}-\d{2}-\d{2}))?\]\s*(.*?)\s*잔여타임/);
            if (!m || !m[3]) continue;
            const box = h.closest('.mm-timebox');
            const tbody = box && box.querySelector('table tbody');
            if (tbody) return { tbody, day: m[1], end: m[2] || m[1], name: m[3].trim() };
        }
        return null;
    }
    // 'YYYY-MM-DD' 두 개 → 그 사이 날짜 목록 ['YYYYMMDD', ...] (오늘 이전은 빼고, 최대 31일)
    function gtpGzDays(day, end) {
        const p = s => { const a = String(s).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
        const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const out = [];
        const last = p(end);
        for (let d = p(day); d <= last && out.length < 31; d.setDate(d.getDate() + 1)) {
            if (d >= today || day === end) out.push(f(d));
        }
        return out;
    }
    // 날짜 순서값 (기간 표에서 날짜+시간 순으로 끼워 넣기용)
    function gtpGzDayNo(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 86400000); }
    function gtpGzOrdOfYmd(ymd, hm) { return gtpGzDayNo(+ymd.slice(0, 4), +ymd.slice(4, 6), +ymd.slice(6, 8)) * 1440 + gtpGzMinOf(hm); }
    // 골프탑 줄의 시간 칸("13:14" 또는 기간 표의 "12/04 13:14") → { key:'MM/DD HH:MM', ord }
    function gtpGzGtTime(text, firstYmd) {
        const s = String(text || '').replace(/\s+/g, ' ').trim();
        const tm = s.match(/(\d{1,2}):(\d{2})/);
        if (!tm) return null;
        const hm = tm[1].padStart(2, '0') + ':' + tm[2];
        const y0 = +firstYmd.slice(0, 4), m0 = +firstYmd.slice(4, 6);
        let mo = m0, dd = +firstYmd.slice(6, 8);
        const dm = s.match(/(\d{1,2})\/(\d{1,2})/);
        if (dm) { mo = +dm[1]; dd = +dm[2]; }
        const y = mo < m0 ? y0 + 1 : y0;
        return { key: String(mo).padStart(2, '0') + '/' + String(dd).padStart(2, '0') + ' ' + hm, ord: gtpGzDayNo(y, mo, dd) * 1440 + gtpGzMinOf(hm) };
    }
    // 여러 날짜를 4개씩 나눠 받아 합침 (각 시간에 ymd 표시)
    async function gtpGzFetchDays(days, seq) {
        const res = new Array(days.length);
        let i = 0;
        const worker = async () => { while (i < days.length) { const k = i++; res[k] = await gtpGzFetch(days[k], seq); } };
        await Promise.all([worker(), worker(), worker(), worker()]);
        const oks = res.map((r, k) => ({ r, ymd: days[k] })).filter(x => x.r && x.r.ok);
        if (oks.length) {
            const times = [];
            oks.forEach(x => (x.r.times || []).forEach(t => times.push(Object.assign({}, t, { ymd: x.ymd }))));
            return { 'ok': true, 'times': times, 'failed': days.length - oks.length };
        }
        return res.find(r => r && r.login) || res[0] || { 'ok': false, 'reason': 'no_bg' };
    }
    function gtpGzHasRealRows(tbody) {
        return Array.from(tbody.querySelectorAll('tr')).some(tr => !tr.classList.contains('gtp-gz-row') && /\d{1,2}:\d{2}/.test((tr.children[1] && tr.children[1].textContent) || ''));
    }
    function gtpGzFetch(ymd, seq) {
        const ck = ymd + '|' + seq;
        const c = __gtpGzCache.get(ck);
        if (c && Date.now() - c.t < GTP_GZ_CACHE_MS) return Promise.resolve(c.r);
        return new Promise(resolve => {
            let done = false;
            const fin = r => { if (done) return; done = true; if (r && (r.ok || r.login)) __gtpGzCache.set(ck, { t: Date.now(), r }); resolve(r); };
            setTimeout(() => fin({ 'ok': false, 'reason': 'timeout' }), 15000);
            try {
                chrome.runtime.sendMessage({ 'type': 'T82_GOLFZON_TEETIME', 'date': ymd, 'seq': seq }, r => {
                    const le = chrome.runtime.lastError;
                    if (le || !r) fin({ 'ok': false, 'reason': le ? ('bg: ' + (le.message || le)) : 'no_bg' }); else fin(r);
                });
            } catch (e) { fin({ 'ok': false, 'reason': 'no_bg' }); }
        });
    }
    function gtpGzHm(t) { return String(t || '').replace(/^(\d{2})(\d{2})$/, '$1:$2'); }
    function gtpGzMinOf(hm) { const m = String(hm || '').match(/(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : -1; }
    function gtpGzRegionOf(name) {
        const k = String(name || '').replace(/\s+/g, '');
        const td = Array.from(document.querySelectorAll('td[data-gf_place_seq]')).find(t => String(t.dataset.place_nm || '').replace(/\s+/g, '') === k);
        const g = td && td.closest('.mm-place-group');
        const h = g && g.querySelector('h3');
        const m = h && (h.textContent || '').match(/\[?\s*([가-힣]+)\s*\]?/);
        return m ? m[1] : '';
    }
    // [타임리스트 복사]용: 골프탑의 복사 기능은 상자 안 textarea 의 data-tr 이름을 가진 '보이는 줄'의
    //   data-copy-key(구장 [지역]) / data-copy(12/04(금) 07:30 14만[현장14]) 를 모아 글을 만듦
    //   → 골프존 줄에도 같은 속성을 붙이고, 골프탑 줄 사이에 시간 순서대로 끼워 넣어 함께 복사되게 함
    function gtpGzCopyInfo(tbody, name) {
        const box = tbody.closest('.mm-timebox');
        const ta = box && box.querySelector('textarea[data-tr]');
        const trName = ta ? ta.getAttribute('data-tr') : '';
        const gtRow = Array.from(tbody.querySelectorAll('tr[data-copy-key]')).find(tr => !tr.classList.contains('gtp-gz-row'));
        let copyKey = gtRow ? gtRow.getAttribute('data-copy-key') : '';
        if (!copyKey) { const rg = gtpGzRegionOf(name); copyKey = name + (rg ? ' [' + rg + ']' : ''); }
        return { trName, copyKey };
    }
    function gtpGzCopyLine(ymd, t, pre) {
        const d = new Date(+ymd.slice(0, 4), +ymd.slice(4, 6) - 1, +ymd.slice(6, 8));
        const md = ymd.slice(4, 6) + '/' + ymd.slice(6, 8) + '(' + '일월화수목금토'[d.getDay()] + ')';
        const fee = gtpGzMan(t.amt4 || t.amt3 || t.amt2);
        const memo = [t.inwon && t.inwon !== '4인' ? t.inwon : '', t.caddie && t.caddie !== '캐디' ? t.caddie : '', t.hole && t.hole !== '18홀' ? t.hole : '', t.discount].filter(Boolean).join(' · ');
        let price = fee + (fee ? '[현장' + fee.replace('만', '') + ']' : '');
        if (fee && pre) {
            const v = Math.round((parseFloat(fee) + pre) * 10) / 10;
            price = v + '만[현장' + fee.replace('만', '') + '+선입' + pre + '만]';
        }
        return md + ' ' + gtpGzHm(t.time) + ' ' + price + (memo ? ' ▶ ' + memo : '');
    }
    // 골프탑에 시간이 하나도 없으면 상자 제목에 [타임리스트 복사] 버튼이 없음 → 같은 모양의 버튼을 만들어 줌
    //   (골프탑 복사와 같은 형식: 구장 [지역] 아래에 줄마다 날짜 시간 가격)
    function gtpGzCopyText(text) {
        const legacy = () => {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
            ta.remove(); return ok;
        };
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => legacy());
        return Promise.resolve(legacy());
    }
    function gtpGzBoxCopyText(box) {
        const ta = box.querySelector('textarea[data-tr]');
        const head = ta ? (ta.getAttribute('data-head') || '') : '';
        const groups = new Map();
        Array.from(box.querySelectorAll('tbody tr[data-copy]')).forEach(tr => {
            if (tr.style.display === 'none' || !tr.getClientRects().length) return;
            const k = tr.getAttribute('data-copy-key') || '';
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(tr.getAttribute('data-copy'));
        });
        let txt = head;
        groups.forEach((lines, k) => { txt += k + '\n' + lines.join('\n') + '\n\n'; });
        return groups.size ? txt : '';
    }
    function gtpGzEnsureCopyBtn(tbody) {
        const box = tbody.closest('.mm-timebox');
        const h = box && box.querySelector('h3, .card-title');
        if (!h || h.querySelector('a[onclick*="copy_text"], .gtp-gz-copy')) return;
        if (!tbody.querySelector('tr.gtp-gz-row[data-copy]')) return;
        const a = document.createElement('a');
        a.setAttribute('type', 'button');
        a.className = 'btn btn-warning btn-xs mm-tabbtn fr gtp-gz-copy';
        a.tabIndex = -1;
        a.textContent = ' 타임리스트 복사';
        a.addEventListener('click', e => {
            e.preventDefault();
            const txt = gtpGzBoxCopyText(box);
            if (!txt) return;
            gtpGzCopyText(txt).then(ok => {
                a.textContent = ok ? ' 복사됨 ✓' : ' 복사 실패';
                setTimeout(() => { a.textContent = ' 타임리스트 복사'; }, 1500);
            });
        });
        h.appendChild(a);
    }
    function gtpGzRender(tbody, key, name, days, seq, r) {
        const ymd = days[0];
        const multi = days.length > 1; // 기간 조회: 시간 칸에 날짜도 함께 ("12/04 13:14")
        const url = gtpGzListUrl(ymd, seq);
        const noteHtml = (txt, color) => '<tr class="gtp-gz-row gtp-gz-note"><td colspan="6" style="text-align:center;font-size:11.5px;color:' + color + ';background:#F0FDF4;padding:5px 6px;">' + txt + '</td></tr>';
        const hasGt = gtpGzHasRealRows(tbody);
        let note = '';
        const rows = []; // { min, html }
        if (r && r.ok) {
            // 골프탑 표에 이미 있는 (날짜+)시간은 빼고 보여 줌
            const gtTimes = new Set(Array.from(tbody.querySelectorAll('tr')).filter(tr => !tr.classList.contains('gtp-gz-row'))
                .map(tr => gtpGzGtTime(tr.children[1] && tr.children[1].textContent, ymd)).filter(Boolean).map(x => x.key));
            const tYmd = t => t.ymd || ymd;
            const tKey = t => tYmd(t).slice(4, 6) + '/' + tYmd(t).slice(6, 8) + ' ' + gtpGzHm(t.time);
            const list = (r.times || []).slice().sort((a, b) => (tYmd(a) + String(a.time)).localeCompare(tYmd(b) + String(b.time)))
                .filter(t => !gtTimes.has(tKey(t)));
            if (hasGt && !list.length) return;
            const ci = gtpGzCopyInfo(tbody, name);
            const nDays = new Set(list.map(tYmd)).size;
            const failTxt = r.failed ? ' · ' + r.failed + '일 못 받음' : '';
            note = noteHtml('골프존카운티 실시간 잔여타임 <b>' + list.length + '팀</b>' + (multi ? ' (' + nDays + '일)' : '') + (hasGt ? ' (골프탑 표 외)' : ' · 골프탑 미등록') + failTxt + ' · <a href="' + url + '" target="_blank" rel="noopener" style="color:#047857;font-weight:700;">골프존카운티에서 보기</a>', '#065F46');
            const pre = GTP_GZ_PREPAID[seq] || 0;
            list.forEach(t => {
                const hm = gtpGzHm(t.time);
                const ty = tYmd(t);
                const showTime = multi ? ty.slice(4, 6) + '/' + ty.slice(6, 8) + ' ' + hm : hm;
                const tUrl = gtpGzListUrl(ty, seq);
                const fee = gtpGzMan(t.amt4 || t.amt3 || t.amt2);
                const org = Number(t.amt4Org) > Number(t.amt4) ? ' <s style="color:#94A3B8;font-weight:400;">' + gtpGzMan(t.amt4Org) + '</s>' : '';
                const memo = [t.part, t.inwon, t.caddie, t.hole && t.hole !== '18홀' ? t.hole : '', t.discount].filter(Boolean).map(gtpGzEsc).join(' · ');
                rows.push({
                    min: gtpGzOrdOfYmd(ty, hm),
                    html: '<tr class="gtp-gz-row real"' + (ci.trName ? ' name="' + gtpGzEsc(ci.trName) + '"' : '') +
                        ' data-copy-key="' + gtpGzEsc(ci.copyKey) + '" data-copy="' + gtpGzEsc(gtpGzCopyLine(ty, t, pre)) + '">' +
                        '<td>' + gtpGzEsc(name) + '</td>' +
                        '<td class="ac fb">' + gtpGzEsc(showTime) + '</td>' +
                        '<td class="ac">' + fee + org + (fee && pre ? ' / ' + pre + '만' : '') + '</td>' +
                        '<td class="ac">' + gtpGzEsc(t.course) + '</td>' +
                        '<td>' + memo + '</td>' +
                        '<td><a class="btn btn-success btn-xs" href="' + tUrl + '" target="_blank" rel="noopener" title="골프존카운티 예약 화면 열기">골프존</a></td>' +
                        '</tr>'
                });
            });
            const whenTxt = multi ? '기간 내' : gtpGzEsc(ymd.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3'));
            if (!list.length) note = noteHtml('골프존카운티에도 ' + whenTxt + ' 잔여타임이 없습니다' + failTxt + ' · <a href="' + url + '" target="_blank" rel="noopener" style="color:#047857;font-weight:700;">골프존카운티에서 보기</a>', '#065F46');
        } else if (hasGt) {
            return; // 골프탑에 시간이 있으면 로그인/오류 안내는 띄우지 않음
        } else if (r && r.login) {
            note = noteHtml('골프존카운티 잔여타임을 보려면 이 크롬에서 <a href="https://www.golfzoncounty.com/login" target="_blank" rel="noopener" style="color:#B45309;font-weight:800;">골프존카운티 로그인</a> 후 구장을 다시 눌러 주세요', '#92400E');
        } else if (r && r.reason && r.reason !== 'no_bg') {
            note = noteHtml('골프존카운티 잔여타임을 받지 못했습니다 (' + gtpGzEsc(String(r.reason).slice(0, 80)) + ') · <a href="' + url + '" target="_blank" rel="noopener" style="color:#047857;font-weight:700;">골프존카운티에서 보기</a>', '#991B1B');
        } else {
            return; // 오토매티 밖(단독 스마트뷰): 골프탑 원래 화면 그대로 둠
        }
        // 골프탑에 시간이 없으면 '조회된 내용이 없습니다' 줄을 숨김
        if (!hasGt) Array.from(tbody.querySelectorAll('tr')).forEach(tr => { if (!tr.classList.contains('gtp-gz-row')) tr.style.display = 'none'; });
        tbody.querySelectorAll('tr.gtp-gz-row').forEach(tr => tr.remove());
        // 안내 줄은 맨 위, 골프존 줄은 골프탑 줄 사이에 시간 순서대로
        tbody.insertAdjacentHTML('afterbegin', note);
        const gtRows = Array.from(tbody.querySelectorAll('tr')).filter(tr => !tr.classList.contains('gtp-gz-row') && tr.style.display !== 'none')
            .map(tr => { const g = gtpGzGtTime(tr.children[1] && tr.children[1].textContent, ymd); return { tr, min: g ? g.ord : -1 }; }).filter(x => x.min >= 0);
        rows.forEach(x => {
            const before = gtRows.find(g => g.min > x.min);
            if (before) before.tr.insertAdjacentHTML('beforebegin', x.html);
            else tbody.insertAdjacentHTML('beforeend', x.html);
        });
        gtpGzEnsureCopyBtn(tbody);
        tbody.dataset.gtpGzKey = key;
    }
    async function gtpGzCheck() {
        try {
            const b = gtpGzFindBox();
            if (!b) return;
            const seq = gtpGzSeqOf(b.name);
            if (!seq) return;
            const days = gtpGzDays(b.day, b.end);
            if (!days.length) return;
            const key = days[0] + '~' + days[days.length - 1] + '|' + seq;
            if (b.tbody.dataset.gtpGzKey === key && b.tbody.querySelector('tr.gtp-gz-row')) return; // 이미 표시함
            if (b.tbody.dataset.gtpGzDone === key + '|' + b.tbody.querySelectorAll('tr').length) return; // 이 표는 이미 확인함 (더 보탤 시간 없음)
            if (__gtpGzBusy === key) return;
            __gtpGzBusy = key;
            const r = days.length > 1 ? await gtpGzFetchDays(days, seq) : await gtpGzFetch(days[0], seq);
            __gtpGzBusy = '';
            const now = gtpGzFindBox();
            if (!now || now.tbody !== b.tbody || now.day !== b.day || now.end !== b.end || now.name !== b.name) return; // 그 사이 다른 구장/날짜를 고름
            gtpGzRender(b.tbody, key, b.name, days, seq, r);
            if (!b.tbody.querySelector('tr.gtp-gz-row')) b.tbody.dataset.gtpGzDone = key + '|' + b.tbody.querySelectorAll('tr').length;
        } catch (e) { __gtpGzBusy = ''; }
    }
    (function gtpGzStart() {
        try {
            if (!document.body || !/\/Manage\/Main/i.test(location.pathname)) return;
            let timer = 0;
            const kick = () => { clearTimeout(timer); timer = setTimeout(gtpGzCheck, 250); };
            new MutationObserver(muts => {
                // 골프존 줄을 넣은 우리 변경은 무시
                if (muts.every(m => Array.from(m.addedNodes).every(n => n.nodeType !== 1 || (n.classList && (n.classList.contains('gtp-gz-row') || n.classList.contains('gtp-gz-copy')))))) return;
                kick();
            }).observe(document.body, { childList: true, subtree: true });
            kick();
        } catch (e) {}
    })();
    // ===== [골프존카운티 실시간 잔여타임 기능 끝] =====

    // ===== [글씨 굵기 정리 기능 시작] =====
    // =====================================================================
    // 글씨 굵기 정리 (2026-12-03 사용자 요청)
    //   스마트뷰가 켜진 골프탑 화면의 모든 글씨를 보통 굵기로, 골프장 선택의 구장명 버튼만 굵게
    //   - 다른 스마트뷰 규칙(!important)보다 우선하도록 :not(#id) 로 우선순위를 높임
    //   - body.gtp-smart-layout-active 일 때만 적용 (스마트뷰를 끄면 골프탑 원래 모양)
    // =====================================================================
    (function gtpFontWeightStart() {
        try {
            if (document.getElementById('gtp_fw_style')) return;
            const st = document.createElement('style');
            st.id = 'gtp_fw_style';
            const hi = ':not(#gtp_fw_x1):not(#gtp_fw_x2)';
            const hi3 = hi + ':not(#gtp_fw_x3)';
            st.textContent =
                'html body.gtp-smart-layout-active' + hi + ', html body.gtp-smart-layout-active *' + hi + ' { font-weight: 400 !important; }\n' +
                'html body.gtp-smart-layout-active .gtp-smart-course-btn' + hi3 + ', html body.gtp-smart-layout-active .gtp-smart-course-btn *' + hi3 + ' { font-weight: 700 !important; }\n' +
                // 아이콘 글꼴(Font Awesome)은 굵기로 모양을 고르므로 원래 굵기 유지 (안 그러면 왼쪽 위 메뉴(☰) 아이콘 등이 사라짐)
                'html body.gtp-smart-layout-active .fa' + hi3 + ', html body.gtp-smart-layout-active .fas' + hi3 + ', html body.gtp-smart-layout-active .fa-solid' + hi3 + ' { font-weight: 900 !important; }\n' +
                'html body.gtp-smart-layout-active .far' + hi3 + ', html body.gtp-smart-layout-active .fab' + hi3 + ', html body.gtp-smart-layout-active .fa-regular' + hi3 + ', html body.gtp-smart-layout-active .fa-brands' + hi3 + ' { font-weight: 400 !important; }\n';
            (document.head || document.documentElement).appendChild(st);
        } catch (e) {}
    })();
    // ===== [글씨 굵기 정리 기능 끝] =====

    // ===== [속도 측정 기능 시작] =====
    // =====================================================================
    // 속도 측정 (개발용, 평소에는 꺼져 있음)
    //   골프탑 페이지 콘솔에서 localStorage.setItem('gtp_perf','1') 후 새로고침하면
    //   스마트뷰 주요 함수/변화감지 처리 시간이 30ms 이상일 때 콘솔에 '[SV perf]' 로 남김
    //   끄기: localStorage.removeItem('gtp_perf')
    // =====================================================================
    (function gtpPerfStart() {
        try {
            if (localStorage.getItem('gtp_perf') !== '1') return;
            const log = (name, ms) => { if (ms >= 30) console.log('[SV perf] ' + name + ' ' + Math.round(ms) + 'ms'); };
            const wrap = (name, fn) => {
                if (typeof fn !== 'function' || fn.__gtpPerf) return fn;
                const w = function () {
                    const t0 = performance.now();
                    const r = fn.apply(this, arguments);
                    if (r && typeof r.then === 'function') {
                        r.then(() => log(name + ' (async)', performance.now() - t0), () => {});
                    } else {
                        log(name, performance.now() - t0);
                    }
                    return r;
                };
                w.__gtpPerf = true;
                return w;
            };
            try { syncGolftopCourseButtonHighlights = wrap('하이라이트동기화', syncGolftopCourseButtonHighlights); } catch (e) {}
            try { optimizeGolftopRightColumn = wrap('우측영역재배치', optimizeGolftopRightColumn); } catch (e) {}
            try { optimizeGolftopLayout = wrap('전체레이아웃', optimizeGolftopLayout); } catch (e) {}
            try { applyGolftopResponsiveScale = wrap('배율적용', applyGolftopResponsiveScale); } catch (e) {}
            try { collapseTopMiddleGap = wrap('상하간격정리', collapseTopMiddleGap); } catch (e) {}
            try { compactGolftopReservationForm = wrap('예약폼정리', compactGolftopReservationForm); } catch (e) {}
            try { findRightTimePanels = wrap('우측패널찾기', findRightTimePanels); } catch (e) {}
            try { gtpGzCheck = wrap('골프존확인', gtpGzCheck); } catch (e) {}
            // 이후 만들어지는 MutationObserver 콜백 시간
            const MO = window.MutationObserver;
            window.MutationObserver = function (cb) {
                const src = String(cb).replace(/\s+/g, ' ').slice(0, 70);
                return new MO(function (m, o) {
                    const t0 = performance.now();
                    try { return cb.call(this, m, o); } finally { log('변화감지[' + m.length + '건] ' + src, performance.now() - t0); }
                });
            };
            window.MutationObserver.prototype = MO.prototype;
            // 타이머 콜백 중 오래 걸린 것
            const ST = window.setTimeout;
            window.setTimeout = function (fn, ms) {
                if (typeof fn !== 'function') return ST.apply(window, arguments);
                const src = String(fn).replace(/\s+/g, ' ').slice(0, 70);
                const rest = Array.prototype.slice.call(arguments, 2);
                return ST.call(window, function () {
                    const t0 = performance.now();
                    try { return fn.apply(this, rest); } finally { log('타이머 ' + src, performance.now() - t0); }
                }, ms);
            };
            console.log('[SV perf] 측정 켜짐');
        } catch (e) {}
    })();
    // ===== [속도 측정 기능 끝] =====

    // ===================== 원본 스마트뷰 끝 =====================

    // 3) 골프탑 자동등록 중에는 레이아웃을 끄고 버튼도 숨김 (자동등록이 버튼 위치를 잘못 잡는 것 방지)
    let __t82RegRunning = false;
    let __t82Off = false; // 오토매티 설정에서 꺼 둔 상태
    const __origApply = applyGolftopSmartLayout;
    applyGolftopSmartLayout = function (enabled) { return __origApply((__t82RegRunning || __t82Off) ? false : enabled); };
    // 오른쪽 아래 스마트뷰 켜기/끄기 카드는 쓰지 않음 (항상 숨김). 켜고 끄기는 오토매티 G 아이콘으로만.
    //   스마트뷰 로고는 '가까운 구장' 카드 맨 위에 들어감. 카드 자체는 로고 그림(#gtp_smartview_logo)을 빌려 쓰기 위해 숨긴 채로 둠
    const __setFloatVisible = () => {
        // 이미 숨겨져 있으면 건드리지 않음 (매초 같은 스타일을 다시 쓰면 스마트뷰 변화 감지가 계속 깨어나 느려짐)
        try {
            const w = document.getElementById('gtp_smartview_float_wrap');
            if (w && !(w.style.getPropertyValue('display') === 'none' && w.style.getPropertyPriority('display') === 'important')) w.style.setProperty('display', 'none', 'important');
        } catch (e) {}
    };
    // 예전 카드 스위치로 화면 정리를 꺼 둔 사용자는 이제 끌 곳이 없으므로 다시 켬 (오토매티 G 아이콘이 유일한 켜고 끄기)
    try {
        chrome.storage.local.get([GTP_LAYOUT_STORAGE_KEY], (res) => {
            if (res && res[GTP_LAYOUT_STORAGE_KEY] === false) {
                setGolftopSmartLayoutEnabled(true);
                if (!__t82RegRunning && !__t82Off) isGolftopSmartLayoutEnabled().then(en => { try { __origApply(en); } catch (e) {} });
            }
        });
    } catch (e) {}
    const __onRunning = async (running) => {
        __t82RegRunning = !!running;
        try {
            if (__t82RegRunning) { __origApply(false); __setFloatVisible(false); }
            else if (!__t82Off) { __setFloatVisible(true); const en = await isGolftopSmartLayoutEnabled(); __origApply(en); }
        } catch (e) {}
    };
    // 자동등록 진행 여부: 골프탑 자동등록 스크립트(golftop_content.js)가 실행 중에만 <html data-tee82-active="true"> 를 붙임.
    //   (chrome.storage 의 golftop_isRegistrationRunning 은 비정상 종료 시 true 로 남아 스마트뷰가 계속 숨겨지는 문제가 있어 쓰지 않음)
    const __isAutoActive = () => {
        try {
            const d = (window.top && window.top !== window && window.top.document) ? window.top.document : document;
            return d.documentElement.getAttribute('data-tee82-active') === 'true';
        } catch (e) {
            return document.documentElement.getAttribute('data-tee82-active') === 'true';
        }
    };
    let __lastActive = false;
    const __tick = () => { __setFloatVisible(); const a = __isAutoActive(); if (a !== __lastActive) { __lastActive = a; __onRunning(a); } };
    setInterval(__tick, 1000);
    __tick();
    try {
        chrome.storage.onChanged.addListener((ch, area) => {
            if (area !== 'local') return;
            // 베이직 요금제로 바뀌면 바로 끔 (프로로 바뀌면 탭을 새로고침할 때 다시 켜짐)
            if (ch.t82_smartview_plan_block && ch.t82_smartview_plan_block.newValue === true) {
                __t82Off = true;
                try { __origApply(false); } catch (e) {}
                __setFloatVisible(false);
                return;
            }
            if (!ch.v2_smartviewEnabled) return;
            if (ch.v2_smartviewEnabled.newValue === false) {
                // 오토매티에서 스마트뷰를 끄면 바로 원래 화면으로
                __t82Off = true;
                try { localStorage.removeItem('t82_sv_cloak'); } catch (e) {}
                try { __origApply(false); } catch (e) {}
                __setFloatVisible(false);
            } else {
                // 다시 켜면 새로고침 없이 그 자리에서 되살림 (골프탑 자동등록 중이면 끝난 뒤 자동으로 나타남)
                __t82Off = false;
                if (!__t82RegRunning) {
                    __setFloatVisible(true);
                    isGolftopSmartLayoutEnabled().then(en => { try { __origApply(en); } catch (e) {} });
                }
            }
        });
    } catch (e) {}
})();
