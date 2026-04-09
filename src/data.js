import { subDays, format } from 'date-fns';

const generateTransactions = () => {
  const transactions = [];
  const categories = {
    Income: ['Salary', 'Freelance', 'Investment', 'Gift'],
    Expense: ['Food', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Shopping', 'Health']
  };

  const today = new Date();

 
  for (let i = 0; i < 25; i++) {
    const randomDaysAgo = Math.floor(Math.random() * 30);
    const date = subDays(today, randomDaysAgo);
    // 30% chance for income, 70% for expense
    const type = Math.random() > 0.7 ? 'Income' : 'Expense';
    const possibleCategories = categories[type];
    const category = possibleCategories[Math.floor(Math.random() * possibleCategories.length)];
    
    // Random amount
    let amount;
    if (type === 'Income') {
      amount = Math.floor(Math.random() * 3000) + 500;
    } else {
      if (category === 'Rent') amount = Math.floor(Math.random() * 500) + 800;
      else amount = Math.floor(Math.random() * 150) + 10;
    }

    transactions.push({
      id: `tx-${i + 1}`,
      date: format(date, 'yyyy-MM-dd'),
      name: `${category} - ${type === 'Income' ? 'Payment' : 'Purchase'}`,
      amount: amount,
      category: category,
      type: type,
      rawDate: date.getTime()
    });
  }

  // Sort by date descending
  transactions.sort((a, b) => b.rawDate - a.rawDate);
  
  return transactions;
};

export const initialTransactions = generateTransactions();
