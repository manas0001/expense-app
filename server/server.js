const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./models');
const db = require('./config/db-connection');
const config = require('./config/config');

// routers
const userRouter = require('./routes/authRoutes');
const expenseRouter = require('./routes/expenseRoutes');

const app = express();

app.use(cors());

// json body parser
app.use(express.json());

app.use('/api/users', userRouter);
app.use('/api/expense', expenseRouter);

db.sync({ alter: true }).then(() => {
  console.log('Database connected!');
  app.listen(config.port, () => {
    console.log(`Server is running on PORT: ${config.port}`);
  });
});
