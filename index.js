require("dotenv").config();

const express = require("express");
const Log = require("./logger");

const app = express();
app.use(express.json());

let users = [];

app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Root route accessed");
  res.send("Backend is running 🚀");
});

app.get("/api/data", async (req, res) => {
  try {
    const data = { name: "Manoj", role: "Developer" };

    await Log("backend", "info", "api", "Data fetched successfully");

    res.json(data);
  } catch (error) {
    await Log("backend", "error", "api", error.message);

    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/api/data", async (req, res) => {
  try {
    const { name, role } = req.body;

    await Log("backend", "info", "api", "POST data received");

    res.json({
      message: "Data received successfully",
      name,
      role
    });
  } catch (error) {
    await Log("backend", "error", "api", error.message);

    res.status(500).json({ error: "Something went wrong" });
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, role } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (name) user.name = name;
    if (role) user.role = role;

    await Log("backend", "info", "api", "User updated");

    res.json({ message: "User updated", user });

  } catch (error) {
    await Log("backend", "error", "api", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "User not found" });
    }

    const deletedUser = users.splice(index, 1);

    await Log("backend", "info", "api", "User deleted");

    res.json({ message: "User deleted", user: deletedUser });

  } catch (error) {
    await Log("backend", "error", "api", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});