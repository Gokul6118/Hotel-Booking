import axios from 'axios';
import { Hotel } from './hotel';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const getHotels = async (): Promise<Hotel[]> => {
  const response = await apiClient.get('/hotels');
  return response.data;
};

export const getHotelById = async (id: string): Promise<Hotel> => {
  const response = await apiClient.get(`/hotels/${id}`);
  return response.data;
};