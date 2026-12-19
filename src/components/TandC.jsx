
const terms = [
  {
    title: "1. Charges & Plan Information",
    description:
      "Customers should review the selected broadband plan, speed, validity, installation charges, equipment charges (if applicable), and taxes before activation. Final charges must match the applicable offer and billing information communicated by Specific Net.",
  },
  {
    title: "2. Payments & Renewals",
    description:
      "Subscription payments and renewals are subject to the selected plan and applicable service terms. Billing, expiry, service suspension and reconnection are handled according to the customer agreement and applicable regulations. For billing-related queries, contact Customer Care.",
  },
  {
    title: "3. Failed Payments & Refunds",
    description:
      "If your account has been debited but payment confirmation is pending, avoid immediately making another payment. Contact Customer Care with your transaction reference. Duplicate or failed payments will be reviewed, with eligible refunds or adjustments handled according to the applicable policy and law.",
  },
];

const TandC = ({ dark }) => {
  return (
    <section
      id="terms"
      className={`scroll-mt-24 px-6 py-14 transition-colors duration-300 lg:px-10 ${
        dark
          ? "bg-black text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Terms & Conditions
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Important information about broadband plans,
            payments and customer support.
          </p>
        </div>

        {/* Expandable Terms */}
        <div className="space-y-3">
          {terms.map((term) => (
            <details
              key={term.title}
              className={`group rounded-xl border p-5 ${
                dark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold sm:text-base">
                {term.title}

                <span
                  aria-hidden="true"
                  className="text-xl text-[#0865B8] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p
                className={`mt-4 text-sm leading-7 ${
                  dark
                    ? "text-slate-300"
                    : "text-slate-600"
                }`}
              >
                {term.description}
              </p>
            </details>
          ))}
        </div>

        {/* Privacy & Enquiries */}
        <div
          id="privacy"
          className={`mt-6 scroll-mt-24 rounded-xl border p-6 ${
            dark
              ? "border-slate-700 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          <h3 className="text-lg font-bold">
            Privacy & Enquiries
          </h3>

          <p
            className={`mt-3 text-sm leading-7 ${
              dark
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            Our coverage enquiry form prepares a WhatsApp
            message using the location details you enter.
            The message is sent only when you choose to
            send it through WhatsApp.
          </p>

          <p
            className={`mt-3 text-sm leading-7 ${
              dark
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            WhatsApp and email communications use their
            respective third-party services. Please avoid
            sharing passwords, OTPs or unnecessary
            sensitive information.
          </p>

          <p
            className={`mt-3 text-sm leading-7 ${
              dark
                ? "text-slate-300"
                : "text-slate-600"
            }`}
          >
            For questions about personal information
            shared with Specific Net, contact our
            Customer Care team.
          </p>
        </div>

        {/* Customer Support */}
        <div className="mt-7 text-center">
          <p
            className={`text-sm ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Need help understanding a charge or resolving
            a payment issue?
          </p>

          <a
            href="/?page=customer-care"
            className="mt-4 inline-flex rounded-xl bg-[#0865B8] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#064675]"
          >
            Contact Customer Care
          </a>
        </div>
      </div>
    </section>
  );
};

export default TandC;
