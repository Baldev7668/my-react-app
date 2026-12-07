// React library import kar rahe hain
import React from "react";

import { BrowserRouter } from "react-router-dom";
// React DOM se application ko browser mein render karenge
import ReactDOM from "react-dom/client";

// Main App component import kar rahe hain
import App from "./App";

// Global CSS import kar rahe hain
import "./styles/global.css";

import { AuthProvider } from "./context/AuthContext";

// HTML ke root element ko select karke React app render kar rahe hain
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode development mein potential problems identify karne mein help karta hai
<BrowserRouter>
  <AuthProvider>
    <App />
  </AuthProvider>
</BrowserRouter>
);