class ShortsProfileShelves extends Element {
  constructor() {
    super(`
        /* Shorts shelves on content creators profiles */
        ytd-item-section-renderer:has(a[href^='/shorts/']) 
        { display: none !important; }
    `);
  }

  appliesTo(path) {
    return path.startsWith('/@');
  }
}
