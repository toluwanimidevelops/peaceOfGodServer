import mongoose from "mongoose";
import Event from "../models/eventSchema.js"; // adjust to your path

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create Event (Admin)
export const createEvent = async (req, res) => {
  try {
    const {
      image,
      title,
      location,
      isFree,
      rsvpUrl,
      about,
      guests,
      date,
      time,
      expect,
      isPublished,
    } = req.body;

    if (!image || !title || !location || !about || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const newEvent = new Event.create({
      image,
      title,
      location,
      isFree,
      rsvpUrl,
      about,
      guests,
      date,
      time,
      expect,
      isPublished,
      publishedAt: isPublished ? new Date() : undefined,
    });

    

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: newEvent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all published events (Users)
export const getEventsUser = async (req, res) => {
  try {
    const events = await Event.find({ isPublished: true });

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all events (Admin)
export const getAllEventsAdmin = async (req, res) => {
  try {
    const events = await Event.find();

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Event by ID (Users)
export const getEventByIdUser = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const event = await Event.findById(req.params.id);
    if (!event || !event.isPublished) {
      return res.status(404).json({
        success: false,
        message: "Event not found or not published",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Event by ID (Admin)
export const getEventByIdAdmin = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Event (Admin)
export const updateEventByIdAdmin = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const allowedFields = [
      "image",
      "title",
      "location",
      "isFree",
      "rsvpUrl",
      "about",
      "guests",
      "date",
      "time",
      "expect",
      "isPublished",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field];
      }
    });

    // Set publishedAt the first time the event goes live
    if (event.isPublished && !event.publishedAt) {
      event.publishedAt = new Date();
    }

    await event.save(); // runs schema validators

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Event (Admin)
export const deleteEventByIdAdmin = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
