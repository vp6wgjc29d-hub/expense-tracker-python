// Load saved expenses from the browser, or start with an empty list
let expenses = JSON.parse(localStorage.getItem("expenses") || "[]");

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  const filter = document.getElementById("filter").value;
  const visible = expenses
    .map((item, index) => ({ ...item, index }))
    .filter(item => filter === "all" || item.category === filter);

  const list = document.getElementById("list");
  list.innerHTML = visible.length === 0
    ? '<li class="empty">No expenses here yet. Add your first one above! 🌱</li>'
    : visible.map(item =>
        `<li><span>${item.name} (${item.category})<br><small>${item.date || ""}</small></span>
         <span>$${item.amount.toFixed(2)}
         <button class="delete" onclick="deleteExpense(${item.index})">Delete</button></span></li>`
      ).join("");

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  document.getElementById("total").textContent = total.toFixed(2);

  const byCategory = {};
  expenses.forEach(item => {
    byCategory[item.category] = (byCategory[item.category] || 0) + item.amount;
  });
  document.getElementById("categoryTotals").textContent =
    Object.entries(byCategory)
      .map(([category, amount]) => `${category}: $${amount.toFixed(2)}`)
      .join("  •  ");
}

function addExpense() {
  const name = document.getElementById("name").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  if (!name || isNaN(amount) || amount <= 0) {
    alert("Please enter a name and a valid amount.");
    return;
  }
  const date = new Date().toLocaleDateString("en-CA");
  expenses.push({ name, amount, category, date });
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("name").focus();
  save();
  render();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  save();
  render();
}

// Pressing Enter in the amount box also adds the expense
document.getElementById("amount").addEventListener("keydown", event => {
  if (event.key === "Enter") addExpense();
});

render();
