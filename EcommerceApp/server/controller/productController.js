import Product from "../model/productModel.js";
import getDetailsFromToken from "../helper/getDetailsFromToken.js";

const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const userData = getDetailsFromToken(token);

    if (!userData?.userId) {
      return res.status(401).json({ message: "Invalid token" });
    }

    const product = await Product.create({
      name,
      description,
      user: userData.userId,
      price,
      stock,
      category,
      image,
    });

    res.status(201).json(product);
  } catch (err) {
    console.log("CREATE PRODUCT ERROR 👉", err);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("user", "-password");
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export { createProduct, getAllProducts };
