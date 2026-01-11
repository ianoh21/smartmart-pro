"use client";
import { useState } from "react";
import Spinner from "@/components/Spinner";

export default function POSPage() {
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    await fetch("/api/mpesa", {
      method: "POST",
      body: JSON.stringify({ phone: "254700000000", amount: 100 }),
    });
    setLoading(false);
    alert("Payment request sent");
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">POS Payment</h1>

      <button
        onClick={pay}
        className="bg-green-600 text-white px-4 py-2 rounded mt-4"
      >
        Pay with M-Pesa
      </button>

      {loading && <Spinner />}
    </div>
  );
}
