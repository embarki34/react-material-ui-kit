import { createBrowserRouter, Navigate } from "react-router-dom";
import LoginPage from "@/features/auth/view/LoginPage";
import AuthGuard from "@/features/auth/components/AuthGuard";
import DashboardLayout from "@/features/dashboard/view/DashboardLayout";
import DashboardHome from "@/features/dashboard/view/DashboardHome";
import AnalyticsPage from "@/features/analytics/view/AnalyticsPage";
import UsersPage from "@/features/users/view/UsersPage";
import SettingsPage from "@/features/settings/view/SettingsPage";
import PosPage from "@/features/pos/view/PosPage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: (
      <AuthGuard>
        <DashboardLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "users", element: <UsersPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "pos", element: <PosPage /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);

export default router;
