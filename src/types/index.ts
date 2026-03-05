export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  volume?: string;
  description: string;
  fullDescription: string;
  category: 'creams' | 'cleansing' | 'serums' | 'body' | 'eyes' | 'toners';
  type: string;
  activeIngredients: string[];
  howToUse: string;
  scienceNote: string;
  ecoImpact: string;
  gradientClass: string;
  icon: string;
  relatedIds: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  phone: string;
  name: string;
}

export interface Order {
  id: string;
  items: { productName: string; quantity: number; price: number }[];
  total: number;
  bonusUsed: number;
  bonusEarned: number;
  status: 'processing' | 'shipped' | 'delivered';
  date: string;
  donatedToEco: boolean;
}

export interface LoyaltyTransaction {
  id: string;
  type: 'cashback' | 'promo' | 'spent' | 'donation' | 'bonus';
  amount: number;
  description: string;
  date: string;
  expiresAt?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export type LoyaltyStatus = 'explorer' | 'conqueror' | 'guardian';

export interface LoyaltyAccount {
  points: number;
  totalSpent: number;
  status: LoyaltyStatus;
  transactions: LoyaltyTransaction[];
  badges: Badge[];
  totalDonated: number;
}

export interface CheckoutDetails {
  name: string;
  phone: string;
  address: string;
  bonusToSpend: number;
  donateToEco: boolean;
}
