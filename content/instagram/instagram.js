// Control boolean for whether to block infinite scroll on Instagram.
// This is set by the extension's popup menu.
let block_on_instagram = false;
let lastPath = null;

const elements = [
  new HomeInfiniteFeed(),
  new ExplorePageReels(),
  new ReelsNavButton(),
  new NextReels(),
];

const updatePage = () => {
  if (location.pathname === lastPath) return;
  lastPath = location.pathname;

  for (const element of elements) {
    if (block_on_instagram && element.appliesTo(lastPath)) element.hide();
    else element.restore();
  }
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
