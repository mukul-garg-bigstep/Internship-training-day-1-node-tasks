// 01-es6-analytics.js
// Concepts: let / const · destructuring · spread · arrow functions
//           optional chaining (?.) · nullish coalescing (??) · array methods

const orders = [
  {
    id: 101,
    customer: { name: "Aarav" },
    items: [
      { name: "Laptop", price: 800, quantity: 1 },
      { name: "Mouse", price: 25, quantity: 2 }
    ],
    status: "completed"
  },
  {
    id: 102,
    customer: { name: "Priya" },
    items: [
      { name: "Keyboard", price: 60, quantity: 1 },
      { name: "Monitor", price: 300, quantity: 2 }
    ],
    status: "completed"
  },
  {
    id: 103,
    customer: null,
    items: [
      { name: "Headphones", price: 120, quantity: 1 }
    ],
    status: "cancelled"
  },
  {
    id: 104,
    customer: { name: "Rohan" },
    items: [
      { name: "Webcam", price: 75, quantity: 2 },
      { name: "USB Cable", price: 10, quantity: 3 }
    ],
    status: "completed"
  }
];

// Only completed orders contribute to revenue.
const completedOrders = orders.filter(
  ({ status }) => status === "completed"
);

// Calculate the total for one order.
const calculateOrderTotal = ({ items = [] }) =>
  items.reduce(
    (total, { price, quantity }) => total + price * quantity,
    0
  );

// Add calculated totals without modifying the original orders.
const ordersWithTotals = completedOrders.map(order => ({
  ...order,
  total: calculateOrderTotal(order)
}));

// Total revenue.
const totalRevenue = ordersWithTotals.reduce(
  (revenue, { total }) => revenue + total,
  0
);

// Average order value.
const averageOrderValue =
  ordersWithTotals.length > 0
    ? totalRevenue / ordersWithTotals.length
    : 0;

// Find the highest-value order.
const highestOrder = ordersWithTotals.reduce(
  (highest, order) =>
    !highest || order.total > highest.total ? order : highest,
  null
);

// Customer names using optional chaining and nullish coalescing.
const customerNames = ordersWithTotals.map(
  ({ customer }) => customer?.name ?? "Guest"
);

// Flatten all purchased items.
const allItems = ordersWithTotals.flatMap(({ items = [] }) => items);

// Total number of items sold.
const totalItemsSold = allItems.reduce(
  (count, { quantity }) => count + quantity,
  0
);

// Spread syntax: create a new array with an additional label.
const reportOrders = [
  ...ordersWithTotals,
  {
    id: "SUMMARY",
    customer: { name: "All Customers" },
    total: totalRevenue
  }
];

// Format currency.
const formatCurrency = amount =>
  `$${amount.toFixed(2)}`;

// Print the report.
console.log("=================================");
console.log("         ORDER REVENUE REPORT");
console.log("=================================");

console.log(`Completed Orders : ${completedOrders.length}`);
console.log(`Items Sold       : ${totalItemsSold}`);
console.log(`Total Revenue    : ${formatCurrency(totalRevenue)}`);
console.log(`Average Order    : ${formatCurrency(averageOrderValue)}`);

console.log("\nCustomer Names:");
customerNames.forEach(name => {
  console.log(`- ${name}`);
});

console.log("\nOrder Breakdown:");

ordersWithTotals.forEach(({ id, customer, total }) => {
  const customerName = customer?.name ?? "Guest";

  console.log(
    `Order #${id} | ${customerName} | ${formatCurrency(total)}`
  );
});

if (highestOrder) {
  console.log("\nHighest Value Order:");
  console.log(
    `Order #${highestOrder.id} - ${formatCurrency(highestOrder.total)}`
  );
}

console.log("\nSummary Object:");
console.log(reportOrders.at(-1));

console.log("=================================");