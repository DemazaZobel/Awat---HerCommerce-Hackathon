"use client";

import { useState } from "react";
import { products } from "../data/store";

export default function EntrepreneurDashboard() {
  const [localProducts, setLocalProducts] = useState([...products]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", stock: "" });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const product = {
      id: Date.now(),
      name: newProduct.name,
      price: +newProduct.price,
      stock: +newProduct.stock || 0,
      seller: "You",
      commission: 20,
    };
    setLocalProducts([...localProducts, product]);
    products.push(product); // update shared store
    setNewProduct({ name: "", price: "", stock: "" });
    alert(`✅ Product "${product.name}" added!`);
  };

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Entrepreneur Dashboard</h1>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Add Product</h2>
        <input
          className="border p-2 rounded-md mr-2"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          className="border p-2 rounded-md mr-2"
          placeholder="Price"
          type="number"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          className="border p-2 rounded-md mr-2"
          placeholder="Stock"
          type="number"
          value={newProduct.stock}
          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
        />
        <button
          className="bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-800"
          onClick={addProduct}
        >
          Add
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">My Products</h2>
        <ul>
          {localProducts.map((p) => (
            <li key={p.id} className="border-b py-2">
              {p.name} - {p.price} ETB ({p.stock} in stock)
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
