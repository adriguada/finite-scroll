class ExplorePageReels {
  constructor() {
    this.style = document.createElement('style');
    this.style.textContent = `
      /* Reels on Explore page */
      main[role='main'] > div > div:not(:first-child) {
        visibility: hidden !important;
      }
    `;
  }

  appliesTo(path) {
    return path === '/explore/';
  }

  hide() {
    document.documentElement.append(this.style);
  }

  restore() {
    this.style.remove();
  }
}
