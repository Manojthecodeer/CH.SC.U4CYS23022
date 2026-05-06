// logger.js
require("dotenv").config();
const axios = require("axios");

const TOKEN = process.env.TOKEN;

async function Log(stack, level, packageName, message) {
  try {
    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Log sent:", res.data);
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
}

module.exports = Log;