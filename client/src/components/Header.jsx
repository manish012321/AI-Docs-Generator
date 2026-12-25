import { useEffect, useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const navLinks = [
    { name: "Create", href: "/dashboard" },
    { name: "My documents", href: "/sops" },
    { name: "How it works", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
  ];

  const navigate = useNavigate();
  const { logout, isAuthenticated } = useAuthStore();

  
  const openLogoutModal = () => {
    setShowLogoutModal(true);
    setConfirmLogout(false);
  };

  const closeLogoutModal = () => {
    setShowLogoutModal(false);
    setConfirmLogout(false);
  };

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    setConfirmLogout(false);
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "bg-brand-soft text-brand" : "text-muted hover:text-ink"
    }`;

  const authButton = isAuthenticated ? (
    <button onClick={openLogoutModal} className="btn btn-quiet">Log out</button>
  ) : (
    <button onClick={() => navigate("/login")} className="btn btn-quiet">Log in</button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <Link to="/" className="mr-auto flex items-center gap-2.5">
            <span className="rounded-lg bg-brand p-1.5 text-on-brand"><FileText size={18} /></span>
            <span className="font-display text-lg font-bold">AI Docs</span>
          </Link>

          <nav className="mr-4 hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.href} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="btn btn-quiet !px-2.5"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="hidden sm:block">{authButton}</div>
          <Link to="/dashboard" className="btn btn-primary !hidden md:!inline-flex">New document</Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className="btn btn-quiet !px-2.5 md:!hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.href} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
            <div className="sm:hidden">{authButton}</div>
          </nav>
        )}
      </header>

      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={closeLogoutModal}
        >
          <div className="panel w-full max-w-sm p-6 shadow-sheet" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold">Log out?</h3>
            <label className="my-5 flex cursor-pointer items-center gap-3 text-muted">
              <input
                type="checkbox"
                checked={confirmLogout}
                onChange={(e) => setConfirmLogout(e.target.checked)}
                className="h-5 w-5 accent-brand"
              />
              Yes, I want to log out
            </label>
            <div className="flex justify-end gap-3">
              <button onClick={closeLogoutModal} className="btn btn-secondary">Cancel</button>
              <button onClick={handleLogout} disabled={!confirmLogout} className="btn bg-danger text-paper">
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
