import { useEffect, useRef, useState, type FC } from "react";
import AppointmentLayout from "../../../components/User/NewAppointment/AppointmentLayout";
import AppointmentDetailsStep, { type AppointmentDetailsStepRef } from "../../../components/User/NewAppointment/steps/AppointmentDetailsStep";
import BasicDetailsStep, { type AppointmentBasicDetailsStepRef } from "../../../components/User/NewAppointment/steps/BasicDetailsStep";
import MedicalDetailsStep, { type AppointmentMedicalDetailsStepRef } from "../../../components/User/NewAppointment/steps/MedicalDetailsStep";
import type { AppointmentOtherDetailsStepRef } from "../../../components/User/NewAppointment/steps/OtherDetailsStep";
import OtherDetailsStep from "../../../components/User/NewAppointment/steps/OtherDetailsStep";
import PaymentDetailsStep from "../../../components/User/NewAppointment/steps/PaymentDetailsStep";
import RequestSubmittedPopup from "../../../components/Common/PopUps/RequestSubmittedPopup";
import ProfileSetupPopup from "../../../components/Common/PopUps/ProfileSetupPopup";
import Navbar from "../../../layout/Navbar";

const appointmentSteps = [
  "APPOINTMENT DETAILS",
  "BASIC DETAILS",
  "MEDICAL DETAILS",
  "OTHER DETAILS",
  "PAYMENT DETAILS",
];

const NewAppointment: FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isNextDisabled, setIsNextDisabled] = useState(true);
  const appointmentDetailsRef = useRef<AppointmentDetailsStepRef>(null);
  const basicDetailsRef = useRef<AppointmentBasicDetailsStepRef>(null);
  const medicalDetailsRef = useRef<AppointmentMedicalDetailsStepRef>(null);
  const otherDetailsRef = useRef<AppointmentOtherDetailsStepRef>(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showProfileSetupPopup, setShowProfileSetupPopup] = useState(false);

  const handleNext = async () => {
    if (currentStep === 0) {
      await appointmentDetailsRef.current?.handleSubmit();
    } else if (currentStep === 1) {
      await basicDetailsRef.current?.handleSubmit();
    } else if (currentStep === 2) {
      await medicalDetailsRef.current?.handleSubmit();
    } else if (currentStep === 3) {
      await otherDetailsRef.current?.handleSubmit();
    }

    if (currentStep === 4) {
      setShowSuccessPopup(true);
      return;
    }

    setCurrentStep((prev) => Math.min(appointmentSteps.length - 1, prev + 1));
    setIsNextDisabled(true);
  };

  useEffect(() => {
    // Fetch profile details API 
    // setShowProfileSetupPopup(true);
  }, [])

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <AppointmentDetailsStep
            ref={appointmentDetailsRef}
            onNext={handleNext}
            onValidityChange={setIsNextDisabled}
          />
        );
      case 1:
        return (
          <BasicDetailsStep
            ref={basicDetailsRef}
            onNext={handleNext}
            onValidityChange={setIsNextDisabled}
            onPrevious={handlePrevious}
          />
        );
      case 2:
        return (
          <MedicalDetailsStep
            ref={medicalDetailsRef}
            onNext={handleNext}
            onValidityChange={setIsNextDisabled}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <OtherDetailsStep
            ref={otherDetailsRef}
            onNext={handleNext}
            onValidityChange={setIsNextDisabled}
            onPrevious={handlePrevious}
          />
        );
      case 4:
        return (
          <PaymentDetailsStep
            onValidityChange={setIsNextDisabled}
          />
        );
      default:
        return (
          <AppointmentDetailsStep
            onNext={handleNext}
            onValidityChange={setIsNextDisabled}
          />
        );
    }
  };

  return (
    <>
      <Navbar title="Appointment" subtitle="ADD NEW APPOINTMENT"/>
      <AppointmentLayout
        steps={appointmentSteps}
        currentStep={currentStep}
        onNext={handleNext}
        onBack={handlePrevious}
        nextButtonText={currentStep === appointmentSteps.length - 1 ? "Submit" : "Next"}
        isNextDisabled={isNextDisabled}
      >
        {renderStep()}
        {showSuccessPopup && (
          <RequestSubmittedPopup
            onClose={() => setShowSuccessPopup(false)}
            redirectUrl="/user/appointments"
          />
        )}
        {showProfileSetupPopup && (
          <ProfileSetupPopup
            onClose={() => setShowProfileSetupPopup(false)}
            redirectUrl="/user/profiles"
          />
        )}
      </AppointmentLayout>
    </>
  );
};

export default NewAppointment;