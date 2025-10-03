import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

// import NavBar from "./components/NavBar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DemoPage from "./pages/DemoPage";
import GamePage from "./pages/GamePage";
import HistoryPage from "./pages/HistoryPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    loading: true,
  });

  const handleLogout = () => {
    axios
      .post("/api/logout", {}, { withCredentials: true })
      .then(() => {
        setAuth({ isAuthenticated: false, user: null, loading: false });
      });
  };

  useEffect(() => {
    axios
      .get("/api/session", { withCredentials: true })
      .then((res) => {
        setAuth({
          isAuthenticated: res.data.isAuthenticated,
          user: res.data.user,
          loading: false,
        });
      })
      .catch(() => {
        setAuth({ isAuthenticated: false, user: null, loading: false });
      });
  }, []);

  if (auth.loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* <NavBar auth={auth} setAuth={setAuth} /> */}
      <Routes>
        <Route path="/" element={<LandingPage auth={auth} onLogout={handleLogout} />} />
        <Route
          path="/login"
          element={
            <LoginPage setAuth={setAuth} onLogout={handleLogout} auth={auth} />
          }
        />
        <Route 
          path="/demo" 
          element={
            <DemoPage />
          } 
        />
        <Route
          path="/game"
          element={
            auth.isAuthenticated ? (
              <GamePage auth={auth} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/history"
          element={
            auth.isAuthenticated ? (
              <HistoryPage auth={auth} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            auth.isAuthenticated ? (
              <ProfilePage auth={auth} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
