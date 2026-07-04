import { useState } from 'react'
import { categoryFilters, services } from '../data/services'
import ServiceCard from '../components/ServiceCard'
import SectionHeader from '../components/SectionHeader'
import { FiSearch } from 'react-icons/fi'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = services.filter((s) => {
    const matchCategory = activeCategory === 'All' || s.name === activeCategory
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.subServices.some((sub) => sub.toLowerCase().includes(search.toLowerCase()))
    return matchCategory && matchSearch
  })

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-brand-navy-light via-white to-white py-12 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            eyebrow="Our Services"
            title="All Home Services"
            subtitle="Search by problem or browse by category — every service books directly on WhatsApp."
          />

          {/* Search Bar */}
          <div className="relative max-w-md mt-6">
            <FiSearch
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search a service (e.g. gas filling, wiring)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition"
            />
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="max-w-6xl mx-auto px-4 py-12">

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categoryFilters.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                activeCategory === cat
                  ? 'bg-brand-navy text-white border-brand-navy'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-navy hover:text-brand-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <p className="text-sm text-gray-400 mb-6">
          {filtered.length} service categor{filtered.length !== 1 ? 'ies' : 'y'} found
          {activeCategory !== 'All' && (
            <span className="ml-1">
              in <span className="text-brand-navy font-medium">{activeCategory}</span>
            </span>
          )}
        </p>

        {/* Service Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🛠️</p>
            <p className="font-display text-xl font-semibold text-brand-navy mb-2">
              No services found
            </p>
            <p className="text-gray-400 text-sm mb-6">
              Try a different category or search term.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All')
                setSearch('')
              }}
              className="px-6 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-full hover:bg-brand-navy-dark transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}
