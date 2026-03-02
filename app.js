const express = require("express");
const app = express();
const port = 3000;

// Rotte
app.get("/", (req, res) => {
  res.send("Server del mio Blog");
});

// Avvio server
app.listen(3000, () => {
  console.log("Server avviato sulla porta 3000");
});
