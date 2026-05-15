import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./routes/LandingPage";
import LoveQuestionPage from "./routes/LoveQuestionPage";
import GalleryPage from "./routes/GalleryPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/question" element={<LoveQuestionPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
    </BrowserRouter>
  );
}