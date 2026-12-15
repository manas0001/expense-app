const User = require('../models/userModel');
const { createToken } = require('../utils/tokenHelper');

const getSafeUser = user => {
  const plainUser = user.toJSON ? user.toJSON() : user;
  const { id, password, ...safeUser } = plainUser;
  return safeUser;
};

const addUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      throw new Error('All fields are required');
    }
    const existingUser = await User.findOne({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        status: 'fail',
        message: 'Email already exists. Login instead!',
      });
    }

    const user = await User.create({
      username,
      email,
      password,
    });
    console.log('Added user: ', user.toJSON());
    res.status(201).json({
      status: 'success',
      message: 'Account created successfully',
      user: getSafeUser(user),
    });
  } catch (error) {
    console.log('Error in addUser: ', error);
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({
      where: {
        email: email,
      },
      attributes: {
        include: ['password'],
      },
    });

    if (!existingUser) {
      return res.status(404).json({
        status: 'fail',
        message: 'User with the email not found!',
      });
    }

    if ((await existingUser.comparePassword(password)) === false) {
      return res.status(401).json({
        status: 'fail',
        message: 'Incorrect Password!',
      });
    }

    const token = await createToken({
      id: existingUser.id,
      email: existingUser.email,
    });

    res.status(200).json({
      status: 'success',
      message: 'User logged in!',
      token,
      user: getSafeUser(existingUser),
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const isPremium = async (req, res) => {
  try {
    console.log('REquested to check is premium');
    const user = await User.findByPk(req.user.id);
    console.log('IsPremium: ', user);
    res.status(200).json({
      status: 'success',
      message: 'Premium Account.',
      isPremium: user.isPremium,
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { addUser, loginUser, isPremium };
