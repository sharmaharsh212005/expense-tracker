function Dashboard({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const format = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className={`p-5 rounded-xl border ${balance >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-red-50 border-red-200'}`}>
        <p className="text-sm text-gray-500 mb-1">Current Balance</p>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-red-600'}`}>
          {format(balance)}
        </p>
      </div>

      <div className="p-5 rounded-xl border bg-green-50 border-green-200">
        <p className="text-sm text-gray-500 mb-1">Total Income</p>
        <p className="text-2xl font-bold text-green-700">+{format(totalIncome)}</p>
      </div>

      <div className="p-5 rounded-xl border bg-red-50 border-red-200">
        <p className="text-sm text-gray-500 mb-1">Total Expenses</p>
        <p className="text-2xl font-bold text-red-600">-{format(totalExpense)}</p>
      </div>
    </div>
  );
}

export default Dashboard;