import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Public Pages
import Home from "./pages/Home"; // Hero, CTA, Stats [cite: 51]
// import About from "./pages/About"; // NGO Story, Mission [cite: 62]
import Campaigns from "./Pages/Campaigns"; // Active education campaigns [cite: 67]
import CampaignDetail from "./Pages/CampaignDetail";
// import Impact from "./pages/Impact"; // Transparency, PDF reports [cite: 89]
import Donate from "./Pages/Donate"; // Payment gateway integration [cite: 85]
// import Volunteer from "./pages/Volunteer"; // Contact & Signup [cite: 94]

// Admin Pages
import Login from "./Pages/Login"; // JWT-based [cite: 28]
import AdminDashboard from "./pages/AdminDashboard"; // CRUD & Donation tracking [cite: 170]
import CreateCampaign from "./pages/CreateCampaign"; 

// Auth
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute"; // Role-based access [cite: 166]
import Register from "./Pages/Register";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/impact" element={<Impact />} /> */}
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/campaign/:id" element={<CampaignDetail />} />
          <Route path="/donate/:id" element={<Donate />} />
          {/* <Route path="/volunteer" element={<Volunteer />} /> */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>}/>

          {/* Protected Admin Routes - Only accessible via JWT [cite: 165, 166] */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/create-campaign"
            element={
              <ProtectedRoute role="admin">
                <CreateCampaign />
              </ProtectedRoute>
            }
          />

          {/* Catch-all - Redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;