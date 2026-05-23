const btn = document.querySelector('button');
const nameInput = document.querySelector('.nameInput');
const amountInput = document.querySelector('.amountInput');
const list = document.querySelector('.list');
const totalAmount = document.querySelector('.total');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let total = 0;

// render existing expenses
expenses.forEach(exp => {
  createExpense(exp.name, exp.amount);
  total += exp.amount;
});
totalAmount.innerText = `Total : ₹${total}`;

btn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);

  if (name === '' || amount <= 0) return;

  expenses.push({ name, amount });
  localStorage.setItem('expenses', JSON.stringify(expenses));

  createExpense(name, amount);

  total += amount;
  totalAmount.innerText = `Total : ₹${total}`;

  nameInput.value = '';
  amountInput.value = '';
});

function createExpense(name, amount) {
  const element = document.createElement('div');
  element.classList.add('element');

  const text = document.createElement('span');
  text.innerText = `${name} : ₹${amount}`;

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = 'Delete';

  deleteBtn.addEventListener('click', () => {
    list.removeChild(element);
    expenses = expenses.filter(e => !(e.name === name && e.amount === amount));
    localStorage.setItem('expenses', JSON.stringify(expenses));

    total -= amount;
    totalAmount.innerText = `Total : ₹${total}`;
  });

  element.appendChild(text);
  element.appendChild(deleteBtn);
  list.appendChild(element);
}
