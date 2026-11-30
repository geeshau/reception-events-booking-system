import Link from "next/link";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const companyLinks = [
    { href: "/", label: "About STANDS" },
    { href: "/rooms", label: "Locations" },
    { href: "/email-campaigns", label: "Careers" },
    { href: "/reports", label: "Press" },
    { href: "/clients", label: "Contact Us" },
  ];

  const supportLinks = [
    { href: "#", label: "Booking FAQs" },
    { href: "#", label: "AV & Tech Specs" },
    { href: "#", label: "Cancellation Policy" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
  ];

  const spaceLinks = [
    { href: "/rooms", label: "Boardrooms" },
    { href: "/rooms", label: "Conference Halls" },
    { href: "/rooms", label: "Training Rooms" },
    { href: "/rooms", label: "Banquet & Gala" },
    { href: "/rooms", label: "Virtual Studios" },
  ];

  return (
    <footer className="bg-white dark:bg-[#0F172A] border-t border-[#E2E8F0] dark:border-[#1E293B] mt-12">
      <div className="max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative">
                <div className="w-9 h-9 bg-[#1366E6] rounded-lg flex items-center justify-center">
                  <Building2 className="text-white h-5 w-5" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#F97316] rounded-sm rotate-45"></div>
              </div>
              <div>
                <span className="block font-bold text-[#0F172A] dark:text-white text-sm">STANDS Facilities</span>
                <span className="block text-[9px] text-[#94A3B8] font-medium tracking-widest uppercase">Seamless Spaces</span>
              </div>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-xs">
              Your premier partner for corporate meetings, conferences, and seamless events.
            </p>
            <div className="flex gap-3 mt-5">
              {["LinkedIn", "Instagram", "X", "YouTube", "Facebook"].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="w-8 h-8 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] flex items-center justify-center text-[#475569] dark:text-[#94A3B8] hover:bg-[#1366E6] hover:text-white transition text-[10px] font-bold"
                >
                  {name[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold text-[#0F172A] dark:text-white tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#475569] dark:text-[#94A3B8] hover:text-[#1366E6] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Support */}
          <div>
            <h3 className="text-xs font-bold text-[#0F172A] dark:text-white tracking-wider uppercase mb-4">Client Support</h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[#475569] dark:text-[#94A3B8] hover:text-[#1366E6] transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Space Categories */}
          <div>
            <h3 className="text-xs font-bold text-[#0F172A] dark:text-white tracking-wider uppercase mb-4">Space Categories</h3>
            <ul className="space-y-2.5">
              {spaceLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-[#475569] dark:text-[#94A3B8] hover:text-[#1366E6] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold text-[#0F172A] dark:text-white tracking-wider uppercase mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-[#1366E6] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] dark:text-[#94A3B8]">+1 (800) 555-0199</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-[#1366E6] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] dark:text-[#94A3B8]">bookings@standsfacilities.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#1366E6] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] dark:text-[#94A3B8]">450 STANDS Plaza, Suite 200, New York, USA</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} STANDS Facilities. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {["Corporate Invoice", "VISA", "Mastercard", "Amex", "Wire/ACH"].map((badge) => (
              <span key={badge} className="text-[10px] font-semibold text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] px-2 py-1 rounded">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}