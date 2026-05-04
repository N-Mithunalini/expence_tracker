
    const form = document.getElementById('form');
    const text = document.getElementById('text');
    const amount = document.getElementById('amount');
    const list = document.getElementById('list');
    const balance = document.getElementById('balance');
    const income = document.getElementById('income');
    const expense = document.getElementById('expense');

    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    function updateLocalStorage() {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    function addTransaction(e) {
      e.preventDefault();

      const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
      };

      transactions.push(transaction);
      updateLocalStorage();
      addTransactionDOM(transaction);
      updateValues();

      text.value = '';
      amount.value = '';
    }

    function addTransactionDOM(transaction) {
      const sign = transaction.amount < 0 ? '-' : '+';

      const item = document.createElement('li');
      item.classList.add(transaction.amount < 0 ? 'expense' : 'income');

      item.innerHTML = `
        ${transaction.text}
        <span>${sign}Rs.${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
      `;

      list.appendChild(item);
    }

    function updateValues() {
      const amounts = transactions.map(t => t.amount);

      const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);

      const inc = amounts
        .filter(val => val > 0)
        .reduce((acc, val) => acc + val, 0)
        .toFixed(2);

      const exp = amounts
        .filter(val => val < 0)
        .reduce((acc, val) => acc + val, 0)
        .toFixed(2);

      balance.innerText = `Rs.${total}`;
      income.innerText = `Rs.${inc}`;
      expense.innerText = `Rs.${Math.abs(exp)}`;
    }

    function removeTransaction(id) {
      transactions = transactions.filter(t => t.id !== id);
      updateLocalStorage();
      init();
    }

    function init() {
      list.innerHTML = '';
      transactions.forEach(addTransactionDOM);
      updateValues();
    }

    form.addEventListener('submit', addTransaction);

    init();
