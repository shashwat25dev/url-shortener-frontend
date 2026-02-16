import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Stats() {
  const [code, setCode] = useState("");
  const [data, setData] = useState<any>(null);

  const getStats = async () => {
    const res = await fetch(`${API_URL}/stats/${code}`);
    const json = await res.json();
    setData(json);
  };

  return (
    <div className="flex justify-center mt-16">
     <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">URL Stats</h2>

        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter short code"
          className="w-full px-4 py-2 border rounded-lg"
        />

        <button
          onClick={getStats}
          className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg"
        >
          Get Stats
        </button>

        {data && (
          <div className="mt-4 text-sm">
            <p><b>URL:</b> {data.long_url}</p>
            <p><b>Clicks:</b> {data.clicks}</p>
          </div>
        )}
      </div>
    </div>
  );
}
