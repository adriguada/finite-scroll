class ShortsNavButton extends Element {
  constructor() {
    super(`
        /* Shorts reference in navigation bar */
        ytd-guide-entry-renderer:has(a[title='Shorts']),
        ytd-mini-guide-entry-renderer:has(a[href='/shorts/']) {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return true;
  }
}
