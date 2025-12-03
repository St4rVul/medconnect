import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Video, FolderOpen, ChevronRight, ChevronLeft } from 'lucide-react';
import { uxContent } from '../content/uxWriting';
import Button from '../components/common/Button';
import './Onboarding.css';

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { onboarding } = uxContent;

  const icons = {
    calendar: Calendar,
    video: Video,
    folder: FolderOpen
  };

  const allSteps = [
    { ... onboarding.welcome, isWelcome: true },
    ... onboarding.steps. map(step => ({ ...step, Icon: icons[step. icon] }))
  ];

  const handleNext = () => {
    if (currentStep < allSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/register');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    navigate('/register');
  };