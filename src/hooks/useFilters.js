import { useMemo, useState } from 'react';

export const useFilters = (transactions) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [monthFilter, setMonthFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const availableMonths = useMemo(() => {
    const list = Array.isArray(transactions) ? transactions : [];
    const unique = new Set();
    list.forEach((item) => {
      if (typeof item?.date === 'string' && item.date.length >= 7) {
        unique.add(item.date.slice(0, 7));
      }
    });
    return Array.from(unique).sort((a, b) => b.localeCompare(a));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const list = Array.isArray(transactions) ? transactions : [];
    const query = searchQuery.trim().toLowerCase();

    const matched = list.filter((item) => {
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesCategory =
        categoryFilter === 'all' || item.category === categoryFilter;
      const matchesMonth =
        monthFilter === 'all' ||
        (typeof item?.date === 'string' && item.date.startsWith(monthFilter));
      const matchesQuery =
        query === '' ||
        (item.note && item.note.toLowerCase().includes(query)) ||
        (item.category && item.category.toLowerCase().includes(query));

      return matchesType && matchesCategory && matchesMonth && matchesQuery;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'date-asc') {
        return String(a.date || '').localeCompare(String(b.date || ''));
      }
      if (sortBy === 'amount-desc') {
        return (Number(b.amount) || 0) - (Number(a.amount) || 0);
      }
      if (sortBy === 'amount-asc') {
        return (Number(a.amount) || 0) - (Number(b.amount) || 0);
      }
      return String(b.date || '').localeCompare(String(a.date || ''));
    });
  }, [transactions, searchQuery, typeFilter, categoryFilter, monthFilter, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setMonthFilter('all');
    setSortBy('date-desc');
  };

  return {
    searchQuery,
    typeFilter,
    categoryFilter,
    monthFilter,
    sortBy,
    availableMonths,
    setSearchQuery,
    setTypeFilter,
    setCategoryFilter,
    setMonthFilter,
    setSortBy,
    filteredTransactions,
    resetFilters,
  };
};