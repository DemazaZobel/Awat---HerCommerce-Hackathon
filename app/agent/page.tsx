"use client";

import { useState } from "react";
import { products, agents } from "../data/store";

export default function AgentDashboard() {
  const [availableProducts, setAvailableProducts] = useState([...products]);
  const [myPromotions, setMyPromotions] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", seller: "", price: "", stock: "" });

  const acceptProduct = (product) => {
    setMyPromotions([...myPromotions, product]);
    setAvailableProducts(availableProducts.filter((p) => p.id !== product.id));
  };

  const addOfflineProduct = () => {
    if (!newProduct.name || !newProduct.seller || !newProduct.price) return;
    const product = {
      id: Date.now(),
      ...newProduct,
      price: +newProduct.price,
      stock: +newProduct.stock || 0,
      commission: 20,
    };
    setAvailableProducts([...availableProducts, product]);
    products.push(product); // update shared store
    setNewProduct({ name: "", seller: "", price: "", stock: "" });
    alert(`✅ Product "${product.name}" added for offline seller ${product.seller}`);
  };

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-amber-700 mb-6">Agent Dashboard</h1>

      {/* Add Offline Product */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Add Product for Offline Seller</h2>
        <input
          className="border p-2 rounded-md mr-2"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          className="border p-2 rounded-md mr-2"
          placeholder="Seller Name"
          value={newProduct.seller}
          onChange={(e) => setNewProduct({ ...newProduct, seller: e.target.value })}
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
          onClick={addOfflineProduct}
          className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700"
        >
          Add
        </button>
      </div>

      {/* Available Products */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Available Products</h2>
        {availableProducts.map((p) => (
          <div key={p.id} className="border-b py-3 flex justify-between items-center">
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-gray-600 text-sm">Seller: {p.seller}</p>
            </div>
            <button
              onClick={() => acceptProduct(p)}
              className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700"
            >
              Promote
            </button>
          </div>
        ))}
      </div>

      {/* My Promotions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">My Promotions</h2>
        {myPromotions.length === 0 ? (
          <p>No promoted products yet.</p>
        ) : (
          <ul>
            {myPromotions.map((p) => (
              <li key={p.id}>{p.name} — {p.seller}</li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
