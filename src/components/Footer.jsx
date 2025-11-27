import React from 'react';
import { Link } from 'react-router-dom';
import divisions from '../data/divisions';

const Footer = () => {
    return (
        <footer className="bg-[var(--color-primary)] text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <img src="/src/assets/logo-full.svg" alt="Alrabat SE" className="h-12 mb-6 brightness-0 invert" />
                        <p className="text-gray-300 mb-6">
                            A trusted UAE-based ground engineering and infrastructure partner, delivering excellence since 2007.
                        </p>
                        <p className="font-bold tracking-widest text-sm text-[var(--color-accent)]">
                            THE BOND OF SUCCESS
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
                            <li><Link to="/projects" className="text-gray-300 hover:text-white transition-colors">Projects</Link></li>
                            <li><Link to="/machinery" className="text-gray-300 hover:text-white transition-colors">Machinery</Link></li>
                            <li><Link to="/careers" className="text-gray-300 hover:text-white transition-colors">Careers</Link></li>
                            <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Divisions */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Divisions</h3>
                        <ul className="space-y-3">
                            {divisions.map(div => (
                                <li key={div.slug}>
                                    <Link to={`/divisions/${div.slug}`} className="text-gray-300 hover:text-white transition-colors">
                                        {div.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                        <address className="not-italic text-gray-300 space-y-4">
                            <p>Dubai, United Arab Emirates</p>
                            <p>
                                <a href="tel:+97140000000" className="hover:text-white transition-colors">+971 4 000 0000</a>
                            </p>
                            <p>
                                <a href="mailto:info@alrabat.ae" className="hover:text-white transition-colors">info@alrabat.ae</a>
                            </p>
                        </address>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Alrabat SE. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
