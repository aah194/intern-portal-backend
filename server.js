const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

// Root route so Render doesn't show "Cannot GET /"
app.get("/", (req, res) => {
  res.send("Intern Portal Backend is Running 🚀. Use /api/intern or /api/leaderboard.");
});

// Dummy Intern Data
app.get("/api/intern", (req, res) => {
  res.json({
    name: "Sumit Bombale",
    referralCode: "sumit2025",
    totalDonations: 1500,
    rewards: [
      "Certificate of Appreciation",
      "T-Shirt",
      "Gift Voucher"
    ]
  });
});

// Dummy Leaderboard
app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Sumit Bombale", totalDonations: 1500 },
    { name: "Priya Sharma", totalDonations: 1200 },
    { name: "Rahul Mehta", totalDonations: 950 }
  ]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
