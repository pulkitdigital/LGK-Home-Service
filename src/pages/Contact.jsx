import { FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeader from "../components/SectionHeader";
import { generalLink, getWhatsAppLink } from "../utils/whatsapp";

const quickMessages = [
  { label: '❄️ AC service booking', message: 'Hi LGK Home Service! I need AC service. Please share available slots and pricing.' },
  { label: '🧊 Fridge repair', message: 'Hi LGK Home Service! My fridge needs repair. Please send a technician.' },
  { label: '🌀 Washing machine repair', message: 'Hi LGK Home Service! My washing machine needs repair. Please share details.' },
  { label: '💡 Electrician service', message: 'Hi LGK Home Service! I need an electrician for home repair work.' },
  { label: '💅 Beauty service at home', message: 'Hi LGK Home Service! I want to book a beauty service at home. Please share details.' },
]

const contactDetails = [
  {
    icon: <FiPhone size={22} />,
    label: "Phone / WhatsApp",
    value: "+91 91964 24320",
    href: generalLink(),
    external: true,
  },
  {
    icon: <FiMapPin size={22} />,
    label: "Service Area",
    value: "Update with your exact base location and coverage area",
    href: null,
    external: false,
  },
  {
    icon: <FiClock size={22} />,
    label: "Service Hours",
    value: "Mon – Sat: 9:00 AM – 8:00 PM\nSunday: 10:00 AM – 6:00 PM",
    href: null,
    external: false,
  },
];

export default function Contact() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-brand-navy-light via-white to-white py-14 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Contact Us"
            subtitle="We're just a WhatsApp message away. Reach out anytime — we reply fast."
            center
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — WhatsApp CTA + Quick Messages */}
          <div>
            {/* Big WhatsApp Button */}
            <div className="bg-brand-green-light border border-green-200 rounded-3xl p-8 text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-brand-green p-5 rounded-full">
                  <FaWhatsapp size={40} className="text-white" />
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-brand-navy mb-2">
                Book on WhatsApp
              </h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Tap the button below — tell us your service and area, and
                we'll confirm a technician right away.
              </p>
              <a
                href={generalLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white font-bold px-8 py-3.5 rounded-full transition-colors text-base"
              >
                <FaWhatsapp size={20} />
                Chat Now on WhatsApp
              </a>
              <p className="text-xs text-gray-400 mt-4">+91 91964 24320</p>
            </div>

            {/* Quick Message Buttons */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                Quick Booking
              </p>
              <div className="flex flex-col gap-3">
                {quickMessages.map((qm) => (
                  <a
                    key={qm.label}
                    href={getWhatsAppLink(qm.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 bg-white border border-gray-200 hover:border-brand-green hover:bg-brand-green-light rounded-xl px-4 py-3 text-sm text-gray-700 font-medium transition-colors group"
                  >
                    <FaWhatsapp
                      size={18}
                      className="text-brand-green shrink-0 group-hover:scale-110 transition-transform"
                    />
                    {qm.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Contact Details */}
          <div>
            {/* Contact Cards */}
            <div className="flex flex-col gap-4 mb-8">
              {contactDetails.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
                >
                  <div className="bg-brand-navy-light p-3 rounded-xl shrink-0 text-brand-navy">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : "_self"}
                        rel="noreferrer"
                        className="text-gray-800 text-sm font-medium hover:text-brand-navy transition-colors leading-relaxed"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-800 text-sm font-medium leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Booking Flow Reminder */}
            <div className="bg-brand-navy rounded-2xl p-6 text-white">
              <p className="font-display font-semibold text-base mb-3">How Booking Works</p>
              <ol className="text-sm text-blue-100 leading-relaxed space-y-1.5 list-decimal list-inside">
                <li>Message us on WhatsApp</li>
                <li>Select your service category</li>
                <li>Share your details (name, mobile, address, problem)</li>
                <li>Get instant booking confirmation</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-navy py-14 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-white mb-3">
            Ready to Book a Service?
          </h2>
          <p className="text-blue-100 text-sm mb-8 leading-relaxed">
            Send us a message on WhatsApp — no app download, no waiting on calls.
          </p>
          <a
            href={generalLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-brand-navy font-bold px-7 py-3 rounded-full hover:bg-gray-50 transition-colors"
          >
            <FaWhatsapp size={20} />
            WhatsApp Us
          </a>
        </div>
      </section>
    </>
  );
}
