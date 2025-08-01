import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Title from "./components/title";
import Menu from "./components/menu";
import Body from "./components/body";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <div className="App">
      <Router>
        <Title />
        <Menu />
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
