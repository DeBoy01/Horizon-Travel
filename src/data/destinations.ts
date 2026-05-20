export interface Destination {
  id: string;
  name: string;
  country: string;
  category: string;
  pricePerNight: number;
  currency: string;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
}

export interface Experience {
  id: string;
  title: string;
  location: string;
  duration: string;
  image: string;
  price: number;
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    category: 'beaches',
    pricePerNight: 289,
    currency: '€',
    rating: 4.9,
    reviews: 2847,
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Most Loved',
  },
  {
    id: '2',
    name: 'Ubud',
    country: 'Bali, Indonesia',
    category: 'mountains',
    pricePerNight: 145,
    currency: '€',
    rating: 4.8,
    reviews: 1923,
    image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Trending',
  },
  {
    id: '3',
    name: 'Kyoto',
    country: 'Japan',
    category: 'cities',
    pricePerNight: 210,
    currency: '€',
    rating: 4.9,
    reviews: 3102,
    image: 'https://images.pexels.com/photos/2187605/pexels-photo-2187605.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Editor\'s Pick',
  },
  {
    id: '4',
    name: 'Amalfi Coast',
    country: 'Italy',
    category: 'beaches',
    pricePerNight: 320,
    currency: '€',
    rating: 4.7,
    reviews: 1654,
    image: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '5',
    name: 'Maldives',
    country: 'South Asia',
    category: 'beaches',
    pricePerNight: 580,
    currency: '€',
    rating: 5.0,
    reviews: 987,
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Luxury',
  },
  {
    id: '6',
    name: 'Patagonia',
    country: 'Argentina',
    category: 'mountains',
    pricePerNight: 175,
    currency: '€',
    rating: 4.8,
    reviews: 742,
    image: 'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Adventure',
  },
  {
    id: '7',
    name: 'New York',
    country: 'United States',
    category: 'cities',
    pricePerNight: 390,
    currency: '€',
    rating: 4.6,
    reviews: 5621,
    image: 'https://images.pexels.com/photos/2225442/pexels-photo-2225442.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '8',
    name: 'Black Forest',
    country: 'Germany',
    category: 'cabins',
    pricePerNight: 155,
    currency: '€',
    rating: 4.7,
    reviews: 1089,
    image: 'https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Hidden Gem',
  },
  {
    id: '9',
    name: 'Machu Picchu',
    country: 'Peru',
    category: 'mountains',
    pricePerNight: 195,
    currency: '€',
    rating: 4.9,
    reviews: 2341,
    image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const experiences: Experience[] = [
  {
    id: 'e1',
    title: 'Northern Lights Chase',
    location: 'Tromsø, Norway',
    duration: '3 nights',
    price: 890,
    image: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'e2',
    title: 'Safari Sunrise',
    location: 'Masai Mara, Kenya',
    duration: '5 nights',
    price: 1240,
    image: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'e3',
    title: 'Hot Air Balloon',
    location: 'Cappadocia, Turkey',
    duration: '2 nights',
    price: 540,
    image: 'https://images.pexels.com/photos/1576937/pexels-photo-1576937.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'e4',
    title: 'Reef Snorkeling',
    location: 'Great Barrier Reef, AU',
    duration: '4 nights',
    price: 760,
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'e5',
    title: 'Gondola at Dusk',
    location: 'Venice, Italy',
    duration: '3 nights',
    price: 420,
    image: 'https://images.pexels.com/photos/1796736/pexels-photo-1796736.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'e6',
    title: 'Desert Stargazing',
    location: 'Sahara, Morocco',
    duration: '2 nights',
    price: 380,
    image: 'https://images.pexels.com/photos/1819483/pexels-photo-1819483.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'beaches', label: 'Beaches' },
  { id: 'mountains', label: 'Mountains' },
  { id: 'cities', label: 'Cities' },
  { id: 'cabins', label: 'Cabins' },
];
