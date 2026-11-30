/*
 * YouTube videos of the landing page. This is the only place to change them.
 * Paste only the video ID: the 11 characters after "watch?v=" or after "youtu.be/".
 * While an ID is empty, its video stays hidden, and the whole section stays hidden
 * until at least one video has an ID.
 */
const VIDEO_IDS = {
  product: "dwmTRPz5aHo", // About the Product
  team: "BBDl29vUedM", // About the Team
};

(() => {
  const t = (key) => {
    const lang = document.documentElement.lang.startsWith("es") ? "es" : "en";
    const text = { en: { "videos.play": "Play video", "videos.youtube": "Watch on YouTube" }, es: { "videos.play": "Reproducir video", "videos.youtube": "Ver en YouTube" } };
    return text[lang][key];
  };
  const isVideoId = (id) => /^[A-Za-z0-9_-]{11}$/.test(id);
  const section = document.querySelector("[data-videos]");
  if (!section) return;

  const frames = [];
  section.querySelectorAll("[data-video]").forEach((figure) => {
    const key = figure.dataset.video;
    const id = (VIDEO_IDS[key] || "").trim();
    if (!isVideoId(id)) return;

    const caption = figure.querySelector("figcaption");
    const frame = figure.querySelector("[data-video-frame]");
    const label = () => (caption ? caption.textContent.trim() : "Hostera video");

    // Show the YouTube thumbnail first and load the player only when the visitor
    // presses play: the page loads faster and the player always starts with a frame.
    const play = document.createElement("button");
    play.type = "button";
    play.className = "video__play";
    play.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
    play.innerHTML = '<span class="video__play-icon" aria-hidden="true"></span>';
    play.setAttribute("aria-label", `${t("videos.play")}: ${label()}`);
    play.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = label();
      iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      play.replaceWith(iframe);
      iframe.focus();
    });
    frame.append(play);

    const watch = document.createElement("a");
    watch.className = "video__youtube";
    watch.href = `https://www.youtube.com/watch?v=${id}`;
    watch.target = "_blank";
    watch.rel = "noopener";
    watch.textContent = t("videos.youtube");
    if (caption) caption.after(watch);

    figure.hidden = false;
    frames.push({ play, watch, label });

    document.querySelectorAll(`[data-video-link="${key}"]`).forEach((link) => {
      link.hidden = false;
      if (link.classList.contains("media-card")) {
        link.classList.add("media-card--thumb");
        link.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
      }
    });
  });

  if (!frames.length) return;
  section.hidden = false;
  document.querySelectorAll("[data-video-nav]").forEach((link) => {
    link.hidden = false;
  });

  // Keep each iframe title in the language the visitor chose.
  document.addEventListener("hostera:languagechange", () => {
    frames.forEach(({ play, watch, label }) => {
      play.setAttribute("aria-label", `${t("videos.play")}: ${label()}`);
      watch.textContent = t("videos.youtube");
      const iframe = play.isConnected ? null : watch.closest("figure").querySelector("iframe");
      if (iframe) iframe.title = label();
    });
  });
})();
