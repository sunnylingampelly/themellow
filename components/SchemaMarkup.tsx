const siteUrl = "https://themellowspa.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HealthAndBeautyBusiness", "SpaOrBeautyBusiness"],
  "@id": `${siteUrl}/#business`,
  name: "Mellow Spa",
  alternateName: ["Mellow Luxury Spa", "Mellow Spa Hyderabad", "Mellow Spa Jubilee Hills"],
  url: siteUrl,
  logo: `${siteUrl}/images/mellow-hero.webp`,
  image: `${siteUrl}/images/mellow-hero.webp`,
  description:
    "Mellow Spa is a premier luxury spa and wellness sanctuary in Jubilee Hills, Hyderabad. We offer world-class aromatherapy, deep tissue, Balinese, Swedish, Thai massages and holistic healing rituals by dual-certified master practitioners in private, serene suites.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Road No. 36, Jubilee Hills",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500033",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "17.4326",
    longitude: "78.4071",
  },
  telephone: "+91-99999-99999",
  priceRange: "₹₹₹",
  servesCuisine: [],
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "320",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://www.instagram.com/mellowspahyd",
    "https://www.facebook.com/mellowspahyd",
    "https://wa.me/919999999999",
  ],
  hasMap: "https://maps.google.com/?q=Mellow+Spa+Jubilee+Hills+Hyderabad",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-99999-99999",
    contactType: "reservations",
    availableLanguage: ["English", "Telugu", "Hindi"],
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Private Treatment Rooms", value: true },
    { "@type": "LocationFeatureSpecification", name: "Couple Spa Suites", value: true },
    { "@type": "LocationFeatureSpecification", name: "Valet Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Premium Oils", value: true },
    { "@type": "LocationFeatureSpecification", name: "Certified Therapists", value: true },
  ],
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Mellow Spa Services — Jubilee Hills, Hyderabad",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Aromatherapy Massage",
        description:
          "Pure essential oils from ancient botanical lineages, applied to open every sensory pathway to deep calm. Best aromatherapy massage in Hyderabad.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Massage Therapy",
        offers: {
          "@type": "Offer",
          price: "2500",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Balinese Massage",
        description:
          "Long flowing strokes, skin rolling, and gentle stretches rooted in Balinese tradition. Experience the best Balinese massage in Jubilee Hills, Hyderabad.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Massage Therapy",
        offers: {
          "@type": "Offer",
          price: "3500",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Deep Tissue Massage",
        description:
          "Targeted deep-tissue work to release chronic tension. The best deep tissue massage in Hyderabad for back pain relief and muscle recovery.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Massage Therapy",
        offers: {
          "@type": "Offer",
          price: "3500",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Swedish Massage",
        description:
          "Classic effleurage and petrissage strokes — the gold standard of total body relaxation. Premium Swedish massage in Jubilee Hills, Hyderabad.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Massage Therapy",
        offers: {
          "@type": "Offer",
          price: "2700",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Service",
        name: "Thai Massage",
        description:
          "Assisted yoga postures and rhythmic acupressure along Sen energy lines. Authentic Thai massage in Hyderabad restoring flow and flexibility.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Massage Therapy",
        offers: {
          "@type": "Offer",
          price: "3500",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 6,
      item: {
        "@type": "Service",
        name: "Couple Spa",
        description:
          "A shared sanctuary experience for two — luxurious couple spa packages in Jubilee Hills, Hyderabad with private suites and synchronised rituals.",
        provider: { "@type": "LocalBusiness", name: "Mellow Spa", url: siteUrl },
        areaServed: "Hyderabad, Telangana, India",
        serviceType: "Couple Spa",
        offers: {
          "@type": "Offer",
          price: "3100",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Mellow Spa located in Hyderabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mellow Spa is located in Jubilee Hills, Hyderabad, Telangana — one of the most prestigious neighbourhoods in the city. We are easily accessible from Banjara Hills, HITEC City, Madhapur, and Gachibowli. Complimentary valet parking is available.",
      },
    },
    {
      "@type": "Question",
      name: "What types of massages does Mellow Spa offer in Hyderabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mellow Spa offers premium Aromatherapy, Balinese, Deep Tissue, Swedish, Thai, and Couple Spa treatments in Jubilee Hills, Hyderabad. All sessions are customised by dual-certified master practitioners using premium organic oils.",
      },
    },
    {
      "@type": "Question",
      name: "How do I book an appointment at Mellow Spa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book your appointment at Mellow Spa via WhatsApp (+91 99999 99999), by calling us, or through the booking form on our website. We recommend booking 24–48 hours in advance to secure your preferred time slot.",
      },
    },
    {
      "@type": "Question",
      name: "What is the price range at Mellow Spa Hyderabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Treatments at Mellow Spa start from ₹2,500 for a 60-minute Aromatherapy session, up to ₹3,500 for 90-minute Balinese, Deep Tissue, and Thai massage sessions. Custom packages and couple experiences are also available.",
      },
    },
    {
      "@type": "Question",
      name: "What should I expect on my first visit to Mellow Spa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your first visit begins with a private wellness consultation with one of our master practitioners. You will then experience our arrival ritual — a warm herbal foot soak and breathwork induction — before your personalised treatment in a private suite. We recommend arriving 30 minutes early.",
      },
    },
    {
      "@type": "Question",
      name: "Does Mellow Spa offer couple spa packages in Hyderabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Mellow Spa offers luxurious couple spa experiences in private suites in Jubilee Hills, Hyderabad. The Sacred Couple's Ritual is one of our most beloved packages, featuring synchronised treatments, aromatic bath rituals, and a post-session relaxation lounge.",
      },
    },
  ],
};

const reviewsSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#reviews`,
  name: "Mellow Spa",
  review: [
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Priya K." },
      reviewBody:
        "The Balinese Flow at Mellow Spa in Hyderabad is extraordinary. Best massage I've experienced in Jubilee Hills — incredibly professional therapists and a stunning private suite.",
      datePublished: "2025-11-12",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Ravi S." },
      reviewBody:
        "Mellow Spa is easily the best luxury spa in Hyderabad. The Swedish massage was exceptional — exactly what I needed after a long work week. Booking was seamless via WhatsApp.",
      datePublished: "2025-12-03",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      author: { "@type": "Person", name: "Ananya R." },
      reviewBody:
        "I came for the Deep Tissue massage at Mellow Spa — my chronic back pain has completely gone. The therapists are certified and incredibly skilled. Worth every rupee. Best spa near Jubilee Hills.",
      datePublished: "2026-01-18",
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${siteUrl}/#experiences`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Book Appointment",
      item: `${siteUrl}/#booking`,
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: siteUrl,
  name: "Mellow Spa Hyderabad",
  description: "Luxury Spa & Wellness in Jubilee Hills, Hyderabad",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteUrl}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function SchemaMarkup() {
  const schemas = [
    organizationSchema,
    servicesSchema,
    faqSchema,
    reviewsSchema,
    breadcrumbSchema,
    websiteSchema,
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
