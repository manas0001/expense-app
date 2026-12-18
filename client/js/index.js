const API_BASE_URL = 'http://localhost:3000/api';
const user = JSON.parse(localStorage.getItem('user'));
const token = localStorage.getItem('token');
const premiumButton = document.querySelector('.premium-button');
const cashfree = Cashfree({ mode: 'sandbox' });
const leaderboardButton = document.getElementById('leaderboard-button');
const detailedExpenseButton = document.getElementById('btn-detailed-expense');

if (!token) {
  console.log('Unavailable Token');
  window.location.href = './pages/login.html';
}

premiumButton.addEventListener('click', async () => {
  if (!token) {
    window.location.href = './pages/login.html';
    return;
  }

  premiumButton.disabled = true;

  try {
    const { data: order } = await axios.post(
      `${API_BASE_URL}/payment/pay`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const result = await cashfree.checkout({
      paymentSessionId: order.paymentSessionId,
      redirectTarget: '_modal',
    });

    if (result?.redirect) {
      console.log('Payment is continuing in the browser.');
      return;
    }

    if (result?.error) {
      console.warn('Checkout closed or reported an error:', result.error);
    }

    const { data } = await axios.get(`${API_BASE_URL}/payment/payment-status/${order.orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const message = data.orderStatus === 'Success' ? 'Payment successful!' : `Payment status: ${data.orderStatus}`;
    premiumAccount(true);
    console.log(message);
  } catch (error) {
    console.error('Payment failed:', error);
  } finally {
    premiumButton.disabled = false;
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const premium = await axios.get(`${API_BASE_URL}/users/ispremium`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const { isPremium } = premium.data;

    premiumAccount(isPremium);

    console.log('Is Premium: ', isPremium);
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
  const tableBody = document.getElementById('expense-table-body');
  console.log(item);

  const tr = document.createElement('tr');
  tr.id = item.id;
  tr.innerHTML = `
    <td></td>
    <td>${item.amount}</td>
    <td>${item.description}</td>
    <td>${item.category}</td>
  `;

  const deleteButton = createElement('button', 'delete-button', 'Delete');
  deleteButton.onclick = () => deleteItem(item.id);

  const td = document.createElement('td');
  td.append(deleteButton);

  tr.append(td);

  tableBody.appendChild(tr);

  updateLeaderboard();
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
    const row = document.getElementById(id);
    row.remove();
    updateLeaderboard();
  } catch (error) {
    console.log(error);
  }
}

function premiumAccount(flag) {
  document.getElementById('premium-account-label').hidden = flag ? false : true;
  document.getElementById('premium-button').hidden = flag ? true : false;
  document.getElementById('leaderboard-button').hidden = flag ? false : true;
  detailedExpenseButton.hidden = flag ? false : true;
}

leaderboardButton.onclick = () => {
  if (leaderboardButton.textContent === 'Show Leaderboard') {
    document.querySelector('.leaderboard-container').hidden = false;
    populateLeaderBoard();
    leaderboardButton.textContent = 'Hide Leaderboard';
  } else {
    document.querySelector('.leaderboard-container').hidden = true;
    leaderboardButton.textContent = 'Show Leaderboard';
  }
};

// Detailed Expense event
detailedExpenseButton.onclick = () => {
  window.location.href = './pages/detailedExpense.html';
};

function updateLeaderboard() {
  if (leaderboardButton.textContent === 'Show Leaderboard') return;
  populateLeaderBoard();
}

async function populateLeaderBoard() {
  try {
    const tableBody = document.getElementById('leaderboard-table-body');
    tableBody.textContent = '';
    const response = await axios.get(`${API_BASE_URL}/expense/alluserexpense`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const { userExpenseList } = response.data;

    console.log(userExpenseList);

    for (const { username, totalExpense } of userExpenseList) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td></td>
        <td>${username}</td>
        <td>${totalExpense ? totalExpense : 0}</td>
      `;
      tableBody.append(tr);
    }
  } catch (error) {
    if (error.response) {
      console.log(error.response);
    }
    console.log(error);
  }
}
