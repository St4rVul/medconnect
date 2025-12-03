import React from 'react';
import './Button.css';

/**
 * Botón accesible con diferentes variantes
 * Cumple con tamaño mínimo táctil de 44px
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ariaLabel,
  ...props 
}) => {
  const classNames = [
    'button',
    `button--${variant}`,
    `button--${size}`,
    fullWidth && 'button--full-width',
    loading && 'button--loading',
    Icon && ! children && 'button--icon-only'
  ].filter(Boolean). join(' ');

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span className="button__spinner" aria-hidden="true" />
      )}
      
      {Icon && iconPosition === 'left' && ! loading && (
        <Icon className="button__icon" size={20} aria-hidden="true" />
      )}
      
      {children && <span className="button__text">{children}</span>}
      
      {Icon && iconPosition === 'right' && !loading && (
        <Icon className="button__icon" size={20} aria-hidden="true" />
      )}
    </button>
  );
};

export default Button;