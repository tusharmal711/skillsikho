
import { Mail, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: FaYoutube,
    href: "https://youtube.com",
    label: "YouTube",
  },
  {
    icon: FaLinkedinIn,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
];

export default function TopBar() {
  return (
    <div className="w-full bg-[#050a1f] text-sm text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">

        {/* Contact Information */}
        <div className="flex flex-wrap items-center gap-5">

          {/* Email */}
          <a
            href="mailto:skillsikhoitsolutionandacademy@gmail.com"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail size={14} className="text-blue-400" />

            <span className="hidden sm:inline">
              skillsikhoitsolutionandacademy@gmail.com
            </span>

            <span className="sm:hidden">
              Email us
            </span>
          </a>

          {/* Phone */}
          <a
            href="tel:+919641539527"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone size={14} className="text-blue-400" />

            <span>
              +91 9641539527
            </span>
          </a>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-all duration-200 hover:bg-blue-600 hover:text-white"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}
