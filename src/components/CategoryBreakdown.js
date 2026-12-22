import React from 'react';
import { formatCurrency } from '../utils/formatters';

function CategoryBreakdown({ transactions }) {
  const expenses = Array.isArray(transactions)
    ? transactions.filter((item) => item.type === 'expense')
    : [];

  const totalExpense = expenses.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

  const grouped = expenses.reduce((acc, item) => {
    const key = item.category || 'Boshqa';
    acc[key] = (acc[key] || 0) + (Number(item.amount) || 0);
    return acc;
  }, {});

  const items = Object.entries(grouped)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  if (items.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Chiqimlar bo‘yicha taqsimot
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Hozircha chiqimlar mavjud emas.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Chiqimlar bo‘yicha taqsimot
        </h2>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Jami: {formatCurrency(totalExpense)}
        </span>
      </div>

      <div className="space-y-3.5">
        {items.map((item) => (
          <div key={item.category} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {item.category}
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatCurrency(item.amount)}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  ({item.percentage}%)
                </span>
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoryBreakdown;
