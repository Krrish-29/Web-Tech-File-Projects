import React, { useState } from "react";

export default function App() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);

  const checkPassword = async () => {
    try {
      const res = await fetch("http://localhost:3000/check-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Strength bar helpers
  const getBarWidth = () => {
    if (!result) return "0%";
    return `${(result.score / 5) * 100}%`;
  };

  const getBarColor = () => {
    if (!result) return "bg-gray-500";
    if (result.strength === "Strong") return "bg-green-500";
    if (result.strength === "Medium") return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Password Strength Checker
        </h1>

        <input
          type="password"
          placeholder="Enter password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-700 focus:outline-none mb-4"
        />

        <button
          onClick={checkPassword}
          className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
        >
          Check Strength
        </button>

        {/* 🔹 Animated Strength Bar */}
        {result && (
          <div className="mt-5">
            <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${getBarColor()} transition-all duration-500 ease-in-out`}
                style={{ width: getBarWidth() }}
              ></div>
            </div>
          </div>
        )}

        {result && (
          <div className="mt-4">
            <p className="text-lg">
              Strength:{" "}
              <span
                className={`font-bold ${
                  result.strength === "Strong"
                    ? "text-green-400"
                    : result.strength === "Medium"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {result.strength}
              </span>
            </p>

            <p className="mt-1">Score: {result.score}/5</p>

            {result.suggestions.length > 0 && (
              <div className="mt-3">
                <p className="font-semibold">Suggestions:</p>
                <ul className="list-disc list-inside text-sm text-gray-300">
                  {result.suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}