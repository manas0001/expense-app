const Expense = require('../models/expenseModel');

const addExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body;
    const { userId } = req.params;
    const newExpense = await Expense.create({
      amount,
      description,
      category,
      userId,
    });

    console.log('Expense created successfully: ', newExpense);
    res.status(201).json({
      status: 'success',
      message: 'Expense added successfully',
      data: {
        expense: newExpense,
      },
    });
  } catch (error) {
    console.log('Error in addExpense: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const getExpenseByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const allExpense = await Expense.findAll({
      where: {
        userId: userId,
      },
    });

    if (addExpense.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Expense not found for userId: ${userId}`,
      });
    }

    console.log('Fetched expenses: ', allExpense);
    res.status(200).json({
      status: 'success',
      message: `Fetched expenses for userId: ${userId}`,
      data: {
        expenses: allExpense,
      },
    });
  } catch (error) {
    console.log('Error in getExpenseByUserId: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOne({
      where: {
        id: id,
      },
    });

    if (!expense) {
      return res.status(404).json({
        status: 'fail',
        message: `Expense not found`,
      });
    }

    await expense.destroy();
    console.log('Expense deleted');
    res.status(200).json({
      status: 'success',
      message: 'Deleted expense',
    });
  } catch (error) {
    console.log('Error in deleteExpense: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { addExpense, getExpenseByUserId, deleteExpense };
