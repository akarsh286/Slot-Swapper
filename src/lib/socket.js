// src/lib/socket.js
import { io } from "socket.io-client";

let socket = null;

export function connectSocket() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  // match your backend socket URL/namespace if different
  socket = io("http://localhost:5000", {
    auth: { token }, // if your server verifies JWT on connection
    transports: ["websocket"],
  });

  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) socket.disconnect();
  socket = null;
}
