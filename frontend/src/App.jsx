import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Beaches from "./pages/Beaches";
import Safety from "./pages/Safety";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BeachDetails from "./pages/BeachDetails";
import LostFound from "./pages/LostFound";
import Complaint from "./pages/Complaint";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Events from "./pages/Events";
import TripPlanner from "./pages/TripPlanner";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <AuthProvider>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/beaches"
            element={<Beaches />}
          />

          <Route
            path="/beach/:id"
            element={<BeachDetails />}
          />

          <Route
            path="/safety"
            element={<Safety />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/lost-found"
            element={<LostFound />}
          />

          <Route
            path="/complaints"
            element={<Complaint />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/trip-planner"
            element={<TripPlanner />}
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  );
}

export default App;