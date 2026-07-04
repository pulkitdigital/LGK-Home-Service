import { FaWhatsapp } from 'react-icons/fa'
import { bookingLink } from '../utils/whatsapp'

export default function SubServiceList({ categoryName, subServices }) {
  return (
    <ul className="flex flex-col gap-2">
      {subServices.map((sub) => (
        <li key={sub}>
          <a
            href={bookingLink(categoryName, sub)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 bg-white border border-gray-100 hover:border-brand-green hover:bg-brand-green-light rounded-xl px-4 py-2.5 text-sm text-gray-700 font-medium transition-colors group"
          >
            <span>{sub}</span>
            <FaWhatsapp
              size={16}
              className="text-brand-green shrink-0 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
