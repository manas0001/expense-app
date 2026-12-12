const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitButton = document.querySelector('#submit-btn');
const API_BASE_URL = 'http://localhost:3000/api/users';
const message = document.querySelector('#message');

submitButton.addEventListener('click', async () => {
  message.textContent = '';

  try {
    if (!email.reportValidity() || !password.reportValidity()) return;
    const user = {
      email: email.value,
      password: password.value,
    };

    const response = await axios.post(`${API_BASE_URL}/login`, user);
    if (response.data.status === 'success') {
      message.textContent = response.data.message;
      console.log(response.data);
      console.log(response.data.user);
      localStorage.setItem('token', response.data.token);
      window.location.href = '../index.html';
    } else {
      message.textContent = response.data.message || 'Login failed';
    }
    email.value = '';
    password.value = '';
  } catch (error) {
    if (error.response) {
      const { data } = error.response;
      message.textContent = data.message;
    } else {
      message.textContent = error.message || 'An unexpected error occurred.';
    }
  }
});
