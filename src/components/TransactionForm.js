import React, { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../data/categories';

const getToday = () => new Date().toISOString().slice(0, 10);

const getDefaultCategory = (type) => {
  const match = CATEGORIES.find((item) => item.type === type);
  return match ? match.label : 'Boshqa';
};

const createInitialState = (transaction) => {
  if (transaction) {
    return {
      type: transaction.type || 'expense',
      amount: String(transaction.amount || ''),
      category:
        transaction.category || getDefaultCategory(transaction.type || 'expense'),
      date: transaction.date || getToday(),
      note: transaction.note || '',
    };
  }

  return {
    type: 'expense',
    amount: '',
    category: getDefaultCategory('expense'),
    date: getToday(),
    note: '',
  };
};

function TransactionForm({ isOpen, editingTransaction, onSave, onClose }) {
  const [formData, setFormData] = useState(() =>
    createInitialState(editingTransaction)
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(createInitialState(editingTransaction));
    setErrors({});
  }, [editingTransaction, isOpen]);

  const availableCategories = useMemo(
    () => CATEGORIES.filter((item) => item.type === formData.type),
    [formData.type]
  );

  if (!isOpen) {
    return null;
  }

  const handleTypeChange = (nextType) => {
    const firstCategory = getDefaultCategory(nextType);
    setFormData((prev) => ({
      ...prev,
      type: nextType,
      category: firstCategory,
    }));
    setErrors((prev) => ({ ...prev, category: '' }));
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const numericAmount = Number(formData.amount);

    if (!formData.amount.trim()) {
      nextErrors.amount = 'Summani kiriting';
    } else if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Summa 0 dan katta bo‘lishi kerak';
    }

    if (!formData.category.trim()) {
      nextErrors.category = 'Kategoriyani tanlang';
    }

    if (!formData.date) {
      nextErrors.date = 'Sanani tanlang';
    }

    if (formData.note.trim().length > 100) {
      nextErrors.note = 'Izoh 100 belgidan oshmasligi kerak';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    onSave({
      id: editingTransaction ? editingTransaction.id : Date.now(),
      type: formData.type,
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
      note: formData.note.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {editingTransaction
              ? 'Yozuvni tahrirlash'
              : 'Yangi yozuv qo‘shish'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            Yopish
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`rounded-lg py-2 text-sm font-bold transition ${
                formData.type === 'expense'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Chiqim
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`rounded-lg py-2 text-sm font-bold transition ${
                formData.type === 'income'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Kirim
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Summa (so‘m)
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={formData.amount}
              onChange={(event) => handleChange('amount', event.target.value)}
              placeholder="Masalan: 25000"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                errors.amount
                  ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                  : 'border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20'
              }`}
            />
            {errors.amount && (
              <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errors.amount}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Kategoriya
              </label>
              <select
                value={formData.category}
                onChange={(event) => handleChange('category', event.target.value)}
                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition dark:bg-slate-950 dark:text-white ${
                  errors.category
                    ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                    : 'border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20'
                }`}
              >
                {availableCategories.map((item) => (
                  <option
                    key={item.id}
                    value={item.label}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white"
                  >
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Sana
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(event) => handleChange('date', event.target.value)}
                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition dark:bg-slate-950 dark:text-white ${
                  errors.date
                    ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                    : 'border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20'
                }`}
              />
              {errors.date && (
                <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Izoh
            </label>
            <input
              type="text"
              value={formData.note}
              onChange={(event) => handleChange('note', event.target.value)}
              placeholder="Masalan: Tushlik yoki oylik maosh"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                errors.note
                  ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                  : 'border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20'
              }`}
            />
            {errors.note && (
              <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errors.note}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              {editingTransaction ? 'Saqlash' : 'Qo‘shish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
