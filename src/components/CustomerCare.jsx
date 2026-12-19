
import { useState } from "react";

import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

// Details from Specific Net's grievance document
const contact = {
  phone: "9222220453",
  escalation: "9004459776",
  email: "support.specificnet@gmail.com",
  hours: "10:00 AM – 6:30 PM",
  address:
    "03, Sharda Smruti, Gograswadi, Dombivli East, Thane, Maharashtra – 421201",

  appellatePhone: "9321486681",
  appellateEmail: "appellate.specific@gmail.com",
  appellateHours: "10:30 AM – 2:30 PM",
  appellateAddress:
    "8, Nilesh Bhuwan, Gograswadi, Near Hotel Amantran, Dombivli East, Thane – 421201",
  appellateNames:
    "Mr. Amit D (Assistant AA), Ms. Pari K (Lead AA), Mr. Akshay P (Manager – AA)",
};

// Company-stated timelines from the supplied document.
// These must be confirmed before public deployment.
const timelines = [
  {
    service: ["Service request", "सेवा अनुरोध", "सेवा विनंती"],
    response: "4 hours",
    resolution: "48 hours",
  },
  {
    service: ["Connectivity", "कनेक्टिविटी", "कनेक्टिव्हिटी"],
    response: "4 hours",
    resolution: "48 hours",
  },
  {
    service: ["Billing", "बिलिंग", "बिलिंग"],
    response: "4 hours",
    resolution: "48 hours",
  },
  {
    service: ["Installation", "इंस्टॉलेशन", "इन्स्टॉलेशन"],
    response: "2 working days",
    resolution: "7 working days",
  },
];

