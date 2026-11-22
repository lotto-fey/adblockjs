
  // ==UserScript==
  // @name         FakePlayer Popup Blocker
  // @namespace    https://github.com/lotto-fey/adblockjs
  // @version      1.0.0
  // @description  Disable FakePlayer popup triggers while keeping video playback.
  // @match        *://*/*
  // @run-at       document-start
  // @grant        none
  // ==/UserScript==

  (function () {
    'use strict';

    // Disable popup triggers without replacing the player.
    function disablePopups(config = window.FakePlayerConfig) {
      if (config && Array.isArray(config.popTriggers)) {
        config.popTriggers.splice(0);
      }
    }

    // Handle an already-defined configuration.
    let config = window.FakePlayerConfig;
    disablePopups(config);

    // Handle configuration assigned after this script starts.
    try {
      Object.defineProperty(window, 'FakePlayerConfig', {
        configurable: true,
        enumerable: true,
        get() {
          return config;
        },
        set(value) {
          config = value;
          disablePopups(value);
        }
      });
    } catch (error) {
      // Fall back to click interception.
    }

    // Disable popup triggers before the player handles a click.
    document.addEventListener('pointerdown', () => {
      disablePopups();
    }, true);

    document.addEventListener('click', () => {
      disablePopups();
    }, true);
  })();
