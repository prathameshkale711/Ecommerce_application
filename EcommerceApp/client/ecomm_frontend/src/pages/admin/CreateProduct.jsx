import React, { useState } from "react";
import { createProduct } from "../../api/apis.js";
import "../../styles/createProduct.css";

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState(0);
  const [image, setImage] = useState("");

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    console.log("Create button clicked");

    const productData = {
      name,
      price,
      description,
      category,
      stock,
      image,
    };

    const data = await createProduct(productData, localStorage.getItem("token"));
    if (data) alert("Product Created Successfully");
    else alert("Error in creating product");
  };

  return (
    <div className="cp-wrapper">
      <h2>Create Product</h2>

      <form className="cp-form">
        <div className="cp-row">
          <label>Product Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="cp-row">
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="cp-row">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="cp-row">
          <label>Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="cp-row">
          <label>Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>

        <div className="cp-row">
          <label>Image URL</label>
          <input value={image} onChange={(e) => setImage(e.target.value)} />
        </div>

        <button className="cp-btn" onClick={handleCreateProduct}>
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
