import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';

const PORT = 3001;



const server = http.createServer((req, res) => {
  fs.readFile("./public/index.html", (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Error loading page");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

    res.end(data);
  });
});

// Create WebSocket server
const wss = new WebSocketServer({ server });

// Broadcast message to all connected clients
function broadcast(message) {
  const data = JSON.stringify(message);

  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(data);
    }
  });
}

// Handle new connections
wss.on("connection", (socket, req) => {

  // Get username from URL
  const username = new URL(req.url, "http://localhost")
    .searchParams.get("username");

  // Notify everyone that user joined
  broadcast({
    type: "system",
    text: `${username} joined`
  });

  // Handle incoming messages
  socket.on("message", (data) => {
    const message = JSON.parse(data.toString());

    broadcast({
      type: "chat",
      username: message.username,
      text: message.text
    });
  });

  // Handle user disconnection
  socket.on("close", () => {
    broadcast({
      type: "system",
      text: `${username} left`
    });
  });
});

// Start HTTP server
server.listen(PORT, () => {
  console.log("Chat server running at http://localhost:3001");
});
