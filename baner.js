(function () {
  const BANNER_SRC = "https://vc.concurexitial.com/tjFVCc701TF3/137861";
  let currentVideoId = "";

  function mount(videoId) {
    const container = document.getElementById("videoBannerAd");
    if (!container) return;
    if (currentVideoId === videoId && container.dataset.mounted === "true") return;

    container.innerHTML = "";
    const holder = document.createElement("div");
    holder.style.width = "100%";
    holder.style.display = "flex";
    holder.style.justifyContent = "center";
    holder.style.alignItems = "center";

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = BANNER_SRC;
    script.setAttribute("data-cfasync", "false");

    holder.appendChild(script);
    container.appendChild(holder);
    container.dataset.mounted = "true";
    currentVideoId = videoId || "player";
  }

  function unmount() {
    const container = document.getElementById("videoBannerAd");
    if (!container) return;
    container.innerHTML = "";
    container.dataset.mounted = "false";
    currentVideoId = "";
  }

  window.__videyBannerAd = { mount, unmount };
})();
