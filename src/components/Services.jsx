
const services = [
  {
    title: "Wide Coverage & Reliable Connectivity",
    description:
      "SpecificNet ensures seamless internet connectivity with expanding network coverage across your city and nearby areas.",
    icon: "🌐",
  },
  {
    title: "Fast Installation & Quick Setup",
    description:
      "Get connected in no time! Our professional team ensures your internet is up and running swiftly, with minimal wait.",
    icon: "⚡",
  },
  {
    title: "Affordable & Transparent Plans",
    description:
      "Enjoy high-speed internet without burning a hole in your pocket. SpecificNet offers versatile plans with transparent pricing.",
    icon: "💰",
  },
  {
    title: "Customer-Centric Support",
    description:
      "Our dedicated support team is always ready to assist you, ensuring smooth online experiences for homes and offices alike.",
    icon: "🤝",
  },
  {
    title: "Cutting-Edge Technology",
    description:
      "Stay ahead with the latest broadband technology. Experience uninterrupted streaming, gaming, and work-from-home productivity.",
    icon: "🚀",
  },
  {
    title: "Secure & Stable Connection",
    description:
      "Surf, stream, and work with peace of mind. SpecificNet provides stable and secure connections for your daily online needs.",
    icon: "🔒",
  },
];

const Services = ({ dark }) => {
  return (
    <section
      id="services"
      className={`scroll-mt-24 px-6 py-16 transition-colors duration-300 lg:px-10 lg:py-20 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Why Choose Specific Net?
          </h2>

          <p
            className={`mx-auto mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
              dark
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            Why SpecificNet is the best choice for your internet needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className={`flex h-full flex-col items-center rounded-2xl border p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                dark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              {/* Original Emoji */}
              <span
                aria-hidden="true"
                className="mb-4 text-4xl"
              >
                {service.icon}
              </span>

              {/* Original Title */}
              <h3 className="mb-3 text-lg font-bold text-[#0865B8] sm:text-xl">
                {service.title}
              </h3>

              {/* Original Description */}
              <p
                className={`text-sm leading-relaxed ${
                  dark
                    ? "text-slate-300"
                    : "text-slate-600"
                }`}
              >
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
