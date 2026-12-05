import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  User,
  Compass,
  Video,
  ChevronRight,
} from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { businessInfo } from "@/data/site";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us | Al Irfan Interiors G-13/2 Islamabad",
  description:
    "Contact Al Irfan Interiors (Owner: Irfan Ul Haq) at G-13/2, Islamabad near Tallal Chowk. WhatsApp 0333 9118712 for wallpapers, wall paneling, blinds, wooden flooring, and artificial grass in Islamabad and Rawalpindi.",
  path: "/contact",
  keywords: [
    "Contact Al Irfan Interiors",
    "Al Irfan Interiors G-13/2 Islamabad",
    "Al Irfan Interiors WhatsApp",
    "interior furnishing shop Tallal Chowk Islamabad",
  ],
});

export default function Contact() {
  const mapsEmbedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim();
  const hasVerifiedMap =
    mapsEmbedUrl && mapsEmbedUrl.startsWith("https://www.google.com/maps/embed");

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <main id="main">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Contact Us</span>
          </nav>
          <span className="eyebrow eyebrow-light">WE&rsquo;RE HERE TO HELP</span>
          <h1>
            Contact <em>Al Irfan Interiors.</em>
          </h1>
          <p>
            Visit our physical shop in G-13/2, Islamabad near Tallal Chowk, or
            message us on WhatsApp for design options, availability, and
            quotations.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="contact-layout">
          <div className="contact-panel">
            <span className="eyebrow eyebrow-light">BUSINESS DETAILS</span>
            <h2>
              We&rsquo;d love to <em>hear from you.</em>
            </h2>
            <p>
              Reach out directly to discuss wallpapers, wall paneling, wall
              pictures, window blinds, wooden flooring, or artificial grass.
            </p>

            <div className="contact-line">
              <User aria-hidden="true" />
              <div>
                <b>Business &amp; Shop Owner</b>
                <span>
                  {businessInfo.name} &mdash; Owner: {businessInfo.owner}
                </span>
              </div>
            </div>

            <div className="contact-line">
              <MapPin aria-hidden="true" />
              <div>
                <b>Physical Shop Address</b>
                <span>{businessInfo.locationFull}</span>
              </div>
            </div>

            <div className="contact-line">
              <Compass aria-hidden="true" />
              <div>
                <b>Service Areas</b>
                <span>Islamabad and Rawalpindi, Pakistan</span>
              </div>
            </div>

            <div className="contact-line">
              <Phone aria-hidden="true" />
              <div>
                <b>Phone / WhatsApp</b>
                <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a>
              </div>
            </div>

            <div className="contact-line">
              <Video aria-hidden="true" />
              <div>
                <b>TikTok</b>
                <a
                  href={businessInfo.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @alirfaninterior
                </a>
              </div>
            </div>
          </div>

          <div className="contact-action">
            <span className="eyebrow">DIRECT WHATSAPP ENQUIRY</span>
            <h2>
              Tell us what you&rsquo;re <em>planning.</em>
            </h2>
            <p>
              Pricing is provided through quotation based on your chosen design
              and dimensions. Send us a message on WhatsApp with the product you
              are interested in, your approximate measurements, or any questions
              about appointments and installation.
            </p>
            <div className="contact-action-buttons">
              <WhatsAppLink
                className="btn btn-gold"
                label="contact-page-whatsapp"
                message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing designs, pricing, and availability."
              >
                Message on WhatsApp <MessageCircle size={17} />
              </WhatsAppLink>
              <a className="btn btn-outline-dark" href={businessInfo.phoneHref}>
                Call {businessInfo.phoneDisplay} <Phone size={16} />
              </a>
            </div>
            <small>
              Shop Location: {businessInfo.locationFull}. Serving customers
              across Islamabad and Rawalpindi.
            </small>
          </div>
        </div>

        <div className="map-section" aria-label="Shop location map">
          {hasVerifiedMap ? (
            <iframe
              title="Al Irfan Interiors Shop Location - G-13/2 Islamabad"
              src={mapsEmbedUrl}
              className="map-embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="map-placeholder">
              <div>
                <span className="eyebrow">PHYSICAL SHOP LOCATION</span>
                <h3>{businessInfo.locationFull}</h3>
                <p>
                  Planning to visit our shop near Tallal Chowk in G-13/2,
                  Islamabad? Message us on WhatsApp before visiting so we can
                  share exact directions and confirm availability.
                </p>
              </div>
              <WhatsAppLink
                className="btn btn-dark"
                label="contact-directions-whatsapp"
                message="Hello Al Irfan Interiors, please share directions to your shop in G-13/2, Islamabad near Tallal Chowk."
              >
                Ask for Directions on WhatsApp <ArrowUpRight size={16} />
              </WhatsAppLink>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
