const Transaction = require('../models/Transaction');

const getTransactions = async (req, res) => {
  try {
    const { type, search } = req.query;

    let filter = {};

    if (type && type !== 'all') {
      filter.type = type;
    }

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    const transactions = await Transaction.find(filter).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching transactions'
    });
  }
};

const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, date, description } = req.body;

    if (!title || !amount || !type || !date) {
      return res.status(400).json({
        success: false,
        message: 'Title, amount, type and date are required'
      });
    }

    const transaction = await Transaction.create({
      title,
      amount,
      type,
      date,
      description
    });

    res.status(201).json({
      success: true,
      data: transaction,
      message: 'Transaction created successfully'
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while creating transaction'
    });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      data: transaction,
      message: 'Transaction updated successfully'
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid transaction ID' });
    }
    res.status(500).json({ success: false, message: 'Server error while updating' });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findByIdAndDelete(id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid transaction ID' });
    }
    res.status(500).json({ success: false, message: 'Server error while deleting' });
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
};