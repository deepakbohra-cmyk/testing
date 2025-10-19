import { type FC } from 'react';
import { FaTimes } from 'react-icons/fa';
import { colors } from '../../../styles/theme';
import successImage from "../../../assets/images/Success.svg";
import { useNavigate } from 'react-router-dom';
import SubmitButton from '../buttons/SubmitButton';

interface RequestSubmittedPopupProps {
  onClose: () => void;
  redirectUrl: string;
}

const RequestSubmittedPopup: FC<RequestSubmittedPopupProps> = ({ onClose, redirectUrl }) => {
  const navigate = useNavigate();

  const handleContinue = () => {
    onClose();
    navigate(redirectUrl);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-opacity-30 backdrop-blur-sm"
        style={{ backgroundColor: colors.background.light }}
      />

      {/* Popup box */}
      <div className="relative p-8 shadow-2xl w-full max-w-2xl mx-4 rounded-lg" style={{ backgroundColor: colors.background.default }}>
        <button
          className="absolute top-4 right-4"
          style={{ color: colors.text.grey }}
          onMouseEnter={(e) => (e.currentTarget.style.color = colors.text.secondary)}
          onMouseLeave={(e) => (e.currentTarget.style.color = colors.text.grey)}
          onClick={onClose}
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>

        <div className="flex flex-col items-center text-center space-y-6">
          <img
            src={successImage}
            alt="Success"
            className="w-48 h-48 object-contain"
          />

          <div className="text-2xl font-bold" style={{ color: colors.text.primary }}>
            Request Submitted
          </div>

          <p style={{ color: colors.text.secondary, fontWeight: 500 }}>
            Your request has been submitted successfully!
          </p>

          <SubmitButton text="Continue" disabled={false} onClick={handleContinue}/>
        </div>
      </div>
    </div>
  );
};

export default RequestSubmittedPopup;
