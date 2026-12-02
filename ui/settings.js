
  /* Three first-class themes. The stamped data-theme always beats the OS
     preference, and the pressed state shows which one is live. */
  (function () {
    var root = document.documentElement;
    var btns = document.querySelectorAll('.theme-switch button');
    var VALID = { dark: 1, light: 1, pink: 1 };
    function apply(t) {
      if (!VALID[t]) { t = 'dark'; }
      root.setAttribute('data-theme', t);
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', btns[i].dataset.set === t ? 'true' : 'false');
      }
    }
    var saved = null;
    try { saved = localStorage.getItem('dashboard-theme'); } catch (e) {}
    apply(saved || 'dark');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () {
        var t = this.dataset.set;
        apply(t);
        try { localStorage.setItem('dashboard-theme', t); } catch (e) {}
      });
    }
  })();

  /* A-/A+ text size control. --fs-scale is the multiplier html{font-size}
     applies on top of the browser's own font-size preference, so a reader
     who has already set Chrome to "Large" gets that AND the house bump,
     compounding correctly since both are relative units. */
  (function () {
    var root = document.documentElement;
    var MIN = 1.0, MAX = 2.2, STEP = 0.15, DEFAULT = 1.25;
    var btns = document.querySelectorAll('.text-size-switch button');
    function clamp(v) { return Math.min(MAX, Math.max(MIN, v)); }
    function apply(v) {
      root.style.setProperty('--fs-scale', v);
    }
    var saved = null;
    try { saved = parseFloat(localStorage.getItem('dashboard-fs-scale')); } catch (e) {}
    var current = clamp(isNaN(saved) ? DEFAULT : saved);
    apply(current);
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var dir = parseInt(this.dataset.step, 10);
        current = clamp(current + dir * STEP);
        apply(current);
        try { localStorage.setItem('dashboard-fs-scale', String(current)); } catch (e) {}
      });
    }
  })();
