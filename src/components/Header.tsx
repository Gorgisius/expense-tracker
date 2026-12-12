import { Flame, ChevronRight } from 'lucide-react';

interface HeaderProps {
    userName: string;
    streak: number;
    currentDate: string;
}

export function Header({ userName, streak, currentDate }: HeaderProps) {
    return(
        <header className="pb-2">
            <div className='flex items-center justify-between'>
                <h1 className='text-xl font-semibold text-gray-900'>
                    Hello, {userName}!
                </h1>

                <div className="flex items-center gap-1.5 rounded-xl border-2 border-gray-700 bg-white px-3 font-bold text-gray-800 shadow-xs">
                    <Flame className='h-5 w-5 filli-orange-500 text-orange-500' />
                    <span>{streak}</span>
                </div>

            </div>

            <div className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-gray-700">
                <span>{currentDate}</span>
                <ChevronRight className='h-4 w-4 text-gray-500' />
            </div>
            
        </header>
    )
}