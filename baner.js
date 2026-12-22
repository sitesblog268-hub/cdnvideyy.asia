(function () {
  const BANNER_SRC = "//vc.concurexitial.com/tjFVCc701TF3/137861";
  let currentVideoId = "";

  function mount(videoId) {
    const container = document.getElementById("videoBannerAd");
    if (!container) return;
    if (currentVideoId === videoId && container.childElementCount > 0) return;

    container.innerHTML = "";
    const wrapper = document.createElement("div");
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = BANNER_SRC;
    script.setAttribute("data-cfasync", "false");

    wrapper.appendChild(script);
    container.appendChild(wrapper);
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
