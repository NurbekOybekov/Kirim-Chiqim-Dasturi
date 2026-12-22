export const formatCurrency = (amount) => {
  const numeric = Number(amount) || 0;
  return `${numeric.toLocaleString('uz-UZ')} so‘m`;
};

export const exportTransactionsToCsv = (transactions) => {
  const list = Array.isArray(transactions) ? transactions : [];
  if (list.length === 0) {
    return;
  }

  const headers = ['ID', 'Tur', 'Summa', 'Kategoriya', 'Sana', 'Izoh'];
  const escapeCell = (value) => {
    const str = String(value ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = list.map((item) => [
    escapeCell(item.id),
    escapeCell(item.type === 'income' ? 'Kirim' : 'Chiqim'),
    escapeCell(item.amount),
    escapeCell(item.category),
    escapeCell(item.date),
    escapeCell(item.note),
  ]);

  const csvContent = [headers.map(escapeCell), ...rows]
    .map((row) => row.join(','))
    .join('\n');

  const blob = new Blob([`\uFEFF${csvContent}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'kirim-chiqim.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportTransactionsToJson = (transactions) => {
  const list = Array.isArray(transactions) ? transactions : [];
  const jsonContent = JSON.stringify(list, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'kirim-chiqim-backup.json');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};