const Users = require('../models/userModel');

const addUser = async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, password } = req.body;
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
    res.status(201).json({ message: 'success', user: user });
  } catch (error) {
    console.log('Error in addUser: ', error);
    res.status(500).send(error.message);
  }
};

module.exports = { addUser };
