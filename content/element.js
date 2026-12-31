class Element {
  constructor(css) {
    this.style = document.createElement('style');
    this.style.textContent = css;
  }

  hide() {
    document.documentElement.append(this.style);
  }

  restore() {
    this.style.remove();
  }
}