const translations = {
  en: {
    title: "Customer Care & Grievance Redressal",
    description:
      "Get support for broadband services, register complaints and find escalation information.",
    customerCare: "Customer Care",
    complaintCentre: "Complaint Centre",
    appellate: "Appellate Authority",
    workingHours: "Working hours",
    address: "Office address",
    email: "Email",
    escalation: "Escalation contact",
    call: "Call Customer Care",
    sendEmail: "Email a Complaint",
    procedure: "How to Lodge a Complaint",
    steps: [
      "Contact the Specific Net Customer Care team by phone or email.",
      "Provide your name, User ID, registered mobile number, service address and complaint details.",
      "Request and retain the complaint reference or docket number issued by the team.",
      "Use the reference number when following up on your complaint.",
    ],
    timelines: "Complaint Response & Resolution Targets",
    service: "Service",
    response: "Response",
    resolution: "Resolution",
    timelineNote:
      "These are company-stated targets from the supplied document, pending confirmation against current operational and regulatory requirements.",
    appealIntro:
      "If your complaint has not been resolved satisfactorily, you may approach the Appellate Authority.",
    appealNote:
      "Under the 2026 TRAI amendment, appeals are ordinarily filed within 15 days after the applicable complaint-redressal deadline. The Appellate Authority must decide within 15 days of receiving the appeal.",
    appealEmail: "Email an Appeal",
    docketNote:
      "Sending an email opens an enquiry; a reference number must be issued by the complaint-management team. This page does not automatically register or track complaints.",
    back: "Back to Home",
    fullDetails: "View Customer Care Details",
    homeIntro:
      "Need assistance with your broadband connection, billing or an unresolved complaint?",
  },
  hi: {
    title: "ग्राहक सेवा एवं शिकायत निवारण",
    description:
      "ब्रॉडबैंड सहायता, शिकायत दर्ज करने की प्रक्रिया और अपील की जानकारी प्राप्त करें।",
    customerCare: "ग्राहक सेवा",
    complaintCentre: "शिकायत केंद्र",
    appellate: "अपीलीय प्राधिकारी",
    workingHours: "कार्य समय",
    address: "कार्यालय का पता",
    email: "ईमेल",
    escalation: "शिकायत आगे बढ़ाने हेतु संपर्क",
    call: "ग्राहक सेवा को कॉल करें",
    sendEmail: "शिकायत ईमेल करें",
    procedure: "शिकायत कैसे दर्ज करें",
    steps: [
      "फोन या ईमेल के माध्यम से Specific Net ग्राहक सेवा से संपर्क करें।",
      "अपना नाम, यूज़र आईडी, पंजीकृत मोबाइल नंबर, सेवा का पता और शिकायत का विवरण दें।",
      "टीम द्वारा जारी शिकायत संदर्भ या डॉकेट नंबर प्राप्त करके सुरक्षित रखें।",
      "शिकायत की स्थिति जानने के लिए संदर्भ नंबर का उपयोग करें।",
    ],
    timelines: "शिकायत पर प्रतिक्रिया और समाधान का समय",
    service: "सेवा",
    response: "प्रतिक्रिया",
    resolution: "समाधान",
    timelineNote:
      "ये कंपनी के दस्तावेज़ में दी गई समय-सीमाएं हैं। प्रकाशित करने से पहले इनकी पुष्टि आवश्यक है।",
    appealIntro:
      "यदि शिकायत का समाधान संतोषजनक नहीं है, तो आप अपीलीय प्राधिकारी से संपर्क कर सकते हैं।",
    appealNote:
      "TRAI के 2026 संशोधन के अनुसार, सामान्यतः लागू शिकायत-निवारण समयसीमा समाप्त होने के 15 दिनों के भीतर अपील की जा सकती है। अपील प्राप्त होने के 15 दिनों के भीतर निर्णय दिया जाना चाहिए।",
    appealEmail: "अपील ईमेल करें",
    docketNote:
      "ईमेल भेजने से शिकायत अपने आप पंजीकृत नहीं होती। शिकायत टीम से संदर्भ नंबर प्राप्त करें।",
    back: "होम पेज पर जाएं",
    fullDetails: "ग्राहक सेवा विवरण देखें",
    homeIntro:
      "ब्रॉडबैंड, बिलिंग या लंबित शिकायत में सहायता चाहिए?",
  },
  mr: {
    title: "ग्राहक सेवा आणि तक्रार निवारण",
    description:
      "ब्रॉडबँड सेवा, तक्रार नोंदणी आणि अपीलसंबंधी माहिती मिळवा.",
    customerCare: "ग्राहक सेवा",
    complaintCentre: "तक्रार केंद्र",
    appellate: "अपीलीय प्राधिकरण",
    workingHours: "कामकाजाची वेळ",
    address: "कार्यालयाचा पत्ता",
    email: "ईमेल",
    escalation: "तक्रार पुढे नेण्यासाठी संपर्क",
    call: "ग्राहक सेवेला कॉल करा",
    sendEmail: "तक्रार ईमेल करा",
    procedure: "तक्रार कशी नोंदवावी",
    steps: [
      "फोन किंवा ईमेलद्वारे Specific Net ग्राहक सेवेशी संपर्क साधा.",
      "आपले नाव, यूजर आयडी, नोंदणीकृत मोबाईल नंबर, सेवेचा पत्ता आणि तक्रारीचा तपशील द्या.",
      "टीमने दिलेला तक्रार संदर्भ किंवा डॉकेट क्रमांक नोंदवून ठेवा.",
      "तक्रारीची स्थिती जाणून घेण्यासाठी संदर्भ क्रमांक वापरा.",
    ],
    timelines: "तक्रारीला प्रतिसाद आणि निराकरणाची वेळ",
    service: "सेवा",
    response: "प्रतिसाद",
    resolution: "निराकरण",
    timelineNote:
      "ही कंपनीच्या दस्तऐवजात दिलेली वेळमर्यादा आहे. प्रसिद्ध करण्यापूर्वी सध्याच्या नियमांनुसार पडताळणी आवश्यक आहे.",
    appealIntro:
      "तक्रारीचे निराकरण समाधानकारक न झाल्यास अपीलीय प्राधिकरणाशी संपर्क साधू शकता.",
    appealNote:
      "TRAI च्या 2026 सुधारित नियमानुसार, लागू तक्रार निवारणाची मुदत संपल्यानंतर साधारणतः 15 दिवसांच्या आत अपील करता येते. अपील प्राप्त झाल्यानंतर 15 दिवसांच्या आत निर्णय देणे आवश्यक आहे.",
    appealEmail: "अपील ईमेल करा",
    docketNote:
      "ईमेल पाठवल्याने तक्रार आपोआप नोंदवली जात नाही. तक्रार टीमकडून संदर्भ क्रमांक घ्या.",
    back: "मुख्यपृष्ठावर जा",
    fullDetails: "ग्राहक सेवेची संपूर्ण माहिती",
    homeIntro:
      "ब्रॉडबँड, बिलिंग किंवा प्रलंबित तक्रारीसाठी मदत हवी आहे?",
  },
};

