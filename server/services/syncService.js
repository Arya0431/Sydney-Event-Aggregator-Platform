const Event = require('../models/Event');

const hasEventChanged = (existingEvent, incomingEvent) => {
  const comparableFields = [
    'title',
    'dateTime',
    'venueName',
    'venueAddress',
    'city',
    'description',
    'category',
    'imageUrl',
    'sourceName'
  ];

  return comparableFields.some((field) => {
    if (field === 'dateTime') {
      return new Date(existingEvent.dateTime).getTime() !== new Date(incomingEvent.dateTime).getTime();
    }
    return String(existingEvent[field] || '') !== String(incomingEvent[field] || '');
  });
};

const syncEvents = async (scrapedEvents) => {
  const now = new Date();
  const incomingUrlSet = new Set(scrapedEvents.map((event) => event.originalUrl));

  let createdCount = 0;
  let updatedCount = 0;

  for (const scrapedEvent of scrapedEvents) {
    const existing = await Event.findOne({ originalUrl: scrapedEvent.originalUrl });

    if (!existing) {
      await Event.create({
        ...scrapedEvent,
        status: 'new',
        lastScrapedAt: now
      });
      createdCount += 1;
      continue;
    }

    const changed = hasEventChanged(existing, scrapedEvent);

    if (changed) {
      existing.title = scrapedEvent.title;
      existing.dateTime = scrapedEvent.dateTime;
      existing.venueName = scrapedEvent.venueName;
      existing.venueAddress = scrapedEvent.venueAddress;
      existing.city = scrapedEvent.city;
      existing.description = scrapedEvent.description;
      existing.category = scrapedEvent.category;
      existing.imageUrl = scrapedEvent.imageUrl;
      existing.sourceName = scrapedEvent.sourceName;
      existing.lastScrapedAt = now;

      if (existing.status !== 'imported') {
        existing.status = 'updated';
      }

      await existing.save();
      updatedCount += 1;
    } else {
      existing.lastScrapedAt = now;
      await existing.save();
    }
  }

  const inactiveResult = await Event.updateMany(
    {
      originalUrl: { $nin: Array.from(incomingUrlSet) },
      status: { $ne: 'inactive' }
    },
    {
      $set: {
        status: 'inactive',
        lastScrapedAt: now
      }
    }
  );

  return {
    totalScraped: scrapedEvents.length,
    createdCount,
    updatedCount,
    inactiveCount: inactiveResult.modifiedCount || 0
  };
};

module.exports = {
  syncEvents
};
