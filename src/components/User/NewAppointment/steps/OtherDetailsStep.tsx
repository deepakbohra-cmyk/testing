import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ForwardRefRenderFunction,
} from "react";
import InputField from "../../../Common/forms/InputField";
import SelectField from "../../../Common/forms/SelectField";
import { typography, colors } from "../../../../styles/theme";
import SelectButton from "../../../Common/buttons/SelectButton";
import { GrDocumentText } from "react-icons/gr";

interface StepProps {
  onNext: () => void;
  onPrevious: () => void;
  onValidityChange: (isValid: boolean) => void;
}

export interface AppointmentOtherDetailsStepRef {
  handleSubmit: () => void;
}

interface Document {
  id: string;
  fileName: string;
  size: string;
  file?: File;
}

const DocumentListItem: React.FC<{
  document: Document;
  onDelete: (id: string) => void;
  onReplace: (id: string) => void;
}> = ({ document, onDelete, onReplace }) => (
  <div
    className="flex flex-col sm:flex-row items-center p-3 mb-3 rounded-lg border"
    style={{ borderColor: colors.border.light }}
  >
    <div className="flex items-center gap-3 sm:w-1/2 mb-3 sm:mb-0">
      <GrDocumentText size={30} color={colors.text.primary} />
      <div className="truncate">
        <div
          style={typography.body1}
          className="text-sm font-semibold text-gray-800 truncate"
        >
          {document.fileName}
        </div>
        <div className="text-xs" style={typography.body2}>Size: {document.size}</div>
      </div>
    </div>

    <div className="flex flex-row items-center gap-3 justify-end sm:w-1/2">
      <SelectButton
        text="Delete"
        selected={false}
        onClick={() => onDelete(document.id)}
      />
      <SelectButton
        text="Replace"
        selected={true}
        onClick={() => onReplace(document.id)}
      />
    </div>
  </div>
);

const OtherDetailsStep: ForwardRefRenderFunction<
  AppointmentOtherDetailsStepRef,
  StepProps
> = ({ onNext, onValidityChange }, ref) => {
  const initialFormData = {
    emergencyFullName: "",
    emergencyPhoneNumber: "",
    emergencyEmailId: "",
    emergencyRelation: "",
    insuranceCompany: "",
    policyNumber: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [replaceTargetId, setReplaceTargetId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const requiredFilled =
      formData.emergencyFullName.trim() &&
      formData.emergencyPhoneNumber.trim() &&
      formData.emergencyEmailId.trim() &&
      formData.emergencyRelation.trim();
    onValidityChange(!requiredFilled);
  }, [formData, onValidityChange]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // --- File Upload Logic ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const fileSizeKB = Math.round(file.size / 1024);

    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      size: `${fileSizeKB} KB`,
      file,
    };

    if (replaceTargetId) {
      setDocuments((prev) =>
        prev.map((doc) => (doc.id === replaceTargetId ? newDoc : doc))
      );
      setReplaceTargetId(null);
    } else {
      setDocuments((prev) => [...prev, newDoc]);
    }

    e.target.value = "";
  };

  const handleAddDocument = () => {
    setReplaceTargetId(null);
    fileInputRef.current?.click();
  };

  const handleReplaceDocument = (id: string) => {
    setReplaceTargetId(id);
    fileInputRef.current?.click();
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleSubmit = async () => {
    console.log("Other Details Data Ready for API:", {
      ...formData,
      documents,
    });

    // CALL API HERE

    onNext();
  };

  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  const relations = [
    "Select relation",
    "Parent",
    "Spouse",
    "Child",
    "Sibling",
    "Friend",
    "Other",
  ];

  const insuranceCompanies = [
    "Select insurance company",
    "Aetna",
    "Blue Cross Blue Shield",
    "Cigna",
    "UnitedHealthcare",
    "Humana",
    "Kaiser Permanente",
    "Other",
    "None",
  ];

  return (
    <div className="px-4">
      {/* Hidden file input for uploads */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
      />

      {/* EMERGENCY DETAILS */}
      <div
        className="border mb-8 rounded-xl"
        style={{ borderColor: colors.border.light }}
      >
        <div
          className="py-2 px-4 border-b"
          style={{ ...typography.title1, borderColor: colors.border.light }}
        >
          EMERGENCY DETAILS
        </div>

        <div className="py-4 px-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InputField
              label="Full Name"
              type="text"
              name="emergencyFullName"
              value={formData.emergencyFullName}
              onChange={handleChange}
              required
              placeholder="Enter name here"
            />
            <InputField
              label="Phone Number"
              type="tel"
              name="emergencyPhoneNumber"
              value={formData.emergencyPhoneNumber}
              onChange={handleChange}
              required
              placeholder="XXX XXX XXX"
            />
            <InputField
              label="Email ID"
              type="email"
              name="emergencyEmailId"
              value={formData.emergencyEmailId}
              onChange={handleChange}
              required
              placeholder="Enter email here"
            />
            <SelectField
              label="Relation"
              name="emergencyRelation"
              value={formData.emergencyRelation}
              options={relations}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      {/* INSURANCE DETAILS */}
      <div
        className="border mb-8 rounded-xl"
        style={{ borderColor: colors.border.light }}
      >
        <div
          className="py-2 px-4 border-b"
          style={{ ...typography.title1, borderColor: colors.border.light }}
        >
          INSURANCE DETAILS
        </div>

        <div className="mt-4 px-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Insurance Company"
              name="insuranceCompany"
              value={formData.insuranceCompany}
              options={insuranceCompanies}
              onChange={handleChange}
            />
            <InputField
              label="Policy Number"
              type="text"
              name="policyNumber"
              value={formData.policyNumber}
              onChange={handleChange}
              placeholder="Enter number here"
            />
          </div>
        </div>
      </div>

      {/* ADDITIONAL DOCUMENTS */}
      <div
        className="border rounded-xl"
        style={{ borderColor: colors.border.light }}
      >
        <div
          className="py-2 px-4 border-b"
          style={{ ...typography.title1, borderColor: colors.border.light }}
        >
          ADDITIONAL DOCUMENTS
        </div>

        <div className="mt-4 px-4 pb-6 space-y-3">
          {/* Uploaded Documents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {documents.map((doc) => (
              <DocumentListItem
                key={doc.id}
                document={doc}
                onDelete={handleDeleteDocument}
                onReplace={handleReplaceDocument}
              />
            ))}
          </div>

          {/* Add Document Button */}
          <div className="flex justify-start mt-4">
            <SelectButton
              text="Add Documents"
              selected={true}
              onClick={handleAddDocument}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default forwardRef(OtherDetailsStep);