const CUSTOMER_CARE_URL = "/?page=customer-care";

// Compact section displayed on homepage
export const CustomerCarePreview = ({ dark }) => {
  return (
    <section
      id="customer-care"
      className={`scroll-mt-24 px-6 py-16 lg:px-10 ${
        dark
          ? "bg-slate-900 text-white"
          : "bg-blue-50 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Customer Care
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base">
          Need assistance with your broadband connection,
          billing or an unresolved complaint?
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div
            className={`rounded-2xl border p-6 ${
              dark
                ? "border-slate-700 bg-slate-800"
                : "border-blue-100 bg-white"
            }`}
          >
            <PhoneIcon className="mx-auto h-7 w-7 text-[#0865B8]" />

            <h3 className="mt-3 text-lg font-bold">
              Complaint Centre
            </h3>

            <a
              href={`tel:+91${contact.phone}`}
              className="mt-3 inline-block font-semibold text-blue-500 hover:underline"
            >
              +91 {contact.phone}
            </a>

            <p className="mt-2 text-sm opacity-75">
              {contact.hours}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              dark
                ? "border-slate-700 bg-slate-800"
                : "border-blue-100 bg-white"
            }`}
          >
            <EnvelopeIcon className="mx-auto h-7 w-7 text-[#0865B8]" />

            <h3 className="mt-3 text-lg font-bold">
              Appellate Authority
            </h3>

            <a
              href={`mailto:${contact.appellateEmail}`}
              className="mt-3 inline-block break-all text-sm font-semibold text-blue-500 hover:underline"
            >
              {contact.appellateEmail}
            </a>

            <p className="mt-2 text-sm opacity-75">
              For unresolved complaints
            </p>
          </div>
        </div>

        <a
          href={CUSTOMER_CARE_URL}
          className="mt-8 inline-flex rounded-xl bg-[#0865B8] px-6 py-3 font-bold text-white hover:bg-blue-700"
        >
          View Customer Care Details
        </a>
      </div>
    </section>
  );
};

