import { Routes, Route } from "react-router";
import NotesPage from "./pages/NotesPage.tsx";
import NotebooksPage from "./pages/NotebooksPage.tsx";
import AppLayout from "./layouts/AppLayout.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import SignupPage from "./pages/SignupPage.tsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.tsx";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<NotesPage />} />
        <Route path="/notebooks" element={<NotebooksPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
    </Routes>
  );
}

export default App;
