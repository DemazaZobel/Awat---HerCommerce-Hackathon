"use client";

import { useState } from "react";
import { products, orders } from "../data/store";

export default function BuyerDashboard() {
  const [availableProducts, setAvailableProducts] = useState([...products]);
  const [myOrders, setMyOrders] = useState([...orders]);

  const placeOrder = (product) => {
    if (product.stock <= 0) {
      alert("Out of stock!");
      return;
    }

    setMyOrders([...myOrders, product]);
    orders.push(product); // shared store
    setAvailableProducts(
      availableProducts.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );

    alert(`✅ You ordered "${product.name}"! The agent/seller will contact you.`);
  };

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">Buyer Dashboard</h1>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Available Products</h2>
        {availableProducts.length === 0 ? (
          <p>No products available.</p>
        ) : (
          availableProducts.map((p) => (
            <div key={p.id} className="border-b py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-gray-600 text-sm">
                  Seller: {p.seller} | Price: {p.price} ETB
                </p>
              </div>
              <button
                onClick={() => placeOrder(p)}
                className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800"
              >
                Order
              </button>
            </div>
          ))
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">My Orders</h2>
        {myOrders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <ul>
            {myOrders.map((o, i) => (
              <li key={i}>
                {o.name} — {o.seller} | {o.price} ETB
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
