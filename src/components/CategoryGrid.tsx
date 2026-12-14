import { CategoryCard } from "./CategoryCard"
import type { CategoryName, Expense } from "../types/expense"

const CATEGORIES: CategoryName[] = [
    "Coffee",
    "Food", 
    "Transport",
    "Shopping"
]

const CATEGORY_BUDGETS: Record<CategoryName, number> = {
    Coffee: 50,
    Food: 300,
    Transport: 100,
    Shopping: 200
}

type CategoryGridProps = {
    expenses: Expense[];
    onSelectCategory: (category: CategoryName) => void;
}

export function CategoryGrid({expenses, onSelectCategory}: CategoryGridProps){
    return(
        <div className="grid grid-cols-2 grid-rows-2 gap-4 mt-5">
            {CATEGORIES.map((category) => {

                const categoryExpenses = expenses.filter(
                    (expense) => expense.category === category
                );

                const totalAmount = categoryExpenses.reduce(
                    (sum, expense) => sum + expense.amount, 0
                );

                const lastExpense = categoryExpenses[0]

                return(
                    <CategoryCard
                        key={category}
                        category={category}
                        totalAmount={totalAmount}
                        budget={CATEGORY_BUDGETS[category]}
                        lastExpense={lastExpense}
                        onAddClick={() => onSelectCategory(category)}
                    />
                )
            })}
        </div>
    )
}