export interface Testimonial {
  id: number;
  name: string;
  location: string;
  stars: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Mumbai, Maharashtra',
    stars: 5,
    text: 'I bought a Toyota Fortuner at ₹4 lakhs below market price! The process was completely transparent and the vehicle was exactly as described. Highly recommended!',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Dealer, New Delhi',
    stars: 5,
    text: "As a dealer, I've sold 15+ vehicles through AutoBid. The platform brings genuine buyers and the payment security gives me complete peace of mind.",
  },
  {
    id: 3,
    name: 'Arjun Mehta',
    location: 'Bangalore, Karnataka',
    stars: 4.5,
    text: 'The real-time bidding feature is incredible. I was nervous about my first auction but the UI is so intuitive. Won a BMW 3 Series at a great price!',
  },
  {
    id: 4,
    name: 'Sunita Patel',
    location: 'Banking Professional, Ahmedabad',
    stars: 5,
    text: 'Our bank uses AutoBid to auction repossessed vehicles. The platform has increased our recovery rates by 30% while ensuring compliance. Excellent service!',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    location: 'Jaipur, Rajasthan',
    stars: 5,
    text: 'Customer support is outstanding. Had a query at 2 AM and got a response within minutes. The entire transaction for my Hyundai Creta was seamless.',
  },
];
