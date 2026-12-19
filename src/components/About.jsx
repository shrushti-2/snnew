
const About = ({ dark }) => {
  return (
    <section
      id="aboutus"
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
            About Specific Net
          </h2>

          <p
            className={`mt-3 text-sm sm:text-base ${
              dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Connecting homes and businesses with fiber broadband.
          </p>
        </div>

        {/* Image and Company Information */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Original Specific Net Team Photo */}
          <div className="flex justify-center">
            <img
              src="/img2.jpg"
              alt="Specific Net team outside the company office"
              width="6112"
              height="4456"
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-xl rounded-2xl object-contain shadow-md"
            />
          </div>

          {/* Company Description */}
          <div className="text-center lg:text-left">

            <h3 className="text-2xl font-extrabold text-[#0865B8] sm:text-3xl">
              Fast. Reliable. Affordable.
            </h3>

            <p
              className={`mt-5 text-sm leading-7 sm:text-base ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              At Specific Net, we focus on providing fast,
              reliable and affordable internet connectivity
              for homes and businesses.
            </p>

            <p
              className={`mt-4 text-sm leading-7 sm:text-base ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Through Fiber-to-the-Home (FTTH) technology,
              we offer broadband plans suited to everyday
              internet needs.
            </p>

            {/* Internet Usage */}
            <div className="mt-6">
              <h4 className="text-center text-lg font-bold">
                Internet for your everyday needs
              </h4>

              <ul className="mx-auto mt-5 grid max-w-2xl grid-cols-2 gap-x-4 gap-y-5 text-center">
                <li className="flex items-center justify-center gap-2">
                  <span aria-hidden="true">📺</span>
                  <span>Streaming and entertainment</span>
                </li>

                <li className="flex items-center justify-center gap-2">
                  <span aria-hidden="true">🎮</span>
                  <span>Online gaming and browsing</span>
                </li>

                <li className="flex items-center justify-center gap-2">
                  <span aria-hidden="true">💼</span>
                  <span>Work from home and video calls</span>
                </li>

                <li className="flex items-center justify-center gap-2">
                  <span aria-hidden="true">📚</span>
                  <span>Online learning and education</span>
                </li>
              </ul>
            </div>

            {/* Customer Support */}
            <p
              className={`mt-6 text-sm leading-7 sm:text-base ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Our local customer care team assists with
              new connections, technical issues and
              billing-related enquiries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
