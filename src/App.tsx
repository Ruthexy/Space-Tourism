import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../src/pages/Home";
import Destination from "../src/pages/Destination";
import Crew from "../src/pages/Crew";
import Technology from "../src/pages/Technology";
import NavBar from "../components/NavBar";

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/crew" element={<Crew />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
