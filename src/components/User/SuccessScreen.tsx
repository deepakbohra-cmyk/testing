import { typography } from "../../styles/theme";
import sendMailImage from "../../assets/images/Email.svg";
import lockImage from "../../assets/images/Lock.svg";
import { Link } from "react-router-dom";
import ResendButton from "../Common/buttons/ResendButton";
import SubmitButton from "../Common/buttons/SubmitButton";

interface SendMailProps {
  email?: string;
  type: "sendMail" | "changedPassword";
}

export default function SuccessScreen({ email, type }: SendMailProps) {
  if (type === "sendMail") {
    return (
      <>
        <div className="flex justify-center items-center">
          <img src={sendMailImage} alt="Success" className="h-full" />
        </div>
        <div className="text-3xl md:text-4xl mb-10 text-center" style={typography.h1}>
          Email Sent
        </div>
        <div className="mb-10 text-center" style={typography.body1}>
          We have sent an email to “{email}” for verification.
        </div>
        <div className="pt-16">
          <ResendButton text="Resend in 09:56" />
        </div>
      </>
    );
  }

  if (type === "changedPassword") {
    return (
      <>
        <div className="flex justify-center items-center">
          <img src={lockImage} alt="Password Changed" className="h-full" />
        </div>
        <div className="text-3xl md:text-4xl mb-10 text-center" style={typography.h1}>
          Password Changed
        </div>
        <div className="mb-10 text-center" style={typography.body1}>
          Your password has been changed successfully.
        </div>
        <div className="pt-8">
          <Link to="/user/login">
            <SubmitButton text="Sign In" />
          </Link>
        </div>
      </>
    );
  }

  return null;
}