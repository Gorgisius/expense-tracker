import type { CategoryName } from '../types/expense';
import { Coffee, Utensils, Bus, ShoppingCart } from 'lucide-react';


export function renderCategoryIcon(category: CategoryName, size?:number ,className?: string) {
    switch (category) {
        case 'Coffee':
            return <Coffee size={size} className={className}/>;
        case 'Food':
            return <Utensils size={size} className={className}/>;
        case 'Transport':
            return <Bus size={size} className={className}/>;
        case 'Shopping':
            return <ShoppingCart size={size} className={className}/>;
    }
}