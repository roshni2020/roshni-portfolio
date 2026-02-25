import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Mail, Linkedin, Github, Menu, X } from 'lucide-react';
import { profileData } from '../mock';

const Layout = ({ children }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/certifications', label: 'Certifications' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-pastel-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <span className="text-xl font-bold font-mono text-pastel-primary">RKR</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  <Button
                    variant="ghost"
                    className={`text-sm font-medium ${
                      location.pathname === link.path
                        ? 'text-pastel-primary bg-pastel-primary/10'
                        : 'text-pastel-text hover:text-pastel-primary hover:bg-pastel-primary/5'
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-pastel-text"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start ${
                      location.pathname === link.path
                        ? 'text-pastel-primary bg-pastel-primary/10'
                        : 'text-pastel-text'
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-pastel-footer text-pastel-text py-12 px-4 sm:px-6 lg:px-8 border-t border-pastel-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-pastel-primary mb-3">Roshni Kobula Raja</h3>
              <p className="text-sm text-pastel-muted">
                AI Engineer pursuing MS in Computer Science at Binghamton University
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-pastel-primary mb-3">Quick Links</h3>
              <div className="space-y-2">
                {navLinks.slice(1).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-sm text-pastel-muted hover:text-pastel-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-pastel-primary mb-3">Connect</h3>
              <div className="flex gap-4">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pastel-muted hover:text-pastel-primary transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pastel-muted hover:text-pastel-primary transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-pastel-muted hover:text-pastel-primary transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-pastel-border pt-6 text-center">
            <p className="text-sm text-pastel-muted">
              © {new Date().getFullYear()} {profileData.name}. Built with React, FastAPI, and MongoDB.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;