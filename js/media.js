"use strict";

for (const image of document.querySelectorAll("img[data-fallback]")) {
  function showDiagram() {
    image.removeEventListener("error", showDiagram);
    image.src = image.dataset.fallback;
    image.alt = "Diagram of the project";
    image.closest("figure").querySelector("figcaption").textContent = "Project diagram · Open team video";
  }
  image.addEventListener("error", showDiagram);
  if (image.complete && image.naturalWidth === 0) showDiagram();
}
