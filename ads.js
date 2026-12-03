/**
 * Three Finger Review — Centralized Ad Manager (ads.js)
 * Cukup paste kode iklan Anda (Adsterra / Monetag / AdSense / Banner HTML) ke slot di bawah ini.
 * Otomatis berlaku di Halaman Utama (index.html) DAN seluruh ratusan halaman produk (/p/*.html)!
 */
window.TFR_ADS = {
  // 1. Skyscraper Kiri (Desktop 160x600)
  left: ``,

  // 2. Skyscraper Kanan (Desktop 160x600)
  right: ``,

  // 3. Banner Inline tepat di bawah tombol "Check Latest Price" & "Watch on YouTube" (728x90 / 320x50 / Native)
  cta_banner: ``,

  // 4. (Opsional) Script tambahan di <head>/<body> (misal Social Bar / Popunder / Auto Ads)
  global_script: ``
};

(function () {
  function injectHtml(el, htmlStr) {
    if (!el) return;
    var trimmed = (htmlStr || "").trim();
    if (!trimmed) {
      el.style.display = "none";
      return;
    }
    el.style.display = "";
    el.innerHTML = "";
    var range = document.createRange();
    range.selectNode(el);
    var frag = range.createContextualFragment(trimmed);
    el.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cfg = window.TFR_ADS || {};
    injectHtml(document.getElementById("ad-left"), cfg.left);
    injectHtml(document.getElementById("ad-right"), cfg.right);
    injectHtml(document.getElementById("ad-cta-banner"), cfg.cta_banner);

    if (cfg.global_script && cfg.global_script.trim()) {
      var wrap = document.createElement("div");
      wrap.id = "ad-global-script";
      document.body.appendChild(wrap);
      injectHtml(wrap, cfg.global_script);
    }
  });
})();
