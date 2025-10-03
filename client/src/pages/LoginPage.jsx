import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import LoginContainer from "../components/auth/LoginContainer";

export default function LoginPage({ setAuth, onLogout, auth }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate("/profile", { replace: true });
    }
  }, [auth.isAuthenticated, navigate]);

  const handleLoginSuccess = (user) => {
    setAuth({ isAuthenticated: true, user: user, loading: false });
    // Do NOT navigate here; let useEffect handle it
  };

  return (
    <PageLayout onLogout={onLogout} auth={auth}>
      <LoginContainer onLoginSuccess={handleLoginSuccess} />
    </PageLayout>
  );
}
