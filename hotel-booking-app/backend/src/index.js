import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// A simple test route
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running!' });
});

// TODO: Add API routes here

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Note: To use ES6 modules (import/export), you need to add "type": "module"
// to your package.json or use require statements instead.
// For this example, I've added it to the package.json above.
