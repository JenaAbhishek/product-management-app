const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const products = new Map();
let idCounter = 1;

/* = CREATE = */
app.post('/products', (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price required" });
  }

  const id = idCounter++;

  const product = { id, name, price, category };
  products.set(id, product);

  res.json(product);
});

/* = READ ALL + SEARCH = */
app.get('/products', (req, res) => {
  const { search, minPrice, maxPrice } = req.query;

  let result = Array.from(products.values());

  if (search) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (minPrice) {
    result = result.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter(p => p.price <= Number(maxPrice));
  }

  res.json(result);
});

/* = UPDATE = */
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!products.has(id)) {
    return res.status(404).json({ message: "Not found" });
  }

  const updated = { ...products.get(id), ...req.body };
  products.set(id, updated);

  res.json(updated);
});

/* = DELETE = */
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  products.delete(id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
