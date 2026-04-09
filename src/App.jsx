import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import Insights from './components/Insights';
import Transactions from './components/Transactions';
import AddTransactionModal from './components/AddTransactionModal';
import Profile from './components/Profile';
import LoadingScreen from './components/LoadingScreen';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initialTransactions } from './data';

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState('Admin'); // 'Admin' or 'Viewer'
  const [darkMode, setDarkMode] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  
  // Profile State
  const [userProfile, setUserProfile] = useState({
    name: 'Saroj kumar',
    email: 'sarojkumar@wealthwatch.com',
    phone: '+91 xxxxxx06',
    photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bankAccounts: [
      { id: '1', bankName: 'Chase Bank', accountType: 'Checking', accountNumber: '**** 1234' }
    ]
  });

  // Apply dark mode to HTML tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Init AOS
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
  }, []);

  // Handle adding a transaction
  const handleAddTransaction = (newTx) => {
    setTransactions([newTx, ...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  // Handle deleting a transaction
  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(tx => tx.id !== id));
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col">
      <Navbar 
        role={role} 
        setRole={setRole} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        toggleDrawer={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        
        <main className="flex-1 overflow-y-auto w-full p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <>
                <div data-aos="fade-up" data-aos-delay="100">
                  <SummaryCards transactions={transactions} />
                </div>
                <div data-aos="fade-up" data-aos-delay="200">
                  <Charts transactions={transactions} darkMode={darkMode} />
                </div>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Insights transactions={transactions} />
                </div>
                <div data-aos="fade-up" data-aos-delay="400">
                  <Transactions 
                    transactions={transactions} 
                    deleteTransaction={handleDeleteTransaction}
                    role={role}
                    openModal={() => setIsModalOpen(true)}
                  />
                </div>
              </>
            )}

            {activeTab === 'profile' && (
              <div data-aos="fade-in">
                <Profile role={role} userProfile={userProfile} setUserProfile={setUserProfile} />
              </div>
            )}

            {activeTab === 'settings' && (
              <div data-aos="fade-in" className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Settings</h2>
                <p className="text-gray-500 dark:text-gray-400">Settings content goes here...</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal for Add Transaction */}
      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddTransaction} 
        currentBalance={transactions.reduce((acc, tx) => tx.type === 'Income' ? acc + tx.amount : acc - tx.amount, 0)}
      />
    </div>
  );
}

export default App;
