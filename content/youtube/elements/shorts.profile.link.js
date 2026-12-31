class ShortsProfileLink extends Element {
  constructor() {
    super(`
        /* Shorts link on content creators profiles */
        yt-tab-shape[tab-title='Shorts'] {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return path.startsWith('/@');
  }
}
