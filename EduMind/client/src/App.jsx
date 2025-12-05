import { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";



const API_URL = "http://127.0.0.1:8000/chat"; // FastAPI backend
const STORAGE_KEY = "edumind_chat_history";


export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved chat on first render
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);
  
  // Save chat whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [messages]);
  
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(API_URL, { message: userMessage.text });
      const botMessage = { role: "bot", text: response.data.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Error: Backend not reachable." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>EduMind 🤖 (Local AI)</h2>
        <button
          style={styles.clearButton}
          onClick={() => setMessages([])}
          disabled={loading}
        >
          Clear chat
        </button>
      </div>

      <div style={styles.chatBox}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
             ...styles.message,
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              background: msg.role === "user" ? "#2563eb" : "#374151",
           }}
  >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {msg.text}
            </ReactMarkdown>
  </div>
))}


        {loading && <div style={styles.loading}>Qwen is thinking...</div>}
      </div>

      <div style={styles.inputArea}>
        <input
          value={input}
          placeholder="Ask something..."
          style={styles.input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} disabled={loading} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

// Styling object
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#0f172a",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    padding: "14px",
    background: "#020617",
    margin: 0,
    borderBottom: "1px solid #1e293b",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clearButton: {
    background: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.8rem",
  },
  chatBox: {
    flex: 1,
    padding: "16px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  message: {
  padding: "10px 14px",
  borderRadius: "10px",
  maxWidth: "70%",
  fontSize: "0.95rem",
  lineHeight: 1.5,
  whiteSpace: "pre-wrap",
  overflowWrap: "break-word",
},

  inputArea: {
    display: "flex",
    gap: "10px",
    padding: "10px",
    background: "#020617",
    borderTop: "1px solid #1e293b",
  },
  input: {
    flex: 1,
    padding: "10px",
    background: "#1e293b",
    border: "none",
    color: "white",
    borderRadius: "6px",
  },
  button: {
    background: "#16a34a",
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  loading: {
    fontSize: "14px",
    color: "#9ca3af",
  },
};
