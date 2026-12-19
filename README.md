# Expense Tracker (Python)

A beginner-friendly command-line expense tracker built by **Prashanthi**, a Seneca Polytechnic Computer Programming and Analysis student, while learning Python with Harvard CS50's Introduction to Programming with Python.

## What this project does

- Add an expense with a name, amount and category
- View all saved expenses
- See the total amount spent
- Save expenses to `expenses.json`, so the data is still there next time
- Handle an invalid amount without crashing

## Technologies used

- Python 3
- JSON file storage
- Command-line interface (CLI)

## How to run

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
├── expense_tracker.py   # Main program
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
- Build a web version with Python and JavaScript

## Author

Prashanthi — Seneca CPA student learning Python first, then web development, then cloud development.
