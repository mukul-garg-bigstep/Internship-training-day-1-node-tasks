// formatter.js
// Pure formatting utilities.
//
// Named exports are used for individual utilities.
// The default export exposes the formatter object.

export const formatCurrency = (amount, currency = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency
  }).format(amount);
};

export const formatDate = (date = new Date()) => {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium"
  }).format(date);
};

export const formatHeading = (text, level = 1) => {
  return `${"#".repeat(level)} ${text}`;
};

export const formatTable = rows => {
  if (rows.length === 0) {
    return "_No data available._";
  }

  const headers = Object.keys(rows[0]);

  const headerRow = `| ${headers.join(" | ")} |`;
  const separatorRow = `| ${headers.map(() => "---").join(" | ")} |`;

  const dataRows = rows.map(row => {
    return `| ${headers.map(header => row[header]).join(" | ")} |`;
  });

  return [
    headerRow,
    separatorRow,
    ...dataRows
  ].join("\n");
};

// Default export demonstrates default imports.
export default {
  formatCurrency,
  formatDate,
  formatHeading,
  formatTable
};