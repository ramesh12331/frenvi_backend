const Event = require('../models/Event');

const getEventCounts = async (req, res) => {
    try {
        const all = await Event.countDocuments();
        const accepted = await Event.countDocuments({ status: 'accepted' });
        const ongoing = await Event.countDocuments({ status: 'ongoing' });
        const completed = await Event.countDocuments({ status: 'completed' });

        res.status(200).json({ all, accepted, ongoing, completed });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { getEventCounts };
