import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import ReactMarkdown from "react-markdown";

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // 🔹 Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // 🔹 Send query
  const sendQuery = async () => {
    if (!query.trim()) return;

    const userQuery = query.trim();

    // ✅ Add user message
    setMessages((prev) => [
      ...prev,
      { type: "user", text: userQuery },
    ]);

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/ask-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: userQuery }),
      });

      const data = await res.json();

      console.log("API RESPONSE:", data);

      // ✅ Add AI response
      setMessages((prev) => [
        ...prev,
        { type: "ai", text: data.response },
      ]);

    } catch (error) {
      console.error("Error:", error);

      setMessages((prev) => [
        ...prev,
        { type: "ai", text: "❌ Error fetching response from server" },
      ]);
    }

    setLoading(false);
    setQuery("");
  };

  return (
    <div className="container">
      <h1>🚗 Car AI Assistant</h1>

      <div className="chat-box">

        {/* 🔹 Messages */}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.type === "user" ? "user-msg" : "ai-msg"}
          >
            <strong>{msg.type === "user" ? "You" : "AI"}:</strong>

            <div className="message-content">
              {msg.type === "ai" ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                <p>{msg.text}</p>
              )}
            </div>
          </div>
        ))}

        {/* 🔹 Loading */}
        {loading && <p>🤖 AI is thinking...</p>}

        <div ref={chatEndRef}></div>
      </div>

      {/* 🔹 Input */}
      <div className="input-box">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about cars..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendQuery();
            }
          }}
        />

        <button onClick={sendQuery}>Send</button>
      </div>
    </div>
  );
}

export default App;