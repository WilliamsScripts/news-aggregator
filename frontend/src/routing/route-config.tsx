import { lazy } from "react";
import { routes } from "./routes";

const Home = lazy(() => import("@/pages"));
const Login = lazy(() => import("@/pages/login"));
const Register = lazy(() => import("@/pages/register"));
const Preferences = lazy(() => import("@/pages/preferences"));

type RouteItem = { path: routes; element: React.ReactNode };

export const noAuthRoutes: RouteItem[] = [
  { path: routes.home, element: <Home /> },
  { path: routes.login, element: <Login /> },
  { path: routes.register, element: <Register /> },
];

export const authRoutes: RouteItem[] = [
  { path: routes.preferences, element: <Preferences /> },
];
