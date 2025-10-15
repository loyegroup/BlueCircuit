export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'phones' | 'laptops' | 'accessories';
  brand: string;
  image: string;
  stock: number;
  description?: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Admin {
  email: string;
  password: string;
}
