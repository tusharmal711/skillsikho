
import {
  LaptopMinimal,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "IT Solutions", href: "#it-solutions" },
  { label: "Spoken English", href: "#courses" },
  { label: "Contact Us", href: "#contact" },
];

const courseLinks = [
  "Web Development",
  "Full Stack Development",
  "Python Programming",
  "AI & Machine Learning",
  "Spoken English",
  "Basic Computer Course",
];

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

export default function Footer() {
  return (
    <footer className="bg-[#050a1f] text-slate-300">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <LaptopMinimal
                  className="text-blue-400"
                  size={22}
                />
              </span>

              <span className="leading-tight">
                <span className="block text-lg font-extrabold text-white">
                  Skill<span className="text-blue-400">Sikho</span>
                </span>

                <span className="block text-[10px] font-semibold tracking-[0.15em] text-slate-400">
                  IT SOLUTIONS &amp; ACADEMY
                </span>
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Learn in-demand skills, build your future and grow your career
              with SkillSikho.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-all duration-200 hover:bg-blue-600 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-white">
              Our Courses
            </h4>

            <ul className="space-y-2.5 text-sm">
              {courseLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#courses"
                    className="text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-white">
              Contact Info
            </h4>

            <ul className="space-y-3 text-sm">

              {/* Phone */}
              <li className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="shrink-0 text-blue-400"
                />

                <a
                  href="tel:+919641539527"
                  className="text-slate-400 transition-colors hover:text-blue-400"
                >
                  +91 9641539527
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="shrink-0 text-blue-400"
                />

                <a
                  href="mailto:skillsikhoitsolutionandacademy@gmail.com"
                  className="break-all text-slate-400 transition-colors hover:text-blue-400"
                >
                  skillsikhoitsolutionandacademy@gmail.com
                </a>
              </li>

              {/* Location */}
              <li className="flex items-center gap-3">
                <MapPin
                  size={16}
                  className="shrink-0 text-blue-400"
                />

                <span className="text-slate-400">
                  Howrah, West Bengal, India
                </span>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">

          <p>
            © {new Date().getFullYear()} SkillSikho IT Solutions &amp;
            Academy. All Rights Reserved.
          </p>

          <p>
            Designed with{" "}
            <span className="text-red-500">♥</span>{" "}
            for a Better Future
          </p>

        </div>
      </div>

    </footer>
  );
}

