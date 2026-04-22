import { useState, useEffect } from "react";

function WebSocketDemo() {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080');
    ws.onopen = () => {
      console.log('WebSocket connection opened');
      ws.send('Hello Server!');
    };

    ws.onmessage = (event) => {
      setMessages((prevMessages) => [...prevMessages, event.data]);
    };
  }, [])

  return (
    <div>
      <h2>WebSocket Demo</h2>
			<p>Messages from server WS</p>
    	<button onClick={() => setMessages([])}>Clear Messages</button>
      <ul>
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </div>
  )
}

export default WebSocketDemo;