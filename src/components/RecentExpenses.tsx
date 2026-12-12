import { renderCategoryIcon } from './RenderCategoryIcon';
import type { Expense } from '../types/expense';

type RecentExpensesProps = {
    expenses: Expense[];
}

export function RecentExpenses({expenses}: RecentExpensesProps) {
    return(
        <div>
            <h1 className='text-lg font-semibold text-gray-900'>
                Recent
            </h1>
            <ul>
                {expenses.map((expense) => (
                    <li key={expense.id} className='flex items-center pt-2 pb-2 border rounded-2xl p-4 mt-2'>
                        
                        {renderCategoryIcon(expense.category, 20,'mr-3')}
                        <div className='flex-1'>
                            <div className='flex justify-between'>
                                <p className=''>{expense.title}</p>
                                <p className=''>-${expense.amount.toFixed(2)}</p>
                            </div>
                                
                            <div className='flex justify-between text-sm font-medium text-gray-700'>
                                <p>{expense.category}</p>
                                <p>{expense.date}</p>
                            </div>
                        </div>
                        
                    </li>
                ))}
            </ul>
            <div className='mt-2 pr-1 flex justify-end'>
                <button className='text-xs text-gray-600 hover:text-black'>
                    See all
                </button>
            </div>
        </div>
    )
}