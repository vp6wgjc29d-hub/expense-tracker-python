# Expense Tracker (Python + Website)

A beginner-friendly expense tracker built by **Prashanthi**, a Seneca Polytechnic Computer Programming and Analysis student, while learning Python with Harvard CS50's Introduction to Programming with Python. It has two versions: a Python command-line version and a website version.

## What this project does

- Add an expense with a name, amount and category
- View all saved expenses
- See the total amount spent
- Save expenses to `expenses.json`, so the data is still there next time
- Handle an invalid amount without crashing

## Technologies used

- Python 3 (command-line version)
- HTML, CSS and JavaScript (website version)
- JSON file storage in Python, `localStorage` in the browser

## How to run

### Website version

Open `index.html` in a web browser, or use the GitHub Pages live demo if enabled:

https://vp6wgjc29d-hub.github.io/expense-tracker-python/

### Python version

```bash
python expense_tracker.py
```

Then choose from the menu:

```text
1. Add expense  2. View expenses  3. Quit
```

## Example

```text
1. Add expense  2. View expenses  3. Quit
Choose: 1
What did you buy? Coffee
Amount ($): 4.50
Category (food, travel, study...): food
Added Coffee: $4.50

1. Add expense  2. View expenses  3. Quit
Choose: 2
- Coffee: $4.50 (food)
Total: $4.50
```

## Project structure

```text
expense-tracker-python/
├── index.html           # Website structure (HTML)
├── style.css            # Website design (CSS)
├── script.js            # Website logic (JavaScript)
├── expense_tracker.py   # Python command-line version
├── README.md            # Project documentation
└── .gitignore           # Ignores local expense data
```

## What I learned

- Writing and calling functions with `def`
- Using variables, loops and conditionals
- Storing data in lists and dictionaries
- Reading and writing JSON files
- Validating user input with `try` / `except`
- Formatting money values to two decimal places

## Future improvements

- Delete or edit an expense
- Show totals by category
- Search expenses by name
- Move storage from JSON to SQLite
- Add category totals and charts to the website

## Author

Prashanthi — Seneca CPA student learning Python first, then web development, then cloud development.
