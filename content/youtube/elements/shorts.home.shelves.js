class ShortsHomeShelves extends Element {
  constructor() {
    super(`
        /* Shorts selves in Home feed*/
        ytd-rich-section-renderer:has(a[href^='/shorts/']) {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return path === '/';
  }
}
