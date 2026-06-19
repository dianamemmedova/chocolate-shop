export interface OrderItem {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userEmail: string;
  items: OrderItem[];
  total: number;
  deliveryType: 'pickup' | 'delivery';
  fullName: string;
  phone: string;
  address: string;
  createdAt: string;
}