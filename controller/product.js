const uuid = require("uuid");
const { read_file, write_file } = require("../fs/file-manager");
const productRouter = require("../router/product.routes");

const getAllProducts = async (req, res) => {
  try {
    const product = read_file("products.json");

    res.status(200).json(product);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
const getOneProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = read_file("products.json");

    const foundedProduct = products.find((pro) => pro.id === id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(foundedProduct);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

const AddProduct = async (req, res) => {
  try {
    const { title, price, quantity } = req.body;

    const product = read_file("products.json");

    product.push({
      id: uuid.v4(),
      title,
      price,
      quantity,
    });
    write_file("products.json", product);

    res.status(201).json({
      message: "Added new product",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = read_file("products.json");
    const foundedProduct = product.find((pro) => pro.id === id);
    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    product.forEach((product) => {
      if (product.id === id) {
        product.title = title ? title : product.title;
        product.price = price ? price : product.price;
        product.quantity = quantity ? quantity : product.quantity;
      }
    });



    write_file("products.json", products);
    res.status(200).json({
      message: "Updated product",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};



const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = read_file("products.json");

    const foundedProduct = product.find((pro) => pro.id === id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    product.forEach((product, idx) => {
      if (product.id === id) {
        product.splice(idx, 1)
      }
    });



    write_file("products.json", products);
    res.status(200).json({
      message: "Deleted product",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};





module.exports = {
  getAllProducts,
  AddProduct,
  getOneProduct,
  updateProduct,
  deleteProduct,
};