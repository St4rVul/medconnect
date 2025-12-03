import React from 'react';
import { Check } from 'lucide-react';
import './ProgressSteps.css';

/**
 * Indicador de progreso accesible para formularios multi-paso
 */
const ProgressSteps = ({ steps, currentStep }) => {
  return (
    <div className="progress-steps" role="navigation" aria-label="Progreso del formulario">
      <ol className="progress-steps__list">
        {steps. map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <li 
              key={index}
              className={`progress-step ${isCompleted ?  'completed' : ''} ${isCurrent ?  'current' : ''}`}
              aria-current={isCurrent ?  'step' : undefined}
            >
              <div className="progress-step__indicator">
                {isCompleted ?  (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <span aria-hidden="true">{stepNumber}</span>
                )}
              </div>
              <span className="progress-step__label">
                {step}
                <span className="sr-only">
                  {isCompleted ? ' - Completado' : isCurrent ? ' - Paso actual' : ''}
                </span>
              </span>
              
              {index < steps.length - 1 && (
                <div className="progress-step__connector" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default ProgressSteps;