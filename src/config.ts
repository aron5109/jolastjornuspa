/**
 * Testing switch. While true, every visitor without `?previewDate=` sees the site as it will
 * look after December: all 31 days open to browse, no teaser and no locked days.
 *
 * Keep this false for the live site: it shows the teaser until 1 December and then opens one
 * day at a time (Reykjavik time). Earlier days stay open, later days stay locked.
 */
export const OPEN_ALL_DAYS = false;
