// src/App.jsx

import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import { connectSocket, disconnectSocket } from "./lib/socket";
import { useToast } from "./components/ToastProvider";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import Requests from "./pages/Requests";

export default function App() {
  const { push } = useToast();

  // ✅ Setup WebSocket connection + real-time events
  useEffect(() => {
    const s = connectSocket();
    if (!s) return;

    // When somebody sends a swap request to you
    s.on("swap:created", () => {
      push("🔔 New swap request received!");
    });

    // When your swap is accepted/rejected or processed
    s.on("swap:updated", (payload) => {
      const msg =
        payload?.status === "ACCEPTED"
          ? "✅ Your swap was accepted!"
          : payload?.status === "REJECTED"
          ? "❌ Your swap was rejected!"
          : "ℹ️ Swap request updated.";
      push(msg);
    });

    // Cleanup socket connection
    return () => disconnectSocket();
  }, [push]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Navigation bar always visible */}
      <Navbar />

      {/* ✅ Routes Setup */}
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private routes (need a token) */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/market"
          element={
            <PrivateRoute>
              <Marketplace />
            </PrivateRoute>
          }
        />

        <Route
          path="/requests"
          element={
            <PrivateRoute>
              <Requests />
            </PrivateRoute>
          }
        />

        {/* Redirect any wrong URL */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}
