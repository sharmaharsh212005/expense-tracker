function TransactionItem({ transaction, onEdit, onDelete }) {
  const format = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

  const isIncome = transaction.type === 'income';

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl border
                    border-gray-100 hover:shadow-md transition-all duration-200 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className={`w-1.5 h-10 rounded-full ${isIncome ? 'bg-green-500' : 'bg-red-400'}`} />
        <div>
          <p className="font-medium text-gray-800 text-sm">{transaction.title}</p>
          <p className="text-xs text-gray-400">{formatDate(transaction.date)}</p>
          {transaction.description && (
            <p className="text-xs text-gray-400 mt-0.5">{transaction.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className={`font-semibold text-sm ${isIncome ? 'text-green-600' : 'text-red-500'}`}>
          {isIncome ? '+' : '-'}{format(transaction.amount)}
        </span>

        <button
          onClick={() => onEdit(transaction)}
          className="text-xs px-2 py-1 text-blue-500 hover:text-blue-700 hover:bg-blue-50
                     rounded transition-colors"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(transaction._id)}
          className="text-xs px-2 py-1 text-red-400 hover:text-red-600 hover:bg-red-50
                     rounded transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;