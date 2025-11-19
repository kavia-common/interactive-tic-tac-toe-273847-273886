# Tic Tac Toe – Ocean Professional React UI

A modern, accessible, and responsive Tic Tac Toe app themed with Ocean Professional blue and amber branding.

## Features

- **Clean 3x3 grid**, clickable and keyboard-navigable
- **Current player, win, draw status**
- **Move history** and time travel (undo to any move)
- **New Game** button
- Designed for **keyboard, mouse, and screen readers** (ARIA roles, focus ring, labels)
- **Responsive** on mobile and desktop
- Uses **modular React functional components** and hooks
- **No hardcoded secrets**; reads all config from `process.env`
- **Ocean Professional Theme**: #2563EB, #F59E0B, subtle gradients, rounded corners, minimalist style

## Getting Started

**Run locally:**
```sh
npm install
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Run tests:**  
```sh
npm test
```

**Build for production:**  
```sh
npm run build
```

## Accessibility

- Board uses <kbd>Tab</kbd> and <kbd>Arrow Keys</kbd> for navigation, <kbd>Enter</kbd> or <kbd>Space</kbd> to play.
- ARIA roles: <code>grid</code>, <code>gridcell</code>, <code>aria-selected</code> as appropriate.
- Announces win/draw and move via status bar (aria-live="polite").

## Styling/Customization

Theme colors and board styles are in `src/App.css`, and modular component styles are inline for high contrast and code portability.

## Environment Variables

All settings are read from `process.env.REACT_APP_*` (see `.env.example` if needed). **No secrets or credentials are hardcoded.**

## License

MIT
