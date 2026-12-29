const video = document.getElementById("video");

if (video && config.youtubeId) {
  const button = document.createElement("button");
  button.textContent = "\u25B6";
  button.setAttribute("aria-label", "Play trailer");
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${config.youtubeId}?autoplay=1`;
    frame.allow = "autoplay; fullscreen";
    frame.title = "Trailer";
    video.replaceChildren(frame);
  });
  video.append(button);
}
