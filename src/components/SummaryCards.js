import React from 'react';
import { formatCurrency } from '../utils/formatters';

function SummaryCards({ balance, income, expense, topCategory }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Joriy balans
        </p>
        <p
          className={`mt-2 text-xl font-extrabold tracking-tight sm:text-2xl ${
            balance >= 0
              ? 'text-slate-900 dark:text-white'
              : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {formatCurrency(balance)}
        </p>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm dark:border-emerald-900/60 dark:bg-emerald-950/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Jami kirim
        </p>
        <p className="mt-2 text-xl font-extrabold tracking-tight text-emerald-700 dark:text-emerald-400 sm:text-2xl">
          + {formatCurrency(income)}
        </p>
      </div>

      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 shadow-sm dark:border-rose-900/60 dark:bg-rose-950/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
          Jami chiqim
        </p>
        <p className="mt-2 text-xl font-extrabold tracking-tight text-rose-700 dark:text-rose-400 sm:text-2xl">
          - {formatCurrency(expense)}
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Eng katta chiqim
        </p>
        {topCategory ? (
          <div className="mt-2">
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
              {topCategory.category}
            </p>
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              {formatCurrency(topCategory.amount)}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Chiqim yo‘q
          </p>
        )}
      </div>
    </section>
  );
}

export default SummaryCards;
