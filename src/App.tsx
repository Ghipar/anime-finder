import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchPage from "./features/search/SearchPage";
import DetailPage from "./detail/DetailPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/anime/:id" element={<DetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
