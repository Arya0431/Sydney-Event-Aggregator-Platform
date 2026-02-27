const cron = require('node-cron');
const { scrapeAllSources } = require('../services/scraperService');
const { syncEvents } = require('../services/syncService');

const runScraperSync = async () => {
  try {
    console.log('[Cron] Starting scrape and sync job');
    const scrapedEvents = await scrapeAllSources();
    const result = await syncEvents(scrapedEvents);
    console.log('[Cron] Scrape and sync completed', result);
  } catch (error) {
    console.error(`[Cron] Scrape and sync failed: ${error.message}`);
  }
};

const initScraperCron = () => {
  cron.schedule('0 */6 * * *', async () => {
    await runScraperSync();
  });

  runScraperSync();
};

module.exports = {
  initScraperCron,
  runScraperSync
};
