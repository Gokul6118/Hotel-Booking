import React from 'react';
import { Link } from 'react-router-dom';
import { Hotel } from './hotel';

interface HotelCardProps {
  hotel: Hotel;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  const handleGetDirections = () => {
    const { lat, lng } = hotel.location;
    const address = encodeURIComponent(hotel.address);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${address}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        className="w-full h-48 object-cover" 
        src={hotel.imageUrl} 
        alt={hotel.name}
        onError={(e) => {
          e.currentTarget.src = 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800';
        }}
      />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{hotel.name}</h3>
        <p className="text-gray-600 mb-4">{hotel.address}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-green-600 font-semibold">
            ₹{hotel.priceRange.min} - ₹{hotel.priceRange.max}
          </span>
          <span className="text-sm text-gray-500">per night</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
              +{hotel.amenities.length - 3} more
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <Link 
            to={`/hotel/${hotel._id}`}
            className="flex-1 bg-blue-500 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={handleGetDirections}
            className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
            title="Get Directions"
          >
            🗺️ Directions
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;