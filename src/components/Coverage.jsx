
import { useState } from "react";
import { MapPinIcon } from "@heroicons/react/24/outline";

const WHATSAPP_NUMBER = "919222220453";

const Coverage = ({ dark }) => {
  const [area, setArea] = useState("");
  const [building, setBuilding] = useState("");

  // Send a coverage enquiry through WhatsApp
  const handleCheckAvailability = (event) => {
    event.preventDefault();

    const areaName = area.trim();
    const buildingName = building.trim();

    if (!areaName) return;

    const message = [
      "Hello Specific Net,",
      "",
      "I would like to check broadband availability.",
      "",
      `Area / PIN Code: ${areaName}`,
      ...(buildingName
        ? [`Building / Society: ${buildingName}`]
        : []),
      "",
      "Please confirm availability and connection details.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="coverage"
      className={`scroll-mt-28 px-6 py-16 lg:px-10 ${
        dark
          ? "bg-slate-900 text-white"
          : "bg-blue-50 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <MapPinIcon
            className="mx-auto mb-4 h-9 w-9 text-[#0865B8]"
            aria-hidden="true"
          />

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Is Specific Net Available in Your Area?
          </h2>

          <p
            className={`mx-auto mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
              dark
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            Enter your location details and our team
            will help confirm broadband availability.
          </p>
        </div>

        {/* Coverage Form */}
        <form
          onSubmit={handleCheckAvailability}
          className={`rounded-2xl border p-5 shadow-sm sm:p-8 ${
            dark
              ? "border-slate-700 bg-slate-800"
              : "border-blue-100 bg-white"
          }`}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Area / PIN Code */}
            <div>
              <label
                htmlFor="coverage-area"
                className="mb-2 block text-sm font-semibold"
              >
                Area / PIN Code
                <span className="text-red-500"> *</span>
              </label>

              <input
                id="coverage-area"
                type="text"
                value={area}
                onChange={(event) =>
                  setArea(event.target.value)
                }
                placeholder="e.g. Dombivli East"
                maxLength={100}
                required
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                  dark
                    ? "border-slate-600 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-900"
                }`}
              />
            </div>

            {/* Building / Society */}
            <div>
              <label
                htmlFor="coverage-building"
                className="mb-2 block text-sm font-semibold"
              >
                Building / Society
                <span className="ml-1 text-xs font-normal opacity-60">
                  (Optional)
                </span>
              </label>

              <input
                id="coverage-building"
                type="text"
                value={building}
                onChange={(event) =>
                  setBuilding(event.target.value)
                }
                placeholder="e.g. ABC Society"
                maxLength={100}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                  dark
                    ? "border-slate-600 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-900"
                }`}
              />
            </div>
          </div>

          {/* WhatsApp Button */}
          <button
            type="submit"
            className="mt-6 w-full cursor-pointer rounded-xl bg-[#0865B8] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#064675]"
          >
            Check Availability via WhatsApp
          </button>

          <p
            className={`mt-4 text-center text-xs leading-relaxed ${
              dark
                ? "text-slate-400"
                : "text-slate-500"
            }`}
          >
            WhatsApp will open with your enquiry details.
            Your message is shared only when you send it.
            Availability is confirmed by our team.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Coverage;
