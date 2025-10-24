const Event = require('../models/Event');

// Create new Event
const createEvent = async (req, res) => {
    // const { image, address, date, startTime, endTime, payAmount } = req.body;
    const { address, date, startTime, endTime, payAmount } = req.body;
    const image = req.file ? req.file.path : null;
    try {
        const newEvent = new Event({
            image,
            address,
            date,
            startTime,
            endTime,
            payAmount
        });

        await newEvent.save();
        res.status(201).json({ message: "Event created successfully", event: newEvent });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get all events
const getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ createdAt: -1 });
        res.status(200).json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get single event by ID
const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ error: "Event not found" });
        res.status(200).json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { createEvent, getEvents, getEventById };
