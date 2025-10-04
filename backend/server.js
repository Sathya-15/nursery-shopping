const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors({ 
  origin: [
    "http://localhost:3000",
    "https://nursery-shopping-ten.vercel.app"
  ],
  credentials: true
}));

// Routes
app.use("/api/plants", require("./routes/plants"));
app.use("/api/cart", require("./routes/cart"));

app.get("/", (req, res) => res.send("Nursery Shopping API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
