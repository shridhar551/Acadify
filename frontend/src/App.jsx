import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

import Assignments from "./pages/Assignments";
import Students from "./pages/Students";
import Analytics from "./pages/Analytics";
import Grades from "./pages/Grades";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={<Landing />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Student Routes */}

        <Route
          path="/student"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <StudentDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/assignments"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <Assignments />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/grades"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <Grades />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <Profile />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Teacher Routes */}

        <Route
          path="/teacher"
          element={
            <ProtectedRoute>
              <RoleRoute role="teacher">
                <TeacherDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/students"
          element={
            <ProtectedRoute>
              <RoleRoute role="teacher">
                <Students />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/assignments"
          element={
            <ProtectedRoute>
              <RoleRoute role="teacher">
                <Assignments />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/analytics"
          element={
            <ProtectedRoute>
              <RoleRoute role="teacher">
                <Analytics />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/profile"
          element={
            <ProtectedRoute>
              <RoleRoute role="teacher">
                <Profile />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;