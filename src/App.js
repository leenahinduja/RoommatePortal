import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import { AuthProvider } from "./context/AuthContext"; 
import SurveyPage from "./pages/SurveyPage";
import MatchPage from "./pages/MatchPage";
import "./index.css";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
           <Route path="/survey" element={<SurveyPage />} />
            <Route path="/matches" element={<MatchPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

