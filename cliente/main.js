var apiData = [];

const Main = () => {
  fetch("http://localhost:3000/productos", {
    method: "GET",
    headers: {
      "content-type": "application/json",
      auth: "almacen123",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      apiData = data;
      CargarCategorias();
      ShowCards();
    });
};

const CargarCategorias = async () => {
  const res = await fetch("http://localhost:3000/categorias", {
    headers: { auth: "almacen123" },
  });
  const categorias = await res.json();

  const select = document.getElementById("category-input");

  categorias.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = cat.nombre;
    select.appendChild(option);
  });
};

const ShowCards = () => {
  const container = document.getElementById("products-cards");
  container.innerHTML = "";

  for (let i = 0; i < apiData.length; i++) {
    const card = document.createElement("article");

    card.innerHTML = `
        <h3>${apiData.at(i).nombre}</h3>
        <div class="img-container">
            <img src="${apiData.at(i).imagen}" />
        </div>
        <div class="prod-info">
            <p>Precio unitario <strong>$${apiData.at(i).precio_unidad}</strong></p>
            <p id="stock-paragraph">En stock: ${apiData.at(i).stock}</p>
        </div>
        <div class="ctg-pill">${apiData.at(i).categoria}</div>
    `;

    container.appendChild(card);
  }
};

document
  .getElementById("add-product-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const newProduct = {
      nombre: document.getElementById("name-input").value,
      precio_unidad: document.getElementById("price-input").value,
      stock: document.getElementById("stock-input").value,
      imagen: document.getElementById("url-input").value,
      id_categoria: document.getElementById("category-input").value,
    };

    const res = await fetch("http://localhost:3000/productos", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        auth: "almacen123",
      },
      body: JSON.stringify(newProduct), // convertir objeto a json
    });

    if (!res) {
      alert("Algo salió mal.");
      return;
    }

    const data = await res.json();

    if (res.ok) {
      alert(`${data.mensaje} ID: ${data.id}`);
      Main();
      e.target.reset();
    } else {
      alert(data.error);
    }
  });
