export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  category: 'SUV' | 'Sedan' | 'Hatchback' | 'Electric' | 'Luxury';
  image: string;
  images: string[];
  color: string;
  owners: number;
  location: string;
  description: string;
  features: string[];
  rating: number;
  certified: boolean;
}

export const mockCars: Car[] = [
  {
    id: '1',
    brand: 'Tesla',
    model: 'Model S',
    year: 2022,
    price: 79999,
    mileage: 12000,
    fuelType: 'Electric',
    transmission: 'Automatic',
    category: 'Electric',
    image: 'tesla-model-s',
    images: ['tesla-model-s', 'luxury-car-interior', 'car-dashboard'],
    color: 'Pearl White',
    owners: 1,
    location: 'San Francisco, CA',
    description: 'Premium electric sedan with autopilot, long range battery, and exceptional performance.',
    features: ['Autopilot', 'Premium Audio', 'Glass Roof', 'Heated Seats', 'Supercharger Access'],
    rating: 4.9,
    certified: true
  },
  {
    id: '2',
    brand: 'BMW',
    model: 'X5 M',
    year: 2021,
    price: 68500,
    mileage: 28000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    category: 'SUV',
    image: 'luxury-suv',
    images: ['luxury-suv', 'suv-interior', 'car-wheels'],
    color: 'Black Sapphire',
    owners: 1,
    location: 'Los Angeles, CA',
    description: 'Powerful luxury SUV with M Sport package and premium features.',
    features: ['M Sport Package', 'Harman Kardon Audio', 'Panoramic Roof', 'Apple CarPlay', '360° Camera'],
    rating: 4.8,
    certified: true
  },
  {
    id: '3',
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2023,
    price: 62000,
    mileage: 8500,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    category: 'Sedan',
    image: 'luxury-sedan',
    images: ['luxury-sedan', 'luxury-car-interior', 'car-dashboard'],
    color: 'Obsidian Black',
    owners: 1,
    location: 'Miami, FL',
    description: 'Sophisticated hybrid sedan with cutting-edge technology and comfort.',
    features: ['MBUX Infotainment', 'Burmester Audio', 'Massage Seats', 'Air Suspension', 'AMG Line'],
    rating: 4.9,
    certified: true
  },
  {
    id: '4',
    brand: 'Audi',
    model: 'Q7',
    year: 2022,
    price: 58900,
    mileage: 15000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    category: 'SUV',
    image: 'audi-suv',
    images: ['audi-suv', 'suv-interior', 'luxury-car-interior'],
    color: 'Glacier White',
    owners: 1,
    location: 'New York, NY',
    description: 'Spacious luxury SUV with Quattro all-wheel drive and advanced safety features.',
    features: ['Quattro AWD', 'Virtual Cockpit', 'B&O Sound', 'Matrix LED', 'Leather Interior'],
    rating: 4.7,
    certified: true
  },
  {
    id: '5',
    brand: 'Porsche',
    model: '911 Carrera',
    year: 2021,
    price: 95000,
    mileage: 18000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    category: 'Luxury',
    image: 'sports-car',
    images: ['sports-car', 'car-dashboard', 'luxury-car-interior'],
    color: 'Guards Red',
    owners: 2,
    location: 'Dallas, TX',
    description: 'Iconic sports car with naturally aspirated engine and manual transmission.',
    features: ['Sport Chrono', 'PASM', 'Sports Exhaust', 'Sport Seats Plus', 'PCM Navigation'],
    rating: 5.0,
    certified: true
  },
  {
    id: '6',
    brand: 'Honda',
    model: 'Civic',
    year: 2022,
    price: 24500,
    mileage: 22000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    category: 'Sedan',
    image: 'sedan-car',
    images: ['sedan-car', 'car-interior', 'car-dashboard'],
    color: 'Sonic Gray',
    owners: 1,
    location: 'Chicago, IL',
    description: 'Reliable and efficient compact sedan with modern features.',
    features: ['Honda Sensing', 'Apple CarPlay', 'Adaptive Cruise', 'Lane Keep Assist', 'Keyless Entry'],
    rating: 4.6,
    certified: false
  },
  {
    id: '7',
    brand: 'Toyota',
    model: 'RAV4 Hybrid',
    year: 2023,
    price: 35800,
    mileage: 9000,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    category: 'SUV',
    image: 'suv-forest',
    images: ['suv-forest', 'suv-interior', 'car-dashboard'],
    color: 'Blueprint',
    owners: 1,
    location: 'Seattle, WA',
    description: 'Efficient hybrid SUV perfect for adventure and daily commuting.',
    features: ['Hybrid System', 'AWD', 'Safety Sense 2.5', 'Smart Entry', 'JBL Audio'],
    rating: 4.7,
    certified: true
  },
  {
    id: '8',
    brand: 'Ford',
    model: 'Mustang Mach-E',
    year: 2023,
    price: 52000,
    mileage: 6500,
    fuelType: 'Electric',
    transmission: 'Automatic',
    category: 'Electric',
    image: 'electric-car',
    images: ['electric-car', 'car-interior', 'car-charging'],
    color: 'Cyber Orange',
    owners: 1,
    location: 'Austin, TX',
    description: 'Electric SUV with impressive range and Mustang-inspired performance.',
    features: ['Extended Range', 'AWD', 'BlueCruise', 'Panoramic Roof', 'B&O Sound'],
    rating: 4.8,
    certified: true
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Verified Buyer',
    image: 'professional-woman',
    rating: 5,
    text: 'Found my dream Tesla in just 2 days! The 3D viewer helped me inspect every detail before visiting. Seamless experience!'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Verified Seller',
    image: 'businessman',
    rating: 5,
    text: 'Sold my BMW within a week at a great price. The AI price estimator was spot on. Highly recommend!'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Verified Buyer',
    image: 'professional-portrait',
    rating: 5,
    text: 'The AI assistant helped me compare 5 different SUVs. Made my decision so much easier. Love this platform!'
  }
];

export const trustBadges = [
  { icon: 'Shield', text: 'Certified Vehicles' },
  { icon: 'Award', text: 'Quality Assured' },
  { icon: 'Users', text: '50K+ Happy Customers' },
  { icon: 'CheckCircle', text: 'Verified Sellers' }
];
