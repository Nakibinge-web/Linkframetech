import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { navLinks } from '../../data/siteData';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-bg-dark border-b border-text-light/15">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <Logo className="w-8 h-8 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-fraunces font-semibold text-base tracking-tight text-text-light">
                Linkframe<span className="text-brand-orange">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map(({ label, path }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'text-text-light'
                        : 'text-text-muted hover:text-text-light'
                    }`}
                  >
                    <span>{label}</span>
                    {active && (
                      <span className="absolute left-4 right-4 -bottom-[1px] h-0.5 bg-brand-orange" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA + Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-2 bg-brand-blue text-text-light text-sm font-medium px-6 py-2.5 border-l border-text-light/15 transition-colors duration-150 hover:bg-brand-orange group whitespace-nowrap"
              >
                <span>Get Started</span>
                <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
              </Link>

              {/* Mobile hamburger */}
              <button
                type="button"
                className="md:hidden relative w-9 h-9 flex items-center justify-center"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span
                  className={`absolute block h-[1.5px] bg-text-light transition-all duration-200 origin-center ${
                    menuOpen ? 'rotate-45' : '-translate-y-[5px]'
                  }`}
                  style={{ width: '18px' }}
                />
                <span
                  className={`absolute block h-[1.5px] bg-text-light transition-all duration-200 ${
                    menuOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                  style={{ width: '18px' }}
                />
                <span
                  className={`absolute block h-[1.5px] bg-text-light transition-all duration-200 origin-center ${
                    menuOpen ? '-rotate-45' : 'translate-y-[5px]'
                  }`}
                  style={{ width: '18px' }}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-200 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-bg-dark/80"
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`relative w-full bg-bg-dark border-b border-text-light/15 transition-transform duration-300 ${
            menuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <nav className="flex flex-col px-6 pt-20 pb-4 divide-y divide-text-light/10">
            {navLinks.map(({ label, path }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'text-brand-orange'
                      : 'text-text-muted hover:text-text-light'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 pb-6 pt-2">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-brand-blue text-text-light text-sm font-medium py-3 transition-colors duration-150 hover:bg-brand-orange"
            >
              <span>Get Started</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
