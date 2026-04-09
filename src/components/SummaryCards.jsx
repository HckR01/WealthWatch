import React from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCards = ({ transactions }) => {
  // Calculate totals
  const totals = transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'Income') {
        acc.income += tx.amount;
        acc.balance += tx.amount;
      } else {
        acc.expense += tx.amount;
        acc.balance -= tx.amount;
      }
      return acc;
    },
    { income: 0, expense: 0, balance: 0 }
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Balance */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Balance</p>
            <p className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mt-3">
              ₹{totals.balance.toLocaleString()}
            </p>
          </div>
          <div className="p-4 sm:p-5 bg-blue-100 dark:bg-blue-900/50 rounded-2xl self-start sm:self-auto">
            <DollarSign className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </div>

      {/* Income */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Income</p>
            <p className="text-4xl sm:text-5xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-3">
              ₹{totals.income.toLocaleString()}
            </p>
          </div>
          <div className="p-4 sm:p-5 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl self-start sm:self-auto">
            <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Expenses */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Expenses</p>
            <p className="text-4xl sm:text-5xl font-extrabold text-red-600 dark:text-red-400 mt-3">
              ₹{totals.expense.toLocaleString()}
            </p>
          </div>
          <div className="p-4 sm:p-5 bg-red-100 dark:bg-red-900/50 rounded-2xl self-start sm:self-auto">
            <ArrowDownRight className="w-8 h-8 sm:w-10 sm:h-10 text-red-600 dark:text-red-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
