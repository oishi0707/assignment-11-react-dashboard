# Assignment 11 – React Dashboard

A small order-management analytics dashboard made with **React**, **Material UI**, and **Recharts**.

## What's included

- Revenue, Sales (units sold), Orders, and Customers summary cards
- Monthly revenue and sales line chart
- Order status pie chart
- Recent orders table with coloured status labels
- Filters for date range, category, and order status
- Responsive layout for laptop, tablet, and mobile screens
- Local sample data in `src/data/orders.js` (no backend or API key required)

## Before you start

Install **Node.js 18 or newer**. To check whether Node.js and npm are installed, open Terminal and run:

```bash
node -v
npm -v
```

If either command is not recognised, install the LTS version of Node.js from https://nodejs.org/ and reopen Terminal / VS Code.

## Run the project in VS Code

1. Extract `assignment-11-react-dashboard.zip` to a normal folder (for example, Documents).
2. Open **VS Code**.
3. Select **File → Open Folder…** and choose the extracted `assignment-11-react-dashboard` folder. Choose the folder that contains `package.json`.
4. Open **Terminal → New Terminal** in VS Code.
5. Make sure the terminal is inside the project folder. The terminal path should end with `assignment-11-react-dashboard`.
6. Install the project packages once:

   ```bash
   npm install
   ```

7. Start the development server:

   ```bash
   npm run dev
   ```

8. The terminal will show a local address, usually `http://localhost:5173/`. Open that address in Chrome.
9. Keep the terminal running while you use the dashboard. To stop the server, click the terminal and press **Control + C**.

## What to test

1. Change **From date** or **To date**. The summary cards, charts, and recent-orders table should update.
2. Select **Electronics**, **Fashion**, **Home**, or **Books** from the category filter.
3. Select **Completed**, **Processing**, **Pending**, or **Cancelled** from the status filter.
4. Combine more than one filter to see the results narrow down further.
5. Click **Clear filters**. The full sample dataset should return.
6. Hover over the line chart and pie chart to see the values.
7. Resize the browser window to check the responsive layout.

## Edit or add sample orders

Open `src/data/orders.js`. Each order uses these fields:

```js
{
  id: 'ORD-1049',
  customer: 'New Customer',
  email: 'new.customer@example.com',
  product: 'Product Name',
  category: 'Electronics',
  date: '2026-12-16',
  amount: 2500,
  quantity: 1,
  status: 'Completed'
}
```

Use one of the existing categories and statuses so the filters and charts can include the order.

## Create a production build

Run:

```bash
npm run build
```

Vite creates the production-ready files in the `dist` folder. To preview that build locally, run:

```bash
npm run preview
```

## Common problems

- **`npm: command not found`** – Node.js/npm is not installed or Terminal was not reopened after installation. Install Node.js LTS and try again.
- **`package.json` not found** – the terminal is in the wrong folder. Use `cd` to enter the folder containing `package.json`, or reopen that folder in VS Code.
- **Port 5173 is already in use** – Vite will normally offer another local port. Open the exact URL printed in the terminal.
- **Changes are not visible** – save the file and refresh the browser. Vite usually refreshes the page automatically.
- **A dependency error appears** – from the project folder, run `npm install` again. If needed, close the dev server first and restart with `npm run dev`.

## Project structure

```text
assignment-11-react-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        └── orders.js
```

**Note:** This assignment version uses local sample data. It does not connect to a real payment system, database, or order API.
