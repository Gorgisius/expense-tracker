export type CategoryName = 'Coffee' | 'Food' | 'Transport' | 'Shopping';

export interface Expense {
    id: string;
    title: string;
    category: CategoryName;
    amount: number;
    date: string;
}