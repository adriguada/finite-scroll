class ShortsHistoryShelves extends Element {
  constructor() {
    super(`
        /* Shorts shelves in History feed */
        ytd-reel-shelf-renderer,

        /* Shorts filter button in History feed */
        div[class='ytChipBarViewModelChipWrapper']:has(button[aria-label='Shorts']),
        
        /* Shorts in You History feed */ 
        ytd-rich-item-renderer:has(a[href^='/shorts/']) 
        
        { display: none !important; }
    `);
  }

  appliesTo(path) {
    return path.startsWith('/feed/');
  }
}
