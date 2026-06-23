import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

console.log('🚀 WebSocket server started on ws://localhost:8080');

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (messageStr) => {
    try {
      const data = JSON.parse(messageStr);
      console.log(`Received message from ${data.name}: ${data.text}`);
      
      // Broadcast to everyone
      const response = JSON.stringify({
        name: data.name,
        text: data.text
      });

      wss.clients.forEach((client) => {
        if (client.readyState === 1) { // 1 is WebSocket.OPEN
          client.send(response);
        }
      });
    } catch (err) {
      console.error('Error processing message:', err);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
