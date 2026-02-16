
// Fix: Use namespace import for React to ensure JSX.IntrinsicElements is correctly resolved.
import * as React from 'react';
import { Fraction } from './Fraction';

interface Task {
  id: number;
  type: 'to-mixed' | 'to-improper' | 'add' | 'subtract' | 'complex' | 'missing-number';
  question: React.ReactNode;
  correct: {
    whole?: string;
    num: string;
    den: string;
  };
  hint: string;
}

// Standardized React import to fix JSX.IntrinsicElements errors for input, button, and other tags.
export const TrainerSection = () => {
  const [step, setStep] = React.useState(0);
  const [attempts, setAttempts] = React.useState(0);
  const [userAnswer, setUserAnswer] = React.useState({ whole: '', num: '', den: '' });
  const [feedback, setFeedback] = React.useState<'correct' | 'wrong' | 'show-answer' | null>(null);
  const [isCompleted, setIsCompleted] = React.useState(false);

  const tasks: Task[] = [
    {
      id: 1,
      type: 'to-mixed',
      question: <div className="flex items-center gap-2">Выдели целую часть: <Fraction numerator={17} denominator={5} size="lg" /></div>,
      correct: { whole: '3', num: '2', den: '5' },
      hint: '17 : 5 = 3 (остаток 2).'
    },
    {
      id: 2,
      type: 'missing-number',
      question: (
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-semibold text-slate-500">Определи, какое число пропущено в этом выражении:</p>
          <div className="text-3xl flex items-center justify-center gap-3 math-font font-bold">
            <span className="text-blue-500 border-2 border-dashed border-blue-200 px-3 rounded-lg">?</span>
            <span className="self-center">−</span>
            <Fraction whole={3} numerator={18} denominator={25} />
            <span className="self-center">=</span>
            <Fraction whole={9} numerator={16} denominator={25} />
          </div>
        </div>
      ),
      correct: { whole: '13', num: '9', den: '25' },
      hint: 'Чтобы найти уменьшаемое, нужно к разности прибавить вычитаемое: 9 16/25 + 3 18/25.'
    },
    {
      id: 3,
      type: 'to-improper',
      question: <div className="flex items-center gap-2">Переведи в неправильную дробь: <Fraction whole={2} numerator={3} denominator={4} size="lg" /></div>,
      correct: { num: '11', den: '4' },
      hint: '2 * 4 + 3 = 11.'
    },
    {
      id: 4,
      type: 'add',
      question: <div className="flex items-center gap-2">Найди сумму: <Fraction whole={2} numerator={5} denominator={8} /> + <Fraction whole={2} numerator={4} denominator={8} /></div>,
      correct: { whole: '5', num: '1', den: '8' },
      hint: '2+2=4; 5+4=9. 9/8 это 1 1/8. Итого 4 + 1 1/8 = 5 1/8.'
    },
    {
      id: 5,
      type: 'complex',
      question: (
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-semibold text-slate-400">Определи порядок действий и найди значение:</p>
          <div className="text-2xl flex items-center gap-1 font-bold">
            <Fraction whole={19} numerator={33} denominator={43} />
            <span className="mx-1 self-center">−</span>
            <span className="self-center">(</span>
            <Fraction whole={2} numerator={9} denominator={43} />
            <span className="mx-1 self-center">+</span>
            <Fraction whole={7} numerator={7} denominator={43} />
            <span className="self-center">)</span>
          </div>
        </div>
      ),
      correct: { whole: '10', num: '17', den: '43' },
      hint: 'Сначала в скобках: 2+7=9, 9+7=16. Затем вычитание: 19-9=10, 33-16=17.'
    }
  ];

  const currentTask = tasks[step] || tasks[0];

  const checkAnswer = () => {
    const isWholeMatch = currentTask.correct.whole === undefined 
      ? (userAnswer.whole === '' || userAnswer.whole === '0') 
      : userAnswer.whole === currentTask.correct.whole;
    const isNumMatch = userAnswer.num === currentTask.correct.num;
    const isDenMatch = userAnswer.den === currentTask.correct.den;

    if (isWholeMatch && isNumMatch && isDenMatch) {
      setFeedback('correct');
      setTimeout(nextStep, 1500);
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 2) {
        setFeedback('show-answer');
      } else {
        setFeedback('wrong');
      }
    }
  };

  const nextStep = () => {
    if (step < tasks.length - 1) {
      setStep(step + 1);
      setAttempts(0);
      setUserAnswer({ whole: '', num: '', den: '' });
      setFeedback(null);
    } else {
      setIsCompleted(true);
    }
  };

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto text-center p-12 bg-white rounded-3xl shadow-xl border-4 border-blue-500 animate-in zoom-in duration-300">
        <div className="text-6xl mb-6">👑</div>
        <h2 className="text-4xl font-black text-slate-800 mb-4">Мастер Дробей!</h2>
        <p className="text-xl text-slate-600 mb-8">Ты успешно прошел все уровни тренажера.</p>
        <button onClick={() => window.location.reload()} className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg">Начать заново</button>
      </div>
    );
  }

  const inputBaseClasses = "p-2 text-center text-xl font-black text-white bg-[#3b82f6] shadow-inner rounded-xl focus:ring-2 focus:ring-white/50 outline-none transition-all placeholder-blue-200/50";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1.5 bg-blue-500 transition-all duration-500" style={{ width: `${((step) / tasks.length) * 100}%` }}></div>

        <div className="flex justify-between items-center mb-8">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Уровень</span>
            <span className="text-2xl font-black text-blue-600">{step + 1} / {tasks.length}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
            <div className={`w-3 h-3 rounded-full ${attempts >= 1 ? 'bg-red-400' : 'bg-slate-200'}`}></div>
            <div className={`w-3 h-3 rounded-full ${attempts >= 2 ? 'bg-red-600' : 'bg-slate-200'}`}></div>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Попытки</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[200px] mb-8 bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-inner">
          <div className="mb-4 text-slate-900 flex items-center justify-center w-full">{currentTask.question}</div>
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Введите результат</p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            {/* Поле Целое */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[7px] uppercase font-black text-slate-500 tracking-tighter">Целое</span>
              <input
                type="number"
                placeholder="—"
                value={userAnswer.whole}
                onChange={(e) => setUserAnswer({ ...userAnswer, whole: e.target.value })}
                disabled={feedback === 'show-answer' || feedback === 'correct'}
                className={`${inputBaseClasses} w-12 h-12`}
              />
            </div>

            {/* Группа Дроби */}
            <div className="flex items-center gap-1">
              <div className="flex flex-col gap-1 items-center">
                <span className="text-[7px] uppercase font-black text-slate-500 tracking-tighter">Числ.</span>
                <input
                  type="number"
                  placeholder="?"
                  value={userAnswer.num}
                  onChange={(e) => setUserAnswer({ ...userAnswer, num: e.target.value })}
                  disabled={feedback === 'show-answer' || feedback === 'correct'}
                  className={`${inputBaseClasses} w-14 h-11`}
                />
                <div className="h-0.5 bg-slate-800 w-full rounded-full"></div>
                <input
                  type="number"
                  placeholder="?"
                  value={userAnswer.den}
                  onChange={(e) => setUserAnswer({ ...userAnswer, den: e.target.value })}
                  disabled={feedback === 'show-answer' || feedback === 'correct'}
                  className={`${inputBaseClasses} w-14 h-11`}
                />
                <span className="text-[7px] uppercase font-black text-slate-500 tracking-tighter">Знам.</span>
              </div>
            </div>
            
            <div className="self-center ml-2 text-2xl text-slate-300">?</div>
          </div>

          <div className="h-10 flex items-center justify-center text-center w-full">
            {feedback === 'wrong' && (
              <div className="bg-red-50 text-red-600 px-4 py-2 rounded-xl font-bold animate-shake border border-red-100 text-sm">
                💡 {currentTask.hint}
              </div>
            )}
            {feedback === 'correct' && (
              <div className="text-green-600 font-bold text-xl animate-bounce flex items-center gap-2">
                <span>🌟</span> Отлично!
              </div>
            )}
            {feedback === 'show-answer' && (
              <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl font-bold border border-blue-100 flex items-center gap-2">
                <span>Ответ:</span>
                <Fraction whole={currentTask.correct.whole} numerator={currentTask.correct.num} denominator={currentTask.correct.den} />
              </div>
            )}
          </div>

          <button
            onClick={feedback === 'show-answer' ? nextStep : checkAnswer}
            disabled={!userAnswer.num || !userAnswer.den}
            className={`w-full max-w-xs py-4 rounded-2xl font-bold text-xl transition-all shadow-lg active:scale-95 ${
              (!userAnswer.num || !userAnswer.den) 
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
            }`}
          >
            {feedback === 'show-answer' ? 'Дальше' : 'Проверить ответ'}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}</style>
    </div>
  );
};