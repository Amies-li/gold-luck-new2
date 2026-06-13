/* ── Icon library for Gold Luck 防詐專區 ──
   Each icon is 24×24 inner SVG markup, stroke uses currentColor so the
   slot's theme colour carries through on swap. */
window.GL_ICONS = {
  shield:   '<path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  "shield-check": '<path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 11.5l2.5 2.5 4.5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  "shield-user": '<path d="M12 2C8 2 5 5 5 9v1H3v10h18V10h-2V9c0-4-3-7-7-7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="15" r="2" fill="currentColor" opacity="0.7"/>',
  eye:      '<path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.8"/>',
  gear:     '<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  star:     '<path d="M12 2l3 6.5L22 9l-5 4.8 1.2 7L12 17.7 5.8 20.8 7 13.8 2 9l7-.5L12 2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  bell:     '<path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19a2 2 0 004 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  lock:     '<rect x="4.5" y="10" width="15" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7a4 4 0 018 0v3" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.6" fill="currentColor"/>',
  "phone-off": '<path d="M6 4h4l2 5-2.5 1.5a11 11 0 005 5L16 13l5 2v4a2 2 0 01-2 2C8 21 3 12 3 6a2 2 0 012-2h1z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 7l4-4M21 7l-4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  phone:    '<path d="M6 4h4l2 5-2.5 1.5a11 11 0 005 5L16 13l5 2v4a2 2 0 01-2 2C8 21 3 12 3 6a2 2 0 012-2h1z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  users:    '<circle cx="9" cy="7" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M3 19c0-3.3 2.7-6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="17" cy="9" r="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M13 19c0-2.8 1.8-5 4-5s4 2.2 4 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  "user-heart": '<circle cx="10" cy="7" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M4 20c0-3.3 2.7-6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M17.5 14.5c1.2-1.1 3-.2 3 1.3 0 1.4-2 2.7-3 3.4-1-.7-3-2-3-3.4 0-1.5 1.8-2.4 3-1.3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  heart:    '<path d="M12 20s-7-4.3-7-9.5A4 4 0 0112 7a4 4 0 017 3.5C19 15.7 12 20 12 20z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  book:     '<rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 9h8M8 12h8M8 15h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  alert:    '<path d="M12 3l9 16H3L12 3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9v4M12 16v.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  fingerprint: '<path d="M12 4a8 8 0 00-8 8M20 12a8 8 0 00-4-7M7 12a5 5 0 0110 0v2M9.5 12a2.5 2.5 0 015 0c0 3-.5 5-1 6.5M14.5 14c0 3-.7 4.5-1.3 6M6 16c.6-1 .8-2.3.8-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  wallet:   '<rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18" stroke="currentColor" stroke-width="1.8"/><circle cx="16.5" cy="14.5" r="1.3" fill="currentColor"/>',
  qr:       '<rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><path d="M14 14h3v3M21 14v7M14 21h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  location: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.8"/>',
  flag:     '<path d="M6 21V4M6 4h11l-2 4 2 4H6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  hand:     '<path d="M8 11V5.5a1.5 1.5 0 013 0V11m0-1V4.5a1.5 1.5 0 013 0V11m0-.5V6a1.5 1.5 0 013 0v7c0 4-2.5 7-6.5 7C12 20 9 18.5 8 16l-2.2-3.5a1.5 1.5 0 012.5-1.6L8 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  clock:    '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
};

/* Raster/image icons (themed by their own artwork, not currentColor) */
window.GL_IMG_ICONS = {
  goldfish: 'assets/goldfish.png',
};

/* slot id → { color, default icon } */
window.GL_SLOTS = {
  'ico-track': { label: '平日追蹤', def: 'eye' },
  'ico-set':   { label: '防護設定', def: 'gear' },
  'ico-guard': { label: '交易守護', def: 'goldfish' },
  'ico-phone': { label: '詐騙電話過濾', def: 'phone-off' },
  'ico-list':  { label: '守護名單', def: 'users' },
  'ico-elder': { label: '長輩防護模式', def: 'shield-user' },
  'ico-edu':   { label: '防詐教育中心', def: 'book' },
};

/* Apply a {slotId: iconName} map onto the live DOM */
window.applyGLIcons = function (map) {
  Object.keys(window.GL_SLOTS).forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var name = (map && map[id]) || window.GL_SLOTS[id].def;
    el.innerHTML = window.glIconMarkup(name, window.GL_SLOTS[id].def);
  });
};

/* Build the inner markup for an icon name — <img> for raster, themed <svg> otherwise */
window.glIconMarkup = function (name, fallback) {
  if (window.GL_IMG_ICONS && window.GL_IMG_ICONS[name]) {
    return '<img src="' + window.GL_IMG_ICONS[name] + '" alt="" ' +
      'style="width:26px;height:26px;object-fit:contain;display:block;">';
  }
  var inner = window.GL_ICONS[name] || window.GL_ICONS[fallback] || '';
  return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none">' + inner + '</svg>';
};
