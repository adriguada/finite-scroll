class ShortsSubscriptionsSection extends Element {
  constructor() {
    super(`
        /* Shorts section in Subscriptions feed */
        ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])   
        { display: none !important; }
    `);
  }

  appliesTo(path) {
    return path.startsWith('/feed/subscriptions');
  }
}
