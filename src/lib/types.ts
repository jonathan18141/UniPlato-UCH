
export type Role = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'principal' | 'entrada' | 'postre' | 'bebida';
  description: string;
  available: boolean;
  stock: number;
}

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  items: string[];
  total: number;
  status: 'pending' | 'paid' | 'delivered';
  paymentScreenshot?: string;
  createdAt: string;
}
