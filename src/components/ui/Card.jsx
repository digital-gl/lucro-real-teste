import React from 'react';
import { motion } from 'framer-motion';
import '@/styles/ui.css';

const Card = ({ children, className = '', title, action, delay = 0 }) => {
    return (
        <motion.div
            className={`ui-card ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
        >
            {(title || action) && (
                <div className="card-header">
                    {title && <h3 className="card-title">{title}</h3>}
                    {action && <div className="card-action">{action}</div>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </motion.div>
    );
};

export default Card;
