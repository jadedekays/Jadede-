export interface ColorVariant {
  name: string;
  hex: string;
  image: string;
}

export type Category = 'hoodies' | 'bottoms' | 'sets' | 'limited';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  description: string;
  details: string[];
  variants: ColorVariant[];
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  stockCount?: number;
}

export interface CartItem extends Product {
  selectedColor: ColorVariant;
  selectedSize: string;
  quantity: number;
}
