
import Link from "next/link";
import {
  Droplet,
  Phone,
  Mail,
  MapPin,

} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Search Donors", href: "/search-donors" },
  { label: "Funding", href: "/funding" },
];

const supportLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#111B2B] text-white">
      <div className="mx-auto max-w-[1180px] px-6 pb-4 pt-7 sm:px-8">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1.1fr] lg:gap-10">

          {/* Brand Section */}
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2"
            >
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#C90019]">
                <Droplet
                  size={21}
                  className="fill-white text-white"
                />
              </span>

              <span className="text-[20px] font-extrabold tracking-[-0.5px]">
                <span className="text-[#E52B42]">Blood</span>
                <span className="text-white">Bondu</span>
              </span>
            </Link>

            <p className="max-w-[235px] text-[11px] leading-[1.6] text-[#E0E5ED] sm:text-[12px]">
              A platform that connects blood donors
              with people in urgent need of blood.
            </p>

            {/* Social Links */}
            <div className="mt-3 flex items-center gap-2">
        
            
      
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11px] text-[#E0E5ED] transition hover:text-[#F04455] sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Support
            </h3>

            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11px] text-[#E0E5ED] transition hover:text-[#F04455] sm:text-[12px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Contact Us
            </h3>

            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={13} className="shrink-0 text-[#E0E5ED]" />
                <a
                  href="tel:+8801700123456"
                  className="text-[11px] text-[#E0E5ED] transition hover:text-white sm:text-[12px]"
                >
                  +880 1700 123 456
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Mail size={13} className="shrink-0 text-[#E0E5ED]" />
                <a
                  href="mailto:support@bloodbondu.com"
                  className="text-[11px] text-[#E0E5ED] transition hover:text-white sm:text-[12px]"
                >
                  support@bloodbondu.com
                </a>
              </li>

              <li className="flex items-center gap-2">
                <MapPin size={13} className="shrink-0 text-[#E0E5ED]" />
                <span className="text-[11px] text-[#E0E5ED] sm:text-[12px]">
                  Dhaka, Bangladesh
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-5 border-t border-white/10 pt-3 text-center">
          <p className="text-[11px] text-[#D5DAE3]">
            © 2026 BloodBondu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
