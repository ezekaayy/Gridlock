import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { Button, cn } from "../Button";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    ...(user?.role === "creator"
      ? [{ name: "Dashboard", href: "/dashboard" }]
      : []),
  ];
  return (
    <nav className="z-50 border-2 border-black block sticky top-0 bg-white">
      <div className="max-w-7xl max-auto p-2 sm:px-6 md:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <span className="font-extrabold font-mono text-2xl uppercase tracking-tight">
              Gridlock
            </span>
          </Link>

          {/* for Desktop */}
          <div className="hidden sm:flex justify-center w-full gap-4 font-mono">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-bold uppercase hover:underline decoration-4 decoration-primary transaction-colors underline-offset-4",
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          {/* auth Buttons */}
          <div className="hidden md:flex gap-6 items-center">
            {isAuthenticated ? (
              <div>
                <span>{user?.name}</span>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="white" size="sm">
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button variant="white" size="sm">
                    Signup
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* mobile menu buttons */}
          <button
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className="md:hidden p-1 border-2 border-black transition-all duration-300 ease-in-out"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="flex flex-col gap-3 border-t-2 border-black p-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to="/"
                onClick={() => setIsOpen(false)}
                className="font-mono text-sm font-bold uppercase p-2 hover:bg-gray-100 transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}

            {isAuthenticated ? (
              <Button
                variant="black"
                size="sm"
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
              >
                Logout
              </Button>
            ) : (
              <div className="flex flex-col mt-2 gap-6">
                <Link to="/">
                  <Button variant="white" size="sm" fullWidth>
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button variant="primary" size="sm" fullWidth>
                    Login
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
