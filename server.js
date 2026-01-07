const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));

let records = [];

app.post("/save-card", (req, res) => {
  records.push(req.body);
  res.json({ success: true });
});

app.get("/records", (req, res) => {
  res.json(records);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
