const fs = require("fs/promises");
const path = require("path");

const CACHE_DIR = path.join(__dirname, "..", ".cache");

async function getCachedProfile(username) {
  const filePath = path.join(CACHE_DIR, `${username}.json`);

  try {
    const data = await fs.readFile(filePath, "utf8");

    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

async function saveProfile(username, profile) {
  await fs.mkdir(CACHE_DIR, {
    recursive: true
  });

  const filePath = path.join(CACHE_DIR, `${username}.json`);

  await fs.writeFile(
    filePath,
    JSON.stringify(profile, null, 2),
    "utf8"
  );
}

module.exports = {
  getCachedProfile,
  saveProfile
};