const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const products = JSON.parse(fs.readFileSync("products.json", "utf-8"));
let cart = [];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/cart", (req, res) => {
  const { id } = req.body;
  const product = products.find(p => p.id === id);
  if (product) {
    cart.push(product);
    res.json({ message: `${product.name} added to cart.` });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

app.get("/api/cart", (req, res) => {
  res.json(cart);
});

app.delete("/api/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
