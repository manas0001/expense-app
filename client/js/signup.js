const userName = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitButton = document.querySelector('#submit-btn');
const url = 'http://localhost:3000/user/signup';

submitButton.addEventListener('click', async () => {
  try {
    if (!userName.reportValidity() || !email.reportValidity() || !password.reportValidity()) return;

    const user = {
      name: userName.value,
      email: email.value,
      password: password.value,
    };

    console.log(user);

    userName.value = '';
    email.value = '';
    password.value = '';

    const response = await axios.post(url, { ...user });
    console.log(response);
  } catch (error) {
    console.log('Error in submit eventlistener: ', error.message);
  }
});
