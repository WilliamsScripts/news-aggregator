import { useCallback, useMemo } from "react";
import { useMatches } from "react-router";

export enum routes {
  home = "/",
  login = "/login",
  register = "/register",
  preferences = "/preferences",
}

type routeMeta = {
  path: routes;
  title: string;
};

export const routesMeta: routeMeta[] = [
  {
    path: routes.home,
    title: "Home",
  },
  {
    path: routes.login,
    title: "Login",
  },
  {
    path: routes.register,
    title: "Register",
  },
  { path: routes.preferences, title: "Preferences" },
];

export const useMatchRoutes = () => {
  const matches = useMatches();

  const returnValue = useMemo(() => {
    return matches
      .slice(1)
      .map((c) => routesMeta.find((d) => d.path === c.pathname));
  }, [matches]);

  const isCurrentPath = useCallback(
    (path: string) => {
      return returnValue.some((r) => r?.path === path);
    },
    [returnValue]
  );

  return { matches: returnValue, isCurrentPath };
};
