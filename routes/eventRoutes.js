// const express = require('express');
// const router = express.Router();
// const upload = require('../middlewares/multerConfig');
// const { createEvent, getEvents, getEventById } = require('../controllers/eventController');

// router.post('/create', upload.single('image'), createEvent);

// router.get('/', getEvents);
// router.get('/:id', getEventById);

// module.exports = router;

// ***************

const express = require('express');
const router = express.Router();
const upload = require('../middlewares/multerConfig');
const { createEvent, getEvents, getEventById } = require('../controllers/eventController');
const { getEventCounts } = require('../controllers/eventCountsController');

// Create event with image upload
router.post('/create', upload.single('image'), createEvent);

// Get all events
router.get('/', getEvents);

// Get single event by ID
router.get('/:id', getEventById);

// Get event counts (for NavBar)
router.get('/counts', getEventCounts);

module.exports = router;
    
