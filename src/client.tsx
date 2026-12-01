import { createRoot } from "react-dom/client";
import { useState, type FormEvent } from "react";
import { useAgent } from "agents/react";
import { useAgentChat } from "@cloudflare/ai-chat/react";
import "./styles.css";

function Chat() {
  const agent = useAgent({
    agent: "ChatAgent",
    name: "clustersage-demo",
  });

  const {
    messages,
    sendMessage,
    clearHistory,
    status,
  } = useAgentChat({ agent });

  const [input, setInput] = useState("");

  const isStreaming = status === "streaming";

function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const text = input.trim();
    if (!text || isStreaming) return;

    sendMessage({ text });
    setInput("");
  }

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>ClusterSage</h1>
          <p>AI-powered Kubernetes incident intelligence</p>
        </div>
        <span className="status">● AI Online</span>
      </header>

      <section className="chat">
        {messages.length === 0 && (
          <div className="welcome">
            <h2>What are we investigating today?</h2>
            <p>
              Describe your Kubernetes incident.
              I'll help you investigate it.
            </p>

            <button
              onClick={() =>
                sendMessage({
                  text: "My payment-service pods are restarting frequently. Help me investigate."
                })
              }
            >
              Investigate pod restarts →
            </button>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.role}`}
          >
            <div className="role">
              {message.role === "user"
                ? "YOU"
                : "CLUSTERSAGE"}
            </div>

            {message.parts.map((part, index) =>
              part.type === "text" ? (
                <p key={index}>{part.text}</p>
              ) : null
            )}
          </div>
        ))}

        {isStreaming && (
          <div className="thinking">
            ClusterSage is investigating...
          </div>
        )}
      </section>

      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your Kubernetes incident..."
          rows={2}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />

        <button
          type="submit"
          disabled={!input.trim() || isStreaming}
        >
          Send ↑
        </button>
      </form>

      <footer>
        ClusterSage · Powered by Cloudflare Workers AI
        <button onClick={clearHistory}>Clear chat</button>
      </footer>
    </main>
  );
}

export default function App() {
  return <Chat />;
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(<App />);