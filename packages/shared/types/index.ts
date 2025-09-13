export interface Tournament {
  id: number;
  name: string;
  sport: string;
  start_date: string;
}

export interface Bet {
  id: number;
  tournament_id: number;
  match: string;
  bet_type: string;
  odds: number;
  stake: number;
  bookmaker: string;
  status: 'pending' | 'won' | 'lost';
  result?: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}