class ReelsNavButton {
  constructor() {
    this.style = document.createElement('style');
    this.style.textContent = `
      /* Reels button in navigation bar */
      a[href='/reels/'] {
        display: none !important;
      }
      `;
  }

  appliesTo(path) {
    return true;
  }

  hide() {
    document.documentElement.append(this.style);
  }

  restore() {
    this.style.remove();
  }
}
