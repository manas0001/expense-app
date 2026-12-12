const username = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitButton = document.querySelector('#submit-btn');
const API_BASE_URL = 'http://localhost:3000/api/users';
const message = document.querySelector('#message');

submitButton.addEventListener('click', async () => {
  message.textContent = '';
  try {
    if (!username.reportValidity() || !email.reportValidity() || !password.reportValidity()) return;

    const user = {
      username: username.value,
      email: email.value,
      password: password.value,
    };

    console.log(user);

    const response = await axios.post(`${API_BASE_URL}/signup`, user);
    console.log(response);
    username.value = '';
    email.value = '';
    password.value = '';
    window.location.href = './login.html';
  } catch (error) {
    if (error.response) {
      const { data } = error.response;
      message.textContent = data.message;
    } else {
      console.log('Error in submit eventlistener: ', error.message);
    }
  }
});
