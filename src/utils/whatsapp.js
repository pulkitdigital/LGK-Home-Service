const NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

export function getWhatsAppLink(message = '') {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${NUMBER}?text=${encoded}`
}

// Booking link for a specific category + sub-service (e.g. "AC Service" > "AC Gas Filling")
export function bookingLink(categoryName, subService) {
  return getWhatsAppLink(
    `Hi LGK Home Service! I want to book: ${categoryName} - ${subService}. Please share your available slots.`
  )
}

// Booking link for just a category (used on cards before sub-service is picked)
export function categoryLink(categoryName) {
  return getWhatsAppLink(
    `Hi LGK Home Service! I need ${categoryName}. Please share the services you offer and pricing.`
  )
}

export function generalLink() {
  return getWhatsAppLink(
    `Namaste LGK Home Service! I need help with a home service booking. Please guide me.`
  )
}
