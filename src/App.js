import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, [messages, loading]);

  const sendQuery = async () => {
    if (!query.trim()) return;

    const updatedMessages = [
      ...messages,
      { type: "user", text: query },
    ];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/ask-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      setMessages([
        ...updatedMessages,
        { type: "ai", cars: data.cars },
      ]);
    } catch (error) {
      console.error("Error:", error);
    }

    setLoading(false);
    setQuery("");
  };
  return (
    <div className="container">
      <h1>🚗 Car AI Assistant</h1>

      <div className="chat-box">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.type === "user" ? "user-msg" : "ai-msg"}
          >

            {msg.type === "user" ? (
              <p><strong>You:</strong> {msg.text}</p>
            ) : (
              <div>
                <strong>AI:</strong>
                <div className="car-container">
                  {msg.cars && msg.cars.map((car, index) => (
                    <div key={index} className="car-card">
                      <h3>{car.name}</h3>
                      <p><b>Brand:</b> {car.brand}</p>
                      <p><b>Price:</b> ${car.price}</p>
                      <p><b>Mileage:</b> {car.mileage} MPG</p>
                      <p><b>Type:</b> {car.type}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        ))}

        {/* ✅ Loading indicator should be OUTSIDE map */}
        {loading && <p>🤖 AI is thinking...</p>}
        <div ref={chatEndRef}></div>

      </div>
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