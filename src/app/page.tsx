import { BUSINESS_CONFIG, SERVICES } from "@/config/business";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ComputerRepair",
    name: BUSINESS_CONFIG.fullBrandName,
    url: BUSINESS_CONFIG.siteUrl,
    telephone: BUSINESS_CONFIG.phoneDisplay,
    image: `${BUSINESS_CONFIG.siteUrl}/images/hero-workbench.jpg`,
    hasMap: BUSINESS_CONFIG.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_CONFIG.address.shop}, ${BUSINESS_CONFIG.address.landmark}, ${BUSINESS_CONFIG.address.locality}`,
      addressLocality: "Katraj, Pune",
      addressRegion: BUSINESS_CONFIG.address.state,
      postalCode: BUSINESS_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "Place",
        name: "Katraj, Pune",
      },
      {
        "@type": "Place",
        name: "Dattanagar, Katraj, Pune",
      },
      {
        "@type": "City",
        name: "Pune",
      },
    ],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: BUSINESS_CONFIG.parkingInfo,
        value: true,
      },
    ],
    makesOffer: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeClient />
    </>
  );
}
