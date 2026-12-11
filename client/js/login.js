const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitButton = document.querySelector('#submit-btn');
const API_BASE_URL = 'http://localhost:3000/api/users';

submitButton.addEventListener('click', async () => {
  try {
    if (!email.reportValidity() || !password.reportValidity()) return;
    const user = {
      email: email.value,
      password: password.value,
    };

    const response = await axios.post(`${API_BASE_URL}/login`, { ...user });
    if (response.status === 'success') {
      console.log('Logged in successfully');
    } else {
      throw new Error(response.message);
    }
  } catch (error) {
    console.log(error);
    console.log(error.message);
  }
});
