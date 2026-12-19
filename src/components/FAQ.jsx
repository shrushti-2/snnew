
const faqs = [
  {
    question: "Is Specific Net available in my area?",
    answer:
      "You can check availability by sharing your area, PIN code and building details through our Coverage section. Our team will confirm whether a connection is available at your address.",
    link: "#coverage",
    linkText: "Check Coverage",
  },
  {
    question: "Which broadband plans are available?",
    answer:
      "Specific Net offers different broadband speed and validity options. Visit our Plans section to compare the current packages and select a plan suitable for your needs.",
    link: "#plans",
    linkText: "View Broadband Plans",
  },
  {
    question: "Are there installation charges?",
    answer:
      "Installation charges may apply depending on the selected plan or offer. Please review the plan details and confirm the final amount with our team before activation.",
  },
  {
    question: "How can I get a new broadband connection?",
    answer:
      "Use the Check Availability or Get Connected option to contact Specific Net via WhatsApp or phone. Our team will guide you through availability, plan selection and installation.",
  },
  {
    question: "How do I get help with internet issues or billing?",
    answer:
      "Contact Specific Net Customer Care at +91 92222 20453 or email support.specificnet@gmail.com. Please provide your connection details and describe the issue.",
    link: "/?page=customer-care",
    linkText: "Customer Care Details",
  },
  {
    question: "How can I register or escalate a complaint?",
    answer:
      "Contact Customer Care to register your complaint and request a complaint reference number. If your issue remains unresolved, you can find the Appellate Authority details on our Customer Care page.",
    link: "/?page=customer-care",
    linkText: "Complaint & Appeal Procedure",
  },
];

const FAQ = ({ dark }) => {
  return (
    <section
      id="faq"
      className={`scroll-mt-24 px-6 py-16 transition-colors duration-300 lg:px-10 lg:py-20 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Quick answers to common broadband questions.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className={`group rounded-xl border p-5 transition-colors ${
                dark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold sm:text-base">
                <span>{faq.question}</span>

                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-normal text-[#0865B8] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="mt-4 border-t border-slate-400/20 pt-4">
                <p
                  className={`text-sm leading-7 ${
                    dark
                      ? "text-slate-300"
                      : "text-slate-600"
                  }`}
                >
                  {faq.answer}
                </p>

                {faq.link && (
                  <a
                    href={faq.link}
                    className="mt-3 inline-block text-sm font-bold text-[#0865B8] underline-offset-4 hover:underline"
                  >
                    {faq.linkText}
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
