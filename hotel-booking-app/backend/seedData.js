const mongoose = require('mongoose');
const Hotel = require('./src/models/Hotel');

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/hotel-booking', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB for seeding'))
.catch(err => console.error('MongoDB connection error:', err));

const hotels = [
  // Chennai Hotels
  {
    name: 'Taj Coromandel Chennai',
    address: '37, Mahatma Gandhi Road, Nungambakkam, Chennai, Tamil Nadu 600034',
    description: 'Luxury 5-star hotel in the heart of Chennai, offering world-class amenities and exceptional service. Perfect for business and leisure travelers.',
    imageUrl: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 8500 },
      { name: 'Executive Suite', price: 15000 },
      { name: 'Presidential Suite', price: 25000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 8500, max: 25000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-08-01', to: '2024-08-15' },
      { from: '2024-09-01', to: '2024-09-10' }
    ],
    location: { lat: 13.0827, lng: 80.2707 }
  },
  {
    name: 'ITC Grand Chola',
    address: '63, Mount Road, Guindy, Chennai, Tamil Nadu 600032',
    description: 'A magnificent luxury hotel inspired by the grandeur of the Chola dynasty. Features stunning architecture and world-class facilities.',
    imageUrl: 'https://images.pexels.com/photos/261106/pexels-photo-261106.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Superior Room', price: 12000 },
      { name: 'Executive Club Room', price: 18000 },
      { name: 'Grand Presidential Suite', price: 35000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Butler Service'],
    capacity: { min: 1, max: 6 },
    priceRange: { min: 12000, max: 35000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-07-20', to: '2024-08-30' }
    ],
    location: { lat: 13.0067, lng: 80.2206 }
  },
  {
    name: 'The Leela Palace Chennai',
    address: '175, Sathyadev Avenue, MRC Nagar, Raja Annamalaipuram, Chennai, Tamil Nadu 600028',
    description: 'Elegant palace-style hotel offering luxury accommodations with stunning views of the Bay of Bengal. Perfect for discerning travelers.',
    imageUrl: 'https://images.pexels.com/photos/261105/pexels-photo-261105.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 14000 },
      { name: 'Executive Suite', price: 22000 },
      { name: 'Royal Suite', price: 40000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Beach Access', 'Multiple Restaurants', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 14000, max: 40000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-10-01', to: '2024-12-20' }
    ],
    location: { lat: 13.0049, lng: 80.2538 }
  },
  // Mumbai Hotels
  {
    name: 'Taj Mahal Palace Mumbai',
    address: 'Apollo Bunder, Mumbai, Maharashtra 400001',
    description: 'Iconic luxury hotel overlooking the Gateway of India. A symbol of Mumbai\'s heritage and hospitality excellence.',
    imageUrl: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Heritage Room', price: 18000 },
      { name: 'Palace Suite', price: 35000 },
      { name: 'Taj Suite', price: 50000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 18000, max: 50000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-08-01', to: '2024-08-15' }
    ],
    location: { lat: 18.9217, lng: 72.8347 }
  },
  {
    name: 'The Oberoi Mumbai',
    address: 'Nariman Point, Mumbai, Maharashtra 400021',
    description: 'Luxury hotel with stunning views of the Arabian Sea. Offers world-class service and elegant accommodations.',
    imageUrl: 'https://images.pexels.com/photos/261106/pexels-photo-261106.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 22000 },
      { name: 'Executive Suite', price: 40000 },
      { name: 'Presidential Suite', price: 60000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Butler Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 22000, max: 60000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-09-01', to: '2024-09-30' }
    ],
    location: { lat: 18.9226, lng: 72.8347 }
  },
  // Delhi Hotels
  {
    name: 'The Leela Palace New Delhi',
    address: 'Diplomatic Enclave, Chanakyapuri, New Delhi, Delhi 110023',
    description: 'Palace-style luxury hotel in the heart of Delhi\'s diplomatic area. Offers royal hospitality and modern amenities.',
    imageUrl: 'https://images.pexels.com/photos/261105/pexels-photo-261105.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 25000 },
      { name: 'Executive Suite', price: 45000 },
      { name: 'Royal Suite', price: 75000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 25000, max: 75000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-10-01', to: '2024-12-20' }
    ],
    location: { lat: 28.6139, lng: 77.2090 }
  },
  {
    name: 'Taj Palace New Delhi',
    address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi, Delhi 110021',
    description: 'Elegant luxury hotel with beautiful gardens and world-class dining. Perfect for business and leisure travelers.',
    imageUrl: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Superior Room', price: 20000 },
      { name: 'Executive Club Room', price: 35000 },
      { name: 'Grand Presidential Suite', price: 65000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Butler Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 20000, max: 65000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-08-15', to: '2024-09-30' }
    ],
    location: { lat: 28.6139, lng: 77.2090 }
  },
  // Bangalore Hotels
  {
    name: 'The Oberoi Bengaluru',
    address: '37-39, MG Road, Bengaluru, Karnataka 560001',
    description: 'Luxury hotel in the heart of Bangalore\'s business district. Offers sophisticated accommodations and exceptional service.',
    imageUrl: 'https://images.pexels.com/photos/261106/pexels-photo-261106.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 15000 },
      { name: 'Executive Suite', price: 28000 },
      { name: 'Presidential Suite', price: 45000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 15000, max: 45000 },
    swimmingPool: true,
    theatre: false,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-09-01', to: '2024-10-15' }
    ],
    location: { lat: 12.9716, lng: 77.5946 }
  },
  // Hyderabad Hotels
  {
    name: 'Taj Falaknuma Palace',
    address: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
    description: 'Historic palace hotel offering royal luxury and heritage charm. Experience the grandeur of the Nizam era.',
    imageUrl: 'https://images.pexels.com/photos/261105/pexels-photo-261105.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Heritage Room', price: 30000 },
      { name: 'Palace Suite', price: 55000 },
      { name: 'Royal Suite', price: 85000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Butler Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 30000, max: 85000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-10-01', to: '2024-12-20' }
    ],
    location: { lat: 17.3850, lng: 78.4867 }
  },
  // Kolkata Hotels
  {
    name: 'The Oberoi Grand Kolkata',
    address: '15, Jawaharlal Nehru Road, Kolkata, West Bengal 700013',
    description: 'Historic luxury hotel in the heart of Kolkata. Combines colonial charm with modern amenities.',
    imageUrl: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
    rooms: [
      { name: 'Deluxe Room', price: 12000 },
      { name: 'Executive Suite', price: 22000 },
      { name: 'Grand Suite', price: 35000 }
    ],
    amenities: ['Swimming Pool', 'Air Conditioning', 'Spa & Wellness', 'Fitness Center', 'Multiple Restaurants', 'Business Center', 'Concierge Service'],
    capacity: { min: 1, max: 4 },
    priceRange: { min: 12000, max: 35000 },
    swimmingPool: true,
    theatre: true,
    ac: true,
    parking: true,
    availability: [
      { from: '2024-08-01', to: '2024-09-15' }
    ],
    location: { lat: 22.5726, lng: 88.3639 }
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Hotel.deleteMany({});
    console.log('Cleared existing hotel data');

    // Insert new data
    const result = await Hotel.insertMany(hotels);
    console.log(`Successfully seeded ${result.length} hotels across India`);

    // Close connection
    mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
};

seedDatabase(); 