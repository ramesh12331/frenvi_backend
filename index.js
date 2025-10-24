const express = require('express');
const dotEnv = require('dotenv');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes')

const app = express();
dotEnv.config();

const PORT = 3000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MONGO DB CONNECTED SUCCESSFULLY"))
    .catch((error) => console.log(error));

// Middleware
app.use(express.json());

// Routes
app.use('/user', userRoutes);
app.use('/event', eventRoutes);

app.use('/uploads', express.static('uploads'));


app.get('/home', (req, res) => {
    res.send("<h1>Well Come To FRENVI</h1>");
});

// Server started
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
