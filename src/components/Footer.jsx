
// Existing social media and contact links
const socialLinks = [
  {
    name: "Facebook",
    icon: "fa-brands fa-facebook",
    url: "https://www.facebook.com/specificnetISP/",
  },
  {
    name: "Instagram",
    icon: "fa-brands fa-instagram",
    url: "https://www.instagram.com/specificnet_internet_broadband/",
  },
  {
    name: "LinkedIn",
    icon: "fa-brands fa-linkedin",
    url: "https://www.linkedin.com/in/specificnet-dombivli-2b4671183/",
  },
  {
    name: "Email",
    icon: "fa-solid fa-envelope",
    url: "mailto:specificnetconnect@gmail.com",
  },
  {
    name: "WhatsApp",
    icon: "fa-brands fa-whatsapp",
    url: "https://wa.me/919222220453",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 px-6 py-12 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Footer Navigation */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">

          {/* Company */}
          <div className="sm:col-span-3 lg:col-span-1">
            <h3 className="text-lg font-extrabold">
              Specific Net
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Fiber broadband connectivity for
              homes and businesses.
            </p>
          </div>

          {/* Broadband */}
          <div>
            <h3 className="mb-4 text-sm font-bold">
              Broadband
            </h3>

            <nav
              aria-label="Broadband footer links"
              className="flex flex-col gap-3 text-sm text-slate-400"
            >
              <a href="#plans" className="hover:text-white">
                Broadband Plans
              </a>

              <a href="#coverage" className="hover:text-white">
                Coverage
              </a>

              <a href="#services" className="hover:text-white">
                Why Specific Net
              </a>

              <a href="#aboutus" className="hover:text-white">
                About Us
              </a>
            </nav>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 text-sm font-bold">
              Customer Support
            </h3>

            <nav
              aria-label="Customer support footer links"
              className="flex flex-col gap-3 text-sm text-slate-400"
            >
              <a href="#faq" className="hover:text-white">
                FAQs
              </a>

              <a
                href="/?page=customer-care"
                className="hover:text-white"
              >
                Customer Care
              </a>
              
              <a
                href="/?page=customer-care"
                className="hover:text-white"
              >
                Complaints & Appeals
              </a>

              <a href="#contactus" className="hover:text-white">
                Contact Us
              </a>

              <a
                href="mailto:support.specificnet@gmail.com"
                className="break-all hover:text-white"
              >
                Support Email
              </a>
            </nav>
          </div>

          {/* Policies */}
          <div>
            <h3 className="mb-4 text-sm font-bold">
              Customer Information
            </h3>

            <nav
              aria-label="Customer information footer links"
              className="flex flex-col gap-3 text-sm text-slate-400"
            >
              <a href="#terms" className="hover:text-white">
                Terms & Conditions
              </a>

              <a href="#privacy" className="hover:text-white">
                Privacy & Enquiries
              </a>

              <a
                href="/?page=customer-care"
                className="hover:text-white"
              >
                Appellate Authority
              </a>
            </nav>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-10 border-t border-slate-800 pt-8">
          <div className="flex flex-wrap justify-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                aria-label={social.name}
                target={
                  social.url.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                className="text-xl text-slate-300 transition-colors hover:text-blue-400"
              >
                <i
                  className={social.icon}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-slate-400">
          © {currentYear} Specific Net Pvt. Ltd.
          All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
