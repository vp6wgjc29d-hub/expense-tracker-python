"""Expense Tracker - a small Python project by Prashanthi.

Add expenses, see the total, and save them to a JSON file so they
are still there next time. Built while learning Python (CS50P).
"""
import json
import os

FILE = "expenses.json"


def load_expenses():
    if not os.path.exists(FILE):
        return []
    with open(FILE) as f:
        return json.load(f)


def save_expenses(expenses):
    with open(FILE, "w") as f:
        json.dump(expenses, f, indent=2)


def add_expense(expenses, name, amount, category):
    expenses.append({"name": name, "amount": amount, "category": category})
    save_expenses(expenses)


def total(expenses):
    return sum(item["amount"] for item in expenses)


def main():
    expenses = load_expenses()
    while True:
        print("\n1. Add expense  2. View expenses  3. Quit")
        choice = input("Choose: ").strip()
        if choice == "1":
            name = input("What did you buy? ").strip().title()
            try:
                amount = float(input("Amount ($): "))
            except ValueError:
                print("Please enter a number, like 12.50")
                continue
            category = input("Category (food, travel, study...): ").strip().lower()
            add_expense(expenses, name, amount, category)
            print(f"Added {name}: ${amount:.2f}")
        elif choice == "2":
            for item in expenses:
                print(f"- {item['name']}: ${item['amount']:.2f} ({item['category']})")
            print(f"Total: ${total(expenses):.2f}")
        elif choice == "3":
            print("Bye!")
            break
        else:
            print("Please choose 1, 2 or 3.")


if __name__ == "__main__":
    main()
