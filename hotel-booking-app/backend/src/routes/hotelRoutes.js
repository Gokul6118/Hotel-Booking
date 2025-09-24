import express from 'express';
import { getAllHotels, getHotelById } from '../controllers/hotelController.js';

const router = express.Router();

// @route   GET /api/hotels
router.get('/', getAllHotels);

// @route   GET /api/hotels/:id
router.get('/:id', getHotelById);

export default router;