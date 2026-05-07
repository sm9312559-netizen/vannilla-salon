const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Mock Data
let services = [
  { id: 1, name: "Hair Styling & Couture", description: "Precision cuts and elegant styling for every occasion.", price: "₹800", icon: "hair" },
  { id: 2, name: "Advanced Skin Care", description: "Rejuvenating facials and clinical skin treatments.", price: "₹1,200", icon: "skin" },
  { id: 3, name: "Bridal Transformation", description: "Complete bridal makeup and styling packages.", price: "₹5,000", icon: "bridal" },
  { id: 4, name: "Nail Artistry", description: "Creative nail designs and luxury manicures.", price: "₹500", icon: "nail" }
];

let bookings = [];

// API Routes
app.get('/api/services', (req, res) => {
  res.json(services);
});

app.post('/api/bookings', (req, res) => {
  const booking = { id: Date.now(), ...req.body, createdAt: new Date() };
  bookings.push(booking);
  console.log("New Booking Received:", booking);
  res.status(201).json({ message: "Booking successful!", booking });
});

// Admin Route (Basic)
app.get('/api/admin/bookings', (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
