import { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { FiList } from 'react-icons/fi'
import { categoryLink } from '../utils/whatsapp'
import Modal from './Modal'
import SubServiceList from './SubServiceList'

export default function ServiceCard({ service }) {
  const [open, setOpen] = useState(false)
  const { name, emoji, description, tag, subServices } = service

  return (
    <>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col">
        <div className="p-5 flex flex-col h-full">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-brand-navy-light h-14 w-14 rounded-xl flex items-center justify-center text-3xl shrink-0">
              {emoji}
            </div>
            {tag && (
              <span className="bg-brand-orange text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                {tag}
              </span>
            )}
          </div>

          <h3 className="font-display text-brand-navy font-semibold text-lg leading-snug mb-1.5">
            {name}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{description}</p>

          <div className="flex items-center gap-2 mt-auto">
            <a
              href={categoryLink(name)}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white text-sm font-semibold px-3 py-2.5 rounded-full transition-colors"
            >
              <FaWhatsapp size={16} />
              Book Now
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center justify-center gap-1.5 border border-gray-200 hover:border-brand-navy hover:bg-brand-navy-light text-gray-600 hover:text-brand-navy text-sm font-medium px-3.5 py-2.5 rounded-full transition-colors shrink-0"
            >
              <FiList size={15} />
              {subServices.length}
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={name}
        subtitle={`${subServices.length} services available — tap any to book on WhatsApp`}
      >
        <SubServiceList categoryName={name} subServices={subServices} />
      </Modal>
    </>
  )
}