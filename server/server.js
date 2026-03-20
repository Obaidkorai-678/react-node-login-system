

const express = require("express");
const cors = require("cors");
const pool = require("./database");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 4000;

// ------------------- SIGNUP -------------------
app.post("/adduser", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Missing username or password" });

  try {
    // Check if user exists
    const userCheck = await pool.query("SELECT * FROM usercredentials WHERE username = $1", [username]);
    if (userCheck.rows.length > 0) return res.status(400).json({ message: "User already exists" });

    // Hash password
    // const hashedPassword = await bcrypt.hash(password, 10);
    // await pool.query("INSERT INTO usercredentials (username, password) VALUES ($1, $2)", [username, hashedPassword]);


    // plain password
    await pool.query(
      " INSERT INTO usercredentials (username,password) VALUES ($1 ,$2)",
      [username,password]
    );

    res.json({ message: "Signup successful" });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ message: "Database error" });
  }
});

// ------------------- LOGIN -------------------
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Missing username or password" });

  try {
    const result = await pool.query("SELECT * FROM usercredentials WHERE username = $1", [username]);
    if (result.rows.length === 0) return res.status(401).json({ message: "User not found" });

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    res.json({ message: "Login successful" });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Database error" });
  }
});

// ------------------- START SERVER -------------------
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
