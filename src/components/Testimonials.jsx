
const testimonials = [
  {
    name: "-Amogh K",
    text: "Good internet service provider. Rarely face any connection issues but prompt resolution is provided in such cases.",
  },
  {
    name: "-Angad R",
    text: "Best service I have ever got in wifi from so many year's ... Happy with specific net services 😊 …",
  },
  {
    name: "-Chaitanya B",
    text: "Regarding Wifi Speed: It is always consistent as per plan taken, with very minimal downtime. Tariff: Reasonable tariff. Service: Service / assistance for issues is very good.",
  },
  {
    name: "-Amit V",
    text: "Using their service from past 12 years. No issue so far. Prompt response within 1-2hours if internet is down Recommended from my end.",
  },
  {
    name: "-Sachin N",
    text: "Prompt Service. Always help and sort out the issues if any. I appreciate and say keep up the good work. I am using the specific net more than 2 years now and am happy.",
  },
];

const Testimonials = ({ dark }) => {
  // Keep the original scattered desktop arrangement
  const cardPositions = [
    { top: "0rem", left: "24%" },
    { top: "0rem", left: "76%" },
    { top: "13rem", left: "50%" },
    { top: "28rem", left: "24%" },
    { top: "28rem", left: "76%" },
  ];

  return (
    <section
      id="testimonials"
      className={`scroll-mt-24 px-6 py-16 transition-colors duration-300 lg:px-10 lg:py-5 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:gap-12">

        {/* Left Side: Heading */}
        <div className="flex flex-col justify-center text-center lg:w-1/3 lg:text-left">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            What Our Customers Say
          </h2>

          <p
            className={`mt-4 text-sm leading-relaxed sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Experiences shared by Specific Net customers.
          </p>
        </div>

        {/* Right Side: Reviews */}
        <div className="w-full lg:w-2/3">

          {/* Mobile: Stacked Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={
                  index === 2
                    ? "col-span-2 mx-auto w-full max-w-[260px]"
                    : "min-w-0"
                }
              >
                <ReviewCard
                  dark={dark}
                  data={testimonial}
                />
              </div>
            ))}
          </div>

          {/* Desktop: Original Scattered Layout */}
          <div className="relative hidden h-[42rem] lg:block">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="absolute"
                style={{
                  top: cardPositions[index].top,
                  left: cardPositions[index].left,
                  transform: "translateX(-50%)",
                }}
              >
                <ReviewCard
                  dark={dark}
                  data={testimonial}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable customer review card
const ReviewCard = ({ dark, data }) => {
  return (
    <blockquote
      className={`flex min-h-[15rem] lg:min-h-[12rem] w-full max-w-md flex-col rounded-2xl border p-3 sm:p-5 lg:p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:w-64 ${
        dark
          ? "border-slate-700 bg-slate-900 text-white"
          : "border-blue-100 bg-blue-50/60 text-slate-900"
      }`}
    >
      {/* Original Customer Icon */}
      <span
        aria-hidden="true"
        className="mb-3 text-3xl"
      >
        👤
      </span>

      {/* Customer Review */}
      <p
        className={`flex-1 text-xs leading-5 sm:text-sm sm:leading-6 lg:text-xs lg:leading-5 ${
          dark ? "text-slate-300" : "text-slate-700"
        }`}
      >
        {data.text}
      </p>

      {/* Customer Name */}
      <footer
        className={`mt-5 border-t pt-3 text-sm font-bold ${
          dark
            ? "border-slate-700 text-blue-300"
            : "border-blue-100 text-[#0865B8]"
        }`}
      >
        {data.name}
      </footer>
    </blockquote>
  );
};

export default Testimonials;
