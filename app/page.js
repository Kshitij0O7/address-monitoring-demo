"use client"
import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [walletAddress, setWalletAddress] = useState("");
  const [transactions, setTransactions] = useState([]);
  const ws = useRef(null);

  const handleConnect = () => {
    if (ws.current) {
      ws.current.close();
    }

    // Connect to your custom API route (or use Next.js proxy)
    ws.current = new WebSocket("ws://localhost:3001"); // Port of backend WebSocket server

    ws.current.onopen = () => {
      console.log("Frontend WebSocket connected");
      ws.current.send(JSON.stringify({ address: walletAddress }));
    };

    ws.current.onmessage = (message) => {
      const data = JSON.parse(message.data);
      if (data.type === "transaction") {
        setTransactions((prev) => [data.payload, ...prev]);
      }
    };

    ws.current.onclose = () => {
      console.log("WebSocket closed");
    };

    ws.current.onerror = (err) => {
      console.error("WebSocket error:", err);
    };
  };

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">Ethereum Wallet Monitor</h1>
      <div className="mb-4">
        <input
          className="border px-4 py-2 mr-2"
          placeholder="Enter wallet address"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
        />
        <button
          onClick={handleConnect}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Monitor
        </button>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2 text-xl text-black">Receiver</th>
            <th className="border px-4 py-2 text-xl text-black">Amount</th>
            <th className="border px-4 py-2 text-xl text-black">Currency</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, idx) => (
            <tr key={idx}>
              <td className="border px-4 py-2">{tx.Receiver}</td>
              <td className="border px-4 py-2">{tx.Amount}</td>
              <td className="border px-4 py-2">{tx.Currency.Symbol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
