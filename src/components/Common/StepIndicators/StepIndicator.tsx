import type { FC } from 'react';
import { colors } from '../../../styles/theme';

interface StepIndicatorProps {
  steps: string[];
  currentStepIndex: number;
}

const StepIndicator: FC<StepIndicatorProps> = ({ steps, currentStepIndex }) => {
  const getShortLabel = (label: string): string =>
    label
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase())
      .join("");

  return (
    <div className="flex items-center px-4 sm:px-8 py-8 max-w-6xl mx-auto mt-5">
      {steps.map((label, index) => {
        const isCompleted = index < currentStepIndex;
        const isActive = index === currentStepIndex;
        const shortLabel = getShortLabel(label);

        return (
          <div key={label} className="flex items-center flex-1 last:flex-none relative">
            {/* Step Circle */}
            <div
              className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
              style={{
                backgroundColor: isCompleted
                  ? colors.text.primary
                  : colors.text.white,
                border: isCompleted
                  ? `1px solid ${colors.text.primary}`
                  : isActive
                    ? `3px solid ${colors.text.primary}`
                    : `3px solid ${colors.text.grey}`,
              }}
            >
              {isCompleted && (
                <span className="text-sm" style={{ color: colors.text.white }}>
                  &#10003;
                </span>
              )}
              {isActive && (
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.primary }}
                />
              )}
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 border-dashed ${
                  isCompleted ? '' : 'border-t-2'
                }`}
                style={{
                  backgroundColor: isCompleted
                    ? colors.primaryLight
                    : 'transparent',
                  borderColor: !isCompleted ? colors.text.grey : 'transparent',
                }}
              />
            )}

            {/* Step Label */}
            <div
              className="absolute bottom-10 transform -translate-x-1/2 w-75 text-center text-sm font-medium"
              style={{
                color: isActive
                  ? colors.text.primary
                  : colors.text.primaryLight,
                fontWeight: isActive ? 'bold' : 'normal',
              }}
            >
              <span className="block lg:hidden">{shortLabel}</span>
              <span className="hidden lg:block">{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;