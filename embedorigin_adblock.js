// ==UserScript==
// @name         Popup Blocker
// @namespace    popup-blocker
// @version      1.1.0
// @description  Block unwanted popups and scripted external links
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const host = location.hostname;
    const isXYZ = host.endsWith('.xyz');
    const isEmbedOrigin = host === 'embedorigin.cc';

    if (!isXYZ && !isEmbedOrigin) return;

    // window.open 팝업 차단
    window.open = function () {
        return null;
    };

    // 외부 링크 강제 실행 차단
    if (isXYZ) {
        const originalClick = HTMLAnchorElement.prototype.click;

        HTMLAnchorElement.prototype.click = function () {
            if (this.href) {
                const url = new URL(this.href, location.href);

                if (url.origin !== location.origin) {
                    return;
                }
            }

            return originalClick.apply(this, arguments);
        };
    }
})();
