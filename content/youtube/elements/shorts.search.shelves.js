class ShortsSearchShelves extends Element {
  constructor() {
    super(`
        /* Shorts shelves in Search results*/
        grid-shelf-view-model {
            display: none !important;
        }
    `);
  }

  appliesTo(path) {
    return path === '/results';
  }
}
