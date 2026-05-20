import { useState } from 'react';

function TransactionForm({ onSubmit, editData, onCancel, loading }) {
  const [formData, setFormData] = useState({
    title: editData?.title || '',
    amount: editData?.amount || '',
    type: editData?.type || 'expense',
    date: editData?.date
      ? new Date(editData.date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
    description: editData?.description || ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.amount || Number(formData.amount) <= 0)
      newErrors.amount = 'Amount must be greater than 0';
    if (!formData.date) newErrors.date = 'Date is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  };

  const base = "w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all";

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 animate-slide-down">
      <h2 className="text-lg font-semibold mb-5 text-gray-800">
        {editData ? 'Edit Transaction' : 'Add New Transaction'}
      </h2>

      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Salary, Groceries"
          className={`${base} ${errors.title ? 'border-red-400' : 'border-gray-300'}`}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0.01"
            step="0.01"
            className={`${base} ${errors.amount ? 'border-red-400' : 'border-gray-300'}`}
          />
          {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={`${base} border-gray-300`}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`${base} ${errors.date ? 'border-red-400' : 'border-gray-300'}`}
        />
        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
      </div>

      <div className="mb-6">
        <label className="block text-sm text-gray-600 mb-1">Description (optional)</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={2}
          placeholder="Add a note..."
          className={`${base} border-gray-300 resize-none`}
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg
                     font-medium text-sm transition-all duration-200 active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Saving...' : editData ? 'Update Transaction' : 'Add Transaction'}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50
                       transition-all duration-200 active:scale-95"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TransactionForm;