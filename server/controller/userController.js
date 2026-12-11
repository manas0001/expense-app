const Users = require('../models/userModel');

const addUser = async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      throw new Error('All fields are required');
    }
    const existingUser = await Users.findOne({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(400).send('User Already exists! Login instead');
    }

    const user = await Users.create({
      username,
      email,
      password,
    });

    console.log('Added user: ', user);
    res.status(201).json({
      status: 'success',
      message: 'Account created successfully',
      data: {
        user: user,
      },
    });
  } catch (error) {
    console.log('Error in addUser: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { addUser };
