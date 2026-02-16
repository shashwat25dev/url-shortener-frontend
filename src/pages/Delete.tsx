import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Delete() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  const deleteUrl = async () => {
    const res = await fetch(`${API_URL}/delete/${code}`, {
      method: "DELETE",
    });

    setMsg(res.ok ? "Deleted successfully" : "Short code not found");
  };

  return (
    <div className="flex justify-center mt-16">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Delete URL</h2>

        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter short code"
          className="w-full px-4 py-2 border rounded-lg"
        />

        <button
          onClick={deleteUrl}
          className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg"
        >
          Delete
        </button>

        {msg && <p className="mt-4 text-center">{msg}</p>}
      </div>
    </div>
  );
}
