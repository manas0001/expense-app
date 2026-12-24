const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./models');
const db = require('./config/db-connection');
const config = require('./utils/config');
const path = require('path');
const morgan = require('morgan');
const fs = require('fs');

// routers
const userRouter = require('./routes/authRoutes');
const expenseRouter = require('./routes/expenseRoutes');
const paymentRouter = require('./routes/paymentRoutes');
const passwordRouter = require('./routes/passwordRoutes');

const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' });

const app = express();

app.use(cors());

app.use(morgan('combined', { stream: accessLogStream }));

// json body parser
app.use(express.json());

app.use('/api/users', userRouter);
app.use('/api/expense', expenseRouter);
app.use('/api/payment', paymentRouter);
app.use('/password', passwordRouter);

db.sync({ alter: true }).then(() => {
  console.log('Database connected!');
  app.listen(config.port, () => {
    console.log(`Server is running on PORT: ${config.port}`);
  });
});
console.log('log');
