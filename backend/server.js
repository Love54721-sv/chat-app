const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let messages = [];

// Login API (2 users)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const users = [
    { username: "Love", password: "2311" },
    { username: "Admin", password: "1234" }
  ];

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    return res.json({
      success: true,
      username: user.username
    });
  }

  res.json({ success: false });
});

// Send message
app.post("/send", (req, res) => {
  const { username, text } = req.body;

  const msg = {
    username,
    text,
    time: new Date().toLocaleTimeString()
  };

  messages.push(msg);

  res.json({ success: true });
});

// Get all messages
app.get("/messages", (req, res) => {
  res.json(messages);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});