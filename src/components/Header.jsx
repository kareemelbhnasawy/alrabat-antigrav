import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import divisions from '../data/divisions';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [divisionsOpen, setDivisionsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setDivisionsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Machinery', path: '/machinery' },
        { name: 'Team', path: '/team' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-4'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <img src="/src/assets/logo-full.svg" alt="Alrabat SE" className="h-12" />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navLinks.slice(0, 2).map(link => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-medium hover:text-[var(--color-accent)] transition-colors ${location.pathname === link.path ? 'text-[var(--color-accent)]' : 'text-[var(--color-primary)]'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Divisions Dropdown */}
                    <div className="relative group">
                        <button
                            className="flex items-center gap-1 font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                        >
                            Divisions <ChevronDown size={16} />
                        </button>
                        <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-accent)]">
                            <Link to="/divisions" className="block px-4 py-2 hover:bg-gray-50 text-[var(--color-primary)] font-bold">
                                All Divisions
                            </Link>
                            {divisions.map(div => (
                                <Link
                                    key={div.slug}
                                    to={`/divisions/${div.slug}`}
                                    className="block px-4 py-2 hover:bg-gray-50 text-sm text-gray-600 hover:text-[var(--color-accent)]"
                                >
                                    {div.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {navLinks.slice(2).map(link => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-medium hover:text-[var(--color-accent)] transition-colors ${location.pathname === link.path ? 'text-[var(--color-accent)]' : 'text-[var(--color-primary)]'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden text-[var(--color-primary)]"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            {navLinks.slice(0, 2).map(link => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-lg font-medium text-[var(--color-primary)]"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div>
                                <button
                                    onClick={() => setDivisionsOpen(!divisionsOpen)}
                                    className="flex items-center justify-between w-full text-lg font-medium text-[var(--color-primary)]"
                                >
                                    Divisions <ChevronDown size={20} className={`transform transition-transform ${divisionsOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {divisionsOpen && (
                                    <div className="pl-4 mt-2 flex flex-col gap-2 border-l-2 border-[var(--color-accent)]">
                                        <Link to="/divisions" className="text-sm font-bold text-[var(--color-primary)]">All Divisions</Link>
                                        {divisions.map(div => (
                                            <Link
                                                key={div.slug}
                                                to={`/divisions/${div.slug}`}
                                                className="text-sm text-gray-600"
                                            >
                                                {div.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {navLinks.slice(2).map(link => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-lg font-medium text-[var(--color-primary)]"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
