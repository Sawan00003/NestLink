// App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Login from "./pages/Login";
import Properties from "./pages/Properties";
import Reviews from "./pages/Reviews";
import Chat from "./pages/Chat";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Login</Link> | 
        <Link to="/properties">Properties</Link> | 
        <Link to="/reviews">Reviews</Link> | 
        <Link to="/chat">Chat</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </Router>
  );
}

export default App;
