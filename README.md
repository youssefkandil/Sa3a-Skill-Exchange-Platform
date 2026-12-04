# Sa3a — Skill Exchange Platform

Sa3a is a UI/UX project for a community-powered skill exchange. Members share what they know, earn time credits after completed sessions, and use those credits to learn from others.

This repository contains a clickable, browser-based walkthrough of the product experience. The interface is designed in Figma and recreated as a lightweight front-end prototype for presentations.

## Product journeys

### Learn a skill

Home → Explore skills → Skill details → Request a skill → Suggested matches → Messages → Sessions and reviews → Time wallet

### Share a skill

Home → Offer a skill → Publish confirmation → Member profile

## Walkthrough features

- Ten sequenced screens with next/previous controls and a clickable progress bar.
- Keyboard navigation with the left and right arrow keys.
- Button state preview for default, hover, and pressed appearances.
- Interactive skill search, category chips, availability choices, and review stars.
- Demo request submission, match selection, messaging, review, and skill-publishing flows.
- Responsive layouts for desktop and smaller screens.

All interactions use sample data in the browser. There is no server-side account system, persistent storage, payment, or real credit transfer.

## Run locally

The project uses plain HTML, CSS, and JavaScript and has no package installation step.

    git clone https://github.com/youssefkandil/Sa3a-Skill-Exchange-Platform.git
    cd Sa3a-Skill-Exchange-Platform
    python -m http.server 8000

Then open [http://localhost:8000](http://localhost:8000).

You can also open index.html directly in a browser, though running a local server is recommended.

## Project files

- index.html — walkthrough shell and presentation controls.
- styles.css — Sa3a design tokens, responsive layouts, and interaction states.
- app.js — screen content, navigation, and prototype interactions.

## Design

The UI/UX design was created in Figma: [Sa3a Design](https://www.figma.com/design/KDg0g8pQEp6ZLkDYOWeROU).

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
