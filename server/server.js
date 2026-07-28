import dotenv from "dotenv";
dotenv.config();

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
  },
});

// Store waiting users
let waitingQueue = [];

// Track online users
let onlineUsers = 0;

// Health check route
app.get("/", (req, res) => {
  res.send("Bhasad App Backend Running");
});

// Create unique room ID
function createRoomId(user1, user2) {
  return [user1, user2].sort().join("_");
}

// Handle socket connection
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  onlineUsers++;

  io.emit("online-users", {
    count: onlineUsers,
  });

  // Join matchmaking queue
  socket.on("join-queue", ({ name }) => {
    waitingQueue.push({
      socketId: socket.id,
      name,
    });

    if (waitingQueue.length >= 2) {
      const user1 = waitingQueue.shift();
      const user2 = waitingQueue.shift();

      const roomID = createRoomId(user1.socketId, user2.socketId);

      const socket1 = io.sockets.sockets.get(user1.socketId);
      const socket2 = io.sockets.sockets.get(user2.socketId);

      if (!socket1 || !socket2) return;

      socket1.join(roomID);
      socket2.join(roomID);

      socket1.roomID = roomID;
      socket2.roomID = roomID;

      console.log(`Room Created: ${roomID}`);

      socket1.emit("matched", {
        roomID,
        strangerName: user2.name,
      });

      socket2.emit("matched", {
        roomID,
        strangerName: user1.name,
      });
    }
  });

  // Send chat message
  socket.on("message-sent", ({ roomID, message }) => {
    socket.to(roomID).emit("receive-message", {
      message,
      senderId: socket.id,
    });
  });

  // Connect with next stranger
  socket.on("next-stranger", () => {
    if (socket.roomID) {
      socket.to(socket.roomID).emit("stranger-disconnected");
    }
  });

  // Typing indicator
  socket.on("typing-start", ({ roomID }) => {
    socket.to(roomID).emit("typing");
  });

  socket.on("typing-stop", ({ roomID }) => {
    socket.to(roomID).emit("stop-typing");
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);

    onlineUsers--;

    io.emit("online-users", {
      count: onlineUsers,
    });

    if (socket.roomID) {
      socket.to(socket.roomID).emit("stranger-disconnected");
    }

    waitingQueue = waitingQueue.filter((user) => user.socketId !== socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
