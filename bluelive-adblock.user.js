// ==UserScript==
// @name         BlueLive Ad Blocker
// @namespace    https://github.com/lotto-fey/adblockjs
// @version      1.0.0
// @description  Hide player loading advertisements
// @match        *://bluelive88.com/*
// @match        *://*.bluelive88.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    function hideAds() {
        document.querySelectorAll('.load_ad.video_loading img')
            .forEach(img => {
                if (img.style.display !== 'none') {
                    img.style.setProperty('display', 'none', 'important');
                }
            });
    }

    const observer = new MutationObserver(hideAds);

    observer.observe(document, {
        childList: true,
        subtree: true
    });

    document.addEventListener('DOMContentLoaded', hideAds);
    hideAds();
})();
