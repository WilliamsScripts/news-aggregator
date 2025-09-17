import { Link } from "react-router";
import { routes } from "@/routing/routes";
import { useAuth } from "@/providers/use-auth";
import { Button } from "../ui/button";

const Navbar = () => {
  const { logout, token } = useAuth();

  const isAuthenticated = !!token;

  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to={routes.home} className="font-semibold text-base">
          Williams
        </Link>
        <div className="flex gap-4 items-center text-sm">
          <Link to={routes.home}>Articles</Link>

          {isAuthenticated ? (
            <>
              <Link to={routes.preferences}>Preferences</Link>
              <button onClick={logout} className="text-red-600 cursor-pointer">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to={routes.login} className="text-sm">
                Login
              </Link>
              <Button asChild size="sm" className="cursor-pointer">
                <Link to={routes.register}>Register</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
