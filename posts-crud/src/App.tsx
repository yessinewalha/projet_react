import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Posts from "./Components/Posts";
import AddPost from "./Components/AddPost";
import UpdatePost from "./Components/UpdatePost";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/add" element={<AddPost />} />
        <Route path="/update" element={<UpdatePost />} />
      </Routes>
    </Router>
  );
}

export default App;
