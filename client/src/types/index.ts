export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
  displayOrder: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}
