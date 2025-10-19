import { useEffect, type FC } from "react";
import { colors, typography } from "../../../../styles/theme";

interface StepProps {
  onValidityChange: (isValid: boolean) => void;
}

const PaymentDetailsStep: FC<StepProps> = ({ onValidityChange }) => {

  useEffect(() => {
    onValidityChange(false);
  }, [onValidityChange]);

  return (
    <div className="px-4">
      <div className="border rounded-xl" style={{ borderColor: colors.border.default }}>
        <div className="py-2 px-4 flex items-center justify-start border-b" style={{ ...typography.title1, borderColor: colors.border.default }}>PAYMENT </div>

        <div className="flex items-center justify-center p-20" style={{ minHeight: '500px' }}>
          <p className="text-center font-semibold tracking-wider"
            style={{
              fontSize: '24px',
              color: colors.primary,
            }}> THIS WILL DISPLAY THE PAYMENT PORTAL</p>
        </div>
      </div>
    </div>
  );
}

export default PaymentDetailsStep;