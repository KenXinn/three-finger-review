/**
 * Three Finger Review — Centralized Ad Manager (ads.js)
 * Aktif di Halaman Utama (index.html) & seluruh 621+ halaman produk (/p/*.html).
 * - Left & Right (Desktop 160x600): Adsterra Banner via isolated iframe srcdoc (aman dari bentrok atOptions & document.write)
 * - CTA Banner (Desktop & Mobile, tepat di bawah tombol Check Price & Watch on YouTube): Adsterra Native Banner
 */
(function () {
  var BANNER_160x600_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"327b0b5068eb61b92f1c1d5951bd407b","format":"iframe","height":600,"width":160,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bauval.org/22/327b0b5068eb61b92f1c1d5951bd407b"><\/script>' +
    '</body></html>';

  function mountSkyscraper(el) {
    if (!el) return;
    // Hanya muat Skyscraper 160x600 di layar Desktop (>= 1240px) agar tidak boros di HP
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

  document.addEventListener("DOMContentLoaded", function () {
    mountSkyscraper(document.getElementById("ad-left"));
    mountSkyscraper(document.getElementById("ad-right"));
    mountNativeBanner(document.getElementById("ad-cta-banner"));
  });
})();
