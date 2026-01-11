"use client";
import { useEffect, useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Products</h1>

      <ul className="mt-4 space-y-2">
        {products.map(p => (
          <li key={p._id} className="flex justify-between bg-gray-100 p-2">
            <span>{p.name} — KES {p.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
