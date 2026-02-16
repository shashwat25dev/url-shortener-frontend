import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Shorten() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");

  const shorten = async () => {
    try {
      const res = await fetch(`${API_URL}/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ long_url: url }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setShort(data.short_url);
    } catch (err:any) {
      alert(err.message);
    }
  };

  const copyToClipboard = () => {
    if (!short) return;
    navigator.clipboard.writeText(short);
    alert("Copied to clipboard!");
  };

  return (
    <div className="flex justify-center mt-16">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Shorten URL</h2>

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter long URL"
          className="w-full px-4 py-2 border rounded-lg"
        />

        <button
          onClick={shorten}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Shorten
        </button>

        {short && (
          <div className="mt-4 flex justify-between items-center bg-gray-100 p-2 rounded">
            <a
              href={short}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold truncate"
            >
              {short}
            </a>
            <button
              onClick={copyToClipboard}
              className="ml-2 bg-blue-600 text-white px-2 py-1 rounded"
            >
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
