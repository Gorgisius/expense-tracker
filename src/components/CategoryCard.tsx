import { Plus } from 'lucide-react';
import { renderCategoryIcon } from './RenderCategoryIcon';
import type { CategoryName, Expense } from '../types/expense';

type CategoryCardProps = {
    category: CategoryName;
    totalAmount: number;
    budget: number;
    lastExpense?: Expense;
    onAddClick: () => void;
}



export function CategoryCard({ category, totalAmount, budget, lastExpense, onAddClick}: CategoryCardProps) {

    return(
        <div className='border rounded-2xl p-3'>
            <div className='flex justify-between items-center'>
                {renderCategoryIcon(category, 30, 'border rounded-md p-1')}
                <button onClick={onAddClick} className='p-1 h-max items-center justify-center rounded-full shadow-md border transition hover:bg-gray-200'>
                    <Plus size='1rem'/>
                </button>
            </div>

            <p className='font-semibold text-sm mt-2'>{category}</p>
            <div className='flex justify-between text-sm font-semibold items-baseline'>
                <p>${totalAmount.toFixed(2)}</p>
                <p className='text-xs text-gray-600'>of ${budget}</p>
            </div>

            <p className='text-xs text-gray-600 mt-1 truncate'>
                {lastExpense
                    ? `${lastExpense.title} • $${lastExpense.amount.toFixed(2)} • ${lastExpense.date}`
                    : 'No expenses yet'}
            </p>
        </div>
    )
}
