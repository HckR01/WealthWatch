import React, { useMemo } from 'react';
import { Target, TrendingUp } from 'lucide-react';

const Insights = ({ transactions }) => {
  const insights = useMemo(() => {
    const currentMonthExpenses = transactions
      .filter(tx => tx.type === 'Expense' && new Date(tx.date).getMonth() === new Date().getMonth())
      .reduce((acc, tx) => acc + tx.amount, 0);

    const expensesByCategory = transactions
      .filter(tx => tx.type === 'Expense')
      .reduce((acc, tx) => {
        acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
        return acc;
      }, {});

    let highestCategory = { name: 'None', amount: 0 };
    Object.entries(expensesByCategory).forEach(([category, amount]) => {
      if (amount > highestCategory.amount) {
        highestCategory = { name: category, amount };
      }
    });

    const mockBudget = 3000;
    const budgetUtilization = Math.round((currentMonthExpenses / mockBudget) * 100) || 0;

    return { highestCategory, budgetUtilization, currentMonthExpenses, mockBudget };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Highest Spending Category */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Highest Spending Category</h3>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{insights.highestCategory.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">₹{insights.highestCategory.amount.toLocaleString()} total</p>
        </div>
        <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full">
          <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
        </div>
      </div>

      {/* Monthly Budget Status */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Budget Status</h3>
          <Target className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="flex items-end gap-2 mb-2">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{insights.budgetUtilization}%</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">used (₹{insights.currentMonthExpenses} / ₹{insights.mockBudget})</p>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${insights.budgetUtilization > 90 ? 'bg-red-500' : 'bg-indigo-600 dark:bg-indigo-500'}`} 
            style={{ width: `${Math.min(insights.budgetUtilization, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
