// Control boolean for whether to block infinite scroll on YouTube.
// This is set by the extension's popup menu.
let block_on_youtube = false;
let lastPath = null;

const elements = [
  new ShortsNavButton(),
  new ShortsHomeShelves(),
  new ShortsSearchShelves(),
  new ShortsHistoryShelves(),
  new ShortsProfileLink(),
  new ShortsSubscriptionsSection(),
  new ShortsProfileShelves(),
];

const updatePage = () => {
  if (location.pathname === lastPath) return;
  if (block_on_youtube && location.pathname.startsWith('/shorts/'))
    location.replace('/');

  lastPath = location.pathname;

  for (const element of elements) {
    if (block_on_youtube && element.appliesTo(lastPath)) element.hide();
    else element.restore();
  }
};

const setBlockOnYouTube = (value) => {
  block_on_youtube = value;
  lastPath = null;
  updatePage();
};

new MutationObserver(updatePage).observe(document, {
  childList: true,
  subtree: true,
});

browser.storage.onChanged.addListener((changes) => {
  if (changes.block_on_youtube)
    setBlockOnYouTube(changes.block_on_youtube.newValue);
});

browser.storage.local.get({ block_on_youtube: true }).then((result) => {
  setBlockOnYouTube(result.block_on_youtube);
});
