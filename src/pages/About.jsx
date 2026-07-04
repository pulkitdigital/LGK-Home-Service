import { FiMapPin, FiPhone, FiCheck } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader'
import { generalLink } from '../utils/whatsapp'

const whyUs = [
  'Verified and trained technicians for every service category',
  'Transparent pricing — no hidden charges after the job is done',
  'Same-day and next-day slots available',
  '5 service categories under one roof: AC, Fridge, Washing Machine, Electrician, Beauty',
  'Simple WhatsApp booking — no app download needed',
  'Genuine spare parts and quality products used',
  'Doorstep service across the city',
  'Consistent service quality on every visit',
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy-light via-white to-white py-14 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

          <div className="flex-1">
            <SectionHeader
              eyebrow="Who We Are"
              title="About LGK Home Service"
              subtitle="A trusted home service partner for AC, Fridge, Washing Machine, Electrician and Beauty needs."
            />
            <p className="text-gray-500 text-sm leading-relaxed mt-4">
              LGK Home Service connects households with verified technicians and
              beauticians for everyday repair, maintenance and improvement needs.
              From a leaking AC to a bridal makeup booking, everything is handled
              through one simple WhatsApp conversation.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mt-3">
              Our promise is simple — Repair, Maintain, Improve. We work with
              trained professionals across every category, keep pricing
              transparent, and aim to get a technician to your door the same day
              you message us.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {['Same-Day Service', 'Verified Technicians', 'Transparent Pricing', 'WhatsApp Booking'].map((badge) => (
                <span
                  key={badge}
                  className="text-xs bg-brand-navy-light text-brand-navy px-3 py-1.5 rounded-full font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center gap-4 border border-gray-100 w-full max-w-xs">
              <img
                src="/logo.webp"
                alt="LGK Home Service"
                className="h-28 w-28 object-contain"
              />
              <p className="font-display text-xl font-bold text-brand-navy text-center">
                LGK Home Service
              </p>
              <p className="text-gray-400 text-xs text-center">
                Repair · Maintain · Improve
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Why Customers Trust Us"
          subtitle="Verified technicians, transparent pricing and quick response — everything a household needs."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {whyUs.map((point) => (
            <div
              key={point}
              className="flex items-start gap-3 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <div className="bg-brand-green-light p-2 rounded-full shrink-0">
                <FiCheck size={16} className="text-brand-green" />
              </div>
              <p className="text-gray-700 text-sm font-medium leading-snug">{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Coverage */}
      <section className="bg-brand-navy py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3">
            Coverage
          </p>
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            We Serve Across the City
          </h2>
          <p className="text-blue-100 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Doorstep technicians and beauticians available across all major
            areas — update this list with your exact service zones.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Civil Lines', 'Tagore Town', 'Katra', 'Georgetown', 'Naini', 'Jhunsi', 'Allahpur', 'Colonelganj', '& More'].map((area) => (
              <span
                key={area}
                className="bg-white/10 text-white text-xs font-medium px-4 py-2 rounded-full"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-brand-navy-light py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            eyebrow="Reach Us"
            title="Book Anytime on WhatsApp"
            subtitle="Message us your service and area — we'll take it from there."
            center
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="bg-brand-navy-light p-3 rounded-xl shrink-0">
                <FiPhone size={20} className="text-brand-navy" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm mb-1">Call / WhatsApp</p>
                <a
                  href={generalLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-navy text-sm font-medium hover:underline"
                >
                  +91 96424 320XX
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="bg-brand-navy-light p-3 rounded-xl shrink-0">
                <FiMapPin size={20} className="text-brand-navy" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm mb-1">Service Area</p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Update with your exact base location and service radius
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy py-14 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-white mb-3">
            Need a Service Today?
          </h2>
          <p className="text-blue-100 text-sm mb-8">
            WhatsApp us your issue and we'll confirm the nearest available slot.
          </p>
          <a
            href={generalLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand-navy font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors"
          >
            <FaWhatsapp size={22} />
            Book on WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
