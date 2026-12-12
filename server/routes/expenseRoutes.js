const express = require('express');
const expenseController = require('../controller/expenseController');
const authenticate = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authenticate, expenseController.addExpense);
router.get('/', authenticate, expenseController.getExpenseByUserId);
router.delete('/:id', authenticate, expenseController.deleteExpense);

module.exports = router;
