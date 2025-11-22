"use client";

import { useState } from "react";
import { generateContent } from "@/lib/api";
import ReactMarkdown from "react-markdown";

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);

    try {
      const data = await generateContent(input);
      setMessages([
        ...newMessages,
        { role: "assistant", text: data.response || "No response received." },
      ]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "assistant", text: "⚠️ Error: Unable to get response." },
      ]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
        🧠 AI Content Writer
      </h1>

      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-4 border">
        <div className="h-[400px] overflow-y-auto mb-4 border rounded-md p-3 bg-gray-50">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center mt-20">
              Start by typing your content idea below 👇
            </p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 ${
                  msg.role === "user" ? "text-right" : "text-left"
                }`}
              >
                {msg.role === "user" ? (
                  <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg">
                    {msg.text}
                  </span>
                ) : (
                  // <div className="inline-block px-4 py-2 bg-gray-100 text-black rounded-lg prose prose-sm max-w-none">
                  //   {msg.text}
                  // </div>
                  <div
  className="inline-block px-4 py-2 bg-gray-100 text-black rounded-lg prose prose-sm max-w-none"
  dangerouslySetInnerHTML={{ __html: msg.text }}
></div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            placeholder="Enter your article topic or meta idea..."
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-2 border rounded-md focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Generating..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}