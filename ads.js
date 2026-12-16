/**
 * Three Finger Review (sengkunidev.web.id) — Centralized Ad Manager (ads.js)
 * Akun Adsterra ke-2 (bicea.org) — Aktif di Halaman Utama & seluruh 621+ halaman produk (/p/*.html).
 * - Desktop (>= 1240px): Sticky Skyscraper Kiri & Kanan 160x600 (isolated iframe srcdoc)
 * - Desktop & Mobile: Native Banner tepat di bawah tombol Check Price & Watch on YouTube
 * - Mobile (< 1240px): Sticky Bottom Banner 320x50 (isolated iframe srcdoc + tombol tutup)
 */
(function () {
  // Mode ringan selama masa indexing Google: hanya tampilkan Native Banner saja.
  // Ubah ke false nanti jika artikel sudah banyak terindeks untuk aktifkan semua slot (Skyscraper, 728x90, Mobile Sticky, Social Bar).
  var LIGHT_INDEXING_MODE = true;

  var BANNER_160x600_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"287df3036933ac594a62be1b32b1e2ae","format":"iframe","height":600,"width":160,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bicea.org/22/287df3036933ac594a62be1b32b1e2ae"><\/script>' +
    '</body></html>';

  var BANNER_320x50_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"b0204a5e525dc9dd745aa01a4db61589","format":"iframe","height":50,"width":320,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bicea.org/22/b0204a5e525dc9dd745aa01a4db61589"><\/script>' +
    '</body></html>';

  var BANNER_728x90_DOC =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;}</style></head><body>' +
    '<script>atOptions={"key":"502745ff51c4b31650325b258203d6a4","format":"iframe","height":90,"width":728,"params":{}};<\/script>' +
    '<script data-cfasync="false" src="https://bicea.org/22/502745ff51c4b31650325b258203d6a4"><\/script>' +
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
    if (!LIGHT_INDEXING_MODE && window.innerWidth >= 768) {
      var lbWrap = document.createElement("div");
      lbWrap.style.cssText = "display:flex;justify-content:center;margin:0 0 14px;";
      var ifr = document.createElement("iframe");
      ifr.width = "728";
      ifr.height = "90";
      ifr.frameBorder = "0";
      ifr.scrolling = "no";
      ifr.style.border = "0";
      ifr.style.overflow = "hidden";
      ifr.style.background = "transparent";
      ifr.srcdoc = BANNER_728x90_DOC;
      lbWrap.appendChild(ifr);
      el.appendChild(lbWrap);
    }
    var box = document.createElement("div");
    box.id = "container-d28485b9ba8112f85540883243c0e5df";
    el.appendChild(box);

    var sc = document.createElement("script");
    sc.async = true;
    sc.setAttribute("fetchpriority", "high");
    sc.setAttribute("data-cfasync", "false");
    sc.src = "https://bicea.org/21/d28485b9ba8112f85540883243c0e5df";
    el.appendChild(sc);
  }

  function mountSocialBar() {
    if (document.getElementById("ad-social-bar")) return;
    var sc = document.createElement("script");
    sc.id = "ad-social-bar";
    sc.setAttribute("data-cfasync", "false");
    sc.src = "https://bicea.org/14/2b639a7f9f992c2b1a0676b1f1e88618";
    document.body.appendChild(sc);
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
    mountNativeBanner(document.getElementById("ad-cta-banner"));
    if (!LIGHT_INDEXING_MODE) {
      mountSkyscraper(document.getElementById("ad-left"));
      mountSkyscraper(document.getElementById("ad-right"));
      mountMobileSticky();
      mountSocialBar();
    }
  });
})();
