import { FiExternalLink } from "react-icons/fi";
import { colors, typography } from "../../../styles/theme";
import { useEffect, useState } from "react";
import { treatmentsAPI } from "../../../services/patientService";

interface Treatment {
  id: number;
  treatmentName: string;
  link: string;
  createdAt?: string;
  createdBy?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export default function TreatmentsPanel() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const response: Treatment[] = await treatmentsAPI.getAll();
        setTreatments(response);
      } catch (error) {
        console.error("Error fetching treatments:", error);
      }
    };

    fetchTreatments();
  }, []);
  return (
    <div
      className="py-6 rounded-2xl shadow-sm h-full"
      style={{
        border: `1px solid ${colors.border.default}`,
        backgroundColor: colors.background.default,
      }}
    >
      <div
        className="border-b"
        style={{ borderBottom: `1px solid ${colors.border.light}` }}
      >
        <h2 className="text-left ml-4 mb-2" style={typography.body1}>
          TREATMENTS
        </h2>
      </div>
      <div className="space-y-6 px-4 mt-4">
        {treatments.map((treatment) => (
          <div
            key={treatment.id}
            className="flex justify-between items-center text-sm font-medium"
          >
            <a
              href={treatment.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: colors.text.secondary }}
            >
              {treatment.treatmentName}
            </a>
            <FiExternalLink
              className="w-4 h-4 ml-4"
              style={{ color: colors.secondary }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
