import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    size = 'medium',
    className = '',
    icon: Icon,
    ...props
}) => {
    return (
        <motion.button
            className={`ui-btn btn-${variant} btn-${size} ${className}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {Icon && <Icon size={size === 'small' ? 16 : 20} className="btn-icon" />}
            {children}
        </motion.button>
    );
};

export default Button;
