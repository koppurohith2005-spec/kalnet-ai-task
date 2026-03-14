"use client";

import { useState } from "react";

export default function Home() {
  // 1. State for managing the student's input and AI response
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExplain = async () => {
    // Reset states
    setExplanation("");
    setError("");
    
    // 2. Error Handling: Check if input is empty [cite: 55, 58]
    if (!topic.trim()) {
      setError("Please enter a topic to continue.");
      return;
    }

    setIsLoading(true); // Show loading indicator [cite: 51]

    try {
      // 3. Send topic to our API route [cite: 60, 62]
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setExplanation(data.explanation); // Display explanation [cite: 40, 44]
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false); // Hide loading indicator
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto flex flex-col gap-6 font-sans">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-600">AI Study Topic Explainer</h1>
        <p className="text-gray-600 mt-2">Get simple explanations for any topic instantly.</p>
      </div>

      {/* 4. Topic Input Section [cite: 33, 34] */}
      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Enter a topic (e.g., Photosynthesis)"
          className="p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 outline-none text-black"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          onClick={handleExplain}
          disabled={isLoading}
          className="bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
        >
          {isLoading ? "Generating explanation..." : "Explain Topic"}
        </button>
      </div>

      {/* 5. Error Message [cite: 54, 56] */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* 6. Explanation Display [cite: 73] */}
      {explanation && (
        <div className="bg-white border-2 border-blue-100 p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Explanation:</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {explanation}
          </p>
        </div>
      )}
    </main>
  );
}