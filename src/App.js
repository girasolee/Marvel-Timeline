import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Gallery from "./pages/Gallery";
import ReleaseOrder from "./pages/ReleaseOrder";
import ChronologicalOrder from "./pages/ChronologicalOrder";
import Series from "./pages/Series";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Gallery />} />
<Route path="/release" element={<ReleaseOrder />} />
<Route path="/chronological" element={<ChronologicalOrder />} />
<Route path="/series" element={<Series />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
