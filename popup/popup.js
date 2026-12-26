const instagramCheckBox = document.getElementById('instagram-checkbox');
const youtubeCheckBox = document.getElementById('youtube-checkbox');

browser.storage.local.get({ block_on_instagram: true }).then((res) => {
  instagramCheckBox.checked = res.block_on_instagram;
});
browser.storage.local.get({ block_on_youtube: true }).then((res) => {
  youtubeCheckBox.checked = res.block_on_youtube;
});

instagramCheckBox.addEventListener('change', () => {
  browser.storage.local.set({
    block_on_instagram: instagramCheckBox.checked,
  });
});
youtubeCheckBox.addEventListener('change', () => {
  browser.storage.local.set({
    block_on_youtube: youtubeCheckBox.checked,
  });
});
