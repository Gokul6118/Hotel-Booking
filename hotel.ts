export interface Room {
  name: string;
  price: number;
}

export interface Hotel {
  _id: string;
  name: string;
  address: string;
  imageUrl: string;
  rooms: Room[];
}