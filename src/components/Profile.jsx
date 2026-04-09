import React, { useState } from 'react';
import { User, Mail, Phone, Building, CreditCard, Plus, Save, Edit2, Trash2, Shield } from 'lucide-react';

const Profile = ({ role, userProfile, setUserProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...userProfile });
  const [isAddingBank, setIsAddingBank] = useState(false);
  const [newBank, setNewBank] = useState({ bankName: '', accountType: 'Checking', accountNumber: '' });

  const handleSaveProfile = () => {
    setUserProfile(editForm);
    setIsEditing(false);
  };

  const handleAddBank = () => {
    if (!newBank.bankName || !newBank.accountNumber) return;
    setUserProfile({
      ...userProfile,
      bankAccounts: [
        ...userProfile.bankAccounts,
        { id: Date.now().toString(), ...newBank }
      ]
    });
    setNewBank({ bankName: '', accountType: 'Checking', accountNumber: '' });
    setIsAddingBank(false);
  };

  const handleDeleteBank = (id) => {
    setUserProfile({
      ...userProfile,
      bankAccounts: userProfile.bankAccounts.filter(bank => bank.id !== id)
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-12 sm:-mt-16 mb-4 sm:mb-0 gap-4">
            <div className="flex items-end gap-4">
              <img 
                src={userProfile.photoUrl} 
                alt="Profile" 
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-800 bg-white dark:bg-gray-800"
              />
              <div className="mb-2">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{userProfile.name}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{role} Account</p>
              </div>
            </div>
            
            {role === 'Admin' && !isEditing && (
              <button 
                onClick={() => { setEditForm(userProfile); setIsEditing(true); }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors mb-2"
              >
                <Edit2 className="w-4 h-4" /> Edit Profile
              </button>
            )}
            {role === 'Admin' && isEditing && (
              <button 
                onClick={handleSaveProfile}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors mb-2"
              >
                <Save className="w-4 h-4" /> Save Details
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 border-b border-gray-100 dark:border-gray-700 pb-2">Contact Information</h3>
              
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <User className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Full Name</p>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={editForm.name} 
                      onChange={e => setEditForm({...editForm, name: e.target.value})}
                      className="w-full mt-1 px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="font-medium">{userProfile.name}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email Address</p>
                  {isEditing ? (
                    <input 
                      type="email" 
                      value={editForm.email} 
                      onChange={e => setEditForm({...editForm, email: e.target.value})}
                      className="w-full mt-1 px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="font-medium">{userProfile.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Phone Number</p>
                  {isEditing ? (
                    <input 
                      type="tel" 
                      value={editForm.phone} 
                      onChange={e => setEditForm({...editForm, phone: e.target.value})}
                      className="w-full mt-1 px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="font-medium">{userProfile.phone}</p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Visual aesthetic filler for layout balance */}
            <div className="hidden md:flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center text-gray-500 dark:text-gray-400">
               <Shield className="w-12 h-12 mb-3 text-gray-300 dark:text-gray-600" />
               <p className="text-sm font-medium">Verified Account</p>
               <p className="text-xs mt-1">Identity validation completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bank Accounts Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Building className="w-6 h-6 text-blue-500" /> Bank Accounts
          </h2>
          {role === 'Admin' && !isAddingBank && (
            <button 
              onClick={() => setIsAddingBank(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Bank
            </button>
          )}
        </div>

        {/* Add Bank Form */}
        {role === 'Admin' && isAddingBank && (
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-gray-200 dark:border-gray-600">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Add New Bank Account</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Bank Name</label>
                <input 
                  type="text" 
                  value={newBank.bankName}
                  onChange={e => setNewBank({...newBank, bankName: e.target.value})}
                  placeholder="e.g. Chase Bank"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Account Type</label>
                <select 
                  value={newBank.accountType}
                  onChange={e => setNewBank({...newBank, accountType: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm dark:text-white appearance-none"
                >
                  <option>Checking</option>
                  <option>Savings</option>
                  <option>Business</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Account Number</label>
                <input 
                  type="text" 
                  value={newBank.accountNumber}
                  onChange={e => setNewBank({...newBank, accountNumber: e.target.value})}
                  placeholder="e.g. **** 1234"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm dark:text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setIsAddingBank(false)}
                className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddBank}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Save Account
              </button>
            </div>
          </div>
        )}

        {/* Bank List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {userProfile.bankAccounts.map((bank) => (
            <div key={bank.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group relative">
              <div className="flex justify-between items-start mb-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                  <Building className="w-5 h-5" />
                </div>
                {role === 'Admin' && (
                  <button 
                    onClick={() => handleDeleteBank(bank.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md opacity-0 group-hover:opacity-100 transition-all absolute top-3 right-3"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{bank.bankName}</h4>
              <div className="flex items-center gap-2 mt-1 mb-2">
                <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                  {bank.accountType}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                <CreditCard className="w-4 h-4" /> {bank.accountNumber}
              </p>
            </div>
          ))}
          
          {userProfile.bankAccounts.length === 0 && (
            <div className="col-span-full text-center py-8 text-gray-500 dark:text-gray-400">
              No bank accounts added yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
