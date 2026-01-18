const express = require("express");
const { AuthMiddleware, AdminAuthMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

//in memory storage for products

let products = [{ id: 1, name: "Phone", price: 400 }];

router.get("/", AuthMiddleware, (_req, res) => {
  return res.json(products);
});
router.post("/", AdminAuthMiddleware ,(req, res) => {
  const { name, price } = req.body;
  const productId = products.length + 1;
  const newProduct = { id: productId, name: name, price: price };

  products.push(newProduct);

  return res.status(201).json({
    message: "Product created successsfully",
    product: newProduct,
  });
});

router.get("/:id", AuthMiddleware,(req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Resource not found" });
  }

  return res.status(200).json({
    message: "Product fetched successfully",
    data: product,
  });
});

router.patch("/:id", AdminAuthMiddleware, (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Resource not found" });
  }

  const { name, price } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;

  return res.status(200).json({
    message: "Product fetched successfully",
    data: product,
  });
});

router.delete("/:id", AdminAuthMiddleware, (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Resource not found" });
  }
  products = products.filter((p) => p.id !== id);

  return res.status(200).json({
    message: "Product deleted successfully",
  });
});

module.exports = router;
