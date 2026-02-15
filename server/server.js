require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const path = require("path");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

// ---------- LOGIN ----------
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "2h" });
    return res.json({ token });
  }

  res.status(401).json({ error: "Wrong username or password" });
});

// ---------- AUTHORIZATION CHECK ----------
function adminOnly(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    if (data.role !== "admin") return res.status(403).json({ error: "Not admin" });
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

app.get("/api/perfumes", (req, res) => {
  db.all("SELECT * FROM perfumes ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });

    const fixed = rows.map(r => ({
      ...r,
      notes: (r.notes || "").split(",").map(x => x.trim()).filter(Boolean),
      intensity: Number(r.intensity || 1),
      price: Number(r.price || 0),
    }));

    res.json(fixed);
  });
});

app.post("/api/perfumes", adminOnly, (req, res) => {
  const p = req.body;

  db.run(
    `INSERT INTO perfumes(name,brand,gender,season,occasion,intensity,price,notes,img)
     VALUES(?,?,?,?,?,?,?,?,?)`,
    [
      p.name, p.brand, p.gender, p.season, p.occasion,
      p.intensity, p.price,
      (p.notes || []).join(","), 
      p.img
    ],
    function (err) {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ ok: true, id: this.lastID });
    }
  );
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running: http://localhost:3000");
});
