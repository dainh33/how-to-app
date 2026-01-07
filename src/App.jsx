import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Lesson from "./Lesson.jsx";
import { Link } from "react-router-dom";
import "./App.css";
import Accordion from "react-bootstrap/Accordion";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="layout">
      <nav className="nav">
        <Sidebar />
      </nav>
      <main className="main">
        {" "}
        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/lesson/:slug" element={<Lesson />} />
        </Routes>
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <Accordion defaultActiveKey="-1" flush>
      <Accordion.Item eventKey="0" className="bg-trans">
        <Accordion.Header>HTML</Accordion.Header>
        <Accordion.Body>
          <h6>
            <Link to="/lesson/tags">Tags</Link>
          </h6>
          <h6>
            <Link to="/lesson/flexbox">Flexbox</Link>
          </h6>
          <h6>
            <Link to="/lesson/grid">Grid</Link>
          </h6>
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="1">
        <Accordion.Header>Accordion Item #2</Accordion.Header>
        <Accordion.Body></Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
}
