const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("COLAMC Backend Online 🚀");
});

// 🛒 ORDER ROUTE (UPDATED FOR CART SYSTEM)
app.post("/order", (req, res) => {
  const { username, items, total } = req.body;

  // Validation
  if (!username || !items || !total) {
    return res.status(400).json({
      success: false,
      message: "Missing username, items, or total"
    });
  }

  // Log order
  console.log("\n🛒 NEW ORDER RECEIVED:");
  console.log("------------------------");
  console.log("User:", username);
  console.log("Items:", items);
  console.log("Total:", total);
  console.log("------------------------\n");

  // (Later you can save to database here)

  return res.json({
    success: true,
    message: "Order received successfully"
  });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🚀 Backend Running on Port", PORT);
});

const client = require("./bot");
const { ChannelType } = require("discord.js");