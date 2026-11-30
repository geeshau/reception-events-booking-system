"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, Heart, Building2, CalendarDays, RefreshCw, Shield, Headphones, CheckCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import SearchBar from "@/components/SearchBar";
import ReserveSpaceModal from "@/components/ReserveSpaceModal";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isReserveOpen, setIsReserveOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (pathname === "/login") return null;

  const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/", label: "Event Directory" },
    { href: "/rooms", label: "Meeting Rooms" },
    { href: "/clients", label: "Clients" },
    { href: "/reports", label: "Reports" },
    { href: "/email-campaigns", label: "Campaigns" },
  ];

  const announcements = [
    { icon: RefreshCw, text: "Flexible rescheduling" },
    { icon: Shield, text: "Best corporate rate guarantee" },
    { icon: CheckCircle, text: "Instant booking confirmation" },
    { icon: Headphones, text: "24/7 On-site AV & tech support" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#1366E6] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-6 md:gap-10 py-2 text-xs font-medium">
            {announcements.map((item, i) => (
              <div key={i} className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
                <item.icon className="h-3 w-3 opacity-80" />
                <span>{item.text}</span>
              </div>
            ))}
            <div className="flex sm:hidden items-center gap-4 text-[11px]">
              <div className="flex items-center gap-1">
                <Shield className="h-3 w-3 opacity-80" />
                <span>Best rate guarantee</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 opacity-80" />
                <span>Instant confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-[#1E293B] sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[72px] sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#1366E6] rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                  <Building2 className="text-white h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#F97316] rounded-sm rotate-45"></div>
              </div>
              <div className="min-w-0">
                <span className="block text-sm sm:text-base font-bold text-[#0F172A] dark:text-white tracking-tight truncate">
                  STANDS Facilities
                </span>
                <span className="hidden sm:block text-[10px] text-[#94A3B8] font-medium tracking-widest uppercase">
                  Seamless Spaces
                </span>
              </div>
            </Link>

            {/* Center Nav Links */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "text-[#1366E6] bg-[#EFF6FF] dark:bg-[#1E293B]"
                        : "text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#1366E6] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden md:flex flex-1 max-w-[200px]">
                <SearchBar />
              </div>

              <ThemeToggle />

              <button className="hidden sm:flex p-2 rounded-lg text-[#94A3B8] hover:text-[#475569] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition">
                <Heart className="h-4 w-4" />
              </button>

              <button
                onClick={() => setIsReserveOpen(true)}
                className="hidden sm:flex items-center gap-1.5 bg-[#1366E6] hover:bg-[#1059CC] text-white px-4 py-2 rounded-full text-sm font-semibold transition shadow-md hover:shadow-lg cursor-pointer"
              >
                <CalendarDays className="h-4 w-4" />
                <span className="hidden xl:inline">Reserve Space</span>
              </button>

              {/* Profile */}
              <div className="relative ml-1" ref={profileRef}>
                <button
                  onClick={toggleProfile}
                  className="flex items-center gap-2 focus:outline-none rounded-full ring-2 ring-transparent focus:ring-[#1366E6]/20 transition"
                >
                  <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-gradient-to-br from-[#1366E6] to-[#0F172A] flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                    A
                  </div>
                </button>

                {isProfileOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-xl shadow-xl bg-white dark:bg-[#0F172A] ring-1 ring-black/5 dark:ring-white/5 overflow-hidden divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                    <div className="px-4 py-3">
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">Admin User</p>
                      <p className="text-xs text-[#94A3B8] truncate">admin@standsfacilities.com</p>
                      <div className="mt-2 text-[10px] font-bold px-2 py-0.5 bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1366E6] rounded-full inline-block uppercase tracking-wider">
                        Admin
                      </div>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => setIsProfileOpen(false)}
                        className="w-full text-left px-4 py-2.5 text-sm text-[#475569] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] flex items-center gap-2 transition"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile menu */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 rounded-lg text-[#475569] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div ref={mobileMenuRef} className="lg:hidden bg-white dark:bg-[#0F172A] border-t border-[#E2E8F0] dark:border-[#1E293B] absolute w-full shadow-xl z-50">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition ${
                      isActive
                        ? "text-[#1366E6] bg-[#EFF6FF] dark:bg-[#1E293B]"
                        : "text-[#475569] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <button
                onClick={() => { setIsMobileMenuOpen(false); setIsReserveOpen(true); }}
                className="block w-full px-4 py-3 rounded-lg text-base font-semibold text-white bg-[#1366E6] text-center mt-2 cursor-pointer"
              >
                Reserve Space
              </button>
            </div>
          </div>
        )}
      </nav>

      <ReserveSpaceModal isOpen={isReserveOpen} onClose={() => setIsReserveOpen(false)} />
    </>
  );
}