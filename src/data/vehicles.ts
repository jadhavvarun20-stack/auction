export interface Vehicle {
  id: number;
  image: string;
  alt: string;
  tag: string;
  name: string;
  year: string;
  price: string;
}

export const vehicles: Vehicle[] = [
  { id: 1, image: '/images/feat1.svg', alt: 'Mercedes-Benz C-Class', tag: 'Featured',   name: 'Mercedes-Benz C-Class',     year: '2022 · 22,000 km · Diesel', price: '₹34,00,000' },
  { id: 2, image: '/images/feat2.svg', alt: 'Audi Q5 Premium Plus',   tag: 'Hot Deal',   name: 'Audi Q5 Premium Plus',       year: '2021 · 35,000 km · Petrol', price: '₹42,50,000' },
  { id: 3, image: '/images/feat3.svg', alt: 'Toyota Camry Hybrid',    tag: 'Best Value', name: 'Toyota Camry Hybrid',        year: '2023 · 8,000 km · Hybrid',  price: '₹28,00,000' },
  { id: 4, image: '/images/feat4.svg', alt: 'Land Rover Defender 110',tag: 'Rare Find',  name: 'Land Rover Defender 110',    year: '2022 · 15,000 km · Diesel', price: '₹85,00,000' },
  { id: 5, image: '/images/feat5.svg', alt: 'Kia Seltos GTX Plus',    tag: 'Popular',    name: 'Kia Seltos GTX Plus',        year: '2023 · 5,000 km · Petrol',  price: '₹16,50,000' },
];
