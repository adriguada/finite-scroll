// Instagram Reels infinite scroll remover
// This script has 2 goals:
//   1. Remove Reels button from the Instagram navigation bar
//   2. Remove Reels from Explore page

const SELECTORS = {
  NAV_REELS_BUTTON: 'a[href="/reels/"]',
  EXPLORE_REELS_CONTAINER: 'main[role="main"] > div > div:not(:first-child)',
};

// Hides an element and removes the space it occupies in the layout
const hideElement = (element) => {
  element?.style.setProperty("display", "none", "important");
};

// Hides an element but keeps the space it occupies in the layout
const makeElementInvisible = (element) => {
  element?.style.setProperty("visibility", "hidden", "important");
};

const removeReelsButton = () => {
  let reelsButton = document.querySelector(SELECTORS.NAV_REELS_BUTTON);
  hideElement(reelsButton);
};

const removeReelsFromExplore = () => {
  let exploreReelsContainer = document.querySelectorAll(
    SELECTORS.EXPLORE_REELS_CONTAINER,
  );
  exploreReelsContainer.forEach(makeElementInvisible);
};
