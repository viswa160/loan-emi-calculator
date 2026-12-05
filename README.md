# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React and Vite.

## Project Overview

This application helps users calculate their monthly loan EMI, total interest, and total payment based on the loan amount, annual interest rate, and loan tenure.

## Features

- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate.
- Enter loan tenure in months.
- Calculate monthly EMI.
- Display total interest and total payment.
- Validate empty and invalid inputs.
- Support zero-interest calculations.
- Format currency using the Indian numbering system.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite

## Input Validation

- Loan amount: ₹1 to ₹10 crore.
- Interest rate: 0% to 100%.
- Loan tenure: 1 to 360 months.
- Empty fields are not allowed.
- Invalid values display appropriate error messages.

## EMI Formula

For an interest-bearing loan:

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

Where:
- P = Principal loan amount
- r = Monthly interest rate
- n = Loan tenure in months

For zero interest, EMI = P / n.

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

   `npm install`

5. Start the development server:

   `npm run dev`

6. Open the local URL displayed in the terminal.

## Testing

Tested valid inputs, zero interest, minimum and maximum loan amounts, maximum interest rate, empty fields, negative values, and invalid tenure values.

## Author

Viswasai G