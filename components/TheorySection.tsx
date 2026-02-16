
// Fix: Use namespace import for React to ensure JSX.IntrinsicElements is correctly resolved.
import * as React from 'react';
import { Fraction } from './Fraction';
import { FractionVisualizer } from './FractionVisualizer';

export const TheorySection = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Introduction */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-3xl font-extrabold text-blue-900 mb-6">Что такое дробь?</h2>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          <strong className="text-blue-600">Дробями</strong> называют одну или несколько равных долей целого.
        </p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded">Знаменатель</div>
              <p className="text-slate-600">Показывает, на сколько равных частей разделили целое.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded">Числитель</div>
              <p className="text-slate-600">Показывает, сколько равных частей взяли.</p>
            </div>
          </div>
          <div className="text-center">
             <FractionVisualizer numerator={3} denominator={4} />
             <p className="mt-2 text-sm text-slate-400">На примере: <Fraction numerator={3} denominator={4} /> (три четвертых)</p>
          </div>
        </div>
      </section>

      {/* Yara and Yuri Story - Part 1 */}
      <section className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-3xl shadow-sm border border-blue-100">
        <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
          <span>🚀</span> Помощь космонавта Юры
        </h2>
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <div className="flex gap-4 items-start">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-100 flex-grow">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span>Яра сложила</span>
                <div className="math-expression">
                  <Fraction numerator={7} denominator={8} />
                  <span>+</span>
                  <Fraction numerator={5} denominator={8} />
                  <span>=</span>
                  <Fraction numerator={12} denominator={8} />
                </div>
                <span>частей круга.</span>
              </div>
              <p className="mt-4">
                В сумме получилось <Fraction numerator={12} denominator={8} />, а это <span className="text-red-600 font-bold">неправильная дробь</span>. 
                Что делать дальше?
              </p>
            </div>
          </div>

          <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-md relative ml-8">
            <div className="italic flex flex-wrap items-center gap-2">
              Юра предложил Яре выделить целую часть: 
              <div className="math-expression bg-white/10 px-2 py-1 rounded">
                <span>12 : 8 = 1 (ост. 4) →</span>
                <Fraction whole={1} numerator={4} denominator={8} />
              </div>
            </div>
            <p className="mt-2">Так Яра поняла, что у неё получился один целый круг и ещё <Fraction numerator={4} denominator={8} />.</p>
          </div>
        </div>
      </section>

      {/* Yara and Yuri Story - Part 2 */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Сложение целых фигур и кусочков</h3>
        <p className="text-slate-600 mb-6">
          Яра решила сложить вместе не только кусочки кругов, но и целые фигуры.
          Она выполнила сложение <Fraction whole={2} numerator={3} denominator={4} /> и <Fraction numerator={2} denominator={4} />:
        </p>
        
        <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 text-center">
          <div className="math-expression text-2xl font-bold mb-4">
            <Fraction whole={2} numerator={3} denominator={4} />
            <span className="mx-1">+</span>
            <Fraction numerator={2} denominator={4} />
            <span className="mx-1">=</span>
            <Fraction whole={2} numerator={5} denominator={4} />
          </div>
          <p className="text-slate-500 mb-4 italic">
            В смешанном числе <Fraction whole={2} numerator={5} denominator={4} /> дробная часть — неправильная. 
            Нужно выделить из неё целую часть:
          </p>
          <div className="math-expression bg-blue-100 p-4 rounded-xl text-blue-800 font-bold text-2xl">
            <Fraction numerator={5} denominator={4} />
            <span className="mx-2">=</span>
            <Fraction whole={1} numerator={1} denominator={4} />
          </div>
          <p className="mt-6 font-semibold text-slate-700">
            Добавляем новую целую часть к старой:
            <span className="block mt-4">
              <div className="math-expression text-4xl text-indigo-600 font-black">
                <span>2 + 1</span>
                <Fraction numerator={1} denominator={4} />
                <span className="mx-2">=</span>
                <Fraction whole={3} numerator={1} denominator={4} />
              </div>
            </span>
          </p>
        </div>
      </section>

      {/* Algorithm Recap */}
      <section className="bg-blue-600 p-8 rounded-2xl shadow-xl text-white">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
          Как сложить смешанные числа?
        </h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg border border-white/20">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-white text-blue-600 rounded-full font-bold">1</span>
            <p>Сложи целые части отдельно, а дробные — отдельно.</p>
          </div>
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg border border-white/20">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-white text-blue-600 rounded-full font-bold">2</span>
            <p>Если в дробной части получилась <span className="underline font-bold">неправильная дробь</span>, выдели из неё целую часть.</p>
          </div>
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg border border-white/20">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-white text-blue-600 rounded-full font-bold">3</span>
            <p>Прибавь полученную целую часть к сумме целых частей.</p>
          </div>
        </div>
      </section>
    </div>
  );
};