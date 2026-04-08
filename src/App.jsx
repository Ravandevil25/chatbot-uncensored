import { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'dolphin-mistral',
          prompt: userMessage,
          stream: false,
        }),
      });

      const data = await response.json();
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.response 
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Error: Could not connect to Ollama. Make sure Ollama is running on port 11434.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">
          <div className="header-content">
            <h1>🐬 Dolphin Mistral Chat</h1>
            <button onClick={clearChat} className="clear-btn">Clear Chat</button>
          </div>
        </div>

        <div className="messages-container">
          {messages.length === 0 && (
            <div className="welcome-screen">
              <div className="welcome-icon">🤖</div>
              <h2>Welcome to Dolphin Mistral</h2>
              <p>An uncensored AI model running locally via Ollama</p>
              <div className="example-prompts">
                <p>Try asking:</p>
                <div className="prompt-grid">
                  <button onClick={() => setInput("Explain quantum computing in simple terms")}>
                    Explain quantum computing
                  </button>
                  <button onClick={() => setInput("Write a creative story")}>
                    Write a creative story
                  </button>
                  <button onClick={() => setInput("Help me with coding")}>
                    Help me with coding
                  </button>
                  <button onClick={() => setInput("Analyze a complex topic")}>
                    Analyze a complex topic
                  </button>
                </div>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`message ${message.role}`}>
              <div className="message-icon">
                {message.role === 'user' ? '👤' : '🐬'}
              </div>
              <div className="message-content">
                <div className="message-text">{message.content}</div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message assistant">
              <div className="message-icon">🐬</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <form onSubmit={sendMessage} className="input-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send a message..."
              className="message-input"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              className="send-btn"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? '...' : '➤'}
            </button>
          </form>
          <p className="disclaimer">
            Dolphin Mistral is an uncensored model. Use responsibly.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
