class ReelsNavButton extends Element {
  constructor() {
    super(`
      /* Reels button in navigation bar */
      a[href='/reels/'] {
        display: none !important;
      }
      `);
  }

  appliesTo(path) {
    return true;
  }
}
