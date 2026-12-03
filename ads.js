/**
 * Three Finger Review — Centralized Ad Manager (ads.js)
 * Menunggu kode Adsterra dari Akun ke-2 (slot otomatis tersembunyi sampai kode dipasang).
 */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    ["ad-left", "ad-right", "ad-cta-banner"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
  });
})();
