import React, { useState } from 'react';
import { X } from 'lucide-react';
import { format } from 'date-fns';

const AddTransactionModal = ({ isOpen, onClose, onAdd, currentBalance }) => {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    type: 'Expense',
    category: 'Food',
    date: format(new Date(), 'yyyy-MM-dd')
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.name || !formData.amount) return;

    const amountNum = parseFloat(formData.amount);

    if (formData.type === 'Expense' && amountNum > currentBalance) {
      setError('Insufficient money! Your balance is lower than this expense.');
      return;
    }

    onAdd({
      id: `tx-${Date.now()}`,
      name: formData.name,
      amount: amountNum,
      type: formData.type,
      category: formData.category,
      date: formData.date
    });
    
    // Reset and close
    setFormData({
      name: '',
      amount: '',
      type: 'Expense',
      category: 'Food',
      date: format(new Date(), 'yyyy-MM-dd')
    });
    onClose();
  };

  const categories = formData.type === 'Income' 
    ? ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']
    : ['Food', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Shopping', 'Health', 'Other'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add Transaction</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left">
          
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Type Selection */}
          <div className="flex gap-4">
            <label className="flex-1">
              <input 
                type="radio" 
                name="type" 
                value="Expense"
                checked={formData.type === 'Expense'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value, category: 'Food' })}
                className="peer sr-only"
              />
              <div className="w-full text-center py-2 px-4 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer peer-checked:bg-red-50 peer-checked:border-red-500 peer-checked:text-red-700 dark:peer-checked:bg-red-900/30 dark:peer-checked:border-red-500 dark:peer-checked:text-red-400 dark:text-gray-300 font-medium transition-all">
                Expense
              </div>
            </label>
            <label className="flex-1">
              <input 
                type="radio" 
                name="type" 
                value="Income"
                checked={formData.type === 'Income'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value, category: 'Salary' })}
                className="peer sr-only"
              />
              <div className="w-full text-center py-2 px-4 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer peer-checked:bg-emerald-50 peer-checked:border-emerald-500 peer-checked:text-emerald-700 dark:peer-checked:bg-emerald-900/30 dark:peer-checked:border-emerald-500 dark:peer-checked:text-emerald-400 dark:text-gray-300 font-medium transition-all">
                Income
              </div>
            </label>
          </div>

          {/* Name & Amount */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Groceries"
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white appearance-none"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              Add Transaction
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default AddTransactionModal;
