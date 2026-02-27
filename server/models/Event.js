const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dateTime: { type: Date, required: true },
    venueName: { type: String, default: '' },
    venueAddress: { type: String, default: '' },
    city: { type: String, default: 'Sydney' },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    imageUrl: { type: String, default: '' },
    sourceName: { type: String, required: true },
    originalUrl: { type: String, unique: true, required: true },
    lastScrapedAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['new', 'updated', 'inactive', 'imported'],
      default: 'new'
    },
    importedAt: { type: Date, default: null },
    importedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    importNotes: { type: String, default: '' }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Event', eventSchema);
