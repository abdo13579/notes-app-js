# OpenCode Agent Instructions

- **Tech Stack**: Vanilla JavaScript (ES6+), Vanilla CSS, HTML, Vite. Do **not** use React, Vue, or any other UI framework.
- **Architecture**: 
  - `main.js`: Main controller and event listener setup.
  - `src/js/store.js`: Manages application state and `localStorage` integration (uses key: `almdrasa-notes-data`).
  - `src/js/ui.js`: DOM node caching and DOM mutation functions.
  - `style.css`: All application styling. Contains CSS variables at the root.
- **Commands**:
  - Dev server: `npm run dev`
  - Build: `npm run build`
- **Conventions**:
  - Always enforce Vanilla JS conventions.
  - Use ES modules for imports.
  - Handle mobile responsiveness primarily via CSS Grid/Flexbox and toggling `hidden` / `mobile-hidden` classes via JS in `ui.js`.
