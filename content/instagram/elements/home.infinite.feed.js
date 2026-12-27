class HomeInfiniteFeed extends Element {
  constructor() {
    super(`
      /* Home infinite scroll */
      main[role='main'] > div > div > div > div:nth-child(3)
        > div > div > div > div ~ article {
        display: none !important;
      }

      /* Loading div */
      main[role='main'] > div > div > div > div:nth-child(3)
        > div > div:nth-child(2) {
        display: none !important;
      }
    `);
  }

  appliesTo(path) {
    return path === '/';
  }
}
