import React from 'react';
import TransactionItem from './TransactionItem';

function TransactionList({ transactions, onEdit, onDelete }) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="text-sm font-medium text-slate-600">
          Hozircha tranzaksiyalar ro‘yxati bo‘sh
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">
          Tranzaksiyalar tarixi
        </h2>
        <span className="text-xs font-medium text-slate-500">
          {transactions.length} ta yozuv
        </span>
      </div>

      <div className="space-y-2.5">
        {transactions.map((item) => (
          <TransactionItem
            key={item.id}
            transaction={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default TransactionList;