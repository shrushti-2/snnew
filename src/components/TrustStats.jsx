import {
  UserGroupIcon,
  WifiIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const TrustStats = ({ dark }) => {
  const stats = [
    {
      title: "12,099",
      description: "Broadband subscribers",
      icon: UserGroupIcon,
    },
    {
      title: "FTTH",
      description: "Fiber-to-the-Home",
      icon: WifiIcon,
    },
    {
      title: "Dombivli",
      description: "Local Assistance",
      icon: MapPinIcon,
    },
    {
      title: "Customer Care",
      description: "9222220453",
      icon: PhoneIcon,
    },
  ];

  return (
    <section
      aria-label="Specific Net at a glance"
      className={`border-y py-8 transition-colors ${
        dark
          ? "border-slate-800 bg-slate-900 text-white"
          : "border-blue-100 bg-blue-50/70 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon
                  className="h-7 w-7 text-[#0865B8]"
                  aria-hidden="true"
                />

                <h2 className="text-lg font-extrabold sm:text-xl">
                  {stat.title}
                </h2>

                <p
                  className={`text-xs sm:text-sm ${
                    dark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default TrustStats;
