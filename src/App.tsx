import { Routes,Route } from "react-router";
import NotesPage from "./pages/NotesPage.tsx";
import NotebooksPage from "./pages/NotebooksPage.tsx";
import AppLayout from "./layouts/AppLayout.tsx";

function App() {
  return(
    <Routes>
      <Route element={<AppLayout/>}>
      <Route index element={<NotesPage />} />
      <Route path="/notebooks" element={<NotebooksPage />} /></Route>
    </Routes>
  );
}

export default App;
