import {
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Unauthorized from "./pages/Unauthorized";
import RoleRoute from "./auth/RoleRoute";

export default function App() {
  return (
    <Routes>

      {/* Public */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Authenticated routes */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<div>Profile</div>}
        />
      </Route>

      <Route
        element={
          <RoleRoute allowedRoles={["ADMIN"]} />
        }
      >

        <Route
          path="/admin"
          element={<Admin />}
        />

      </Route>

      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      <Route
        path="/"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
}