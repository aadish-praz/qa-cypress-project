# Cypress QA Automation Project

An end-to-end test automation project built using **Cypress and JavaScript** to test the functionality of the [SauceDemo](https://www.saucedemo.com/) e-commerce application.

The project focuses on validating essential e-commerce workflows, including login, product listing, sorting, cart management, and checkout.

## Tech Stack

- **Automation Tool:** Cypress
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Reporting Tool:** Mochawesome
- **IDE:** Visual Studio Code
- **Application Under Test:** SauceDemo

## Test Scenarios Covered

### 1. Login Tests
- Verify successful login with valid credentials.
- Verify error message with invalid credentials.
- Validate login functionality.

### 2. Product Tests
- Verify products are displayed correctly.
- Verify product names and prices.
- Verify product sorting by price (low to high).
- Verify product sorting by price (high to low).
- Validate product information.

### 3. Shopping Cart Tests
- Add products to the cart.
- Remove products from the cart.
- Verify cart item count.
- Verify cart contents and product details.

### 4. Checkout Tests
- Verify checkout information form.
- Validate required customer information.
- Verify checkout overview and order details.
- Complete the checkout process.
- Verify successful order confirmation.
- Verify navigation back to the home page.

## Project Structure

```text
qa-cypress-project/
│
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   ├── reports/
│   │   └── mochawesome/
│   │       └── index.html
│   ├── screenshots/
│   └── support/
│
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/aadish-praz/qa-cypress-project.git
```

**2. Navigate to the project directory**

```bash
cd qa-cypress-project
```

**3. Install dependencies**

```bash
npm install
```

## Running Tests

**Open Cypress Test Runner:**

```bash
npx cypress open
```

**Run tests in headless mode:**

```bash
npx cypress run
```

## Test Reports

This project uses **Mochawesome** to generate interactive HTML reports for Cypress test execution.

The report includes:

- Total number of test cases executed.
- Passed and failed test cases.
- Test execution duration.
- Detailed test results for individual test cases.

### View Test Report

A sample Mochawesome HTML report is included in:

`cypress/reports/mochawesome/index.html`

To view the report:

1. Open the repository on GitHub.
2. Navigate to `cypress/reports/mochawesome/index.html`.
3. Download the HTML file.
4. Open `index.html` in your browser to view the test execution results.

## Application Under Test

**Website:** https://www.saucedemo.com/

SauceDemo is a demo e-commerce application used for practicing software testing and automation.

## Project Goals

- Gain practical experience with Cypress automation.
- Understand end-to-end testing workflows.
- Practice writing maintainable automated test cases.
- Improve JavaScript skills through test automation.
- Build a foundation in software quality assurance.

## Author

**Adish Prajapati**

GitHub: https://github.com/aadish-praz

---

*This project is developed for learning and portfolio purposes.*