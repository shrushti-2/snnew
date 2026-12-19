
import { useState } from "react";

import {
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/solid";

import {
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

// WhatsApp number with India's country code
const WHATSAPP_NUMBER = "919222220453";

// Website navigation links
const navigationLinks = [
  { name: "Plans", href: "#plans" },
  { name: "Coverage", href: "#coverage" },
  { name: "Why Specific Net", href: "#services" },
  { name: "About Us", href: "#aboutus" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Support", href: "#customer-care" },
  { name: "Contact Us", href: "#contactus" },

];

const Navbar = ({ dark, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Open WhatsApp with a prepared message
  const openWhatsApp = (message) => {
    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Special 1 Gbps offer
  const handleGbpsOffer = () => {
    const message =
      "Hello, I am interested in the 1Gbps + OTT @ ₹1499* plan for 1 month. Please share the details and installation process.";

    openWhatsApp(message);
    setMobileOpen(false);
  };

  // Availability button
  const handleCheckAvailability = () => {
    const coverageSection = document.getElementById("coverage");

    // Once the coverage section exists, scroll to it
    if (coverageSection) {
      coverageSection.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      // Temporary fallback until Step 6
      openWhatsApp(
        "Hello Specific Net, I would like to check broadband availability at my address. Please let me know the details."
      );
    }

    setMobileOpen(false);
  };

  // Handle navigation clicks
  const handleNavigation = (event, href) => {
    setMobileOpen(false);

    if (href === "#coverage") {
      event.preventDefault();
      handleCheckAvailability();
    }
  };

  const navbarTheme = dark
    ? "bg-slate-950/95 text-white border-slate-800"
    : "bg-white/95 text-slate-900 border-slate-200";

  const menuTheme = dark
    ? "hover:text-blue-300"
    : "hover:text-blue-700";

  return (
    <nav
      aria-label="Main navigation"
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-lg ${navbarTheme}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

        {/* Logo */}
        <a
          href="#home"
          aria-label="Specific Net homepage"
          onClick={() => setMobileOpen(false)}
          className="shrink-0"
        >
          <img
            src="/specificnet.png"
            alt="Specific Net"
            className="h-auto w-28 sm:w-32"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) =>
                handleNavigation(event, link.href)
              }
              className={`whitespace-nowrap text-sm font-semibold transition-colors ${menuTheme}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right-side Actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Speed Test */}
          <a
            href="https://fast.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold xl:inline-flex ${menuTheme}`}
          >
            Speed Test
          </a>

          {/* Existing 1 Gbps offer */}
          <button
            type="button"
            onClick={handleGbpsOffer}
            className="hidden whitespace-nowrap rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100 xl:inline-flex"
          >
            1Gbps + OTT ₹1499*
          </button>

          {/* Light / Dark Mode */}
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Dark mode"
            onClick={toggleTheme}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              dark
                ? "bg-slate-800 hover:bg-slate-700"
                : "bg-slate-100 hover:bg-slate-200"
            }`}
          >
            {dark ? (
              <SunIcon className="h-5 w-5 text-yellow-400" />
            ) : (
              <MoonIcon className="h-5 w-5 text-slate-700" />
            )}
          </button>

          {/* Main CTA */}
          <button
            type="button"
            onClick={handleCheckAvailability}
            className="hidden whitespace-nowrap rounded-lg bg-[#0865B8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#064675] sm:inline-flex"
          >
            Check Availability
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`rounded-lg p-2 xl:hidden ${
              dark
                ? "hover:bg-slate-800"
                : "hover:bg-slate-100"
            }`}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t px-4 py-4 shadow-lg xl:hidden ${
            dark
              ? "border-slate-800 bg-slate-950"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex flex-col gap-1">

            {/* Navigation Links */}
            {navigationLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) =>
                  handleNavigation(event, link.href)
                }
                className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                  dark
                    ? "hover:bg-slate-800"
                    : "hover:bg-slate-100"
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Speed Test */}
            <a
              href="https://fast.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-semibold"
            >
              Speed Test
            </a>

            {/* 1 Gbps Offer */}
            <button
              type="button"
              onClick={handleGbpsOffer}
              className="rounded-lg bg-emerald-50 px-3 py-3 text-left text-sm font-bold text-emerald-700"
            >
              1Gbps + OTT ₹1499*
            </button>

            {/* Availability CTA */}
            <button
              type="button"
              onClick={handleCheckAvailability}
              className="mt-3 rounded-lg bg-[#0865B8] px-4 py-3 text-sm font-bold text-white"
            >
              Check Availability
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
