const User = require('./userModel');
const Expense = require('./expenseModel');

// Many to one association
User.hasMany(Expense, { foreignKey: 'userId' });
Expense.belongsTo(User, { foreignKey: 'userId' });

module.exports = { User, Expense };
