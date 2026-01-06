import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PromptDetails from "./pages/PromptDetails";
import AdminUpload from "./pages/AdminUpload";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminPosts from "./pages/AdminPosts";
import AdminEdit from "./pages/AdminEdit";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prompt/:id" element={<PromptDetails />} />
        <Route path="/admin/upload" element={<AdminUpload />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/posts" element={<AdminPosts />} />
        <Route path="/admin/edit/:id" element={<AdminEdit />} />

        <Route
          path="/admin/upload"
          element={
            <ProtectedRoute>
              <AdminUpload />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
