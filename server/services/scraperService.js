const axios = require('axios');
const cheerio = require('cheerio');

const DEFAULT_HEADERS = {
  'User-Agent':
    process.env.SCRAPER_USER_AGENT ||
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
};

const toAbsoluteUrl = (base, maybeRelative) => {
  try {
    return new URL(maybeRelative, base).toString();
  } catch (error) {
    return '';
  }
};

const normalizeText = (text) => {
  if (!text) {
    return '';
  }
  return text.replace(/\s+/g, ' ').trim();
};

const parseDate = (value) => {
  if (!value) {
    return new Date();
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return new Date();
  }
  return parsed;
};

const normalizeEvent = (rawEvent) => {
  return {
    title: normalizeText(rawEvent.title) || 'Untitled Event',
    dateTime: parseDate(rawEvent.dateTime),
    venueName: normalizeText(rawEvent.venueName),
    venueAddress: normalizeText(rawEvent.venueAddress),
    city: 'Sydney',
    description: normalizeText(rawEvent.description),
    category: normalizeText(rawEvent.category) || 'General',
    imageUrl: rawEvent.imageUrl || '',
    sourceName: rawEvent.sourceName,
    originalUrl: rawEvent.originalUrl,
    lastScrapedAt: new Date()
  };
};

const scrapeEventbriteSydney = async () => {
  const sourceName = 'Eventbrite';
  const url = 'https://www.eventbrite.com.au/d/australia--sydney/events/';
  const events = [];

  try {
    const { data } = await axios.get(url, { headers: DEFAULT_HEADERS, timeout: 15000 });
    const $ = cheerio.load(data);

    $('article, .event-card, .discover-search-desktop-card').each((_, element) => {
      const title =
        $(element).find('h2, h3, [data-testid="event-title"]').first().text() ||
        $(element).find('a[data-testid="event-card-link"]').first().text();

      const href =
        $(element).find('a[data-testid="event-card-link"]').attr('href') ||
        $(element).find('a').first().attr('href');

      const dateTime =
        $(element).find('time').attr('datetime') ||
        $(element).find('[data-testid="event-card-date"]').text();

      const venueName =
        $(element).find('[data-testid="event-card-venue"]').text() ||
        $(element).find('.event-card__clamp-line--one').text();

      const description = $(element).find('p').first().text();
      const imageUrl = $(element).find('img').first().attr('src') || '';
      const originalUrl = toAbsoluteUrl(url, href || '');

      if (originalUrl) {
        events.push(
          normalizeEvent({
            title,
            dateTime,
            venueName,
            venueAddress: '',
            description,
            category: 'Community',
            imageUrl,
            sourceName,
            originalUrl
          })
        );
      }
    });
  } catch (error) {
    console.error(`[Scraper] ${sourceName} failed: ${error.message}`);
  }

  return events;
};

const scrapeTimeOutSydney = async () => {
  const sourceName = 'Time Out Sydney';
  const url = 'https://www.timeout.com/sydney/things-to-do';
  const events = [];

  try {
    const { data } = await axios.get(url, { headers: DEFAULT_HEADERS, timeout: 15000 });
    const $ = cheerio.load(data);

    $('article, .tile, .card-content').each((_, element) => {
      const title =
        $(element).find('h3, h2').first().text() ||
        $(element).find('a').first().text();

      const href = $(element).find('a').first().attr('href');
      const dateTime = $(element).find('time').attr('datetime') || new Date().toISOString();
      const venueName = 'Various Sydney Venues';
      const description = $(element).find('p').first().text();
      const imageUrl =
        $(element).find('img').first().attr('src') ||
        $(element).find('img').first().attr('data-src') ||
        '';
      const originalUrl = toAbsoluteUrl(url, href || '');

      if (originalUrl) {
        events.push(
          normalizeEvent({
            title,
            dateTime,
            venueName,
            venueAddress: '',
            description,
            category: 'Things to do',
            imageUrl,
            sourceName,
            originalUrl
          })
        );
      }
    });
  } catch (error) {
    console.error(`[Scraper] ${sourceName} failed: ${error.message}`);
  }

  return events;
};

const scrapeAllSources = async () => {
  const [eventbriteEvents, timeoutEvents] = await Promise.all([
    scrapeEventbriteSydney(),
    scrapeTimeOutSydney()
  ]);

  const merged = [...eventbriteEvents, ...timeoutEvents];
  const dedupedMap = new Map();

  for (const event of merged) {
    dedupedMap.set(event.originalUrl, event);
  }

  return Array.from(dedupedMap.values());
};

module.exports = {
  scrapeAllSources,
  normalizeEvent
};
