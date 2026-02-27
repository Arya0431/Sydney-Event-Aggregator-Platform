const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('../models/Event');

dotenv.config();

const seedEvents = [
  {
    title: 'Sydney Harbour Sunset Jazz Cruise',
    dateTime: new Date('2026-03-14T18:30:00.000Z'),
    venueName: 'Darling Harbour Wharf',
    venueAddress: 'Darling Harbour, Sydney NSW',
    city: 'Sydney',
    description: 'Live jazz, dinner, and panoramic harbour views for a relaxed evening on the water.',
    category: 'Music',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7',
    sourceName: 'Seed Data',
    originalUrl: 'https://example.com/events/harbour-jazz-cruise',
    lastScrapedAt: new Date(),
    status: 'new'
  },
  {
    title: 'Tech Careers Expo Sydney',
    dateTime: new Date('2026-04-02T00:00:00.000Z'),
    venueName: 'International Convention Centre',
    venueAddress: '14 Darling Dr, Sydney NSW 2000',
    city: 'Sydney',
    description: 'Meet leading employers, attend product demos, and join practical sessions for software careers.',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
    sourceName: 'Seed Data',
    originalUrl: 'https://example.com/events/tech-careers-expo-sydney',
    lastScrapedAt: new Date(),
    status: 'updated'
  },
  {
    title: 'Weekend Food Trail - Newtown',
    dateTime: new Date('2026-03-21T03:00:00.000Z'),
    venueName: 'Newtown Station',
    venueAddress: 'Newtown NSW 2042',
    city: 'Sydney',
    description: 'A guided walk through local eateries featuring curated tasting stops and chef stories.',
    category: 'Food',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    sourceName: 'Seed Data',
    originalUrl: 'https://example.com/events/newtown-food-trail',
    lastScrapedAt: new Date(),
    status: 'imported',
    importedAt: new Date(),
    importNotes: 'Sample imported event from fallback seed data.'
  },
  {
    title: 'Outdoor Cinema at The Rocks',
    dateTime: new Date('2026-03-28T09:30:00.000Z'),
    venueName: 'The Rocks Square',
    venueAddress: 'The Rocks NSW 2000',
    city: 'Sydney',
    description: 'Bring a picnic and enjoy a curated line-up of independent films in an open-air setting.',
    category: 'Entertainment',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba',
    sourceName: 'Seed Data',
    originalUrl: 'https://example.com/events/rocks-outdoor-cinema',
    lastScrapedAt: new Date(),
    status: 'inactive'
  }
];

const run = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is required in environment variables');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Event.deleteMany({ sourceName: 'Seed Data' });
    await Event.insertMany(seedEvents);

    console.log(`Seed complete: inserted ${seedEvents.length} events`);
    process.exit(0);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

run();
