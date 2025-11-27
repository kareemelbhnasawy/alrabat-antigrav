import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ title, subtitle, bgImage, className }) => {
    return (
        <div className={`relative bg-[var(--color-primary)] text-white py-20 md:py-32 overflow-hidden ${className}`}>
            <div className="absolute inset-0 bg-black/20 z-0"></div>
            {/* Abstract background pattern */}
            <div className="absolute inset-0 opacity-10 z-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
                    {subtitle && (
                        <p className="text-xl md:text-2xl text-gray-200 max-w-2xl">{subtitle}</p>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
