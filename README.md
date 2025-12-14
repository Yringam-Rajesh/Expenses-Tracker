Project Overview:

This Expense Tracker is a simple React application that helps users keep track of their daily expenses.
Users can add expenses with title, amount, category, and date, view all expenses in a list, filter them by category, and see the total amount spent.

The project is built using React and Tailwind CSS, and it stores data in the browser using localStorage, so expenses are not lost on page refresh.

Built With:

React (Vite)
Tailwind CSS
JavaScript
LocalStorage

Component Flow – Expense Tracker:

This project follows a component-based flow, where each component has a clear responsibility and communicates using props.

App.jsx (Main Controller):

Acts as the main parent component that controls the entire application.

Flow:

Initializes state using useState
	1.expenses → stores all expense data
	2.filter → stores selected category
Loads saved expenses from localStorage when app starts
Saves updated expenses to localStorage whenever data changes

Defines core functions:

addExpense() → adds new expense

deleteExpense() → removes expense

Passes data and functions to child components using props

Renders all UI sections together

ExpensesForm.jsx (Add Expense):

Collects user input to add a new expense.

Flow:

User enters:

Title
Amount
Category
Date

Form data is stored using useState

On clicking Add Expense:

Validates inputs
Sends expense data to App.jsx using onAddExpense prop
Clears input fields after submission


ExpensesList.jsx (Display Expenses):

Displays all expenses in a list format.

Flow:

Receives expenses array as a prop from App.jsx
If no expenses exist:
Shows “No expenses yet”
If expenses exist:
Uses map() to render each expense

Delete button:

Calls onDelete function passed from App.jsx

ExpensesFilter.jsx (Filter Expenses):

Filters expenses based on category.

Flow:

Displays a dropdown with categories
User selects a category
Selected value is sent back to App.jsx
App.jsx filters the expenses accordingly
Filtered expenses are passed to ExpensesList.jsx

Summary.jsx (Expense Summary):

Shows total and category-wise expense summary.

Flow:

Receives full expenses array as a prop

Calculates:

Total amount spent
Category-wise totals
Automatically updates when expenses change

			User Input
   			    ↓
			ExpensesForm
    			    ↓
		    App.jsx (State Updated)
   			    ↓
		ExpensesList   ExpensesFilter   Summary
