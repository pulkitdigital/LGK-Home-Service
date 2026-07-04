import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight, FiStar, FiClock, FiShield, FiUserCheck } from 'react-icons/fi'
import { generalLink } from '../utils/whatsapp'
import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'
import SectionHeader from '../components/SectionHeader'

const features = [
  {
    icon: <FiClock size={24} />,
    title: 'Quick Response',
    desc: 'Message on WhatsApp and get a technician assigned the same day.',
  },
  {
    icon: <FiUserCheck size={24} />,
    title: 'Verified Technicians',
    desc: 'Trained and background-checked professionals for every service.',
  },
  {
    icon: <FiShield size={24} />,
    title: 'Transparent Pricing',
    desc: 'No hidden charges — you know the cost before work begins.',
  },
]

const testimonials = [
  {
    name: 'Ankit Sharma',
    location: 'Civil Lines',
    text: 'AC gas filling ka kaam bilkul time pe ho gaya. Technician bahut polite tha aur pricing bhi clear thi. WhatsApp pe booking karna sabse easy laga.',
    stars: 5,
  },
  {
    name: 'Priya Gupta',
    location: 'Tagore Town',
    text: 'Washing machine 2 din se kharab thi, LGK team ne same day fix kar diya. General service bhi karwa liya saath me. Highly recommend.',
    stars: 5,
  },
  {
    name: 'Rekha Devi',
    location: 'Katra',
    text: 'Beauty service ghar pe hi book kar liya, beautician time pe aa gayi aur kaam bahut accha tha. Ab har mahine yahi se book karti hoon.',
    stars: 5,
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy-light via-white to-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
              Home Service, Booked in One Message
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy leading-tight mb-5">
              Repair. Maintain.
              <span className="text-brand-green block">Improve — At Your Door.</span>
            </h1>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-4 max-w-lg">
              AC, Fridge, Washing Machine, Electrician and Beauty services —
              all handled by verified technicians, booked directly on WhatsApp.
            </p>
            <p className="text-gray-400 text-sm mb-8 max-w-lg">
              ⚡ Same-day service · 🛠️ Verified technicians · 💬 Book on WhatsApp
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a
                href={generalLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <FaWhatsapp size={20} />
                Book on WhatsApp
              </a>
              <Link
                to="/services"
                className="flex items-center justify-center gap-2 border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                View All Services
                <FiArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Logo Card */}
          <div className="flex-1 flex justify-center">
            <div className="bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center gap-4 border border-gray-100">
              <img
                src="/logo.webp"
                alt="LGK Home Service"
                className="h-36 w-36 object-contain"
              />
              <p className="font-display text-2xl font-bold text-brand-navy text-center">
                LGK Home Service
              </p>
              <p className="text-gray-400 text-sm text-center">
                Repair · Maintain · Improve
              </p>
              <div className="flex flex-col gap-1 text-center">
                <span className="text-xs bg-brand-orange-light text-brand-orange px-3 py-1 rounded-full font-medium">
                  ⚡ Same-Day Service Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-brand-navy py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4 text-white">
              <div className="bg-white/10 p-3 rounded-xl shrink-0">{f.icon}</div>
              <div>
                <p className="font-semibold text-base">{f.title}</p>
                <p className="text-blue-100 text-sm mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            eyebrow="What We Offer"
            title="Our Services"
            subtitle="Choose a category, pick your issue, and book directly on WhatsApp."
          />
          <Link
            to="/services"
            className="hidden md:flex items-center gap-1 text-brand-navy text-sm font-semibold hover:underline"
          >
            View All <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border-2 border-brand-navy text-brand-navy font-semibold px-6 py-2.5 rounded-full hover:bg-brand-navy hover:text-white transition-colors"
          >
            View All Services <FiArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-navy-light py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            eyebrow="Happy Customers"
            title="What Our Customers Say"
            center
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <FiStar
                      key={i}
                      size={16}
                      className="text-yellow-400"
                      style={{ fill: '#FACC15' }}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-brand-navy text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-navy py-14 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Need a Technician Today?
          </h2>
          <p className="text-blue-100 text-base mb-8">
            Message us on WhatsApp with your issue — we'll confirm a slot and send a verified technician.
          </p>
          <a
            href={generalLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-8 py-3.5 rounded-full transition-colors text-base"
          >
            <FaWhatsapp size={22} />
            Book on WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
