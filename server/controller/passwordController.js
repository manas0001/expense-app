const { BrevoClient } = require('@getbrevo/brevo');
const { brevo_api_key } = require('../config/config');
const uuid = require('uuid');
const User = require('../models/userModel');
const ForgotPasswordRequest = require('../models/forgotPasswordRequests');
const sequelize = require('../config/db-connection');

const userForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email);

    const user = await User.findOne({
      where: {
        email: email,
      },
      attributes: ['id'],
    });

    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'User not found',
      });
    }

    console.log(user);

    const uid = uuid.v4();

    const forgotPassUser = await ForgotPasswordRequest.create({
      id: uid,
      userId: user.id,
    });

    console.log('Created forgotPassUser: ', forgotPassUser);

    const brevo = new BrevoClient({
      apiKey: brevo_api_key,
    });

    const result = await brevo.transactionalEmails.sendTransacEmail({
      subject: 'Password Reset link',
      sender: {
        name: 'Sender',
        email: 'manas.srivastava.444@gmail.com',
      },
      to: [{ email }],
      textContent: `Link is only for onetime use <a href="http://localhost:3000/password/resetpassword/${uid}">Reset password</a>`,
    });

    console.log('Email sent:', result);
    res.status(200).json({
      status: 'success',
      message: 'Email sent successfully',
      result: result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'fail',
      message: 'Failed to send an email',
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { uid } = req.params;

    const forgotPassUser = await ForgotPasswordRequest.findByPk(uid);
    if (forgotPassUser) {
      if (!forgotPassUser.isActive) {
        return res.status(400).send(
          `<html>
            <h1>link has expired</h1>
          </html>`
        );
      }
    }

    forgotPassUser.isActive = false;
    await forgotPassUser.save();

    res.status(200).send(
      `<html>
      <script>
            function formsubmitted(e){
                e.preventDefault();
                console.log('called')
            }
        </script>
        <body>
        <form action="/password/updatepassword/${uid}" method="get">
            <label for="newpassword">Enter New password</label>
            <input name="newpassword" type="password" required></input>
            <button>reset password</button>
        </form>
        </body>
        </html>`
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({
      sataus: 'fail',
      message: 'Error in reset password',
    });
  }
};

const updatepassword = async (req, res) => {
  try {
    const { uid } = req.params;
    const { newpassword } = req.query;

    console.log(newpassword);

    const forgotPass = await ForgotPasswordRequest.findByPk(uid);

    console.log(typeof forgotPass.userId, forgotPass.userId);

    const user = await User.findByPk(forgotPass.userId);
    user.password = newpassword;
    await user.save();

    res.status(200).send(
      `<html>
            <h1> password changed sucessfully</h1>
        </html>`
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({
      sataus: 'fail',
      message: 'Error in update password',
    });
  }
};

module.exports = {
  userForgotPassword,
  resetPassword,
  updatepassword,
};
