import { useState } from "react";

const Options = ({ planName, packages, onClose, dark }) => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const whatsappNumber = "9222220453";

  const handleBuyNow = () => {
    if (!selectedPackage) return;

    const message = `Hi, I want to enquire about the ${planName} - ${selectedPackage.name} package.
Plan price: ₹${selectedPackage.planPrice}
Installation charges: ₹${selectedPackage.installation}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-auto p-4"
      style={{
        backgroundColor: dark
          ? "rgba(0, 0, 0, 0.8)"
          : "rgba(0, 0, 0, 0.5)",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="package-heading"
        className={`relative mx-auto my-8 flex max-h-[90vh] max-w-3xl flex-col rounded-2xl p-6 shadow-xl md:p-8 ${
          dark
            ? "bg-gray-900 text-white"
            : "bg-white text-black"
        }`}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close package options"
          className={`absolute right-4 top-4 text-2xl font-bold hover:text-gray-400 ${
            dark ? "text-white" : "text-black"
          }`}
        >
          &times;
        </button>

        {/* Heading */}
        <h2
          id="package-heading"
          className="mb-6 text-center text-2xl font-bold"
        >
          {planName} Package Duration
        </h2>

        {/* Package options */}
        <div className="grid flex-grow grid-cols-1 gap-4 overflow-auto md:grid-cols-2">
          {packages.map((pkg) => {
            const isSelected =
              selectedPackage?.name === pkg.name;

            return (
              <button
                type="button"
                key={pkg.name}
                onClick={() => setSelectedPackage(pkg)}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? dark
                      ? "border-white bg-gray-700"
                      : "border-black bg-gray-200"
                    : dark
                    ? "border-white hover:bg-gray-800"
                    : "border-black hover:bg-gray-50"
                }`}
              >
                <div>
                  <h3 className="mb-2 text-xl font-bold">
                    {pkg.name}
                  </h3>

                  <p>
                    Plan price: ₹ {pkg.planPrice}
                  </p>

                  <p>
                    Installation charges:{" "}
                    {typeof pkg.installation === "number"
                      ? `₹${pkg.installation}`
                      : pkg.installation}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* WhatsApp button */}
        {selectedPackage && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full rounded-lg bg-green-600 px-6 py-3 font-bold text-white transition-all hover:bg-green-500 md:w-auto"
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Options;