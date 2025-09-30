import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Login from "./pages/Login.jsx";
import Quiz from "./pages/Quiz.jsx";
import Thanks from "./pages/Thanks.jsx";
import Admin from "./pages/Admin.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Login />} />
        <Route path="quiz/:sessionId" element={<Quiz />} />
        <Route path="thanks" element={<Thanks />} />
        <Route path="admin" element={<Admin />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
