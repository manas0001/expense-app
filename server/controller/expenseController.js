const sequelize = require('../config/db-connection');
const generateGategory = require('../middleware/geminiCategoryGenerator');
const Expense = require('../models/expenseModel');
const User = require('../models/userModel');

const addExpense = async (req, res) => {
  try {
    let { amount, description, category } = req.body;

    if (!category) {
      category = await generateGategory(description);
      console.log('Category in add expense', category);
    }

    const newExpense = await Expense.create({
      amount,
      description,
      category,
      userId: req.user.id,
    });
    console.log('Expense created successfully: ', newExpense);

    // adding to user totalExpense
    const user = await User.findByPk(req.user.id);
    user.totalExpense += newExpense.amount;
    await user.save();

    res.status(201).json({
      status: 'success',
      message: 'Expense added successfully',
      expense: newExpense,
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
    const allExpense = await Expense.findAll({
      where: {
        userId: req.user.id,
      },
    });

    if (addExpense.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Expense not found for the user`,
      });
    }

    console.log('Fetched expenses: ', allExpense);
    res.status(200).json({
      status: 'success',
      message: `Fetched expenses for the user`,
      expenses: allExpense,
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

    // subtract from totalExpense
    const user = await User.findByPk(req.user.id);
    user.totalExpense -= expense.amount;
    await user.save();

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

const allUserExpense = async (req, res) => {
  try {
    // const userExpenseList = await User.findAll({
    //   // attributes: [
    //   //   'username',
    //   //   [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('Expenses.amount')), 0), 'totalExpense'],
    //   // ],
    //   attributes: ['username', [sequelize.fn('SUM', sequelize.col('Expenses.amount')), 'totalExpense']],
    //   include: [
    //     {
    //       model: Expense,
    //       attributes: [],
    //       // required: true, // Only returns users who have at least 1 expense
    //     },
    //   ],
    //   group: ['User.id', 'User.username'],
    //   order: [[sequelize.col('totalExpense'), 'Desc nulls last']],
    // });

    const userExpenseList = await User.findAll({
      attributes: ['username', 'totalExpense'],
      order: [[sequelize.col('totalExpense'), 'DESC']],
    });
    console.log(userExpenseList);
    res.status(200).json({
      status: 'success',
      message: 'Fetched all users with total expense.',
      userExpenseList: userExpenseList,
    });
  } catch (error) {
    console.log('Error in allUserExpense: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { addExpense, getExpenseByUserId, deleteExpense, allUserExpense };
