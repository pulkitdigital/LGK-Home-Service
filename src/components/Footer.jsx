import { Link } from "react-router-dom";
import { FiPhone, FiMapPin } from "react-icons/fi";
import { generalLink } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <img
              src="/favicon.webp"
              alt="LGK Home Service"
              className="h-9 w-9 object-contain"
            />
            <p className="font-display text-xl font-bold">
              LGK <span className="text-brand-green">Home Service</span>
            </p>
          </div>
          <p className="text-sm text-blue-100 leading-relaxed mb-4 max-w-sm">
            Trusted home service partner for AC, Fridge, Washing Machine,
            Electrician and Beauty needs. Verified technicians, transparent
            pricing, doorstep service — booked in one WhatsApp message.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Verified Technicians", "Quick Response", "Doorstep Service"].map(
              (badge) => (
                <span
                  key={badge}
                  className="text-xs bg-white/10 text-white px-3 py-1 rounded-full"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="font-semibold text-sm uppercase tracking-widest mb-4 text-brand-orange">
            Quick Links
          </p>
          <ul className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/services", label: "Services" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm text-blue-100 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-semibold text-sm uppercase tracking-widest mb-4 text-brand-orange">
            Contact Us
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={generalLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-blue-100 hover:text-white transition-colors"
              >
                <FiPhone size={15} className="shrink-0" />
                +91 91964 24320
              </a>
            </li>
            <li className="flex items-start gap-2 text-sm text-blue-100">
              <FiMapPin size={15} className="mt-0.5 shrink-0" />
              Serving your city and nearby areas — update with exact service area
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-100">
          <p>
            © {new Date().getFullYear()} LGK Home Service. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-1">
            <p>Created by</p>
            <a
              href="https://bebeyond.digital"
              target="_blank"
              rel="noreferrer"
              className="text-brand-orange hover:text-white transition-colors"
            >
              Bebeyond
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