// Dedicated Customer Care page
const CustomerCare = ({ dark, toggleTheme }) => {
  const [language, setLanguage] = useState("en");

  const content = translations[language];
  const languageIndex = ["en", "hi", "mr"].indexOf(language);

  const complaintBody = [
    "Customer Name:",
    "User ID:",
    "Registered Mobile Number:",
    "Service Address:",
    "Complaint Details:",
  ].join("\n");

  const complaintEmailUrl =
    `mailto:${contact.email}?subject=Broadband%20Complaint%20-%20Specific%20Net&body=${encodeURIComponent(complaintBody)}`;

  const appealEmailUrl =
    `mailto:${contact.appellateEmail}?subject=Complaint%20Appeal%20-%20Specific%20Net`;

  const cardStyle = dark
    ? "border-slate-700 bg-slate-900"
    : "border-blue-100 bg-white";

  return (
    <main
      lang={language === "mr" ? "mr" : language === "hi" ? "hi" : "en"}
      className={`min-h-screen px-5 py-8 sm:px-8 ${
        dark
          ? "bg-black text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-500"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            {content.back}
          </a>

          <div className="flex items-center gap-2">
            {[
              ["en", "English"],
              ["hi", "हिन्दी"],
              ["mr", "मराठी"],
            ].map(([code, label]) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                aria-pressed={language === code}
                className={`rounded-lg px-3 py-2 text-xs font-bold ${
                  language === code
                    ? "bg-[#0865B8] text-white"
                    : dark
                    ? "bg-slate-800 text-white"
                    : "bg-white text-slate-700"
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border px-3 py-2 text-xs"
              aria-label="Toggle dark mode"
            >
              ◐
            </button>
          </div>
        </header>

        {/* Page Title */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {content.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 opacity-75">
            {content.description}
          </p>
        </div>

        {/* Customer Care and Complaint Centre */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <section className={`rounded-2xl border p-6 ${cardStyle}`}>
            <PhoneIcon className="mb-4 h-8 w-8 text-[#0865B8]" />

            <h2 className="text-xl font-bold">
              {content.customerCare}
            </h2>

            <a
              href={`tel:+91${contact.phone}`}
              className="mt-4 block font-bold text-blue-500 hover:underline"
            >
              +91 {contact.phone}
            </a>

            <p className="mt-3 text-sm">
              {content.workingHours}: {contact.hours}
            </p>

            <p className="mt-2 text-sm">
              {content.escalation}:{" "}
              <a
                href={`tel:+91${contact.escalation}`}
                className="font-semibold text-blue-500"
              >
                +91 {contact.escalation}
              </a>
            </p>

            <a
              href={`tel:+91${contact.phone}`}
              className="mt-6 inline-block rounded-lg bg-[#0865B8] px-5 py-3 text-sm font-bold text-white"
            >
              {content.call}
            </a>
          </section>

          <section className={`rounded-2xl border p-6 ${cardStyle}`}>
            <EnvelopeIcon className="mb-4 h-8 w-8 text-[#0865B8]" />

            <h2 className="text-xl font-bold">
              {content.complaintCentre}
            </h2>

            <a
              href={`mailto:${contact.email}`}
              className="mt-4 block break-all text-sm font-semibold text-blue-500 hover:underline"
            >
              {contact.email}
            </a>

            <p className="mt-4 flex gap-2 text-sm leading-6">
              <MapPinIcon className="h-5 w-5 shrink-0 text-[#0865B8]" />
              {contact.address}
            </p>

            <a
              href={complaintEmailUrl}
              className="mt-6 inline-block rounded-lg bg-[#0865B8] px-5 py-3 text-sm font-bold text-white"
            >
              {content.sendEmail}
            </a>
          </section>
        </div>

        {/* Complaint Procedure */}
        <section className={`mt-6 rounded-2xl border p-6 ${cardStyle}`}>
          <h2 className="text-xl font-bold">
            {content.procedure}
          </h2>

          <ol className="mt-5 list-decimal space-y-4 pl-5 text-sm leading-7">
            {content.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <p className="mt-5 text-xs leading-6 opacity-70">
            {content.docketNote}
          </p>
        </section>

        {/* Complaint Response Timelines */}
        <section className={`mt-6 rounded-2xl border p-6 ${cardStyle}`}>
          <h2 className="text-xl font-bold">
            {content.timelines}
          </h2>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-400/30">
                  <th className="px-3 py-3">{content.service}</th>
                  <th className="px-3 py-3">{content.response}</th>
                  <th className="px-3 py-3">{content.resolution}</th>
                </tr>
              </thead>

              <tbody>
                {timelines.map((item) => (
                  <tr
                    key={item.service[0]}
                    className="border-b border-slate-400/20"
                  >
                    <td className="px-3 py-3">
                      {item.service[languageIndex]}
                    </td>
                    <td className="px-3 py-3">
                      {item.response}
                    </td>
                    <td className="px-3 py-3">
                      {item.resolution}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-6 opacity-70">
            {content.timelineNote}
          </p>
        </section>

        {/* Appellate Authority */}
        <section className={`mt-6 rounded-2xl border p-6 ${cardStyle}`}>
          <h2 className="text-xl font-bold">
            {content.appellate}
          </h2>

          <p className="mt-4 text-sm leading-7">
            {content.appealIntro}
          </p>

          <p className="mt-3 text-sm leading-7">
            {content.appealNote}
          </p>

          <div className="mt-5 space-y-3 text-sm leading-7">
            <p>{contact.appellateNames}</p>

            <p>
              <a
                href={`tel:+91${contact.appellatePhone}`}
                className="font-semibold text-blue-500"
              >
                +91 {contact.appellatePhone}
              </a>
            </p>

            <p>
              <a
                href={`mailto:${contact.appellateEmail}`}
                className="break-all font-semibold text-blue-500"
              >
                {contact.appellateEmail}
              </a>
            </p>

            <p>
              {content.workingHours}: {contact.appellateHours}
            </p>

            <p>
              {content.address}: {contact.appellateAddress}
            </p>
          </div>

          <a
            href={appealEmailUrl}
            className="mt-6 inline-block rounded-lg bg-[#0865B8] px-5 py-3 text-sm font-bold text-white"
          >
            {content.appealEmail}
          </a>
        </section>

        <div className="mt-10 text-center">
          <a
            href="/"
            className="font-semibold text-blue-500 hover:underline"
          >
            ← {content.back}
          </a>
        </div>
      </div>
    </main>
  );
};

export default CustomerCare;
