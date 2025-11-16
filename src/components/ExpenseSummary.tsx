import React from 'react';
import { Expense, EXPENSE_CATEGORIES, ExpenseCategory } from '../types/expense';

interface ExpenseSummaryProps {
  expenses: Expense[];
}

const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ expenses }) => {
  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const expensesByCategory = EXPENSE_CATEGORIES.map((category) => {
    const categoryExpenses = expenses.filter((exp) => exp.category === category.value);
    const total = categoryExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    return {
      ...category,
      total,
      count: categoryExpenses.length,
      percentage: totalExpenses > 0 ? (total / totalExpenses) * 100 : 0,
    };
  }).filter((cat) => cat.count > 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
  });
  const thisMonthTotal = thisMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  return (
    <div className="expense-summary">
      <h2>Summary</h2>

      <div className="summary-cards">
        <div className="summary-card total">
          <h3>Total Expenses</h3>
          <p className="amount">{formatAmount(totalExpenses)}</p>
          <span className="subtitle">{expenses.length} transactions</span>
        </div>

        <div className="summary-card monthly">
          <h3>This Month</h3>
          <p className="amount">{formatAmount(thisMonthTotal)}</p>
          <span className="subtitle">{thisMonthExpenses.length} transactions</span>
        </div>

        <div className="summary-card average">
          <h3>Average</h3>
          <p className="amount">{formatAmount(averageExpense)}</p>
          <span className="subtitle">per transaction</span>
        </div>
      </div>

      {expensesByCategory.length > 0 && (
        <div className="category-breakdown">
          <h3>By Category</h3>
          <div className="category-list">
            {expensesByCategory
              .sort((a, b) => b.total - a.total)
              .map((category) => (
                <div key={category.value} className="category-item">
                  <div className="category-info">
                    <span className={`category-badge category-${category.value}`}>
                      {category.label}
                    </span>
                    <span className="category-count">{category.count} items</span>
                  </div>
                  <div className="category-stats">
                    <span className="category-amount">{formatAmount(category.total)}</span>
                    <span className="category-percentage">
                      {category.percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="category-bar">
                    <div
                      className="category-bar-fill"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseSummary;
