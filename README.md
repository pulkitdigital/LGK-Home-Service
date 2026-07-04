# LGK Home Service — Official Website

A multi-page business website for **LGK Home Service**, a home appliance & beauty service provider. Built with React + Vite + Tailwind CSS. No backend — bookings via WhatsApp chatbot flow.

---

## 🔗 Live Info

- **WhatsApp:** +91 96424320
- **Business:** LGK Home Service — Repair • Maintain • Improve
- **Services:** AC Service, Fridge Repair, Washing Machine Repair, Electrician Service, Beauty Service

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Framework |
| Vite | 5.x | Build Tool |
| Tailwind CSS | 3.x | Styling |
| React Router DOM | 6.x | Page Routing |
| React Icons | 5.x | Icons (FI + FA) |

---

## 📁 Project Structure

```
lgk-home-service/
├── public/
│   └── favicon.png               ← LGK logo (favicon)
│
├── src/
│   ├── assets/
│   │   └── services/             ← Service category images/icons
│   │       ├── ac.jpg
│   │       ├── fridge.jpg
│   │       ├── washing-machine.jpg
│   │       ├── electrician.jpg
│   │       └── beauty.jpg
│   │
│   ├── components/
│   │   ├── Navbar.jsx            ← Sticky navbar with mobile menu
│   │   ├── Model.jsx         
│   │   ├── Footer.jsx            ← Footer with links + contact
│   │   ├── WhatsAppFloat.jsx     ← Floating WhatsApp button
│   │   ├── ServiceCard.jsx       ← Reusable service category card
│   │   ├── SubServiceList.jsx    ← Reusable sub-service list (e.g. AC Installation, AC Gas Filling)
│   │   └── SectionHeader.jsx     ← Reusable section heading
│   │
│   ├── data/
│   │   └── services.js           ← All service data (category, sub-services, booking fields)
│   │
│   ├── pages/
│   │   ├── Home.jsx              ← Hero + Features + Services overview + Testimonials
│   │   ├── Services.jsx          ← All service categories with sub-services
│   │   ├── About.jsx             ← Brand story + Why us + Map
│   │   └── Contact.jsx           ← WhatsApp CTA + Quick booking messages + Map
│   │
│   ├── utils/
│   │   └── whatsapp.js           ← WhatsApp booking link generator
│   │
│   ├── App.jsx                   ← Router setup
│   ├── main.jsx                  ← Entry point
│   └── index.css                 ← Tailwind + global styles
│
├── .env                          ← WhatsApp number config
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/lgk-home-service.git
cd lgk-home-service
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variable

Create a `.env` file in the root:

```env
VITE_WHATSAPP_NUMBER=919642432000
```

> Note: confirm full 10-digit mobile number with country code before going live (91 + 10 digits).

### 4. Add service images

Place service category images in:

```
src/assets/services/ac.jpg
src/assets/services/fridge.jpg
src/assets/services/washing-machine.jpg
src/assets/services/electrician.jpg
src/assets/services/beauty.jpg
```

### 5. Add favicon/logo

Place the LGK logo at:

```
public/favicon.png
```

### 6. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder. Upload this to any hosting (Hostinger, Netlify, Vercel etc.)

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, features, service category highlights, testimonials |
| Services | `/services` | All 5 service categories with sub-services + booking CTA |
| About | `/about` | Brand story, why choose us, service area map |
| Contact | `/contact` | WhatsApp CTA, quick booking messages, contact details |

---

## 🧰 Service Categories & Sub-Services

### 1️⃣ AC Service
- AC Installation
- AC Gas Filling
- AC Repair
- AC Water Leakage
- AC Cooling Problem
- AC General Service

**Booking fields:** Name, Mobile Number, Address, AC Brand, Problem

### 2️⃣ Fridge Repair
- Cooling Problem
- Gas Filling
- Compressor Problem
- Fridge Not Starting
- Water Leakage
- General Service

**Booking fields:** Name, Mobile, Address, Fridge Brand, Problem

### 3️⃣ Washing Machine Repair
- Machine Not Starting
- Water Drain Problem
- Dryer Problem
- Noise Problem
- Automatic Machine Repair
- General Service

**Booking fields:** Name, Mobile, Address, Machine Type, Brand, Problem

### 4️⃣ Electrician Service
- Fan Repair
- Switch Board Repair
- Wiring Work
- Inverter Connection
- Light Fitting
- Cooler
- Induction
- Full Home Checking

**Booking fields:** Name, Mobile, Address, Problem

### 5️⃣ Beauty Service
- Facial
- Cleanup
- Waxing
- Threading
- Hair Cut / Hair Spa
- Bridal & Party Makeup

**Booking fields:** Name, Mobile Number, Address, Service Required, Preferred Date, Females (as per booking flow)

---

## 📦 Adding a New Service Category

Open `src/data/services.js` and add a new entry:

```js
{
  id: 6,
  category: 'Plumber Service',
  icon: '/src/assets/services/plumber.jpg',
  subServices: [
    'Tap Repair',
    'Pipe Leakage',
    'Bathroom Fitting',
    'General Service',
  ],
  bookingFields: ['Name', 'Mobile', 'Address', 'Problem'],
  tag: 'New', // Popular / New / '' (empty)
}
```

Then add the icon/image at `src/assets/services/plumber.jpg`.

---

## 💬 WhatsApp Booking Flow Integration

All booking buttons use `wa.me` links that replicate the chatbot flow — no paid API needed.

```
https://wa.me/919642432000?text=Hi, main [Service Category] book karna chahta/chahti hoon: [Sub-Service Name]
```

The utility function is in `src/utils/whatsapp.js`:

```js
bookingLink('AC Service', 'AC Gas Filling')
// → https://wa.me/919642432000?text=Hi%2C%20main%20AC%20Service%20book%20karna%20chahta%2Fchahti%20hoon%3A%20AC%20Gas%20Filling...
```

### Reference Chatbot Flow (for WhatsApp Business / Auto-Reply setup)

```
Customer: Hi / Hello
   ↓
Auto Reply: Namaste 👋 LGK Home Service me aapka swagat hai.
Services select kre → 1) AC  2) Fridge  3) Washing Machine  4) Electrician  5) Beauty
   ↓
[Category selected] → Sub-service list shown
   ↓
Details collected (Name, Mobile, Address, Brand/Type, Problem, etc.)
   ↓
Confirmation message sent to customer
```

This same flow logic is mirrored on the website's Services page (category → sub-service → quick WhatsApp message with pre-filled details prompt).

---

## 🎨 Brand Colors (from LGK logo)

| Name | Hex | Usage |
|------|-----|-------|
| Navy Blue | `#1B2A4A` | Navbar, headings, primary text |
| Brand Orange | `#F5821F` | "L" of logo, CTA accents, Repair label |
| Brand Green | `#4CAF50` | "K" of logo, Improve label, success states |
| Off White | `#F2F0EB` | Section/background |
| Near Black | `#1A1A1A` | Body text |

**Tagline:** Repair • Maintain • Improve

---

## 🌐 Deployment

### Netlify (Free)
```bash
npm run build
# Drag & drop dist/ folder to netlify.com/drop
```

### Vercel (Free)
```bash
npm install -g vercel
vercel
```

### Hostinger
```bash
npm run build
# Upload dist/ folder contents via File Manager
```

> **Note:** For React Router to work on hosting, configure URL rewrite:
> All routes → `index.html`

For Netlify, create `public/_redirects`:
```
/* /index.html 200
```

---

## 📝 License

Private project — LGK Home Service. All rights reserved.