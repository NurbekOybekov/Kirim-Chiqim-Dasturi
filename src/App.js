import React, { useEffect, useMemo, useState } from 'react';
import CategoryBreakdown from './components/CategoryBreakdown';
import ConfirmModal from './components/ConfirmModal';
import Container from './components/Container';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TransactionFilters from './components/TransactionFilters';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useFilters } from './hooks/useFilters';
import { useTransactions } from './hooks/useTransactions';
import { calculateSummary } from './utils/calculations';
import {
  exportTransactionsToCsv,
  exportTransactionsToJson,
} from './utils/formatters';
import { saveTransactions } from './utils/storage';

const THEME_KEY = 'expense_tracker_theme_v1';

function App() {
  const {
    transactions,
    saveTransaction,
    deleteTransaction,
    resetTransactions,
  } = useTransactions();

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch (error) {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (error) {
      return;
    }
  }, [isDark]);

  const {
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
  } = useFilters(transactions);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const summary = useMemo(
    () => calculateSummary(transactions),
    [transactions]
  );

  const topCategory = useMemo(() => {
    const expenses = Array.isArray(transactions)
      ? transactions.filter((item) => item.type === 'expense')
      : [];
    if (expenses.length === 0) {
      return null;
    }

    const totals = expenses.reduce((acc, item) => {
      const key = item.category || 'Boshqa';
      acc[key] = (acc[key] || 0) + (Number(item.amount) || 0);
      return acc;
    }, {});

    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    if (!sorted[0]) {
      return null;
    }

    return { category: sorted[0][0], amount: sorted[0][1] };
  }, [transactions]);

  const handleOpenCreate = () => {
    setEditingTransaction(null);
    setIsFormOpen(true);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleRequestDelete = (id) => {
    setPendingDeleteId(id);
  };

  const handleConfirmDelete = () => {
    if (pendingDeleteId === null) {
      return;
    }
    deleteTransaction(pendingDeleteId);
    if (editingTransaction && editingTransaction.id === pendingDeleteId) {
      setEditingTransaction(null);
      setIsFormOpen(false);
    }
    setPendingDeleteId(null);
  };

  const handleCancelDelete = () => {
    setPendingDeleteId(null);
  };

  const handleCloseForm = () => {
    setEditingTransaction(null);
    setIsFormOpen(false);
  };

  const handleSaveTransaction = (payload) => {
    saveTransaction(payload);
    setEditingTransaction(null);
    setIsFormOpen(false);
  };

  const handleExportCsv = () => {
    exportTransactionsToCsv(filteredTransactions);
  };

  const handleExportJson = () => {
    exportTransactionsToJson(transactions);
  };

  const handleImportJson = (importedList) => {
    saveTransactions(importedList);
    window.location.reload();
  };

  const handleResetDemo = () => {
    setEditingTransaction(null);
    setIsFormOpen(false);
    setPendingDeleteId(null);
    resetFilters();
    resetTransactions();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        onOpenCreate={handleOpenCreate}
        onResetDemo={handleResetDemo}
        onExportCsv={handleExportCsv}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        totalCount={Array.isArray(transactions) ? transactions.length : 0}
      />
      <Container>
        <SummaryCards
          balance={summary.balance}
          income={summary.income}
          expense={summary.expense}
          topCategory={topCategory}
        />
        <CategoryBreakdown transactions={transactions} />
        <TransactionFilters
          searchQuery={searchQuery}
          typeFilter={typeFilter}
          categoryFilter={categoryFilter}
          monthFilter={monthFilter}
          sortBy={sortBy}
          availableMonths={availableMonths}
          onSearchChange={setSearchQuery}
          onTypeChange={setTypeFilter}
          onCategoryChange={setCategoryFilter}
          onMonthChange={setMonthFilter}
          onSortChange={setSortBy}
          onResetFilters={resetFilters}
        />
        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEditTransaction}
          onDelete={handleRequestDelete}
        />
      </Container>
      <TransactionForm
        isOpen={isFormOpen}
        editingTransaction={editingTransaction}
        onSave={handleSaveTransaction}
        onClose={handleCloseForm}
      />
      <ConfirmModal
        isOpen={pendingDeleteId !== null}
        title="Yozuvni o‘chirish"
        message="Haqiqatan ham ushbu tranzaksiyani o‘chirmoqchimisiz? Bu amalni ortga qaytarib bo‘lmaydi."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default App;
