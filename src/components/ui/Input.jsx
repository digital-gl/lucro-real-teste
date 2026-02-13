import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`ui-input-group ${className}`}>
            {label && <label className="ui-label">{label}</label>}
            <input
                className={`ui-input ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};

export default Input;
