
// Fix: Use namespace import for React to ensure JSX.IntrinsicElements is correctly resolved.
import * as React from 'react';
import { ViewState } from './types';
import { TheorySection } from './components/TheorySection';
import { TrainerSection } from './components/TrainerSection';

// Standardized React import to fix JSX.IntrinsicElements errors for standard HTML tags.
const App = () => {
  const [view, setView] = React.useState<ViewState>('theory');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-2xl">
              %
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight hidden sm:block">МИР ДРОБЕЙ</h1>
          </div>
          
          <nav className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setView('theory')}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                view === 'theory' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Учебник
            </button>
            <button
              onClick={() => setView('trainer')}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                view === 'trainer' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Тренажер
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-12">
        {view === 'theory' ? (
          <div className="animate-in fade-in duration-500">
            <div className="text-center mb-16">
                <h2 className="text-5xl font-extrabold text-slate-900 mb-4">Дроби и Смешанные Числа</h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                    Изучи теорию, пойми принцип работы с частями целого и научись выделять целую часть.
                </p>
            </div>
            <TheorySection />
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-8 duration-500">
             <TrainerSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Интерактивная Математика для Школьников
      </footer>
    </div>
  );
};

export default App;