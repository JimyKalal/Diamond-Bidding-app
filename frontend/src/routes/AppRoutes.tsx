import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../pages/UserLayout";
import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "../pages/AdminDashboard";
import AdminDiamonds from "../pages/AdminDiamonds";
import AdminBids from "../pages/AdminBids";
import AdminUsers from "../pages/AdminUsers";
import AdminResults from "../pages/AdminResults";
import UserDashboard from "../pages/UserDashboard";
import ActiveBids from "../pages/ActiveBids";
import MyHistory from "../pages/MyHistory";
import UserResults from "../pages/UserResults";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="diamonds" element={<AdminDiamonds />} />
        <Route path="bids" element={<AdminBids />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="results" element={<AdminResults />} />
      </Route>

      <Route
        path="/user"
        element={
          <ProtectedRoute role="USER">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="active-bids" element={<ActiveBids />} />
        <Route path="history" element={<MyHistory />} />
        <Route path="results" element={<UserResults />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
