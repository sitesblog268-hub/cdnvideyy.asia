(function () {
  const BANNER_SRC = "https://vc.concurexitial.com/tjFVCc701TF3/137861";
  let currentVideoId = "";

  function mount(videoId) {
    const container = document.getElementById("videoBannerAd");
    if (!container) return;
    if (currentVideoId === videoId && container.querySelector("iframe")) return;

    container.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.style.width = "100%";
    iframe.style.minHeight = "90px";
    iframe.style.border = "0";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "origin";
    iframe.srcdoc = `<!doctype html><html><body style="margin:0;display:flex;justify-content:center;align-items:center;background:transparent;"><script data-cfasync="false" async src="${BANNER_SRC}"></script></body></html>`;
    container.appendChild(iframe);
    currentVideoId = videoId || "player";
  }

  function unmount() {
    const container = document.getElementById("videoBannerAd");
    if (!container) return;
    container.innerHTML = "";
    currentVideoId = "";
  }

  window.__videyBannerAd = { mount, unmount };
})();
