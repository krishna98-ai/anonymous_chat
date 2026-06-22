import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

let waitingQueue = [];

app.get("/", (req, res) => {
  res.send("Bhasad App Backend Running 🚀");
});

// room id bnao
function createRoomId(user1, user2) {
  return [user1, user2].sort().join("_");
}

let onlineUsers=0;
// user connect hua
io.on("connection", (socket) => {
  console.log("✅ User Connected:", socket.id);
   onlineUsers++;

  io.emit("online-users", {
    count: onlineUsers
  });

  // join queue
  socket.on("join-queue", ({ name }) => {

    waitingQueue.push({
      socketId: socket.id,
      name,
    });

    console.log("Queue:", waitingQueue);

    // match check
    if (waitingQueue.length >= 2) {

      const user1 = waitingQueue.shift();
      const user2 = waitingQueue.shift();

      const roomID = createRoomId(
        user1.socketId,
        user2.socketId
      );

      const socket1 = io.sockets.sockets.get(user1.socketId);
      const socket2 = io.sockets.sockets.get(user2.socketId);

      if (!socket1 || !socket2) return;

      socket1.join(roomID);
      socket2.join(roomID);

      socket1.roomID = roomID;
      socket2.roomID = roomID;

      console.log(`🤝 Room Created: ${roomID}`);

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

  // message
  socket.on("message-sent", ({ roomID, message }) => {
    socket.to(roomID).emit("receive-message", {
      message,
      senderId: socket.id,
    });
  });

  // next buton listener
  socket.on("next-stranger", () => {

  if (socket.roomID) {

    socket.to(socket.roomID)
      .emit("stranger-disconnected");

  }

});

  //typing indicators 
  socket.on("typing-start", ({ roomID }) => {
  socket.to(roomID).emit("typing", {
    senderId: socket.id,
  });
});

socket.on("typing-stop", ({ roomID }) => {
  socket.to(roomID).emit("stop-typing", {
    senderId: socket.id,
  });
});

  // disconnect
  socket.on("disconnect", () => {

    console.log("❌ Disconnected:", socket.id);
    onlineUsers--;
      io.emit("online-users", {
    count: onlineUsers
  });

    if (socket.roomID) {
      socket.to(socket.roomID).emit("stranger-disconnected");
    }

    waitingQueue = waitingQueue.filter(
      (user) => user.socketId !== socket.id
    );

    console.log("Updated Queue:", waitingQueue);
  });

});

server.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});