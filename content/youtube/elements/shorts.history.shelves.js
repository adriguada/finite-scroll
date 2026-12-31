class ShortsHistoryShelves extends Element {
  constructor() {
    super(`
        /* Shorts shelves in History feed*/
        ytd-reel-shelf-renderer,
        div[class='ytChipBarViewModelChipWrapper']:has(button[aria-label='Shorts']) {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return path.startsWith('/feed/');
  }
}
