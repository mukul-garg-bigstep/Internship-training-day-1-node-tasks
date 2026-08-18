const EventEmitter = require("events");

class Logger extends EventEmitter {
  constructor() {
    super();

    this.on("fetch:start", username => {
      console.log(`[FETCH] Starting request for ${username}`);
    });

    this.on("fetch:success", username => {
      console.log(`[FETCH] Successfully fetched ${username}`);
    });

    this.on("cache:hit", username => {
      console.log(`[CACHE] Hit for ${username}`);
    });

    this.on("cache:miss", username => {
      console.log(`[CACHE] Miss for ${username}`);
    });

    this.on("cache:saved", username => {
      console.log(`[CACHE] Saved ${username}`);
    });

    this.on("retry", (username, attempt, delay) => {
      console.log(
        `[RETRY] ${username} - attempt ${attempt} in ${delay}ms`
      );
    });

    this.on("error", (username, message) => {
      console.log(`[ERROR] ${username}: ${message}`);
    });
  }
}

const logger = new Logger();

module.exports = logger;