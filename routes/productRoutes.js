const express = require("express");
const { productForm,postProduct } = require("../controllers/productController");
const router = express.Router();

router.get("/",productForm);
router.post("/",postProduct);

module.exports = router;