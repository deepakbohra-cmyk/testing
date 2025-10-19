import React, { useState } from "react";
import Navbar from "../../../layout/Navbar";
import { colors } from "../../../styles/theme";
import Overview from "../../../components/User/PeripcriptionDetails/Overview";
import Medicines from "../../../components/User/PeripcriptionDetails/Medicines";
import OrderHistory from "../../../components/User/PeripcriptionDetails/OrderHistory";
import { FiFileText } from "react-icons/fi";
import ReorderFormPopup from "../../../components/Common/PopUps/ReorderFormPopup";
import { useParams } from "react-router-dom";

const PrescriptionDetails: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { id } = useParams();

  console.log("Viewing prescription details for ID:", id);

  const handlePopupOpen = () => setIsPopupOpen(true);
  const handlePopupClose = () => setIsPopupOpen(false);

  const handleFormSubmit = () => {
    console.log("Prescription reorder form submitted!");
    setIsPopupOpen(false);
  };

  const data = {
    requestID: "RQ356356",
    date: "06/06/2025",
    prescribedBy: "Dr. Chloe Gallagher",
    patientName: "Connor Walsh",
    prescriptionDuration: "07 Days",
  };

  const medicines = [
    { ID: "ME938473", "MEDICINE NAME": "Paracetamol", "PRESCRIBED DOSE": "500mg", FREQUENCY: "2 Times/Day" },
    { ID: "ME938474", "MEDICINE NAME": "Amoxicillin", "PRESCRIBED DOSE": "250mg", FREQUENCY: "3 Times/Day" },
    { ID: "ME938475", "MEDICINE NAME": "Ibuprofen", "PRESCRIBED DOSE": "400mg", FREQUENCY: "1 Time/Day" },
  ];

  const Orders = [
    {
      ID: "ORD12345",
      "ORDER DATE": "2025-06-01",
      "PRESCRIBED BY": "Dr. Emily Carter",
      "DELIVERY DATE": "2025-06-03",
      STATUS: "Delivered",
      "PHARMACY NAME": "HealthPlus Pharmacy",
    },
    {
      ID: "ORD12346",
      "ORDER DATE": "2025-06-04",
      "PRESCRIBED BY": "Dr. James Smith",
      "DELIVERY DATE": "2025-06-06",
      STATUS: "Processing",
      "PHARMACY NAME": "MediCare Center",
    },
    {
      ID: "ORD12347",
      "ORDER DATE": "2025-06-07",
      "PRESCRIBED BY": "Dr. Chloe Gallagher",
      "DELIVERY DATE": "2025-06-09",
      STATUS: "Pending",
      "PHARMACY NAME": "LifeWell Pharmacy",
    },
  ];

  return (
    <>
      <Navbar title="PRESCRIPTIONS" subtitle="PR089338" />
      <div className="w-full h-full">
        <div
          className="p-4 sm:p-6 h-full flex flex-col"
          style={{ backgroundColor: colors.background.light }}
        >
          <Overview data={data} />
          <Medicines medicines={medicines} />
          <button>
            <div className="mt-6 flex justify-end">
              <button
                className="flex items-center space-x-2 py-2 px-4 rounded-lg border hover:bg-indigo-100 hover:text-indigo-800 transition-colors shadow-sm cursor-pointer"
                onClick={handlePopupOpen}
                style={{ backgroundColor: colors.background.activeLight, color: colors.text.primaryDark, borderColor: colors.border.default }}
              >
                <FiFileText size={18} />
                <span>Reorder Prescription</span>
              </button>
            </div>
          </button>
          <OrderHistory orders={Orders} />
        </div>
      </div>
      {isPopupOpen && (
        <ReorderFormPopup onClose={handlePopupClose} onSubmit={handleFormSubmit} />
      )}
    </>
  );
};

export default PrescriptionDetails;