import { Product, Worker, ProjectPlan, Contractor } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Premium Cement', category: 'Materials', price: 450, unit: 'bag', image: 'https://picsum.photos/seed/cement-bag-construction/400/300', dealer: 'UltraBuild Supplies' },
  { id: 'p2', name: 'TMT Steel Bars', category: 'Structural', price: 5500, unit: 'bundle', image: 'https://picsum.photos/seed/steel-rebar-construction/400/300', dealer: 'IronCore Metals' },
  { id: 'p3', name: 'Red Clay Bricks', category: 'Materials', price: 8, unit: 'piece', image: 'https://picsum.photos/seed/red-bricks-pile/400/300', dealer: 'TerraCotta Works' },
  { id: 'p4', name: 'Teak Wood Flooring', category: 'Finishing', price: 2500, unit: 'sqm', image: 'https://picsum.photos/seed/wood-flooring-texture/400/300', dealer: 'NatureStep Floors' },
];

export const MOCK_WORKERS: Worker[] = [
  { id: 'w1', name: 'Rajesh Kumar', specialty: 'Masonry', rating: 4.8, hourlyRate: 400, image: 'https://picsum.photos/seed/indian-worker-1/400/400', availability: true },
  { id: 'w2', name: 'Sunita Devi', specialty: 'Electrical', rating: 4.9, hourlyRate: 600, image: 'https://picsum.photos/seed/indian-worker-2/400/400', availability: true },
  { id: 'w3', name: 'Arjun Singh', specialty: 'Plumbing', rating: 4.7, hourlyRate: 500, image: 'https://picsum.photos/seed/indian-worker-3/400/400', availability: false },
  { id: 'w4', name: 'Sanjay Verma', specialty: 'Carpentry', rating: 4.6, hourlyRate: 450, image: 'https://picsum.photos/seed/indian-worker-4/400/400', availability: true },
];

export const MOCK_PLANS: ProjectPlan[] = [
  { id: 'pl1', title: 'Modern Indian Villa', description: '2-story contemporary villa with open floor plan and traditional accents.', imageUrl: 'https://picsum.photos/seed/indian-villa/800/600', category: 'Residential' },
  { id: 'pl2', title: 'Industrial Warehouse', description: 'Large scale storage facility with reinforced structure.', imageUrl: 'https://picsum.photos/seed/indian-factory/800/600', category: 'Commercial' },
  { id: 'pl3', title: 'Traditional Haveli Style', description: 'Sustainable living space with courtyard integration.', imageUrl: 'https://picsum.photos/seed/indian-haveli/800/600', category: 'Residential' },
];

export const MOCK_CONTRACTORS: Contractor[] = [
  { id: 'c1', name: 'Amit Sharma', companyName: 'BuildRight Solutions', specialty: 'Full Construction', rating: 4.9, projectsCompleted: 45, image: 'https://picsum.photos/seed/contractor1/400/400', availability: true },
  { id: 'c2', name: 'Priya Patel', companyName: 'EcoBuild Designs', specialty: 'Sustainable Housing', rating: 4.8, projectsCompleted: 32, image: 'https://picsum.photos/seed/contractor2/400/400', availability: true },
  { id: 'c3', name: 'Vikram Singh', companyName: 'Singh & Sons Construction', specialty: 'Commercial Infrastructure', rating: 4.7, projectsCompleted: 58, image: 'https://picsum.photos/seed/contractor3/400/400', availability: false },
];
