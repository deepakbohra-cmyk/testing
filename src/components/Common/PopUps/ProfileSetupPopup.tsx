import { type FC } from 'react';
import { FaTimes } from 'react-icons/fa';
import { colors } from '../../../styles/theme';
import successImage from "../../../assets/images/profile-setup.svg";
import { useNavigate } from 'react-router-dom';
import SubmitButton from '../buttons/SubmitButton';

interface ProfileSetupPopupProps {
  onClose: () => void;
  redirectUrl: string;
}

const ProfileSetupPopup: FC<ProfileSetupPopupProps> = ({ onClose, redirectUrl }) => {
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
            className="w-68 h-68 object-contain"
          />

          <div className="text-2xl font-bold" style={{ color: colors.text.primary }}>
            Profile Setup
          </div>

          <p style={{ color: colors.text.secondary, fontWeight: 500 }}>
            You haven’t completed your profile setup yet!
          </p>

          <SubmitButton text="Complete Profile" disabled={false} onClick={handleContinue}/>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetupPopup;
