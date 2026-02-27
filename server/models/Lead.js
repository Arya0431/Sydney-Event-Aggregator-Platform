const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    consent: { type: Boolean, required: true },
    sourceUrl: { type: String, default: '' }
  },
  {
    timestamps: true
  }
);

leadSchema.index({ event: 1, email: 1 }, { unique: true });

module.exports = mongoose.model('Lead', leadSchema);
