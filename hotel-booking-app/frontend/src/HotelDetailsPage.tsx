import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getHotelById } from './hotelApi';
import { Hotel } from './hotel';
import Map from './Map';

const HotelDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHotelDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getHotelById(id);
        setHotel(data);
      } catch (err) {
        console.error("Error fetching hotel details:", err);
        setError('Failed to fetch hotel details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchHotelDetails();
  }, [id]);

  const handleGetDirections = () => {
    if (!hotel) return;
    const { lat, lng } = hotel.location;
    const address = encodeURIComponent(hotel.address);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${address}`;
    window.open(url, '_blank');
  };

  if (loading) return <p className="text-center mt-8">Loading hotel details...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">{error}</p>;
  if (!hotel) return <p className="text-center mt-8">Hotel not found.</p>;

  const mapCenter = hotel.location ? { lat: hotel.location.lat, lng: hotel.location.lng } : { lat: 13.0827, lng: 80.2707 };
  const markers = hotel.location ? [{ lat: hotel.location.lat, lng: hotel.location.lng, label: hotel.name }] : [];

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-4">
        <Link to="/" className="text-blue-500 hover:underline">&larr; Back to all hotels</Link>
      </div>
      <div className="mb-8">
        <Map center={mapCenter} markers={markers} zoom={15} />
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img 
          className="w-full h-96 object-cover" 
          src={hotel.imageUrl} 
          alt={hotel.name}
          onError={(e) => {
            e.currentTarget.src = 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{hotel.name}</h1>
              <p className="text-gray-600 text-lg mb-4">{hotel.address}</p>
            </div>
            <button
              onClick={handleGetDirections}
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
              title="Get Directions"
            >
              🗺️ Get Directions
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">About this hotel</h2>
            <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Amenities</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {hotel.amenities && hotel.amenities.length > 0 ? (
                  hotel.amenities.map((amenity, index) => (
                    <li key={index}>{amenity}</li>
                  ))
                ) : (
                  <li>No amenities listed for this hotel.</li>
                )}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-3">Details</h2>
              <div className="space-y-2 text-gray-700">
                {hotel.capacity ? (
                  <p><strong>Capacity:</strong> {hotel.capacity.min} - {hotel.capacity.max} guests</p>
                ) : null}
                <p><strong>Price Range:</strong> ₹{hotel.priceRange.min} - ₹{hotel.priceRange.max} per night</p>
                <p><strong>Swimming Pool:</strong> {hotel.swimmingPool ? 'Available' : 'Not available'}</p>
                <p><strong>Theatre:</strong> {hotel.theatre ? 'Available' : 'Not available'}</p>
                <p><strong>AC:</strong> {hotel.ac ? 'Available' : 'Not available'}</p>
                <p><strong>Parking:</strong> {hotel.parking ? 'Available' : 'Not available'}</p>
                {hotel.availability && hotel.availability.length > 0 ? (
                  <>
                    <p><strong>Available Dates:</strong></p>
                    <ul className="list-disc list-inside ml-4">
                      {hotel.availability.map((period, index) => (
                        <li key={index}>
                          {new Date(period.from).toLocaleDateString()} - {new Date(period.to).toLocaleDateString()}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Available Rooms</h2>
            <div className="divide-y divide-gray-200 border rounded-lg">
              {hotel.rooms.map((room, index) => (
                <div key={index} className="p-4 flex justify-between items-center">
                  <p className="text-lg font-medium">{room.name}</p>
                  <p className="text-xl font-semibold text-green-600">₹{room.price} <span className="text-sm text-gray-500 font-normal">/ night</span></p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button className="bg-green-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-600 transition-colors text-lg">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetailsPage;