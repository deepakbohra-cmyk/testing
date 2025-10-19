import { SlSocialInstagram, SlSocialFacebook, SlSocialYoutube } from "react-icons/sl";

import { colors, socials } from "../../../../styles/theme";

export default function AuthFooter() {
	return (
		<footer
			className="w-full py-4 px-6 text-sm text-gray-500 flex justify-between items-center"
			style={{ backgroundColor: colors.background.default }}
		>
			<span>Copyright © Neuromed Clinic | 2025</span>
			<div style={socials.container}>
        {[{
          icon: <SlSocialFacebook size={20} />,
          url: "https://facebook.com"
        },{
          icon: <SlSocialInstagram size={20} />,
          url: "https://instagram.com"
        },{
          icon: <SlSocialYoutube size={20} />,
          url: "https://youtube.com"
        }].map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            style={socials.icon}
            onMouseEnter={(e) => (e.currentTarget.style.color = socials.icon.hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = socials.icon.color)}
          >
            {item.icon}
          </a>
        ))}
      </div>
		</footer>
	);
}
