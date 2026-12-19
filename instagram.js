// Instagram Reels infinite scroll remover
// This script has 2 goals:
//   1. Remove Reels button from the Instagram navigation bar
//   2. Remove infinite scrolling from Reels pages

const SELECTORS = {
  REELS_BUTTON: 'a[href="/reels/"]',
};

const hideElement = (element) => {
  element?.style.setProperty("display", "none", "important"); // ocultar
};

const removeReelsButton = () => {
  let reelsButton = document.querySelector(SELECTORS.REELS_BUTTON);
  hideElement(reelsButton);
};
