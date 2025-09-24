import React, { useState, useEffect } from 'react';
import { getHotels } from './hotelApi';
import { Hotel } from './hotel';
import HotelCard from './HotelCard';
import Map from './Map';

const defaultCenter = { lat: 23.5937, lng: 78.9629 }; // Center of India

const HomePage = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const data = await getHotels();
        setHotels(data);
      } catch (err) {
        console.error("Error fetching hotels:", err);
        setError('Failed to fetch hotels. Is the backend server running? Check the console for more details.');
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter(hotel =>
    hotel.name.toLowerCase().includes(search.toLowerCase()) ||
    hotel.address.toLowerCase().includes(search.toLowerCase())
  );

  // Calculate map center: use first hotel or default to India center
  const mapCenter = filteredHotels.length > 0 && filteredHotels[0].location
    ? { lat: filteredHotels[0].location.lat, lng: filteredHotels[0].location.lng }
    : defaultCenter;

  const markers = filteredHotels.map(hotel => ({
    lat: hotel.location.lat,
    lng: hotel.location.lng,
    label: hotel.name,
  }));

  if (loading) return <p className="text-center mt-8">Loading hotels...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Luxury Hotels Across India</h2>
        <input
          type="text"
          placeholder="Search hotels by name or address..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg shadow-sm"
        />
      </div>
      <div className="mb-8">
        <Map center={mapCenter} markers={markers} zoom={5} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((hotel) => (
          <HotelCard key={hotel._id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;