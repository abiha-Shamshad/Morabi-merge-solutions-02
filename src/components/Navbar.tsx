import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../store/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/team', label: 'Team' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg py-3' : 'py-5'
      }`}
      style={!scrolled ? {
        background: isDark ? 'rgba(13,27,42,0.2)' : 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
      } : undefined}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-white text-lg relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
              >
                <span className="relative z-10">MM</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #E8789A, #5BA4CF)' }} />
              </div>
              <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-50 blur transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, #A8D8EA, #FFB6C1)' }} />
            </div>
            <div>
              <div className="font-bold leading-tight text-sm sm:text-base"
                style={{ color: isDark ? '#E8F4FD' : '#1a2332' }}>
                Morabi Merge
              </div>
              <div className="text-xs leading-tight" style={{ color: isDark ? '#78909C' : '#9CA3AF' }}>Solutions</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link text-sm font-medium transition-colors duration-300 ${
                  location.pathname === link.path ? 'gradient-text font-semibold' : ''
                }`}
                style={location.pathname !== link.path
                  ? { color: isDark ? '#B0BEC5' : '#4b5563' }
                  : {}}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side: Theme toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Sunrise/Sunset Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={isDark ? 'Switch to Light Mode (Sunrise)' : 'Switch to Dark Mode (Sunset)'}
              className="relative w-14 h-7 rounded-full transition-all duration-500 overflow-hidden group"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, #0D1B2A, #1a0a28)'
                  : 'linear-gradient(135deg, #FFD54F, #FF8A65)',
                border: isDark ? '1px solid rgba(144,202,249,0.3)' : '1px solid rgba(255,183,77,0.5)',
                boxShadow: isDark
                  ? '0 0 12px rgba(144,202,249,0.2)'
                  : '0 0 12px rgba(255,183,77,0.4)',
              }}
            >
              {/* Track */}
              <span className="absolute inset-0 transition-opacity duration-500">
                {isDark ? (
                  // Stars
                  <>
                    <span className="absolute w-1 h-1 rounded-full bg-white" style={{ top: '4px', left: '5px', opacity: 0.9 }} />
                    <span className="absolute w-0.5 h-0.5 rounded-full bg-white" style={{ top: '10px', left: '10px', opacity: 0.6 }} />
                    <span className="absolute w-0.5 h-0.5 rounded-full bg-white" style={{ top: '5px', left: '15px', opacity: 0.7 }} />
                  </>
                ) : (
                  // Rays
                  <span className="absolute inset-0 flex items-center justify-center opacity-30">
                    <span className="text-yellow-100 text-xs">☀</span>
                  </span>
                )}
              </span>
              {/* Thumb */}
              <span
                className="absolute top-1 w-5 h-5 rounded-full transition-all duration-500 flex items-center justify-center shadow-md"
                style={{
                  left: isDark ? 'calc(100% - 1.625rem)' : '0.25rem',
                  background: isDark
                    ? 'linear-gradient(135deg, #E8EAF6, #C5CAE9)'
                    : 'linear-gradient(135deg, #FFF9C4, #FFCC02)',
                  boxShadow: isDark
                    ? '0 0 8px rgba(200,220,255,0.7)'
                    : '0 0 10px rgba(255,200,0,0.8)',
                }}
              >
                {isDark
                  ? <Moon size={10} style={{ color: '#5C6BC0' }} />
                  : <Sun size={10} style={{ color: '#E65100' }} />
                }
              </span>
            </button>

            <Link
              to="/contact"
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 glass"
              style={{ color: isDark ? '#90CAF9' : '#F57F17' }}
            >
              {isDark ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: isDark ? '#B0BEC5' : '#4b5563' }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 glass rounded-2xl p-4 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-4 rounded-xl mb-1 text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path ? 'gradient-text' : ''
                }`}
                style={location.pathname !== link.path
                  ? { color: isDark ? '#B0BEC5' : '#4b5563' }
                  : {}}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block mt-2 text-center py-3 px-4 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
            >
              Start a Project
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
