const mongoose = require('mongoose');
const Event = require('../models/Event');

const getEvents = async (req, res, next) => {
  try {
    const { city, keyword, status, fromDate, toDate } = req.query;

    const query = {};

    if (city) {
      query.city = city;
    }

    if (status) {
      query.status = status;
    }

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { venueName: { $regex: keyword, $options: 'i' } },
        { category: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (fromDate || toDate) {
      query.dateTime = {};
      if (fromDate) {
        query.dateTime.$gte = new Date(fromDate);
      }
      if (toDate) {
        query.dateTime.$lte = new Date(toDate);
      }
    }

    const events = await Event.find(query)
      .sort({ dateTime: 1 })
      .populate('importedBy', 'name email');

    res.status(200).json({ success: true, data: events });
  } catch (error) {
    next(error);
  }
};

const getEventById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid event ID' });
    }

    const event = await Event.findById(id).populate('importedBy', 'name email');

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    res.status(200).json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

const importEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { importNotes = '' } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid event ID' });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    event.status = 'imported';
    event.importedAt = new Date();
    event.importedBy = req.user._id;
    event.importNotes = importNotes;

    await event.save();

    res.status(200).json({
      success: true,
      message: 'Event imported successfully',
      data: event
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEvents,
  getEventById,
  importEvent
};
