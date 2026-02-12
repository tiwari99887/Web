import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProposalPage from "./pages/ProposalPage";
import SuccessPage from "./pages/SuccessPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProposalPage />} />
        <Route path="/yes" element={<SuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;
