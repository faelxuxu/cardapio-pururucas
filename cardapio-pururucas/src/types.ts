export interface Category {
  id: string;
  label: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  image: string;
  /** Fotos extras que aparecem na galeria (sem texto por cima). */
  gallery?: string[];
  shortDescription: string;
  description: string;
  ingredients: string[];
  addOns?: AddOn[];
  badge?: string;
  prepTime: string;
  serves: string;
}

export interface Restaurant {
  name: string;
  tagline: string;
  address: string;
  hours: string;
  /** Texto curto sobre o pedido no salão. */
  serviceNote: string;
  instagram: string;
  currency: string;
}
