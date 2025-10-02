const subModel = require("../models/product");
const { uploadFile } = require("../service/file.service");

const Controller = {};

//LAY TAT CA
Controller.getProducts = async (req, res) => {
  try {
    const products = await subModel.getProducts();
    res.render("index", { products: products });
  } catch (error) {
    res.status(500).send("Error getting products");
  }
};

Controller.addProduct = async (req, res) => {
  const data = JSON.parse(JSON.stringify(req.body));
  try {
    await subModel.addProduct(data);
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Error adding product");
  }
};

Controller.deleteProduct = async (req, res) => {
  const id = req.body.id;
  const product_name = req.body.product_name;
  try {
    await subModel.deleteProduct(id, product_name);
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Error deleting product" + error);
  }
};

Controller.updateProduct = async (req, res) => {
  const data = JSON.parse(JSON.stringify(req.body));
  try {
    await subModel.updateProduct(data);
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Error updating product" + error);
  }
};

Controller.getOneProduct = async (req, res) => {
  const id = req.query.id;
  try {
    const product = await subModel.getOneProduct(id);
    // res.redirect("/");
    res.render("index", { products: product });
  } catch (error) {
    res.status(500).send("Error getting product" + error);
  }
};
