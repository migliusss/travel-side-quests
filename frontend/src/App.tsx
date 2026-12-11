import { Routes, Route, Link } from "react-router-dom";
import logo from "./assets/images/logo.svg";
import "./styles/App.css";

import Navigation from "./components/Navigation";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { ExplorePage } from "./pages/ExplorePage";

function App() {
  return (
    <>
      <header className="header">
        <Link to="/" aria-label="Travel Side Quests homwe">
          <img src={logo} className="logo" alt="" />
        </Link>
        <Navigation />
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/explore" element={<ExplorePage />} />
      </Routes>
    </>
  );
}

export default App;
