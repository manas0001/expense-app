const API_BASE_URL = 'http://localhost:3000';

const forgotPassword = async e => {
  e.preventDefault();

  const email = e.target.email.value;
  console.log(email);
  try {
    const response = await axios.post(`${API_BASE_URL}/password/userforgotpassword`, { email });

    console.log(response.data);
  } catch (error) {
    if (error.response) {
      console.log(error.response);
    }
    console.log(error);
  }
};
