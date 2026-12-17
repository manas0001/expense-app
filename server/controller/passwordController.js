const { BrevoClient } = require('@getbrevo/brevo');
const { brevo_api_key } = require('../config/config');

const userForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email);
    const brevo = new BrevoClient({
      apiKey: brevo_api_key,
    });
    const result = await brevo.transactionalEmails.sendTransacEmail({
      subject: 'Password Reset',
      sender: {
        name: 'Sender',
        email: 'manas.srivastava.444@gmail.com',
      },
      to: [{ email }],
      textContent: 'Hello',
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

module.exports = {
  userForgotPassword,
};
