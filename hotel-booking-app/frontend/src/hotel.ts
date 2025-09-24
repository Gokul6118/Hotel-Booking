export interface Room {
  name: string;
  price: number;
}

export interface Hotel {
  _id: string;
  name: string;
  address: string;
  imageUrl: string;
  description: string;
  rooms: Room[];
  amenities: string[];
  capacity: {
    min: number;
    max: number;
  };
  availability: {
    from: string;
    to: string;
  }[];
  priceRange: {
    min: number;
    max: number;
  };
  swimmingPool: boolean;
  theatre: boolean;
  ac: boolean;
  parking: boolean;
  location: { lat: number; lng: number };
}
