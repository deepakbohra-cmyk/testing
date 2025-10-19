import { type FC, type ReactNode } from "react";
import StepIndicator from "../../Common/StepIndicators/StepIndicator";
import SubmitButton from "../../Common/buttons/SubmitButton";
import { colors } from "../../../styles/theme";

interface StepLayoutProps {
  steps: string[];
  currentStep: number;
  onNext: () => void;
  onBack: () => void;
  nextButtonText: string;
  isNextDisabled?: boolean;
  children: ReactNode;
}

const StepLayout: FC<StepLayoutProps> = ({
  steps,
  currentStep,
  onNext,
  onBack,
  nextButtonText,
  isNextDisabled = false,
  children,
}) => {
  return (
    <div
      className="px-4 py-4 m-6 border rounded-xl"
      style={{ backgroundColor: colors.background.white, borderColor: colors.background.disabled }}
    >
      {/* Step Indicator */}
      <StepIndicator steps={steps} currentStepIndex={currentStep} />

      {/* Screen Content */}
      <div className="mt-4">{children}</div>

      {/* Navigation Buttons */}
      <div className="flex justify-center">
        <div className="flex justify-center mt-8 gap-4 pt-4 w-xl">
          <SubmitButton
            text="Back"
            onClick={onBack}
            disabled={currentStep === 0}
          />
          <SubmitButton
            text={nextButtonText}
            onClick={onNext}
            disabled={isNextDisabled}
          />
        </div>
      </div>
    </div>
  );
};

export default StepLayout;
