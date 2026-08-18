const { fetchProfile } = require("./github");

const {
  getCachedProfile,
  saveProfile
} = require("./cache");

const logger = require("./logger");

const usernames = process.argv.slice(2);

async function getProfile(username) {
  const cachedProfile = await getCachedProfile(username);

  if (cachedProfile) {
    logger.emit("cache:hit", username);
    return cachedProfile;
  }

  logger.emit("cache:miss", username);

  const profile = await fetchProfile(username);

  await saveProfile(username, profile);

  logger.emit("cache:saved", username);

  return profile;
}

async function main() {
  if (usernames.length === 0) {
    console.log("Please provide at least one GitHub username.");
    return;
  }

  console.log("Fetching profiles...\n");

  const results = await Promise.allSettled(
    usernames.map(username => getProfile(username))
  );

  results.forEach((result, index) => {
    const username = usernames[index];

    console.log("--------------------------------");

    if (result.status === "fulfilled") {
      const profile = result.value;

      console.log("Username:", profile.login);
      console.log("Name:", profile.name);
      console.log("Public repositories:", profile.public_repos);
      console.log("Followers:", profile.followers);
    } else {
      console.log(`Failed to fetch ${username}`);
      console.log("Reason:", result.reason.message);
    }
  });
}

main();