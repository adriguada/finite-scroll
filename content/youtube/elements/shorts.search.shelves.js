class ShortsSearchShelves extends Element {
  constructor() {
    super(`
        /* Shorts selves in Search results*/
        grid-shelf-view-model {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return path === '/results';
  }
}
