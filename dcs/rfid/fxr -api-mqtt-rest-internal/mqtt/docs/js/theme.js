(function () {
  'use strict';

  var root = document.documentElement;
  var storageKey = 'fxr-color-theme';
  var legacyKey = 'mqtt-color-theme';
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var scannedSheet = null;
  var darkRules = [];

  function savedTheme() {
    try {
      var value = localStorage.getItem(storageKey) || localStorage.getItem(legacyKey);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null;
    }
  }

  var currentTheme = savedTheme() || (systemTheme.matches ? 'dark' : 'light');

  function applyBaseTheme() {
    var link = document.getElementById('mqtt-base-styles');
    if (!link || !link.sheet) return;
    try {
      if (scannedSheet !== link.sheet) {
        darkRules = [];
        Array.prototype.forEach.call(link.sheet.cssRules, function (rule) {
          if (rule.media && /prefers-color-scheme\s*:\s*dark/i.test(rule.media.mediaText)) {
            darkRules.push(rule);
          }
        });
        scannedSheet = link.sheet;
      }
      // Reuse the provided stylesheet's dark palette. Explicit Light must also
      // override a dark OS preference, without changing the original CSS file.
      darkRules.forEach(function (rule) {
        rule.media.mediaText = currentTheme === 'dark' ? 'all' : 'not all';
      });
    } catch (error) {
      // The documentation is served with same-origin assets. If a stylesheet
      // is temporarily unavailable, keep the control usable when it loads.
    }
  }

  function applyTheme(theme) {
    currentTheme = theme;
    root.dataset.theme = theme;
    root.classList.toggle('dark-mode', theme === 'dark');
    root.style.colorScheme = theme;
    applyBaseTheme();
    var button = document.getElementById('theme-toggle');
    if (!button) return;
    var next = theme === 'dark' ? 'light' : 'dark';
    button.querySelector('.theme-toggle-icon').textContent = theme === 'dark' ? '☀' : '☾';
    button.querySelector('.theme-toggle-label').textContent = theme === 'dark' ? 'Light' : 'Dark';
    button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    button.title = 'Switch to ' + next + ' mode';
  }

  function initializeButton() {
    applyTheme(currentTheme);
    var button = document.getElementById('theme-toggle');
    if (!button || button.dataset.wired) return;
    button.dataset.wired = 'true';
    button.addEventListener('click', function () {
      var next = currentTheme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, next);
        localStorage.removeItem(legacyKey);
      } catch (error) {
        // Switching themes still works when browser storage is unavailable.
      }
      applyTheme(next);
    });
  }

  applyTheme(currentTheme);
  document.addEventListener('load', function (event) {
    if (event.target && event.target.id === 'mqtt-base-styles') applyTheme(currentTheme);
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeButton);
  else initializeButton();

  systemTheme.addEventListener('change', function (event) {
    if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light');
  });
  window.addEventListener('storage', function (event) {
    if (event.key === storageKey || event.key === legacyKey || event.key === null) {
      applyTheme(savedTheme() || (systemTheme.matches ? 'dark' : 'light'));
    }
  });
}());
