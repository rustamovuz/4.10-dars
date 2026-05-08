const { Router } = require("express")
const { getAllProducts, getOneProduct, AddProduct, updateProduct, deleteProduct } = require("../controller/product")
const checkAdmin = require("../middleware/check-admin")

const productRouter = Router()

productRouter.get("/get_all_product", getAllProducts)
productRouter.get("/get_one_product/:id", getOneProduct)
productRouter.post("/add_product", checkAdmin, AddProduct)
productRouter.put("/update_product/:id",checkAdmin, updateProduct)
productRouter.delete("/delete_product/:id",checkAdmin, deleteProduct)

module.exports = productRouter