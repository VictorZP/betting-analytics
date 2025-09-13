export interface Account {
  id: string;
  identifier: string;
  currency: string;
  balance: number;
  profit: number;
  status: 'active' | 'inactive';
  password?: string;
  exchangeRate: number;
}