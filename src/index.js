import { podcasts } from "./data.js";
import { createModal } from "./components/createModal.js";

/**
 * Initializes the podcast application.
 *
 * Registers event listeners and renders the podcast preview Web Components.
 * @returns {void}
 */
function init() {
  const closeButton = document.getElementById("closeModal");
  const gridContainer = document.getElementById("podcastGrid");

  // Close modal
  closeButton.addEventListener("click", createModal.close);

  // Listen for previewClick events from <podcast-preview>
  gridContainer.addEventListener("previewClick", (event) => {
    const podcastId = event.detail.id;
    const selectedPodcast = podcasts.find(
      (podcast) => podcast.id === podcastId,
    );

    if (selectedPodcast) {
      createModal.open(selectedPodcast);
    }
  });

  // Render <podcast-preview> elements dynamically
  gridContainer.innerHTML = "";
  podcasts.forEach((p) => {
    const preview = document.createElement("podcast-preview");
    preview.setAttribute("id", p.id);
    preview.setAttribute("title", p.title);
    preview.setAttribute("cover", p.image);
    preview.setAttribute("genres", p.genres.join(","));
    preview.setAttribute("seasons", p.seasons);
    preview.setAttribute("updated", p.updated);
    gridContainer.appendChild(preview);
  });
}

init();
