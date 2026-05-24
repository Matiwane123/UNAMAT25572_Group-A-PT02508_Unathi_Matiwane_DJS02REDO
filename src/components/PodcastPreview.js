// src/PodcastPreview.js

class PodcastPreview extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          cursor: pointer;
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }
        :host(:hover) {
          transform: scale(1.02);
        }
        img {
          width: 100%;
          border-radius: 6px;
        }
        h3 {
          margin: 0.5rem 0;
        }
        p {
          margin: 0;
          font-size: 0.8rem;
          color: #555;
        }
        .tags {
          margin: 0.5rem 0;
        }
        .tag {
          background: #eee;
          padding: 0.3rem 0.6rem;
          margin-right: 0.5rem;
          margin-top: 0.5rem;
          border-radius: 4px;
          display: inline-block;
          font-size: 0.8rem;
        }
        .updated-text {
          font-size: 0.8rem;
          color: #555;
        }
      </style>
      <div class="card">
        <img id="cover" alt="Podcast cover" />
        <h3 id="title"></h3>
        <div class="tags" id="genres"></div>
        <p id="seasons"></p>
        <p class="updated-text" id="updated"></p>
      </div>
    `;
  }

  static get observedAttributes() {
    return ["id", "title", "cover", "genres", "seasons", "updated"];
  }

  attributeChangedCallback() {
    this.render();
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector(".card").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("previewClick", {
          detail: {
            id: this.getAttribute("id"),
            title: this.getAttribute("title"),
            cover: this.getAttribute("cover"),
            genres: this.getAttribute("genres"),
            seasons: this.getAttribute("seasons"),
            updated: this.getAttribute("updated"),
          },
          bubbles: true,
        }),
      );
    });
  }

  render() {
    const cover = this.getAttribute("cover") || "";
    const title = this.getAttribute("title") || "Untitled Podcast";
    const genres = (this.getAttribute("genres") || "")
      .split(",")
      .map((g) => g.trim())
      .filter((g) => g);
    const seasons = this.getAttribute("seasons") || "0";
    const updated = this.getAttribute("updated") || "";

    this.shadowRoot.querySelector("#cover").src = cover;
    this.shadowRoot.querySelector("#title").textContent = title;

    const genresContainer = this.shadowRoot.querySelector("#genres");
    genresContainer.innerHTML = "";
    genres.forEach((genre) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = genre;
      genresContainer.appendChild(span);
    });

    this.shadowRoot.querySelector("#seasons").textContent =
      `${seasons} season${seasons !== "1" ? "s" : ""}`;

    if (updated) {
      const date = new Date(updated);
      this.shadowRoot.querySelector("#updated").textContent =
        `Last updated: ${date.toLocaleDateString()}`;
    }
  }
}

customElements.define("podcast-preview", PodcastPreview);
