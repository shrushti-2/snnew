
const Contact = ({ dark }) => {
  // Scroll to the existing broadband plans
  const scrollToPlans = () => {
    const plansSection = document.getElementById("plans");

    if (plansSection) {
      plansSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="contactus"
      className={`scroll-mt-24 px-6 py-16 transition-colors duration-300 lg:px-10 lg:py-20 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Contact Us
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Get in touch with Specific Net for broadband
            connections and enquiries.
          </p>
        </div>

        {/* Contact Details and Google Map */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Left Side - Original Contact Details */}
          <div
            className={`flex flex-col justify-between gap-8 rounded-2xl border p-6 shadow-sm sm:p-8 ${
              dark
                ? "border-blue-800 bg-blue-950 text-white"
                : "border-blue-600 bg-[#0865B8] text-white"
            }`}
          >
            <div className="space-y-6">

              {/* Address */}
              <div>
                <h3 className="text-lg font-bold">
                  Office Address
                </h3>

                <p className="mt-2 text-sm leading-7 text-blue-50 sm:text-base">
                  008, Nilesh Bhuvan, Gograswadi,
                  Near Hotel Amantran, Dombivli East,
                  Maharashtra 421201
                </p>
              </div>

              {/* Phone Number */}
              <div>
                <h3 className="text-lg font-bold">
                  Phone Number
                </h3>

                <a
                  href="tel:+919222220453"
                  className="mt-2 inline-block text-sm text-blue-50 hover:underline sm:text-base"
                >
                  +91 92222 20453
                </a>
              </div>

              {/* Office Hours */}
              <div>
                <h3 className="text-lg font-bold">
                  Office Timings
                </h3>

                <p className="mt-2 text-sm text-blue-50 sm:text-base">
                  Mon–Sun, 10 AM – 8 PM
                </p>
              </div>
            </div>

            {/* Original Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">

              {/* WhatsApp */}
              <a
                href="https://wa.me/919222220453"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-white px-5 py-3 text-center text-sm font-bold text-[#0865B8] transition-colors hover:bg-blue-50"
              >
                Get Connected
              </a>

              {/* Plans */}
              <button
                type="button"
                onClick={scrollToPlans}
                className="flex-1 cursor-pointer rounded-xl border border-white px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                View Plans
              </button>
            </div>
          </div>

          {/* Right Side - Original Google Map */}
          <div
            className={`overflow-hidden rounded-2xl border shadow-sm ${
              dark
                ? "border-slate-700"
                : "border-slate-200"
            }`}
          >
            <iframe
              title="Specific Net Office Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7535.193196840595!2d73.097011!3d19.212814!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be795ee00fab0e1%3A0xaddccebc9366c98c!2sSPECIFIC%20NET%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1758790045732!5m2!1sen!2sin"
              className="h-[350px] w-full lg:h-full lg:min-h-[400px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
