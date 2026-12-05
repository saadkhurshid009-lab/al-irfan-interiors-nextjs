import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { businessInfo, services } from "@/data/site";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Interior Furnishing Services in Islamabad & Rawalpindi",
  description:
    "Explore wallpapers, wall paneling, wall pictures, window blinds, wooden flooring, and artificial grass at Al Irfan Interiors, G-13/2 Islamabad near Tallal Chowk.",
  path: "/services",
  keywords: [
    "interior furnishing services Islamabad",
    "wallpapers Islamabad",
    "wall paneling Islamabad",
    "window blinds Rawalpindi",
    "wooden flooring Islamabad",
    "artificial grass Islamabad",
  ],
});

export default function Services() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <main id="main">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Services</span>
          </nav>
          <span className="eyebrow eyebrow-light">WHAT WE OFFER</span>
          <h1>
            Our interior <em>solutions.</em>
          </h1>
          <p>
            Quality wall finishes, window styling, wooden flooring, and outdoor
            artificial grass for homes and offices across Islamabad and
            Rawalpindi.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading
          eyebrow="EXPLORE OUR COLLECTION"
          title="Everything your"
          accent="space needs."
          copy={`Browse our six interior and outdoor furnishing categories available through Al Irfan Interiors in ${businessInfo.locationShort}. Select any category to view design options, photographs, and FAQs.`}
        />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <div>
            <span className="eyebrow">NEED HELP CHOOSING?</span>
            <h2>
              Ask us for designs &amp; <em>a quotation on WhatsApp.</em>
            </h2>
          </div>
          <WhatsAppLink
            className="btn btn-dark"
            label="services-index-whatsapp"
            message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing services and pricing in Islamabad / Rawalpindi."
          >
            Enquire on WhatsApp <MessageCircle size={17} />
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
