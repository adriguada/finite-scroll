// Instagram Reels infinite scroll remover
// This script has 3 goals, by modifying Instagram's CSS:
//   1. Remove Reels button from the Instagram navigation bar
//   2. Remove Reels from Explore page
//   3. Stop Reels infinite feed

let lastPath = null;
let block_on_instagram = true;

const getPage = (path) => {
  if (path === '/') return 'home';
  else if (path.startsWith('/reels/')) return 'reels';
  else if (path === '/explore/') return 'explore';
  else return 'other';
};

const updatePage = () => {
  if (location.pathname === lastPath) return;
  lastPath = location.pathname;

  document.documentElement.dataset.page = block_on_instagram
    ? getPage(lastPath)
    : 'ignore';
};

const setBlockOnInstagram = (value) => {
  block_on_instagram = value;
  lastPath = null;
  updatePage();
};

new MutationObserver(updatePage).observe(document, {
  childList: true,
  subtree: true,
});

browser.storage.onChanged.addListener((changes) => {
  if (changes.block_on_instagram)
    setBlockOnInstagram(changes.block_on_instagram.newValue);
});

browser.storage.local.get({ block_on_instagram: true }).then((result) => {
  setBlockOnInstagram(result.block_on_instagram);
});
