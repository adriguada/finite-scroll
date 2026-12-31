class ShortsHomeShelves extends Element {
  constructor() {
    super(`
        /* Shorts shelves in Home feed*/
        ytd-rich-section-renderer:has(a[href^='/shorts/']) {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return (
      path === '/' || path.startsWith('/@') || path.startsWith('/feed/you')
    );
  }
}
