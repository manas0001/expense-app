const username = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitButton = document.querySelector('#submit-btn');
const API_BASE_URL = 'http://localhost:3000/api/users';

submitButton.addEventListener('click', async () => {
  try {
    if (!username.reportValidity() || !email.reportValidity() || !password.reportValidity()) return;

    const user = {
      username: username.value,
      email: email.value,
      password: password.value,
    };

    console.log(user);

    username.value = '';
    email.value = '';
    password.value = '';

    const response = await axios.post(`${API_BASE_URL}/signup`, { ...user });
    console.log(response);
  } catch (error) {
    console.log('Error in submit eventlistener: ', error.message);
  }
});
