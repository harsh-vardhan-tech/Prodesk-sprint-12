require("dotenv").config();

const http = require("http");
const cors = require("cors");
const express = require("express");
const { Server } = require("socket.io");

const ROOMS = ["General", "Tech Support", "Random"];

const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:3000"
];

const configuredOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((item) => item.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  const normalized = origin.replace(/\/+$/, "");
  if (allowedOrigins.has("*") || allowedOrigins.has(normalized)) {
    return true;
  }
  return /^https:\/\/[a-z0-9.-]+\.vercel\.app$/i.test(normalized);
}

const app = express();
app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST"]
  })
);
app.use(express.json());

app.get("/", (request, response) => {
  response.json({ status: "ok", service: "chat-socket-server", rooms: ROOMS });
});

app.get("/api/health", (request, response) => {
  response.json({ status: "ok", rooms: ROOMS });
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Socket origin not allowed by CORS"));
    },
    methods: ["GET", "POST"]
  }
});

function getRoomUsers(roomName) {
  const roomSockets = io.sockets.adapter.rooms.get(roomName);
  if (!roomSockets) return [];

  const users = [];
  for (const socketId of roomSockets) {
    const client = io.sockets.sockets.get(socketId);
    if (client?.data?.username) {
      users.push(client.data.username);
    }
  }
  return users;
}

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on("join_room", ({ username, room }) => {
    const cleanName = typeof username === "string" ? username.trim().slice(0, 32) : "";
    const targetRoom = ROOMS.includes(room) ? room : "General";

    if (!cleanName) {
      socket.emit("error_message", "Username is required");
      return;
    }

    const previousRoom = socket.data.room;
    if (previousRoom && previousRoom !== targetRoom) {
      socket.to(previousRoom).emit("user_typing", { username: cleanName, isTyping: false });
      socket.leave(previousRoom);
      io.to(previousRoom).emit("system_message", {
        id: `${Date.now()}-${socket.id}-leave`,
        text: `${cleanName} left ${previousRoom}`,
        room: previousRoom,
        timestamp: new Date().toISOString()
      });
      io.to(previousRoom).emit("room_users", getRoomUsers(previousRoom));
    }

    socket.data.username = cleanName;
    socket.data.room = targetRoom;
    socket.join(targetRoom);

    if (previousRoom !== targetRoom) {
      io.to(targetRoom).emit("system_message", {
        id: `${Date.now()}-${socket.id}-join`,
        text: `${cleanName} joined ${targetRoom}`,
        room: targetRoom,
        timestamp: new Date().toISOString()
      });
    }

    io.to(targetRoom).emit("room_users", getRoomUsers(targetRoom));
  });

  socket.on("send_message", ({ text }) => {
    const username = socket.data.username;
    const room = socket.data.room;
    const cleanText = typeof text === "string" ? text.trim() : "";

    if (!username || !room || !cleanText) {
      return;
    }

    socket.to(room).emit("user_typing", { username, isTyping: false });

    io.to(room).emit("receive_message", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      username,
      text: cleanText,
      room,
      timestamp: new Date().toISOString()
    });
  });

  socket.on("typing_start", () => {
    const { username, room } = socket.data;
    if (!username || !room) return;
    socket.to(room).emit("user_typing", { username, isTyping: true });
  });

  socket.on("typing_stop", () => {
    const { username, room } = socket.data;
    if (!username || !room) return;
    socket.to(room).emit("user_typing", { username, isTyping: false });
  });

  socket.on("disconnect", () => {
    const { username, room } = socket.data;
    console.log(`Client disconnected: ${socket.id}`);

    if (username && room) {
      socket.to(room).emit("user_typing", { username, isTyping: false });
      io.to(room).emit("system_message", {
        id: `${Date.now()}-${socket.id}-disc`,
        text: `${username} disconnected`,
        room,
        timestamp: new Date().toISOString()
      });
      io.to(room).emit("room_users", getRoomUsers(room));
    }
  });
});

const port = process.env.PORT || 5000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Socket server running on port ${port}`);
});
