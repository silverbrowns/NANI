import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    const res = await fetch("https://nani-backend-qcma.onrender.com/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { role: "bot", text: `NANI: ${data.reply}` },
    ]);
    setIsTyping(false);
  };

  // Auto scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="app">
      {/* Background with animated gradient + stars */}
      <motion.div
        className="background"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      {/* Chat container */}
      <div className="chat-container" style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <div className="header">
          <img src="/siri-logo.svg" alt="Siri Logo" className="siri-logo" />
          <h1 className="title">NANI</h1>
        </div>

        {/* Messages container with scroll */}
        <div className="messages" style={{ overflowY: "auto", flex: 1, padding: "10px" }}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              className={msg.role === "user" ? "user-msg glass-box" : "bot-msg glass-box"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {msg.role === "bot" && (
                <div className="nani-avatar">
                  <img src="/siri-logo.svg" alt="NANI" className="logo" />
                  <div className="glow"></div>
                </div>
              )}
              <p>{msg.text}</p>
            </motion.div>
          ))}
          {isTyping && <p className="typing">NANI is typing...</p>}
          <div ref={messagesEndRef} />
        </div>

        {/* Input box stays at bottom */}
        <div className="input-box glass-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          />
          <button
            onClick={sendMessage}
                      >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
