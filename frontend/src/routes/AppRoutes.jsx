import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "@/components/layout/AppLayout";

import Dashboard from "@/pages/Dashboard";
import Complaint from "@/pages/Complaint";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* App Layout */}
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="complaint" element={<Complaint />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}