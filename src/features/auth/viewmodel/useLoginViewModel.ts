import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../model/auth-service";
import { useAuthStore } from "../model/store";

export function useLoginViewModel() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Skip login with dummy credentials
    if (email === "admin" && password === "admin") {
      useAuthStore.getState().login(
        { id: "1", email: "admin@artifood.local", name: "Admin", role: "ADMIN" },
        "dummy-token"
      );
      navigate("/dashboard");
      return;
    }

    try {
      await authService.login({ email, password });
      navigate("/dashboard");
    } catch (err: unknown) {
      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        setError(axiosErr.response?.data?.message || "Login failed. Please check your credentials.");
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    isLoading,
    showPassword,
    setShowPassword,
    handleLogin,
  };
}
