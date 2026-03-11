const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const db = require("./db");

app.use(cors());
app.use(express.json());

const Middleware = (req, res, next) => {
  const password = "almacen123";
  const userPassword = req.headers["auth"];

  if (password === userPassword) {
    next();
  } else {
    res.status(401).json("No estás autorizado.");
  }
};

app.use(Middleware);

app.get("/", (req, res) => {
  res.send("ts is workin");
});

app.get("/productos", (req, res) => {
  const consulta = `
        SELECT p.id, p.nombre, p.precio_unidad, p.stock, p.imagen, c.nombre AS categoria
        FROM productos p JOIN categorias c ON p.id_categoria = c.id;
    `;

  db.query(consulta, (err, result) => {
    if (err) return res.status(500).json({ error: "Ocurrió un error: ", err });

    res.json(result);
  });
});

app.get("/categorias", (req, res) => {
  const consulta = `
    SELECT * FROM categorias;
  `;

  db.query(consulta, (err, result) => {
    if (err) return res.status(500).json({ error: "Ocurrió un error: ", err });

    res.json(result);
  });
});

app.post("/productos", (req, res) => {
  const { nombre, precio_unidad, stock, imagen, id_categoria } = req.body;

  if (!nombre || !precio_unidad || !stock || !id_categoria) {
    return res.status(400).json({ error: "Hay campos vacíos." });
  }

  const query = `
    INSERT INTO productos (nombre, precio_unidad, stock, imagen, id_categoria)
    VALUES (?,?,?,?,?);
  `;

  db.query(
    query,
    [nombre, precio_unidad, stock, imagen, id_categoria],
    (err, result) => {
      if (err)
        return res.status(500).json({ error: "Ocurrió un error: ", err });

      res.status(201).json({
        mensaje: "Producto agregado exitosamente.",
        id: result.insertId,
      });
    },
  );
});

app.listen(port, () => {
  console.log("Servidor corriendo en el puerto ", port);
});
