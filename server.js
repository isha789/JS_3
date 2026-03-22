const express = require("express");
const path = require("path");
const convert = require("xml-js");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Route 1: Pokemon JSON -> XML
app.post("/pokemonxml", async (req, res) => {
  const name = req.body.name;

  if (name && name.trim() !== "") {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    const pokemonJson = await response.json();

    const result = convert.json2xml(JSON.stringify(pokemonJson), {
      compact: true,
      spaces: 4
    });

    res.send(result);
  } else {
    res.send("Please write a pokemon name");
  }
});

// Route 2: Get abilities
app.post("/pokemonabilities", async (req, res) => {
  const name = req.body.name;

  if (name && name.trim() !== "") {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    const pokemonJson = await response.json();

    let abilities = [];

    for (let i = 0; i < pokemonJson.abilities.length; i++) {
      abilities.push(pokemonJson.abilities[i].ability.name);
    }

    res.json({ abilities: abilities });
  } else {
    res.send("Please write a pokemon name");
  }
});

// Route 3: Get image
app.post("/pokemonimage", async (req, res) => {
  const name = req.body.name;

  if (name && name.trim() !== "") {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    const pokemonJson = await response.json();

    const imageUrl = pokemonJson.sprites.front_default;

    res.json({ image: imageUrl });
  } else {
    res.send("Please write a pokemon name");
  }
});

app.listen(3000, () => {
  console.log("Server at http://localhost:3000");
});