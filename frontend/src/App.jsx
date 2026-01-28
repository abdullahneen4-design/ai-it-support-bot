import { useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      content:
        "👋 Hi! I'm your AI-powered IT Support Assistant. Describe your problem and I'll help you fix it.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/ask", {
        question: input,
      });

      setMessages((prev) => [
        ...prev,
        { role: "bot", content: res.data.answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "❌ AI backend not responding." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <div className="chat-container">
        <header className="chat-header">
          🤖 IT Support AI Assistant
          <span>Instant troubleshooting & guidance</span>
        </header>

        <main className="chat-body">
          {messages.map((msg, i) => (
            <div key={i} className={`bubble ${msg.role}`}>
              {msg.content}
            </div>
          ))}

          {loading && <div className="bubble bot">Thinking...</div>}
        </main>

        <footer className="chat-input">
          <input
            placeholder="Describe your IT problem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </footer>
      </div>
    </div>
  );
}
