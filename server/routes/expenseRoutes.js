const express = require('express');
const expenseController = require('../controller/expenseController');
const authenticate = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authenticate);

router.post('/', expenseController.addExpense);
router.get('/', expenseController.getExpenseByUserId);
router.delete('/:id', expenseController.deleteExpense);
router.get('/alluserexpense', expenseController.allUserExpense);

module.exports = router;
