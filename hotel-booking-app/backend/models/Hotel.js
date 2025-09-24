const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true }
});

const availabilitySchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true }
});

const capacitySchema = new mongoose.Schema({
  min: { type: Number, required: true },
  max: { type: Number, required: true }
});

const priceRangeSchema = new mongoose.Schema({
  min: { type: Number, required: true },
  max: { type: Number, required: true }
});

const locationSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true }
});

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  rooms: [roomSchema],
  amenities: [{ type: String }],
  capacity: capacitySchema,
  priceRange: priceRangeSchema,
  swimmingPool: { type: Boolean, default: false },
  theatre: { type: Boolean, default: false },
  ac: { type: Boolean, default: false },
  parking: { type: Boolean, default: false },
  availability: [availabilitySchema],
  location: locationSchema
}, {
  timestamps: true
});

module.exports = mongoose.model('Hotel', hotelSchema); 