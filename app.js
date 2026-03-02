const express = require("express");
const app = express();
const port = 3000;

// riconosce la cartella public come visibile a tutti
app.use(express.static("public"));

const posts = [
  {
    titolo: "Ciambellone",
    contenuto: "La ricetta segreta per un ciambellone perfetta...",
    immagine: "/img/ciambellone.jpeg",
    tags: ["Ciambellone", "ricetta", "dolce"],
  },
  {
    titolo: "Cracker Barbabietola",
    contenuto:
      "La ricetta segreta per dei crackers alla barbabietola perfetti...",
    immagine: "/img/cracker_barbabietola.jpeg",
    tags: ["Cracker", "Barbabietola", "snack"],
  },
  {
    titolo: "Pane Fritto Dolce",
    contenuto:
      "La ricetta segreta per un per un pane fritto dolce buonissimo...",
    immagine: "/img/pane_fritto_dolce.jpeg",
    tags: ["Pane", "Fritto", "Dolce"],
  },
  {
    titolo: "Pasta Barbabietola",
    contenuto: "La ricetta segreta per una pasta alla barbabietola perfetta...",
    immagine: "/img/pasta_barbabietola.jpeg",
    tags: ["Pasta", "Barbabietola", "ricetta"],
  },
  {
    titolo: "Torta Paesana",
    contenuto: "La ricetta segreta per una torta paesana light...",
    immagine: "/img/torta_paesana.jpeg",
    tags: ["Torta", "dolce", "salute"],
  },
];

// Rotte
app.get("/", (req, res) => {
  res.send("Server del mio Blog");
});

app.get("/bacheca", (req, res) => {
  res.json({
    conteggio: posts.length,
    listaPost: posts,
  });
});

// Avvio server
app.listen(3000, () => {
  console.log("Server avviato sulla porta 3000");
});
