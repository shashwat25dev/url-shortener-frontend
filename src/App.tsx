import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shorten from "./pages/Shorten";
import Stats from "./pages/Stats";
import Delete from "./pages/Delete";

function App() {
  return (
    <div className="min-h-screen bg-black bg-opacity-30">
        <Navbar />

        <Routes>
          <Route path="/" element={<Shorten />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/delete" element={<Delete />} />
        </Routes>
     </div>
  );
}

export default App;
