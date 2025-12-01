async function carregaProduccions() {
  const missatgeError = document.getElementById("missatge-error");
  try {
    const resposta = await fetch("dades.xml");
    if (!resposta.ok) {
      throw new Error("Error HTTP " + resposta.status);
    }

    const text = await resposta.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, "application/xml");

    const produccions = xmlDoc.querySelectorAll("imdb > produccio");
    const tbody = document.querySelector("#taula-produccions tbody");
    tbody.innerHTML = "";

    produccions.forEach((prod) => {
      const tr = document.createElement("tr");

      function creaTd(text) {
        const td = document.createElement("td");
        td.textContent = text;
        return td;
      }

      const id = prod.getAttribute("id") || "";
      const titol = prod.querySelector("titolObra")?.textContent || "";
      const tipus = prod.querySelector("tipusObra")?.textContent || "";
      const any = prod.querySelector("anyEstrena")?.textContent || "";
      const genere = prod.querySelector("genereAudiovisual")?.textContent || "";
      const plataforma = prod.querySelector("plataformaEmissio")?.textContent || "";
      const durada = prod.querySelector("duradaMinuts")?.textContent || "";
      const sinopsi = prod.querySelector("sinopsiObra")?.textContent.trim() || "";

      tr.appendChild(creaTd(id));
      tr.appendChild(creaTd(titol));
      tr.appendChild(creaTd(tipus));
      tr.appendChild(creaTd(any));
      tr.appendChild(creaTd(genere));
      tr.appendChild(creaTd(plataforma));
      tr.appendChild(creaTd(durada));
      tr.appendChild(creaTd(sinopsi));

      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error(error);
    missatgeError.textContent =
      "No s'han pogut carregar les dades del catàleg. Assegura't d'obrir la pàgina amb un servidor local.";
  }
}

carregaProduccions();
