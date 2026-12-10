const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db-connection');
const config = require('./config/config');

const app = express();

// routers
const userRouter = require('./routes/userRoutes');

app.use(cors());

// json body parser
app.use(express.json());

app.use('/api/users', userRouter);

db.sync({ alter: true }).then(() => {
  console.log('Database connected!');
  app.listen(config.port, () => {
    console.log(`Server is running on PORT: ${config.port}`);
  });
});
