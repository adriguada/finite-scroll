class NextReels extends Element {
  constructor() {
    super(`
      /* Next Reels on Reels page */
      main[role='main']
      > div:nth-child(2)
      > div:not(:first-child) {
        display: none !important;
      }

      /* Infinite scroll after entering a Reel in Home page */
      div:has(> div:nth-child(1) video):has(> div:nth-child(2) video)
      > div:not(:first-child) {
        display: none !important;
      }
      `);
  }

  appliesTo(path) {
    return path.startsWith('/reels/');
  }
}
