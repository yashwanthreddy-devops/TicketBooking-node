const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Ticket Booking Hub is running" });
});

// Demo booking endpoint. Replace this with a database/payment integration.
app.post("/api/bookings", (req, res) => {
  const { category, item, date, quantity, customerName } = req.body;

  if (!category || !item || !date || !quantity || !customerName) {
    return res.status(400).json({ message: "Please provide all booking details." });
  }

  const booking = {
    bookingId: `TB${Date.now().toString().slice(-8)}`,
    category,
    item,
    date,
    quantity: Number(quantity),
    customerName,
    status: "Confirmed (demo)"
  };

  res.status(201).json({ message: "Your demo booking was created.", booking });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Ticket Booking Hub running at http://localhost:${PORT}`);
});