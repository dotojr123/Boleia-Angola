import { Ride } from './types';

export const CITIES = [
  "Luanda",
  "Benguela",
  "Huambo",
  "Lubango",
  "Lobito",
  "Malanje",
  "Namibe",
  "Cabinda",
  "Soyo",
  "Sumbe"
];

export const MOCK_RIDES: Ride[] = [
  {
    id: '1',
    driver: {
      id: 'd1',
      name: 'Paulo João',
      rating: 4.8,
      reviewsCount: 124,
      avatarUrl: 'https://picsum.photos/seed/user1/100/100',
      isVerified: true
    },
    origin: 'Luanda',
    destination: 'Benguela',
    date: '2023-11-15',
    time: '08:00',
    price: 8000,
    currency: 'Kz',
    availableSeats: 3,
    duration: '7h 30m',
    stops: ['Sumbe', 'Lobito']
  },
  {
    id: '2',
    driver: {
      id: 'd2',
      name: 'Maria Costa',
      rating: 4.9,
      reviewsCount: 45,
      avatarUrl: 'https://picsum.photos/seed/user2/100/100',
      isVerified: true
    },
    origin: 'Luanda',
    destination: 'Huambo',
    date: '2023-11-15',
    time: '06:30',
    price: 12000,
    currency: 'Kz',
    availableSeats: 2,
    duration: '9h 15m',
    stops: ['Dondo']
  },
  {
    id: '3',
    driver: {
      id: 'd3',
      name: 'Carlos Manuel',
      rating: 4.5,
      reviewsCount: 12,
      avatarUrl: 'https://picsum.photos/seed/user3/100/100',
      isVerified: false
    },
    origin: 'Benguela',
    destination: 'Luanda',
    date: '2023-11-16',
    time: '14:00',
    price: 7500,
    currency: 'Kz',
    availableSeats: 4,
    duration: '7h 30m',
    stops: ['Lobito']
  },
  {
    id: '4',
    driver: {
      id: 'd4',
      name: 'Ana Silva',
      rating: 5.0,
      reviewsCount: 8,
      avatarUrl: 'https://picsum.photos/seed/user4/100/100',
      isVerified: true
    },
    origin: 'Lubango',
    destination: 'Namibe',
    date: '2023-11-16',
    time: '09:00',
    price: 3000,
    currency: 'Kz',
    availableSeats: 1,
    duration: '2h 15m',
    stops: []
  }
];