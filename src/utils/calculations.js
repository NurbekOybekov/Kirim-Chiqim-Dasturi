export const calculateSummary = (transactions) => {
  const list = Array.isArray(transactions) ? transactions : [];

  return list.reduce(
    (acc, item) => {
      const value = Number(item?.amount) || 0;
      if (item?.type === 'income') {
        acc.income += value;
      } else if (item?.type === 'expense') {
        acc.expense += value;
      }
      acc.balance = acc.income - acc.expense;
      return acc;
    },
    { income: 0, expense: 0, balance: 0 }
  );
};