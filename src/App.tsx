import { Header } from './components/Header'
import { RecentExpenses } from './components/RecentExpenses';
import { CategoryGrid } from './components/CategoryGrid';

import type { Expense } from './types/expense';

const expenses: Expense[] = [
  { id: '1', 
    title: 'Starbucks', 
    category: "Coffee",
    amount: 4.50,
    date: 'today'},
  { id: '2', 
    title: 'PaneraBread', 
    category: "Food",
    amount: 10.50,
    date: 'Dec 8',},
  { id: '3', 
    title: 'Bus', 
    category: "Transport",
    amount: 2,
    date: 'Dec 5',}
]

export function App() {

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-6 px-4">
      <div className="w-full max-w-md rounded-3xl border-4 border-gray-900 bg-white p-6 shadow-lg">
        <Header
          userName="user"
          streak={12}
          currentDate='Dec 10, 2026'
        />

        <RecentExpenses
          expenses={expenses}
        />

        <CategoryGrid
          expenses={expenses}
        />
      </div>
    </div>
  );
}

export default App;