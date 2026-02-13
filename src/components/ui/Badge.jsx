import React from 'react';

const Badge = ({ children, variant = 'neutral', className = '' }) => {
    // variants: success, warning, danger, neutral, primary
    return (
        <span className={`ui-badge badge-${variant} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
