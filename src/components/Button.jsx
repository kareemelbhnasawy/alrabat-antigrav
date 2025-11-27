import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const Button = ({
    children,
    to,
    variant = 'primary',
    className,
    onClick,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 font-bold transition-colors duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-[var(--color-accent)] text-white hover:bg-[#d64b18] focus:ring-[var(--color-accent)]",
        secondary: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-[var(--color-primary)] focus:ring-white",
        outline: "bg-transparent border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white focus:ring-[var(--color-primary)]",
        ghost: "bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-light-gray)]"
    };

    const Component = to ? Link : motion.button;
    const motionProps = to ? {} : { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

    return (
        <Component
            to={to}
            onClick={onClick}
            className={clsx(baseStyles, variants[variant], className)}
            {...motionProps}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Button;
