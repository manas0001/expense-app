const User = require('./userModel');
const Expense = require('./expenseModel');
const ForgotPasswordRequest = require('./forgotPasswordRequests');

// Many to one association
User.hasMany(Expense, { foreignKey: 'userId' });
Expense.belongsTo(User, { foreignKey: 'userId' });

// user and forgotpasswordrequest association
User.hasMany(ForgotPasswordRequest, { foreignKey: 'userId' });
ForgotPasswordRequest.belongsTo(User, { foreignKey: 'userId' });

module.exports = { User, Expense };
