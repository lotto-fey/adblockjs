// ==UserScript==
// @name         Popup Blocker
// @namespace    popup-blocker
// @version      1.0.0
// @description  Block unwanted JavaScript popups
// @match        *://embedorigin.cc/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    window.open = function () {
        return null;
    };
})();
