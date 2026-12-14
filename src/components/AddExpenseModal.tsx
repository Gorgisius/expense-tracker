import { useState, useEffect, useRef } from "react";
import type { CategoryName, Expense } from "../types/expense"

type AddExpenseModalProps = {
    category: CategoryName;
    onClose: () => void;
    onAddExpense: (newExpense: Expense) => void;
}


export function AddExpenseModal({category, onClose, onAddExpense}: AddExpenseModalProps){
    
    const [title, setTitle] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    
    const isValid = title.trim().length > 0 && Number(amount) > 0;
    const inputEl = useRef<HTMLInputElement>(null);

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget){
            onClose();
        }
    }

    useEffect(() => {
        inputEl.current?.focus();
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) return;

        const newExpense: Expense = {
            id: crypto.randomUUID(),
            title: title.trim(),
            amount: Number(amount),
            category: category,
            date: 'today'
        }

        onAddExpense(newExpense);
        onClose();
    }

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (/^\d{0,5}\.?\d{0,2}$/.test(value)) {
            setAmount(value);
        }
    }


    return(
        <div onClick={handleBackdropClick} className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-xs">
                <form onSubmit={handleSubmit}>

                    <div className="mb-1">
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Description
                        </label>
                        <input 
                            type="text" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            placeholder="" 
                            ref={inputEl}
                            className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
                    </div>

                    <div className="mb-3">
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Amount ($)
                        </label>
                        <input
                            type="text"
                            inputMode="decimal"
                            value={amount}
                            onChange={handleAmountChange}
                            placeholder="0.00"
                            className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!isValid}
                        className="w-full rounded-xl bg-black text-white py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Add Expense
                    </button>
                </form>
            </div>
        </div>
    )
}