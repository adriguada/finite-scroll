class ExplorePageReels extends Element {
  constructor() {
    super(`
      /* Reels on Explore page */
      main[role='main'] > div > div:not(:first-child) {
        visibility: hidden !important;
      }
    `);
  }

  appliesTo(path) {
    return path === '/explore/';
  }
}
