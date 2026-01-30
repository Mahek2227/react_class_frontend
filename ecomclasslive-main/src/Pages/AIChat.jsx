import React, { useState, useRef, useEffect } from 'react';

function AIChat() {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! I am AZONMART AI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const BACKEND_API = import.meta.env.VITE_BACKEND_API;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`${BACKEND_API}/aichat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      
      const data = await response.json();
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: data || 'Sorry, I could not process your request.',
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: 'Sorry, there was an error processing your request.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="aichat-bg">
      <div className="aichat-card">
        <h2 className="aichat-title">🤖 AZONMART AI Assistant</h2>
        <div className="aichat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`aichat-message ${msg.type}`}>
              <div className={`aichat-bubble ${msg.type}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="aichat-message bot">
              <div className="aichat-bubble bot typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form className="aichat-input-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            className="aichat-input"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button className="aichat-send-btn" type="submit" disabled={loading}>
            {loading ? '...' : '➤'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AIChat;
