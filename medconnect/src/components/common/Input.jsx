import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

/**
 * Campo de entrada accesible con etiquetas, hints y errores
 */
const Input = ({
  label,
  type = 'text',
  placeholder,
  hint,
  error,
  value,
  onChange,
  required = false,
  disabled = false,
  id,
  name,
  autoComplete,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || name || `input-${Math.random(). toString(36).substr(2, 9)}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  
  const inputType = type === 'password' && showPassword ? 'text' : type;
  
  // Clase condicional para el wrapper
  const wrapperClass = `input-wrapper ${type === 'password' ? 'input-wrapper--has-toggle' : ''}`;

  return (
    <div className={`input-group ${error ? 'input-group--error' : ''}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="input-required" aria-hidden="true"> *</span>}
        </label>
      )}
      
      <div className={wrapperClass}>
        <input
          id={inputId}
          name={name}
          type={inputType}
          className="input-field"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ?  'true' : undefined}
          {... props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            className="input-password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ?  <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      
      {hint && ! error && (
        <p id={hintId} className="input-hint">
          {hint}
        </p>
      )}
      
      {error && (
        <p id={errorId} className="input-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;