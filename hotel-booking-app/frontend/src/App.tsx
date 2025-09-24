import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './HomePage';
import HotelDetailsPage from './HotelDetailsPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        <header className="bg-white shadow">
          <div className="container mx-auto px-6 py-4">
            <h1 className="text-3xl font-bold text-gray-800">Hotel Booking</h1>
          </div>
        </header>
        <main className="container mx-auto px-6 py-6">
          <Routes>
          
            <Route path="/" element={<HomePage />} />
            <Route path="/hotel/:id" element={<HotelDetailsPage />} />
          
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
