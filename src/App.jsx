import { useState, useEffect } from "react";

import Notification from "./components/Notification";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import TrustStats from "./components/TrustStats";
import About from "./components/About";
import Services from "./components/Services";
import Plans from "./components/Plans";
import Coverage from "./components/Coverage";
import Testimonials from "./components/Testimonials";
import CustomerCare, { CustomerCarePreview } from "./components/CustomerCare";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import TandC from "./components/TandC";
import Footer from "./components/Footer";

const App = () => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark((currentTheme) => !currentTheme);
  };

  useEffect(() => {
    const isCarePage =
      new URLSearchParams(window.location.search).get("page") ===
      "customer-care";

    const title = isCarePage
      ? "Customer Care & Grievance Redressal | Specific Net"
      : "Specific Net | Fiber Broadband Plans in Dombivli";

    const description = isCarePage
      ? "Contact Specific Net Customer Care, learn how to register broadband complaints and find Appellate Authority contact details."
      : "Explore Specific Net FTTH fiber broadband plans in Dombivli. Compare internet speeds, check local availability and contact our team for support.";

    const pageUrl = isCarePage
      ? "https://specificnet.com/?page=customer-care"
      : "https://specificnet.com/";

    document.title = title;

    const descriptionMeta =
      document.querySelector('meta[name="description"]');

    if (descriptionMeta) {
      descriptionMeta.setAttribute("content", description);
    }

    // Create one canonical link for the current page.
    let canonical =
      document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", pageUrl);

    // Update social metadata for the current view.
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);

    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);

    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", pageUrl);
  }, []);


  const isCustomerCarePage =
    new URLSearchParams(window.location.search).get("page") ===
    "customer-care";

  if (isCustomerCarePage) {
    return (
      <CustomerCare
        dark={dark}
        toggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div
      className={`transition-colors duration-300 ${
        dark ? "bg-black" : "bg-white"
      }`}
    >
      <Notification />

      <Navbar
        dark={dark}
        toggleTheme={toggleTheme}
      />

      <div className="min-h-screen">
        <Home dark={dark} />
      </div>

      {/* Trust Strip */}
      <TrustStats dark={dark} />

      <div className="min-h-screen">
        <Plans dark={dark} />
      </div>

      {/* Broadband Coverage */}
      <Coverage dark={dark} />

      {/* Why Specific Net */}
      <Services dark={dark} />

      {/* About Specific Net */}
      <About dark={dark} />

      {/* Customer Reviews */}
      <Testimonials dark={dark} />

      {/* Customer Care & Grievance */}
      <CustomerCarePreview dark={dark} />

      <Contact dark={dark} />

      {/* Frequently Asked Questions */}
      <FAQ dark={dark} />

      <TandC dark={dark} />

      <Footer />
    </div>
  );
};

export default App;