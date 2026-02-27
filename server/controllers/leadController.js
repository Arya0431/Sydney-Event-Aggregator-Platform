const mongoose = require('mongoose');
const Lead = require('../models/Lead');
const Event = require('../models/Event');

const createLead = async (req, res, next) => {
  try {
    const { eventId, email, consent, sourceUrl = '' } = req.body;

    if (!eventId || !email || typeof consent !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'eventId, email, and consent are required'
      });
    }

    if (!consent) {
      return res.status(400).json({
        success: false,
        message: 'User consent is required'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ success: false, message: 'Invalid event ID' });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const existingLead = await Lead.findOne({ event: eventId, email: email.toLowerCase() });

    if (existingLead) {
      return res.status(200).json({
        success: true,
        message: 'Lead already exists for this event and email',
        data: existingLead
      });
    }

    const lead = await Lead.create({
      event: eventId,
      email,
      consent,
      sourceUrl
    });

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createLead };
