import React, { useState } from "react";
import { ViewType } from "./types";
import { useAuth } from "./hooks/useAuth";
import { useTasks } from "./hooks/useTasks";
import { Login, Register, Dashboard, ManagerDashboard } from "./components";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { user, login, register, logout, isAuthenticated } = useAuth();
  const { tasks, loadTasks, toggleTaskComplete } = useTasks(isAuthenticated);

  const handleLogin = async (email: string, password: string) => {
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      setCurrentView("dashboard");
      await loadTasks();
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (
    email: string,
    password: string,
    confirmPassword: string,
    role: "user" | "manager"
  ) => {
    setError("");
    setLoading(true);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      await register(email, password, role);
      setCurrentView("dashboard");
      if (role === "user") {
        await loadTasks();
      }
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentView("login");
    setError("");
  };

  const handleSwitchToRegister = () => {
    setError("");
    setCurrentView("register");
  };

  const handleSwitchToLogin = () => {
    setError("");
    setCurrentView("login");
  };

  if (isAuthenticated && user) {
    if (user.role === "manager") {
      return <ManagerDashboard user={user} onLogout={handleLogout} />;
    }

    return (
      <Dashboard
        user={user}
        tasks={tasks}
        onLogout={handleLogout}
        onToggleTaskComplete={toggleTaskComplete}
      />
    );
  }

  if (currentView === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onSwitchToLogin={handleSwitchToLogin}
        loading={loading}
        error={error}
      />
    );
  }

  return (
    <Login
      onLogin={handleLogin}
      onSwitchToRegister={handleSwitchToRegister}
      loading={loading}
      error={error}
    />
  );
}

export default App;
