const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json()); 

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ganesh@329",
  database: "goodmorning_db"
});

db.connect(err => {
  if (err) console.error("MySQL connection error:", err);
  else console.log("Connected to MySQL database");
});

app.post("/api/users", (req, res) => {
  console.log("Post Request Received");
  const { name, phoneNumber, emailAddress } = req.body;
  console.log(req.body);

  if (!name || !phoneNumber || !emailAddress) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO goodmorningusers (name, phoneNumber, emailAddress) VALUES (?, ?, ?)";
  db.query(sql, [name, phoneNumber, emailAddress], (err, result) => {
    if (err) {
      console.error("Sql Error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(201).json({ message: "User saved successfully", id: result.insertId });
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
