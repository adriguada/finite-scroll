// Instagram Reels infinite scroll remover
// This script has 2 goals, by modifying Instagram's CSS:
//   1. Remove Reels button from the Instagram navigation bar
//   2. Remove Reels from Explore page

let lastPath = null;

const updatePage = () => {
  if (location.pathname === lastPath) return;
  lastPath = location.pathname;

  const isExplore = /^\/explore\/?$/.test(lastPath);
  document.documentElement.dataset.page = isExplore ? "explore" : "other";
};

updatePage();
new MutationObserver(updatePage).observe(document, {
  childList: true,
  subtree: true,
});
