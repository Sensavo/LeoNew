import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivacyPage from "@/pages/PrivacyPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PrivacyPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
