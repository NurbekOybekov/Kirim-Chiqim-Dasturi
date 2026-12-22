import React from 'react';
import { formatCurrency } from '../utils/formatters';

function TransactionItem({ transaction, onEdit, onDelete }) {
  const isIncome = transaction.type === 'income';

  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
              isIncome
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400'
            }`}
          >
            {isIncome ? 'Kirim' : 'Chiqim'}
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            {transaction.category}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-600">•</span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {transaction.date}
          </span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {transaction.note ? transaction.note : 'Izoh kiritilmagan'}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <p
          className={`text-base font-extrabold ${
            isIncome
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(transaction)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Tahrirlash
          </button>
          <button
            type="button"
            onClick={() => onDelete(transaction.id)}
            className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-400 dark:hover:bg-rose-950"
          >
            O‘chirish
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionItem;
