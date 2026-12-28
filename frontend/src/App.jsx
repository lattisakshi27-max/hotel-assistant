import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([
    {
      user: false,
      text: "Welcome to Hotel Assistant! 🏨 How can I help you?"
    }
  ]);

  const sendMessage = async (value = message) => {
    if (!value.trim()) return;

    setChats(prev => [
      ...prev,
      { user: true, text: value }
    ]);

    setMessage("");

    try {
      const response = await axios.post("/api/chat", {
        message: value
      });

      setChats(prev => [
        ...prev,
        { user: false, text: response.data.reply }
      ]);
    } catch (error) {
      setChats(prev => [
        ...prev,
        { user: false, text: "Server error. Please check the backend terminal." }
      ]);
    }
  };

  return (
    <div className="container">
      <h1>🏨 Hotel Assistant</h1>
      <p>Smart Hotel Enquiry Chatbot</p>

      <div className="quick">
        {["Room price", "Available rooms", "Booking", "Food", "Location", "Check-in", "Check-out"].map(item => (
          <button key={item} onClick={() => sendMessage(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="chat">
        {chats.map((chat, index) => (
          <div
            key={index}
            className={chat.user ? "user" : "bot"}
          >
            {chat.text}
          </div>
        ))}
      </div>

      <div className="input">
        <input
          value={message}
          placeholder="Ask something..."
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button onClick={() => sendMessage()}>
          Send
        </button>
      </div>
    </div>
  );
}

export default App;