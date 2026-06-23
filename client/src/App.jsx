import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('Disconnected');
  const ws = useRef(null);

  useEffect(() => {
    // Connect to WebSocket server on mount
    const socket = new WebSocket('ws://localhost:8080');
    ws.current = socket;

    socket.onopen = () => {
      setStatus('Connected');
      console.log('✅ WebSocket connection established with server!');
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('📩 Message received from server:', data);
      setMessages((prev) => [...prev, data]);
    };

    socket.onclose = () => {
      setStatus('Disconnected');
    };

    return () => {
      if (ws.current) {
        ws.current.onclose = null; // Prevent reconnect loops
        ws.current.close();
      }
    };
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert('Please enter both your name and a message!');
      return;
    }

    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({
        name: name,
        text: message
      }));
      setMessage(''); // Clear message input
    } else {
      alert('WebSocket is not connected!');
    }
  };

  return (
    <div className="chat-app">
      <h2>Simple WebSocket Chat</h2>
      <p>Status: <b style={{ color: status === 'Connected' ? 'green' : 'red' }}>{status}</b></p>
      
      <div className="message-list">
        {messages.length === 0 ? (
          <p style={{ color: '#888', textAlign: 'center' }}>No messages yet.</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="msg-item">
              <b>{msg.name}:</b> {msg.text}
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSend} className="input-form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '30%' }}
        />
        <input
          type="text"
          placeholder="Type message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default App;
