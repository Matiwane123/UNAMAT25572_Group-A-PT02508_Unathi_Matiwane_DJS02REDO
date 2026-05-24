# DJS02 – Web Component: Podcast Preview

## Overview

This project is my implementation of a custom Web Component (<podcast-preview>) that displays podcast previews. It uses the Web Component standard (customElements.define) with Shadow DOM encapsulation, accepts podcast data via attributes, and communicates with the parent app through a custom event (previewClick).

The component is stateless, reusable, and integrates with the rest of the app by opening a modal with full podcast details when clicked.

---

## Core Objectives

- Build a reusable Web Component for podcast previews.

- Accept podcast data (cover image, title, genres, seasons, updated date) via attributes.

- Keep the component stateless and driven by external data (data.js).

- Use Shadow DOM for encapsulated styles and markup.

- Dispatch a custom event (previewClick) so the parent app can open the modal.

  ***

### Web Component Functionality

- Create a **custom HTML element** using `customElements.define()`.
- Accept data (cover image, title, genres, number of seasons, and last updated date) **as attributes or properties**.
- Keep the component **stateless** and reliant on external data provided by the parent.
- Use **Shadow DOM** for style and logic encapsulation to avoid global conflicts.
- Trigger a **custom event** when a user interacts with the component (e.g., clicking), so that the parent application can open a modal or take other actions without tightly coupling to the component’s logic.

---

## UI/UX Requirements

- The component should render a clean and **visually consistent preview** of each podcast.
- Display:
  - Podcast **cover image**
  - Podcast **title**
  - **Genre names**
  - **Number of seasons**
  - **Last updated** in a human-readable format
- The component must be **responsive**, and match the overall app design on desktop and mobile.
- On click, the component must notify the parent app to **open a modal** or navigate to details.

---

## Project Structure

Code

project-root/
│
├── index.html # Demo page

├── styles.css # Global styles

├── src/

│ ├── index.js # App initialization
│ ├── data.js # Podcast, genre, and season data

│ ├── components/
│ │ ├── PodcastPreview.js # Web Component

│ │ └── createModal.js # Modal controller
│ ├── utils/

│ │ ├── DateUtils.js # Date formatting

│ │ └── GenreService.js # Genre name mapping

│ └── views/
│ └── createGrid.js # Legacy grid

---

## Deliverables

- A working custom Web Component file (e.g., `PodcastPreview.js`).
- An HTML demo page showcasing the component usage.
- A `README.md` file with:
  - How to use and register the component
  - Instructions for passing data
  - How to listen for interaction events

---
