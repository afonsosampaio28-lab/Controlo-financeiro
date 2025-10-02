import React, { useState, useEffect } from 'react';

export default function ControleFinanceiroApp() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const raw = localStorage.getItem('cf_transacoes');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const [form, setForm] = useState({
    type: 'expense',
    amount: '',
    category: 'Geral',
    description: '',
    date: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    localStorage.setItem('cf_transacoes', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();
    const amount = parseFloat(String(form.amount).replace(',', '.'));
    if (!amount || isNaN(amount)) return alert('Insira um valor válido.');

    const tx = {
      id: Date.now(),
      type: form.type,
      amount: Math.abs(amount),
      category: form.category || 'Geral',
      description: form.description || '',
      date: form.date,
    };

    setTransactions((s) => [tx, ...s]);
    setForm({ ...form, amount: '', description: '' });
  };

  const balance = transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Controle Financeiro</h1>
      <h2 style={{ color: balance >= 0 ? 'green' : 'red' }}>
        Saldo: {balance.toFixed(2)} €
      </h2>

      <form onSubmit={addTransaction} style={{ marginBottom: 20 }}>
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="expense">Gasto</option>
          <option value="income">Receita</option>
        </select>
        <input
          placeholder="Valor"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <input
          placeholder="Categoria"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          placeholder="Descrição"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {transactions.map((t) => (
          <li key={t.id}>
            {t.date} — {t.category}: {t.type === 'income' ? '+' : '-'}{t.amount.toFixed(2)} €
            {t.description ? ` (${t.description})` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}
