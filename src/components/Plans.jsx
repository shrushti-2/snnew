
import { useState } from "react";
import Options from "./Options";

// Existing plan details and package prices
const plans = [
  {
    id: "family",
    name: "Family Plan",
    speed: "50 Mbps",
    description:
      "For everyday browsing, video calls and streaming.",
    price: 450,
    image: "/family.png",
    packages: [
      { name: "1 Month", planPrice: 450, installation: 1500 },
      { name: "3 Months", planPrice: 1100, installation: 1500 },
      { name: "6 Months", planPrice: 1800, installation: 900 },
      { name: "12 Months", planPrice: 3000, installation: "No installation charges" },
    ],
  },
  {
    id: "prime",
    name: "Prime Plan",
    speed: "100 Mbps",
    description:
      "For working from home, streaming and multiple devices.",
    price: 500,
    image: "/prime.png",
    packages: [
      { name: "1 Month", planPrice: 500, installation: 1500 },
      { name: "3 Months", planPrice: 1200, installation: 1500 },
      { name: "6 Months", planPrice: 2000, installation: 900 },
      { name: "12 Months", planPrice: 3500, installation: "No installation charges" },
    ],
  },
  {
    id: "power",
    name: "Power Plan",
    speed: "200 Mbps",
    description:
      "For heavier usage, 4K streaming and large households.",
    price: 550,
    image: "/power.png",
    packages: [
      { name: "1 Month", planPrice: 550, installation: 1500 },
      { name: "3 Months", planPrice: 1350, installation: 1500 },
      { name: "6 Months", planPrice: 2300, installation: 900 },
      { name: "12 Months", planPrice: 4000, installation: "No installation charges" },
    ],
  },
];

// A single reusable card for each plan
const PlanCard = ({ plan, dark, onViewMore }) => {
  return (
    <article
      className={`flex h-full w-full flex-col items-center overflow-hidden rounded-2xl border p-4 text-center transition-shadow hover:shadow-xl sm:p-5 ${
        dark
          ? "border-slate-700 bg-slate-900 text-white"
          : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      {/* Original plan image */}
      <img
        src={plan.image}
        alt={`${plan.name} broadband plan`}
        className="mb-3 h-36 w-full object-contain sm:mb-5 sm:h-44 lg:h-48"
        loading="lazy"
      />

      {/* Plan name and speed */}
      <p className="text-sm font-semibold text-blue-500">
        {plan.name}
      </p>

      <h3 className="mt-1 text-2xl font-extrabold">
        {plan.speed}
      </h3>

      <p
        className={`mt-3 text-sm leading-relaxed ${
          dark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {plan.description}
      </p>

      {/* Price */}
      <div className="mt-auto w-full pt-4 sm:pt-7">
        <p
          className={`text-xs ${
            dark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          1-month plan
        </p>

        <div className="mt-1 flex items-end justify-center gap-2">
          <span className="text-3xl font-extrabold">
            ₹{plan.price}
          </span>

          <span
            className={`pb-1 text-sm ${
              dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            / 1 month
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewMore(plan)}
          className="mt-5 w-full cursor-pointer rounded-xl bg-[#0865B8] px-5 py-3 font-bold text-white transition-colors hover:bg-[#064675]"
        >
          View Packages
        </button>
      </div>
    </article>
  );
};

const Plans = ({ dark }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleCloseOptions = () => {
    setSelectedPlan(null);
  };

  return (
    <section
      id="plans"
      className={`scroll-mt-24 px-6 py-16 transition-colors lg:px-10 lg:py-20 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Choose Your Broadband Plan
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Explore internet plans for your home
            and everyday digital needs.
          </p>
        </div>

        {/* Broadband plan cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              dark={dark}
              onViewMore={setSelectedPlan}
            />
          ))}
        </div>

        {/* Pricing information */}
        <p
          className={`mt-8 text-center text-xs leading-relaxed ${
            dark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Installation charges are shown in package details.
          Confirm applicable taxes and final charges before
          activation. Availability depends on your location.
        </p>

        {/* Existing package selection modal */}
        {selectedPlan && (
          <Options
            planName={selectedPlan.name}
            packages={selectedPlan.packages}
            onClose={handleCloseOptions}
            dark={dark}
          />
        )}
      </div>
    </section>
  );
};

export default Plans;
