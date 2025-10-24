const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    image: {
        type: String, // Will store image URL or path
        required: false
    },
    address: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    payAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['accepted', 'ongoing', 'completed'],
        default: 'ongoing' // default status when event is created
    }
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);
module.exports = Event;
