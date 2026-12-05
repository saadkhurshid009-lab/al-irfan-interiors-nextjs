import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  Layers3,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { businessInfo, services } from "@/data/site";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | Interior Furnishing Shop in G-13/2 Islamabad",
  description:
    "Learn about Al Irfan Interiors, owned by Irfan Ul Haq and located in G-13/2, Islamabad near Tallal Chowk. Offering wallpapers, wall paneling, blinds, wooden flooring, wall pictures, and artificial grass.",
  path: "/about",
  keywords: [
    "About Al Irfan Interiors",
    "Irfan Ul Haq",
    "interior shop G-13/2 Islamabad",
    "interior furnishing Islamabad Rawalpindi",
  ],
});

export default function About() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <main id="main">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">About Us</span>
          </nav>
          <span className="eyebrow eyebrow-light">GET TO KNOW US</span>
          <h1>
            About <em>Al Irfan Interiors.</em>
          </h1>
          <p>
            A dedicated interior furnishing shop in G-13/2, Islamabad near
            Tallal Chowk, serving homes and workplaces across Islamabad and
            Rawalpindi.
          </p>
        </div>
      </section>

      <section className="section wrap story-layout">
        <div className="story-image">
          <Image
            src="/images/premium/living-room.webp"
            alt="Warm contemporary living room with refined wall finishes and natural textures"
            fill
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </div>
        <div className="story-copy">
          <span className="eyebrow">OUR IDENTITY</span>
          <h2>
            Helping you shape spaces <em>you feel proud of.</em>
          </h2>
          <p>
            <strong>{businessInfo.name}</strong>, led by shop owner{" "}
            <strong>{businessInfo.owner}</strong>, is a local interior
            furnishing business based in{" "}
            <strong>{businessInfo.locationFull}</strong>. We help homeowners,
            families, and businesses in Islamabad and Rawalpindi choose
            practical, attractive finishing materials for everyday spaces.
          </p>
          <p>
            Rather than overwhelming you with guesswork, we focus on clear,
            one-to-one guidance. Whether you are updating a single bedroom wall,
            designing a modern TV lounge, fitting window blinds for an office,
            or adding artificial grass to a balcony or lawn, we help you compare
            suitable designs and receive a straightforward quotation.
          </p>
          <p>
            Our commitment is simple: quality products, honest communication,
            and attentive customer service from your first WhatsApp message to
            selecting the final finish.
          </p>

          <div className="identity-strip">
            <div className="identity-box">
              <span>Shop Owner</span>
              <strong>{businessInfo.owner}</strong>
            </div>
            <div className="identity-box">
              <span>Shop Location</span>
              <strong>G-13/2, near Tallal Chowk</strong>
            </div>
            <div className="identity-box">
              <span>Service Areas</span>
              <strong>Islamabad &amp; Rawalpindi</strong>
            </div>
          </div>

          <div className="shop-actions">
            <WhatsAppLink
              className="btn btn-dark"
              label="about-story-whatsapp"
              message="Hello Al Irfan Interiors, I would like to discuss interior furnishing options for my space."
            >
              Enquire on WhatsApp <MessageCircle size={16} />
            </WhatsAppLink>
            <Link className="btn btn-outline-dark" href="/services">
              Explore Our Services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="soft-section">
        <div className="wrap section">
          <SectionHeading
            eyebrow="OUR APPROACH"
            title="A straightforward process."
            accent="Thoughtful results."
            copy="We make it comfortable and clear to explore interior furnishing options for your home or office."
          />
          <div className="value-grid">
            <article>
              <Compass aria-hidden="true" />
              <span>01</span>
              <h3>Explore Designs</h3>
              <p>
                Browse wallpapers, wall paneling, wall pictures, window blinds,
                wooden flooring, and artificial grass online or at our G-13/2
                Islamabad shop.
              </p>
            </article>
            <article>
              <HeartHandshake aria-hidden="true" />
              <span>02</span>
              <h3>Discuss Your Space</h3>
              <p>
                Share your room photos, colour preferences, and approximate
                measurements on WhatsApp to explore suitable styles and
                availability.
              </p>
            </article>
            <article>
              <Layers3 aria-hidden="true" />
              <span>03</span>
              <h3>Receive a Clear Quotation</h3>
              <p>
                Get transparent quotation details for your chosen material and
                discuss installation enquiries or shop appointments directly.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading
          eyebrow="WHAT WE OFFER"
          title="Six interior &amp; outdoor"
          accent="furnishing categories."
          copy="Select any service below to view design styles, room ideas, photographs, and frequently asked questions."
        />
        <div className="about-services-list">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="about-service-pill"
            >
              <span>{service.title}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap about-bottom">
        <span className="eyebrow">READY TO BEGIN?</span>
        <h2>
          Visit us in G-13/2 Islamabad
          <br />
          <em>or message us on WhatsApp.</em>
        </h2>
        <p>
          Whether you are planning a full room refresh or exploring ideas for a
          single wall, Irfan Ul Haq and the Al Irfan Interiors team are happy to
          help.
        </p>
        <div className="shop-actions">
          <WhatsAppLink
            className="btn btn-dark"
            label="about-bottom-whatsapp"
            message="Hello Al Irfan Interiors, I would like to ask about your designs, pricing, and shop availability."
          >
            Chat on WhatsApp <MessageCircle size={16} />
          </WhatsAppLink>
          <Link className="btn btn-outline-dark" href="/contact">
            View Contact Details <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
