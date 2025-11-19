import React from 'react';
import { Expense, EXPENSE_CATEGORIES } from '../types/expense';
import {
  TrashIcon,
  Component1Icon,
  RocketIcon,
  VideoIcon,
  LightningBoltIcon,
  HeartIcon,
  BackpackIcon,
  ReaderIcon,
  DotsHorizontalIcon
} from '@radix-ui/react-icons';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDeleteExpense }) => {
  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      food: <Component1Icon />,
      transportation: <RocketIcon />,
      entertainment: <VideoIcon />,
      utilities: <LightningBoltIcon />,
      healthcare: <HeartIcon />,
      shopping: <BackpackIcon />,
      education: <ReaderIcon />,
      other: <DotsHorizontalIcon />
    };
    return iconMap[category] || <DotsHorizontalIcon />;
  };

  const getCategoryLabel = (categoryValue: string): string => {
    const category = EXPENSE_CATEGORIES.find((cat) => cat.value === categoryValue);
    return category ? category.label : categoryValue;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (expenses.length === 0) {
    return (
      <div className="expense-list empty">
        <h2>Expenses</h2>
        <p className="no-expenses">No expenses recorded yet. Add your first expense above!</p>
      </div>
    );
  }

  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="expense-list">
      <h2>Expenses ({expenses.length})</h2>
      <div className="expenses-container">
        {sortedExpenses.map((expense) => (
          <div key={expense.id} className="expense-item">
            <div className="expense-info">
              <div className="expense-header">
                <h3 className="expense-description">{expense.description}</h3>
                <span className={`expense-category category-${expense.category}`}>
                  {getCategoryIcon(expense.category)}
                  {getCategoryLabel(expense.category)}
                </span>
              </div>
              <div className="expense-details">
                <span className="expense-date">{formatDate(expense.date)}</span>
              </div>
            </div>
            <div className="expense-actions">
              <span className="expense-amount">{formatAmount(expense.amount)}</span>
              <button
                className="btn-delete"
                onClick={() => onDeleteExpense(expense.id)}
                aria-label="Delete expense"
              >
                <TrashIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
