import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import clsx from "clsx"; // не забудь установить, если ещё не установлен

export const Navigation = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = Cookies.get("auth_token");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    Cookies.remove("auth_token");
    setIsAuthenticated(false);
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "Начало" },
    { to: "/platform", label: "О платформе" },
    { to: "/faq", label: "FAQ" },
    ...(isAuthenticated ? [{ to: "/profile", label: "Профиль" }] : []),
  ];

  return (
    <nav className="bg-black border-b border-gray-800 px-4 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-xl font-bold text-white">
            CodeMentor Pro
          </Link>
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  "text-gray-300 hover:text-white transition-colors pb-1",
                  location.pathname === link.to && "text-white border-b-2 border-purple-500"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="border border-purple-500 text-purple-400 hover:bg-purple-700/20 hover:text-white transition-colors"
            >
              Выйти
            </Button>
          ) : (
            <Link to="/auth">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white border border-purple-500">
                Войти
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
