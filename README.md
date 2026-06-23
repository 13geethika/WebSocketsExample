# Simple React & Node.js WebSocket Chat

This is a lightweight sandbox application designed to practice and understand WebSockets. It contains no complex backend frameworks or advanced routing—just a basic WebSocket server and a simple React interface.

## How it Works
1. **WebSocket Server (`server/`)**: A Node.js server powered by the standard `ws` library. It listens on port `8080`. When a client connects, the server listens for messages. When any client sends a message, the server broadcasts it (sends it back) to all connected clients.
2. **React Client (`client/`)**: A basic React application built with Vite. It opens a single WebSocket connection on mount. It has a Name input, a Message input, and a simple message list. When you click "Send", the message goes to the server, and the server broadcasts it to all open tabs.

## Folder Structure
* [server/index.js](file:///c:/Users/geeth/522/ReactCourse/WebSocketsExample/server/index.js) - The Node.js WebSocket server script.
* [client/src/App.jsx](file:///c:/Users/geeth/522/ReactCourse/WebSocketsExample/client/src/App.jsx) - The React interface that connects to the WebSocket.
* [client/src/index.css](file:///c:/Users/geeth/522/ReactCourse/WebSocketsExample/client/src/index.css) - Standard styling for the chat card layout.

## How to Test
1. Make sure both servers are running.
2. Open `http://localhost:5173/` in two separate browser tabs.
3. Open your browser console (F12) to see connection and message logs.
4. Send a message from one tab, and watch it show up in the other tab in real-time via the server!
