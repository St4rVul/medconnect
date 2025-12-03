import React from 'react';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import './Alert.css';

/**
 * Componente de alerta accesible para mensajes del sistema
 */
const Alert = ({ 
  type = 'info', 
  title,
  message, 
  dismissible = false,
  onDismiss,
  action,
  onAction
}) => {
  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info
  };
  
  const Icon = icons[type];

  return (
    <div 
      className={`alert alert--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <Icon className="alert__icon" size={24} aria-hidden="true" />
      
      <div className="alert__content">
        {title && <p className="alert__title">{title}</p>}
        <p className="alert__message">{message}</p>
        
        {action && (
          <button 
            type="button"
            className="alert__action"
            onClick={onAction}
          >
            {action}
          </button>
        )}
      </div>
      
      {dismissible && (
        <button
          type="button"
          className="alert__dismiss"
          onClick={onDismiss}
          aria-label="Cerrar mensaje"
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
};

export default Alert;