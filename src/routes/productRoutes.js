

const express = require("express");
const router = express.Router();

const {
    createProduct, getAllProducts,getProductById,updateProduct,deleteProduct,
} = require("../controllers/productController");
const {protect} = require("../middlewares/authMiddleware");
const {adminOnly} = require("../middlewares/roleMiddleware");

// get all products
router.get("/", getAllProducts);
// get single product
router.get("/:id", getProductById);
// Admin-only: create product
router.post("/", protect, adminOnly, createProduct);
// Admin-only: update product
router.put("/:id", protect, adminOnly, updateProduct);
// Admin-only: delete product
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;