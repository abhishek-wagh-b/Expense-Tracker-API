export type Expense = {
  id:number;
  amount:number;
  category:string;
  description:string;
  date:string;
  created_at:string;
};
export type Paginated<T> = { count:number; next:string|null; previous:string|null; results:T[] };
export type AuthResponse = { token:string } | { access:string } | any; // adjust to your actual login response
export type SummaryRow = { month:string; total:number; by_category?: Record<string, number> };
