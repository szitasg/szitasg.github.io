(() => {
  const gallery = document.querySelector("[data-photo-gallery]");
  const viewer = document.querySelector("[data-photo-viewer]");

  if (!gallery || !viewer) {
    return;
  }

  const links = Array.from(gallery.querySelectorAll("a"));
  const image = viewer.querySelector("[data-viewer-image]");
  const caption = viewer.querySelector("[data-viewer-caption]");
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + links.length) % links.length;
    const thumbnail = links[currentIndex].querySelector("img");
    image.src = links[currentIndex].href;
    image.alt = thumbnail.alt;
    caption.textContent = `${thumbnail.alt} (${currentIndex + 1} of ${links.length})`;
  };

  gallery.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link || !gallery.contains(link)) {
      return;
    }

    event.preventDefault();
    showImage(links.indexOf(link));
    viewer.showModal();
  });

  viewer.querySelector("[data-viewer-close]").addEventListener("click", () => viewer.close());
  viewer.querySelector("[data-viewer-previous]").addEventListener("click", () => showImage(currentIndex - 1));
  viewer.querySelector("[data-viewer-next]").addEventListener("click", () => showImage(currentIndex + 1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      viewer.close();
    }
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(currentIndex + 1);
    }
  });
})();
