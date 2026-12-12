const express = require('express');
const expenseController = require('../controller/expenseController');
const router = express.Router();

router.post('/:userId', expenseController.addExpense);
router.get('/:userId', expenseController.getExpenseByUserId);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;
