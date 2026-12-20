// Instagram Reels infinite scroll remover
// This script has 3 goals, by modifying Instagram's CSS:
//   1. Remove Reels button from the Instagram navigation bar
//   2. Remove Reels from Explore page
//   3. Stop Reels infinite feed

let lastPath = null;

const updatePage = () => {
  if (location.pathname === lastPath) return;
  lastPath = location.pathname;

  if (lastPath === '/') document.documentElement.dataset.page = 'home';
  else if (lastPath.startsWith('/reels/'))
    document.documentElement.dataset.page = 'reels';
  else if (lastPath === '/explore/')
    document.documentElement.dataset.page = 'explore';
  else document.documentElement.dataset.page = 'other';
};

updatePage();
new MutationObserver(updatePage).observe(document, {
  childList: true,
  subtree: true,
});
