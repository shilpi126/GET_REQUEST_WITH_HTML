const express = require("express");
const { productForm } = require("../controllers/productController");
const router = express.Router();

router.get("/",productForm)


module.exports = router;