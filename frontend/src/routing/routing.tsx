import React, { Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import { AuthLayout, NoAuthLayout } from "../layouts";
import { noAuthRoutes, authRoutes } from "./route-config.tsx";
import { useAuth } from "@/providers/use-auth";
import LoadingSpinner from "@/components/modules/loading-spinner";

export const Routing: React.FC = () => {
  const { loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route element={<NoAuthLayout />}>
          {noAuthRoutes.map((rc) => (
            <Route key={rc.path} path={rc.path} element={rc.element} />
          ))}
        </Route>

        <Route element={<AuthLayout />}>
          {authRoutes.map((rc) => (
            <Route key={rc.path} path={rc.path} element={rc.element} />
          ))}
        </Route>
      </>
    )
  );

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};
