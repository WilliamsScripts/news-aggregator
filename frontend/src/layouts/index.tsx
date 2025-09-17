import { Outlet, Navigate, useLocation } from "react-router";
import { routes } from "@/routing/routes";
import { useAuth } from "@/providers/use-auth";
import Navbar from "@/components/modules/navbar";

export const NoAuthLayout = () => {
  const { token } = useAuth();
  const location = useLocation();
  const authOnlyPaths = new Set<string>([routes.login, routes.register]);
  if (token && authOnlyPaths.has(location.pathname)) {
    return <Navigate to={routes.home} replace />;
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export const AuthLayout = () => {
  const { token } = useAuth();
  if (!token) return <Navigate to={routes.login} replace />;
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};
