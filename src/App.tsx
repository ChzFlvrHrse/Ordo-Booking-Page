import { Routes, Route, Navigate } from "react-router-dom";
import BookingPage from "./pages/BookingPage/BookingPage";
import NotFound from "./pages/NotFound/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/book/:username/:slug" element={<BookingPage />} />
      <Route path="/book/:username" element={<BookingPage />} />
      <Route path="/" element={<Navigate to="/book" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
