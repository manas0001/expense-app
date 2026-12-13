const API_BASE_URL = 'http://localhost:3000/api';
const user = JSON.parse(localStorage.getItem('user'));
const token = localStorage.getItem('token');
const premiumButton = document.querySelector('.premium-button');

if (!token) {
  console.log('Unavailable Token');
  window.location.href = './pages/login.html';
}

premiumButton.addEventListener('click', async () => {
  window.location.href = `${API_BASE_URL}/payment`;
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/expense`, { headers: { Authorization: `Bearer ${token}` } });
    if (response.data.status === 'success') {
      const { data } = response;
      console.log(data.expenses);
      for (const expense of data.expenses) {
        renderExpense(expense);
      }
    }
  } catch (error) {
    console.log(error);
  }
});

async function addNewExpense(e) {
  try {
    e.preventDefault();

    const expense = {
      amount: e.target.amount.value,
      description: e.target.description.value,
      category: e.target.category.value,
    };

    console.log(expense);

    const response = await axios.post(`${API_BASE_URL}/expense`, expense, {
      headers: { Authorization: `Bearer ${token}` },
    });
    renderExpense(response.data.expense);
  } catch (error) {
    console.log(error);
  }
}

async function renderExpense(item) {
  const ul = document.querySelector('#list-item');
  console.log(item);
  const li = createElement('li', 'item', `${item.amount} ${item.description} ${item.category}`, item.id);
  const deleteButton = createElement('button', 'delete-button', 'Delete');
  deleteButton.onclick = () => deleteItem(item.id);
  console.log(li);
  console.log(deleteButton);
  li.append(deleteButton);
  ul.append(li);
}

const createElement = (tag, className, textContent = '', id = '') => {
  const element = document.createElement(tag);
  element.className = className;
  element.id = id;
  element.textContent = textContent;

  return element;
};

async function deleteItem(id) {
  try {
    await axios.delete(`${API_BASE_URL}/expense/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    const li = document.getElementById(id);
    li.remove();
  } catch (error) {
    console.log(error);
  }
}
