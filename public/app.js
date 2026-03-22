const btnXml = document.getElementById("btnXml");
const btnAbilities = document.getElementById("btnAbilities");
const btnImage = document.getElementById("btnImage");

btnXml.addEventListener("click", async () => {
  const name = document.getElementById("input").value;

  const res = await fetch("/pokemonxml", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: name })
  });

  const result = await res.text();
  document.getElementById("output").value = result;
});

btnAbilities.addEventListener("click", async () => {
  const name = document.getElementById("input").value;

  const res = await fetch("/pokemonabilities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: name })
  });

  const result = await res.json();

  let text = "Abilities:\n";

  for (let i = 0; i < result.abilities.length; i++) {
    text += "- " + result.abilities[i] + "\n";
  }

  document.getElementById("output").value = text;
});

btnImage.addEventListener("click", async () => {
  const name = document.getElementById("input").value;

  const res = await fetch("/pokemonimage", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: name })
  });

  const result = await res.json();

  const imageContainer = document.getElementById("imageContainer");
  imageContainer.innerHTML = "";

  const img = document.createElement("img");
  img.src = result.image;
  img.alt = "Pokemon image";

  imageContainer.appendChild(img);
});