const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const ConnectDb = require("./db/db");

dotenv.config();

const app = express();

ConnectDb();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

const router = require("./routes/authRoutes");

app.get("/", (req, res) => {
  res.send("Your backend is running!");
});

app.use("/api/auth", router);

app.listen(PORT, () => {
  console.log(`Your port is running on port ${PORT}`);
});