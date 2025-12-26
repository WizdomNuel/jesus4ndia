
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Mission', path: '/' },
    { name: 'Stories & Media', path: '/media' },
    { name: 'Donate', path: '/donate' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`glass rounded-2xl transition-all duration-500 ${scrolled ? 'shadow-2xl shadow-sky-500/10 border-sky-500/20' : 'bg-transparent border-transparent'}`}>
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <span className="text-xl font-black tracking-tighter text-white uppercase italic group-hover:text-sky-400 transition-colors duration-300">
                  JESUS<span className="mosh-blue-text group-hover:text-white">FOR</span>INDIA
                </span>
              </Link>
            </div>

            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 reveal-spacing ${isActive(link.path) ? 'mosh-blue-text' : 'text-slate-400 hover:text-white'
                      }`}
                  >
                    {link.name}
                    {isActive(link.path) && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 mosh-blue-bg rounded-full shadow-[0_0_10px_#0ea5e9]"></span>
                    )}
                  </Link>
                ))}
                <Link
                  to="/donate"
                  className="mosh-blue-bg text-slate-900 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)]"
                >
                  Partner
                </Link>
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 mt-2">
          <div className="glass rounded-2xl p-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`${isActive(link.path)
                  ? 'mosh-blue-text bg-sky-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  } block px-4 py-3 rounded-xl text-xs font-black tracking-[0.2em] uppercase transition-all`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center mosh-blue-bg text-slate-900 px-4 py-3 rounded-xl text-xs font-black uppercase mt-4"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
