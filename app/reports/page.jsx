"use client";
import { useEffect, useState } from "react";

export default function ReportsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/reports").then(res => res.json()).then(setData);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Sales Reports</h1>

      <ul className="mt-4 space-y-2">
        {data.map(r => (
          <li key={r._id} className="bg-gray-100 p-2">
            {r._id}: KES {r.total}
          </li>
        ))}
      </ul>
    </div>
  );
}
