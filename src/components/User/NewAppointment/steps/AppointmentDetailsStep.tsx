import { useEffect, useImperativeHandle, useState, forwardRef, type ForwardRefRenderFunction } from "react";

import { colors, typography } from "../../../../styles/theme";
import InputField from "../../../../components/Common/forms/InputField";
import DashedLine from "../../../../components/Common/Lines/DashedLine";
import { doctorsList } from "../../../../DummyData/Data";
import SelectButton from "../../../../components/Common/buttons/SelectButton";
import DoctorCard from "../../../../components/User/NewAppointment/DoctorCard";
import SelectField from "../../../Common/forms/SelectField";

interface AppointmentDetailsStepProps {
  onNext: () => void;
  onPrevious?: () => void;
  onValidityChange: (isValid: boolean) => void;
}

export interface AppointmentDetailsStepRef {
  handleSubmit: () => void;
}

interface DoctorData {
  id: number;
  name: string;
  email: string;
  qualifications: string;
  role: string;
  imageUrl: string;
  appointment_type: string[];
  time_slots: { date: string; time: string }[];
}

const appointmentTypes = [
  "General Consultation",
  "Follow-up",
  "Specialist Consultation",
  "Emergency",
];

const doctorsData: DoctorData[] = doctorsList;

const AppointmentDetailsStep: ForwardRefRenderFunction<AppointmentDetailsStepRef, AppointmentDetailsStepProps> = ({ onNext, onValidityChange }, ref) => {
  const [appointmentId, setAppointmentId] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [filtered_doctors, setFiltered_doctors] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    appointment_type: "",
  });

  console.log(onNext)
  
  const isFormValid =
    formData.date.trim() !== "" &&
    formData.appointment_type.trim() !== "" &&
    selectedDoctor !== null &&
    selectedSlot !== null;

  useEffect(() => {
    onValidityChange(!isFormValid);
  }, [isFormValid, onValidityChange]);

  const filteredDoctors =
    formData.date.trim() === "" || formData.appointment_type.trim() === ""
      ? doctorsData
      : doctorsData.filter(
        (doctor) =>
          doctor.appointment_type.includes(formData.appointment_type) &&
          doctor.time_slots.some((slot) => slot.date === formData.date)
      );

  const availableTimeSlots =
    selectedDoctor && formData.date
      ? doctorsData
        .find((doc) => doc.id === selectedDoctor)
        ?.time_slots.filter((slot) => slot.date === formData.date) ?? []
      : [];

  const payloadData = {
    appointmentId,
    appointment_type: formData.appointment_type,
    date: formData.date,
    doctor_id: selectedDoctor,
    time_slot: selectedSlot,
  };

  useEffect(() => {
    // API call to appointment ID
    setAppointmentId("CA356254");
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    setSelectedDoctor(null);
    setSelectedSlot(null);
    setFiltered_doctors(
      newFormData.date.trim() !== "" && newFormData.appointment_type.trim() !== ""
    );
  };

  const handleDoctorSelect = (doctorId: number) => {
    setSelectedDoctor((prev) => (prev === doctorId ? null : doctorId));
    setSelectedSlot(null);
  };

  const handleSubmit = async () => {
    console.log("Final Appointment Data Ready for API:", payloadData);
    // ✅ API Call for appointment creation
    // await createAppointment(payloadData);
  };

  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  return (
    <div className="border mb-8 rounded-xl" style={{ borderColor: colors.border.default }}>
      <div
        className="py-2 px-4 flex items-center justify-start border-b"
        style={{ ...typography.title1, borderColor: colors.border.default }}
      >
        PERSONAL DETAILS
      </div>

      {/* Form Fields */}
      <div className="px-4 mt-4">
        <form className="space-y-6 w-full">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Appointment / Consultation ID"
                type="text"
                name="appointmentId"
                value={appointmentId ?? ""}
                onChange={() => { }}
                required
                disabled
              />
            </div>

            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <SelectField
              label="Appointment Type"
              name="appointment_type"
              value={formData.appointment_type}
              options={["Select purpose to visit", ...appointmentTypes]}
              required={true}
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      <DashedLine />

      {/* Doctor Cards */}
      <div className="px-4">
        <div
          className="flex items-center justify-start border-l-4 px-2 text-left"
          style={{ ...typography.body1, borderColor: colors.primaryDark }}
        >
          {formData.date && formData.appointment_type
            ? "Available Doctors"
            : "Attending Doctors"}
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              selectedDoctor={selectedDoctor === doctor.id}
              onSelect={() => handleDoctorSelect(doctor.id)}
              filtered_doctors={filtered_doctors}
            />
          ))}
        </div>
      </div>

      {/* Time Slots */}
      {selectedDoctor && availableTimeSlots?.length > 0 && (
        <div className="px-4 mb-6">
          <div
            className="flex items-center justify-start border-l-4 px-2 mb-4 text-left"
            style={{
              ...typography.body1,
              borderColor: colors.primaryDark,
            }}
          >
            Available Time Slots
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {availableTimeSlots.map((slot, index) => (
              <SelectButton
                key={index}
                text={slot.time}
                selected={selectedSlot === slot.time}
                onClick={() => setSelectedSlot(slot.time)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default forwardRef(AppointmentDetailsStep);
