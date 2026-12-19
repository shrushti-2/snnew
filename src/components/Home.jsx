const Home = ({ dark }) => {
  const whatsappNumber = "919222220453";

  const message =
    "Hello Specific Net, I would like to check broadband availability in my area.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section
      id="home"
      className={`flex min-h-screen items-center transition-colors duration-300 ${
        dark ? "bg-black text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-5 px-6 py-8 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-12">

        {/* Hero Text */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <p className="mb-4 text-sm font-bold tracking-wide text-blue-600">
            FIBER BROADBAND IN DOMBIVLI
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Fast, Reliable
            <span className="block text-[#0865B8]">
              Fiber Internet.
            </span>
          </h1>

          <p
            className={`mt-6 max-w-lg text-lg leading-relaxed ${
              dark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            High-speed FTTH broadband for your home and
            business. Enjoy streaming, gaming and working
            online with dedicated local support.
          </p>

          {/* Starting Price */}
          <p className="mt-6 text-lg font-semibold">
            Plans starting from{" "}
            <span className="text-2xl font-bold text-[#0865B8]">
              ₹450/month
            </span>
          </p>

          <p
            className={`mt-2 text-xs ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Installation charges apply. See plan details.
          </p>

          
          {/* Call to Action Buttons */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#0865B8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#064675] sm:w-auto"
            >
              Check Availability
            </a>

            <a
              href="#plans"
              className={`inline-flex min-h-[50px] w-full items-center justify-center whitespace-nowrap rounded-lg border px-5 py-3 text-sm font-semibold transition-colors sm:w-auto ${
                dark
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              View Plans
            </a>

            <a
              href="/?page=customer-care"
              className={`inline-flex min-h-[50px] w-full items-center justify-center whitespace-nowrap rounded-lg border px-5 py-3 text-sm font-semibold transition-colors sm:w-auto ${
                dark
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              Customer Care
            </a>
          </div>

          {/* Service Highlights */}
          <p
            className={`mt-8 text-sm font-medium ${
              dark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            FTTH Broadband • Local Support • Home & Business
          </p>
        </div>

        {/* Original Videos — Unchanged Assets */}
        <div className="flex w-full items-center justify-center">
          <video
            key={dark ? "dark" : "light"}
            autoPlay
            loop
            muted
            playsInline
            className="h-auto w-full max-w-[650px] object-contain transition-opacity duration-500"
          >
            <source
              src={dark ? "/photo1.mp4" : "/photo2.mp4"}
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </section>
  );
};

export default Home;
