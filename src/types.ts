export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  dealer: string;
}

export interface Worker {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  hourlyRate: number;
  image: string;
  availability: boolean;
  phone?: string;
}

export interface ProjectPlan {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  details?: string;
  specifications?: {
    area: string;
    floors: string;
    rooms: string;
    estimatedCost: string;
  };
}

export type UserRole = 'admin' | 'customer' | 'worker' | 'contractor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  company?: string;
}

export type BookingStatus = 'pending' | 'accepted' | 'rejected';

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  providerId: string; // worker or contractor id
  providerName: string;
  providerType: 'worker' | 'contractor';
  status: BookingStatus;
  date: string;
  details?: string;
}

export interface Notification {
  id: string;
  userId: string; // recipient
  title: string;
  message: string;
  type: 'booking_request' | 'booking_response' | 'system';
  read: boolean;
  timestamp: string;
  relatedId?: string; // booking id
}

export interface Contractor {
  id: string;
  name: string;
  companyName: string;
  specialty: string;
  rating: number;
  projectsCompleted: number;
  image: string;
  availability: boolean;
  phone?: string;
}

export interface Order {
  id: string;
  type: 'product' | 'worker' | 'contractor';
  itemId: string;
  quantity: number;
  status: 'pending' | 'confirmed' | 'delivered';
  date: string;
}
