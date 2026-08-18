// config.js
// Reads and validates environment configuration.

const required = (name) => {
  const value = process.env[name];

  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value.trim();
};

const positiveInteger = (name, fallback) => {
  const value = process.env[name] ?? fallback;
  const number = Number(value);

  if (!Number.isInteger(number) || number <= 0) {
    throw new Error(
      `${name} must be a positive integer. Received: ${value}`
    );
  }

  return number;
};

const allowedCurrencies = ["USD", "EUR", "GBP", "INR"];

const currency = required("REPORT_CURRENCY").toUpperCase();

if (!allowedCurrencies.includes(currency)) {
  throw new Error(
    `REPORT_CURRENCY must be one of: ${allowedCurrencies.join(", ")}`
  );
};

// Named exports.
export const title = required("REPORT_TITLE");

export const author =
  process.env.REPORT_AUTHOR?.trim() ?? "Unknown Author";

export const limit = positiveInteger("REPORT_LIMIT", 10);

export { currency };

// Default export.
// This gives report.js another way to consume the configuration.
export default {
  title,
  author,
  currency,
  limit
};