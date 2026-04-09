import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as LineTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend
} from 'recharts';
import { format, parseISO } from 'date-fns';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CF2', '#F28CB1', '#8CE8F2'];

const Charts = ({ transactions, darkMode }) => {
  // Prepare data for Line Chart (Balance Trend)
  const balanceTrendData = useMemo(() => {
    // Group transactions by date
    const dailyTx = {};
    transactions.forEach(tx => {
      if (!dailyTx[tx.date]) {
        dailyTx[tx.date] = 0;
      }
      dailyTx[tx.date] += tx.type === 'Income' ? tx.amount : -tx.amount;
    });

    // Sort dates
    const sortedDates = Object.keys(dailyTx).sort();
    
    // Calculate running balance
    let currentBalance = 0;
    return sortedDates.map(date => {
      currentBalance += dailyTx[date];
      return {
        date: format(parseISO(date), 'MMM dd'),
        balance: currentBalance
      };
    });
  }, [transactions]);

  // Prepare data for Pie Chart (Spending Breakdown)
  const spendingData = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'Expense');
    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});
    
    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const textColor = darkMode ? '#E5E7EB' : '#374151'; // gray-200 vs gray-700
  const gridColor = darkMode ? '#374151' : '#E5E7EB'; // gray-700 vs gray-200

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Line Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Balance Trend</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={balanceTrendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
              <LineTooltip 
                contentStyle={{ backgroundColor: darkMode ? '#1F2937' : '#FFFFFF', border: 'none', borderRadius: '8px', color: textColor }}
                itemStyle={{ color: textColor }}
                formatter={(value) => [`₹${value}`, 'Balance']}
              />
              <Line type="monotone" dataKey="balance" stroke="#3B82F6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending Breakdown</h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          {spendingData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <PieTooltip 
                  contentStyle={{ backgroundColor: darkMode ? '#1F2937' : '#FFFFFF', border: 'none', borderRadius: '8px', color: textColor }}
                  itemStyle={{ color: textColor }}
                  formatter={(value) => [`₹${value}`, 'Amount']}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: textColor }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No expenses recorded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Charts;
