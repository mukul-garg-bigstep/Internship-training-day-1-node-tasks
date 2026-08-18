const logger = require("./logger");

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function fetchProfile(username) {
  const url = `https://api.github.com/users/${username}`;

  const maxAttempts = 3;
  const timeoutMs = 5000;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeoutMs);

    try {
      logger.emit("fetch:start", username);

      const response = await fetch(url, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(
          `GitHub API returned ${response.status}`
        );
      }

      const profile = await response.json();

      logger.emit("fetch:success", username);

      return profile;
    } catch (error) {
      logger.emit(
        "error",
        username,
        error.name === "AbortError"
          ? "Request timed out"
          : error.message
      );

      if (attempt === maxAttempts) {
        throw error;
      }

      const delayMs = 500 * 2 ** (attempt - 1);

      logger.emit(
        "retry",
        username,
        attempt + 1,
        delayMs
      );

      await delay(delayMs);
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

module.exports = { fetchProfile };