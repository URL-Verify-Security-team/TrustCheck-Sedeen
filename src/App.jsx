import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import CheckLinkOnly from "./pages/CheckLinkOnly";

// the pages that exist in this small project
const links = [
  { to: "/", text: "Home" },
  { to: "/check", text: "Check" },
  { to: "/about", text: "About" }
];

function App() {
  return (
    <div className="app">
      <Navbar links={links} />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/check" element={<CheckLinkOnly />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
