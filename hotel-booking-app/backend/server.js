const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Hotel = require('./models/Hotel');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/hotel-booking', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// --- Middleware ---
app.use(cors());
app.use(express.json());

// Add a logger to see all incoming requests
app.use((req, res, next) => {
  console.log(`Request received: ${req.method} ${req.originalUrl}`);
  next();
});

// --- API Routes ---
app.get('/api/hotels', async (req, res) => {
  try {
    console.log('GET /api/hotels hit. Fetching hotels from database.');
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (error) {
    console.error('Error fetching hotels:', error);
    res.status(500).json({ message: 'Error fetching hotels' });
  }
});

app.get('/api/hotels/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`GET /api/hotels/${id} hit.`);
    const hotel = await Hotel.findById(id);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ message: 'Hotel not found' });
    }
  } catch (error) {
    console.error('Error fetching hotel:', error);
    res.status(500).json({ message: 'Error fetching hotel' });
  }
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});2