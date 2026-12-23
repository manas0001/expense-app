const sequelize = require('../config/db-connection');
const generateGategory = require('../middleware/geminiCategoryGenerator');
const Expense = require('../models/expenseModel');
const User = require('../models/userModel');
const uploadTxtFile = require('../services/s3BucketService');

const addExpense = async (req, res) => {
  const t = await sequelize.transaction();

  t.afterCommit(() => {
    console.log('Safely commited to DB!');
  });
  try {
    let { amount, description, category } = req.body;

    if (!category) {
      category = await generateGategory(description);
      console.log('Category in add expense', category);
    }

    const newExpense = await Expense.create(
      {
        amount,
        description,
        category,
        userId: req.user.id,
      },
      { transaction: t }
    );
    console.log('Expense created successfully: ', newExpense);

    // adding to user totalExpense
    const user = await User.findByPk(req.user.id, { transaction: t });
    user.totalExpense += newExpense.amount;
    await user.save({ transaction: t });

    await t.commit();

    res.status(201).json({
      status: 'success',
      message: 'Expense added successfully',
      expense: newExpense,
    });
  } catch (error) {
    await t.rollback();
    console.log('Error in addExpense: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const getExpenseByUserId = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit);

    const { count, rows: allExpense } = await Expense.findAndCountAll({
      where: {
        userId: req.user.id,
      },
      order: [['id', 'DESC']],
      offset: (page - 1) * limit,
      limit: limit,
    });

    console.log('Fetched expenses: ', allExpense);
    res.status(200).json({
      status: 'success',
      message: `Fetched expenses for the user`,
      expenses: allExpense,
      pagination: {
        page,
        totalPages: Math.ceil(count / limit),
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
  const t = await sequelize.transaction();

  t.afterCommit(() => console.log('Safely commited to DB!'));

  try {
    const { id } = req.params;
    const expense = await Expense.findOne({
      where: {
        id: id,
      },
      transaction: t,
    });

    if (!expense) {
      return res.status(404).json({
        status: 'fail',
        message: `Expense not found`,
      });
    }

    await expense.destroy({ transaction: t });
    console.log('Expense deleted');

    // subtract from totalExpense
    const user = await User.findByPk(req.user.id, { transaction: t });
    user.totalExpense -= expense.amount;
    await user.save({ transaction: t });

    await t.commit();

    res.status(200).json({
      status: 'success',
      message: 'Deleted expense',
    });
  } catch (error) {
    t.rollback();
    console.log('Error in deleteExpense: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const allUserExpense = async (req, res) => {
  try {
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

const downloadExpense = async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      where: {
        userId: req.user.id,
      },
    });
    console.log(expenses);
    const userId = req.user.id;

    const data = JSON.stringify(expenses);

    const fileName = `Expenses${userId}/${new Date().toISOString()}.txt`;

    const fileURL = await uploadTxtFile(data, fileName);
    console.log('Respones: ', fileURL);
    res.status(200).json({
      status: 'success',
      fileURL,
    });
  } catch (error) {
    console.log('Error in downloadExpense:', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { addExpense, getExpenseByUserId, deleteExpense, allUserExpense, downloadExpense };
