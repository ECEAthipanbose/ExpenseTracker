import React, { useState, useEffect } from 'react';
import { Expense, ExpenseFormData } from './types/expense';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import './App.css';

const STORAGE_KEY = 'expense-tracker-data';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (formData: ExpenseFormData) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const filteredExpenses =
    filter === 'all'
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <p>Track your spending and manage your budget</p>
      </header>

      <main className="app-main">
        <div className="app-grid">
          <aside className="sidebar">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <ExpenseSummary expenses={expenses} />
          </aside>

          <section className="main-content">
            <div className="filter-section">
              <label htmlFor="category-filter">Filter by category:</label>
              <select
                id="category-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="food">Food & Dining</option>
                <option value="transportation">Transportation</option>
                <option value="entertainment">Entertainment</option>
                <option value="utilities">Utilities</option>
                <option value="healthcare">Healthcare</option>
                <option value="shopping">Shopping</option>
                <option value="education">Education</option>
                <option value="other">Other</option>
              </select>
            </div>
            <ExpenseList
              expenses={filteredExpenses}
              onDeleteExpense={handleDeleteExpense}
            />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Expense Tracker App - Built with React & TypeScript</p>
      </footer>
    </div>
  );
};

export default App;
