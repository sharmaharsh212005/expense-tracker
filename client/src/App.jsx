import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionItem from './components/TransactionItem';
import * as api from './api/transactions';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [filter, setFilter] = useState({ type: 'all', search: '' });

  useEffect(() => {
    fetchTransactions();
  }, [filter]);

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getTransactions({
        type: filter.type !== 'all' ? filter.type : undefined,
        search: filter.search || undefined
      });
      setTransactions(response.data.data);
    } catch (err) {
      setError('Could not load transactions. Make sure your server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editData) {
        await api.updateTransaction(editData._id, formData);
      } else {
        await api.createTransaction(formData);
      }
      setShowForm(false);
      setEditData(null);
      fetchTransactions();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Try again.';
      setError(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await api.deleteTransaction(id);
      fetchTransactions();
    } catch (err) {
      setError('Failed to delete. Try again.');
    }
  };

  const handleEdit = (transaction) => {
    setEditData(transaction);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Expense Tracker</h1>
            <p className="text-xs text-gray-400">Manage your income and expenses</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setEditData(null); }}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium
                       px-4 py-2 rounded-lg transition-all duration-200 active:scale-95"
          >
            {showForm ? 'Close' : '+ Add Transaction'}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3
                          rounded-lg flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-4 font-bold text-red-400 hover:text-red-600">
              ×
            </button>
          </div>
        )}

        {showForm && (
          <TransactionForm
            onSubmit={handleSubmit}
            editData={editData}
            onCancel={handleCancelForm}
            loading={formLoading}
          />
        )}

        <Dashboard transactions={transactions} />

        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search by title..."
              value={filter.search}
              onChange={e => setFilter(prev => ({ ...prev, search: e.target.value }))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <select
              value={filter.type}
              onChange={e => setFilter(prev => ({ ...prev, type: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {loading && (
            <p className="text-center text-gray-400 text-sm py-10">Loading...</p>
          )}

          {!loading && transactions.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-5xl mb-4">💸</p>
              <p className="font-medium text-gray-500">No transactions yet</p>
              <p className="text-sm mt-1">Click the button above to add your first one</p>
            </div>
          )}

          {!loading && transactions.map(transaction => (
            <TransactionItem
              key={transaction._id}
              transaction={transaction}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;