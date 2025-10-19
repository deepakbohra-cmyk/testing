import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { colors, typography } from "../../../styles/theme";
import { locations } from "../../../DummyData/Data";

export default function ContactDetails() {
  return (
    <div
      className="py-6 rounded-2xl shadow-sm h-full"
      style={{ border: `1px solid ${colors.border.default}`, backgroundColor: colors.background.default }}
    >
      <div className="border-b" style={{ borderBottom: `1px solid ${colors.border.light}` }}>
        <h2 className="text-left ml-4 mb-2" style={typography.body1}>
          CONTACT DETAILS
        </h2>
      </div>

      <div className="space-y-6 px-4 mt-4">
        {locations.map((loc) => (
          <div key={loc.city}>
            <h3 className="text-sm text-left font-bold uppercase mb-2" style={{ color: colors.text.secondaryLight }}>
              {loc.city}
            </h3>
            <div className="space-y-2 text-sm" style={{ color: colors.secondary, fontWeight: 500 }}>
              <div className="flex items-center">
                <FaPhone className="w-3 h-3 mr-3" style={{ color: colors.primary}} />
                <span>{loc.phone}</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="w-3 h-3 mr-3" style={{ color: colors.primary}} />
                <span>{loc.email}</span>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="w-3 h-3 mr-3 mt-1 flex-shrink-0" style={{ color: colors.primary }} />
                <span>{loc.address}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}