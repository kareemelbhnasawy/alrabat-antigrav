import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, accentColor }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" } : {}}
            className={`bg-white rounded-[var(--border-radius)] border border-gray-100 overflow-hidden relative ${className}`}
            style={accentColor ? { borderTop: `4px solid var(${accentColor})` } : {}}
        >
            {children}
        </motion.div>
    );
};

export default Card;
