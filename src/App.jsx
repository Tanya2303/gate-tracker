import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/ Home";
import CSEPage from "./pages/CSEPage.jsx";
import SubjectTracker from "./pages/SubjectTracker.jsx";
import SubjectDetail from "./pages/SubjectDetail.jsx";
import PYQTracker from "./pages/PYQTracker";
import Dashboard from "./pages/Dashboard.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cse" element={<CSEPage />} />
        <Route path="/cse/tracker" element={<SubjectTracker />} />
        <Route path="/subject/:id" element={<SubjectDetail />} />
        <Route path="/pyq-tracker" element={<PYQTracker />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;