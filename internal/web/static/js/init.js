(function() {
  var SEASONAL = { carnival: 1, easter: 1, junina: 1, brazil: 1, spring: 1, halloween: 1, christmas: 1, newyear: 1 };

  function easterSunday(year) {
    var a = year % 19;
    var b = Math.floor(year / 100);
    var c = year % 100;
    var d = Math.floor(b / 4);
    var e = b % 4;
    var f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4);
    var k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  function resolveSeasonalTheme(now) {
    var m = now.getMonth() + 1;
    var d = now.getDate();
    if ((m === 12 && d >= 30) || (m === 1 && d <= 5)) return 'newyear';
    if (m === 12 && d <= 29) return 'christmas';
    if (m === 6 && d >= 12) return 'junina';
    if (m === 9 && d >= 1 && d <= 9) return 'brazil';
    if (m === 9 && d >= 21 && d <= 30) return 'spring';
    if ((m === 10 && d >= 25) || (m === 11 && d <= 2)) return 'halloween';

    var easter = easterSunday(now.getFullYear());
    var carnivalTue = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 47);
    var cStart = new Date(carnivalTue.getFullYear(), carnivalTue.getMonth(), carnivalTue.getDate() - 4);
    var cEnd = new Date(carnivalTue.getFullYear(), carnivalTue.getMonth(), carnivalTue.getDate() + 1, 23, 59, 59);
    if (now >= cStart && now <= cEnd) return 'carnival';

    var eStart = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 3);
    var eEnd = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate(), 23, 59, 59);
    if (now >= eStart && now <= eEnd) return 'easter';
    return '';
  }

  function resolveTheme(choice) {
    var seasonalEnabled = document.documentElement.getAttribute('data-seasonal-themes') !== 'false';
    if (choice && SEASONAL[choice]) {
      choice = 'auto';
    }
    if (!choice || choice === 'auto') {
      if (seasonalEnabled) {
        var seasonal = resolveSeasonalTheme(new Date());
        if (seasonal) return seasonal;
      }
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }
    return choice;
  }

  window.__argusResolveTheme = resolveTheme;

  var params = new URLSearchParams(window.location.search);
  var urlTheme = params.get('theme');
  var savedTheme = localStorage.getItem('argus-theme');
  if (savedTheme && SEASONAL[savedTheme]) {
    try { localStorage.removeItem('argus-theme'); } catch (_) {}
    savedTheme = null;
  }
  document.documentElement.setAttribute('data-theme', urlTheme || resolveTheme(savedTheme));
  function normalizeZoom(raw) {
    if (!raw) return 0;
    var s = String(raw).trim().toLowerCase().replace('%', '');
    var aliases = { xs: 50, sm: 70, md: 100, lg: 130, xl: 170, xxl: 220 };
    if (aliases[s]) return aliases[s];
    var n = parseInt(s, 10);
    if (isNaN(n)) return 0;
    n = Math.round(n / 10) * 10;
    return Math.max(50, Math.min(300, n));
  }
  var isTVInit = window.location.pathname === '/' && params.get('view') === 'tv';
  if (isTVInit) {
    document.documentElement.classList.add('tv-mode');
  }
  var urlZoom = normalizeZoom(params.get('zoom') || params.get('size'));
  var cardZoom = 0;
  var tvZoom = 0;
  try {
    cardZoom = normalizeZoom(localStorage.getItem('argus-card-zoom') || localStorage.getItem('argus-card-size'));
    tvZoom = normalizeZoom(localStorage.getItem('argus-tv-zoom'));
    localStorage.removeItem('argus-card-size');
    if (urlZoom) {
      if (isTVInit) {
        tvZoom = urlZoom;
        if (tvZoom === 100) localStorage.removeItem('argus-tv-zoom');
        else localStorage.setItem('argus-tv-zoom', String(tvZoom));
      } else {
        cardZoom = urlZoom;
        if (cardZoom === 100) localStorage.removeItem('argus-card-zoom');
        else localStorage.setItem('argus-card-zoom', String(cardZoom));
      }
    }
  } catch (_) {}
  if (cardZoom && cardZoom !== 100) {
    document.documentElement.setAttribute('data-card-zoom', String(cardZoom));
  }
  if (tvZoom && tvZoom !== 100) {
    document.documentElement.setAttribute('data-tv-zoom', String(tvZoom));
  }
  if (localStorage.getItem('argus-view') === 'compact') {
    document.documentElement.classList.add('view-compact');
  }
})();
