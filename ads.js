/**
 * Three Finger Review — Centralized Ad Manager (ads.js)
 * Aktif di Halaman Utama (index.html) & seluruh 621+ halaman produk (/p/*.html).
 * - Desktop (>= 1240px): Sticky Skyscraper Kiri & Kanan 160x600 (Adsterra Banner via isolated iframe srcdoc)
 * - Desktop & Mobile: Native Banner tepat di bawah tombol Check Price & Watch on YouTube
 * - Mobile (< 1240px): Sticky Bottom Banner 320x50 (Adsterra Banner via isolated iframe srcdoc + tombol tutup)
 */
(function () {
  var BANNER_160x600_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"327b0b5068eb61b92f1c1d5951bd407b","format":"iframe","height":600,"width":160,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bauval.org/22/327b0b5068eb61b92f1c1d5951bd407b"><\/script>' +
    '</body></html>';

  var BANNER_320x50_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"1b2eb1b5cfca992dddd9de9cc0907ab6","format":"iframe","height":50,"width":320,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bauval.org/22/1b2eb1b5cfca992dddd9de9cc0907ab6"><\/script>' +
    '</body></html>';

  function mountSkyscraper(el) {
    if (!el) return;
    if (window.innerWidth < 1240) {
      el.style.display = "none";
      return;
    }
    el.innerHTML = "";
    var ifr = document.createElement("iframe");
    ifr.width = "160";
    ifr.height = "600";
    ifr.frameBorder = "0";
    ifr.scrolling = "no";
    ifr.style.border = "0";
    ifr.style.overflow = "hidden";
    ifr.style.background = "transparent";
    ifr.srcdoc = BANNER_160x600_DOC;
    el.appendChild(ifr);
  }

  function mountNativeBanner(el) {
    if (!el) return;
    el.innerHTML = "";
    el.style.display = "block";
    var box = document.createElement("div");
    box.id = "container-048dd871e27bf294192879d842154bfa";
    el.appendChild(box);

    var sc = document.createElement("script");
    sc.async = true;
    sc.setAttribute("fetchpriority", "high");
    sc.setAttribute("data-cfasync", "false");
    sc.src = "https://bauval.org/21/048dd871e27bf294192879d842154bfa";
    el.appendChild(sc);
  }

  function mountMobileSticky() {
    if (window.innerWidth >= 1240) return;
    var bar = document.createElement("div");
    bar.id = "ad-mobile-sticky";
    bar.style.cssText =
      "position:fixed;left:0;right:0;bottom:0;z-index:9999;background:rgba(15,23,42,0.96);" +
      "border-top:1px solid #334155;padding:6px 0;display:flex;justify-content:center;align-items:center;" +
      "box-shadow:0 -4px 16px rgba(0,0,0,0.45);";

    var inner = document.createElement("div");
    inner.style.cssText = "position:relative;width:320px;height:50px;";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.setAttribute("aria-label", "Close ad");
    closeBtn.style.cssText =
      "position:absolute;top:-22px;right:0;width:22px;height:22px;border:none;border-radius:6px 6px 0 0;" +
      "background:#1e293b;color:#cbd5e1;font-size:15px;line-height:22px;cursor:pointer;padding:0;";
    closeBtn.onclick = function () {
      bar.remove();
      document.body.style.paddingBottom = "";
    };

    var ifr = document.createElement("iframe");
    ifr.width = "320";
    ifr.height = "50";
    ifr.frameBorder = "0";
    ifr.scrolling = "no";
    ifr.style.border = "0";
    ifr.style.overflow = "hidden";
    ifr.style.background = "transparent";
    ifr.srcdoc = BANNER_320x50_DOC;

    inner.appendChild(closeBtn);
    inner.appendChild(ifr);
    bar.appendChild(inner);
    document.body.appendChild(bar);
    document.body.style.paddingBottom = "68px";
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountSkyscraper(document.getElementById("ad-left"));
    mountSkyscraper(document.getElementById("ad-right"));
    mountNativeBanner(document.getElementById("ad-cta-banner"));
    mountMobileSticky();
  });
})();
