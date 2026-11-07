import { useState, useEffect } from "react";
import logo from '../../assets/images/logo.jpg';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useLogoutMutation } from "../../redux/services/auth";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  const navigate = useNavigate();
  const location = useLocation();
  const [logout] = useLogoutMutation();

  // Kolma t-bedlat l-location, n-t-2akkado men token
  useEffect(() => {
    setToken(localStorage.getItem('token'));
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch (err) {
      console.error('Logout failed on server:', err);
    } finally {
      localStorage.removeItem('token');
      setToken(null);
      closeMenu();
      navigate('/login');
    }
  };

  return (
    <header className="bg-[#131C1F] shadow-md sticky top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <img
              className="h-12 w-auto rounded-lg object-cover"
              src={logo}
              alt="Digital Services Company logo"
            />
            <span className="text-white text-lg font-bold tracking-wider uppercase">
              Maarrach
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            <Link
              to="/"
              className="text-white/80 text-sm hover:text-[#D5EF69] transition-colors duration-300"
            >
              Home
            </Link>

            <Link
              to="/services"
              className="text-white/80 text-sm hover:text-[#D5EF69] transition-colors duration-300"
            >
              Services
            </Link>

            <a
              href="/#about"
              className="text-white/80 text-sm hover:text-[#D5EF69] transition-colors duration-300"
            >
              About Us
            </a>

            <a
              href="/#contact"
              className="text-white/80 text-sm hover:text-[#D5EF69] transition-colors duration-300"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            {token ? (
              <div className="flex items-center gap-3">
                {/* Profile Button */}
                <Link
                  to="/profile"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-5
                    py-2.5
                    bg-transparent
                    border
                    border-gray-700
                    text-white
                    text-sm
                    font-semibold
                    rounded-full
                    hover:border-[#D5EF69]
                    hover:text-[#D5EF69]
                    transition-all
                    duration-300
                  "
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-4 h-4" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  Profile
                </Link>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-5
                    py-2.5
                    bg-red-500/10
                    border
                    border-red-500/30
                    text-red-400
                    text-sm
                    font-semibold
                    rounded-full
                    hover:bg-red-500
                    hover:text-white
                    transition-all
                    duration-300
                    cursor-pointer
                  "
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                {/* Login Button */}
                <Link
                  to="/login"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-5
                    py-2.5
                    bg-transparent
                    border
                    border-gray-700
                    text-white
                    text-sm
                    font-semibold
                    rounded-full
                    hover:border-gray-500
                    hover:bg-white/5
                    transition-all
                    duration-300
                  "
                >
                  Login
                </Link>

                {/* Register Button */}
                <Link
                  to="/register"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-5
                    py-2.5
                    bg-[#D5EF69]
                    text-[#0A0C10]
                    text-sm
                    font-semibold
                    rounded-full
                    hover:bg-white
                    transition-all
                    duration-300
                  "
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            onClick={toggleMenu}
            className="
              md:hidden
              text-2xl
              text-white
              hover:text-[#D5EF69]
              transition-colors
              duration-300
              cursor-pointer
            "
            aria-label="Toggle menu"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#172326] border-t border-[#2A2F1E]">
          <nav className="flex flex-col px-6 py-5 gap-4">

            <Link
              to="/"
              onClick={closeMenu}
              className="text-white hover:text-[#D5EF69] transition-colors"
            >
              Home
            </Link>

            <Link
              to="/services"
              onClick={closeMenu}
              className="text-white hover:text-[#D5EF69] transition-colors"
            >
              Services
            </Link>

            <a
              href="/#about"
              onClick={closeMenu}
              className="text-white hover:text-[#D5EF69] transition-colors"
            >
              About Us
            </a>

            <a
              href="/#contact"
              onClick={closeMenu}
              className="text-white hover:text-[#D5EF69] transition-colors"
            >
              Contact
            </a>

            {/* Mobile Auth Actions */}
            <div className="flex flex-col gap-2 mt-4">
              {token ? (
                <>
                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="
                      w-full
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-5
                      py-2.5
                      bg-transparent
                      border
                      border-gray-700
                      text-white
                      text-center
                      text-sm
                      font-semibold
                      rounded-full
                      hover:border-[#D5EF69]
                      hover:text-[#D5EF69]
                      transition-all
                      duration-300
                    "
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="w-4 h-4" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                      />
                    </svg>
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="
                      w-full
                      px-5
                      py-2.5
                      bg-red-500/10
                      border
                      border-red-500/30
                      text-red-400
                      text-center
                      text-sm
                      font-semibold
                      rounded-full
                      hover:bg-red-500
                      hover:text-white
                      transition-all
                      duration-300
                      cursor-pointer
                    "
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="
                      w-full
                      px-5
                      py-2.5
                      bg-transparent
                      border
                      border-gray-700
                      text-white
                      text-center
                      text-sm
                      font-semibold
                      rounded-full
                      hover:border-gray-500
                      hover:bg-white/5
                      transition-all
                      duration-300
                    "
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="
                      w-full
                      px-5
                      py-2.5
                      bg-[#D5EF69]
                      text-[#0A0C10]
                      text-center
                      text-sm
                      font-semibold
                      rounded-full
                      hover:bg-white
                      transition-all
                      duration-300
                    "
                  >
                    Register
                  </Link>
                </>
              )}
            </div>

          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;