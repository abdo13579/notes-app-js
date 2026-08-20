# Notes App

A responsive notes management application built with Vanilla JavaScript and Vite.

## Features
- **Responsive Layout:** A seamless transition from a 3-panel desktop layout to a mobile-friendly view.
- **Note Management:** Add, delete, and view notes.
- **Pinning:** Pin important notes to keep them at the top of the list.
- **Local Storage:** Notes are persisted locally on the client-side.
- **Search:** Filter notes by title and content.

## Tech Stack
- HTML5
- Vanilla CSS3
- Vanilla JavaScript (ES6 Modules)
- Vite

## Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## Deployment

This repository is configured to automatically deploy to GitHub Pages on every push to `main` using GitHub Actions.
Make sure GitHub Pages is enabled in repository settings (**Settings** > **Pages** > **Build and deployment Source**: *GitHub Actions*).


## Structure
- `main.js`: Main entry point / controller.
- `src/js/store.js`: Local storage and state management.
- `src/js/ui.js`: DOM interactions and view updates.
- `src/js/utils.js`: Utility functions (e.g., date formatting).
