import { useEffect, useState } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/initialTransactions';
import { loadTransactions, saveTransactions } from '../utils/storage';

const getInitialList = () =>
  Array.isArray(INITIAL_TRANSACTIONS) ? INITIAL_TRANSACTIONS : [];

export const useTransactions = () => {
  const [transactions, setTransactions] = useState(() =>
    loadTransactions(getInitialList())
  );

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const saveTransaction = (payload) => {
    setTransactions((prev) => {
      const exists = prev.some((item) => item.id === payload.id);
      if (exists) {
        return prev.map((item) => (item.id === payload.id ? payload : item));
      }
      return [payload, ...prev];
    });
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const resetTransactions = () => {
    const initialList = getInitialList();
    setTransactions(initialList);
    saveTransactions(initialList);
  };

  return {
    transactions,
    saveTransaction,
    deleteTransaction,
    resetTransactions,
  };
};