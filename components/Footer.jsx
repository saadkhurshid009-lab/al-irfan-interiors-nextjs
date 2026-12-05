import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, User, MessageCircle } from "lucide-react";
import { businessInfo, services } from "@/data/site";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main wrap">
        <div className="footer-about">
          <Link className="brand brand-light" href="/" aria-label="Al Irfan Interiors home">
            <span className="brand-mark" aria-hidden="true">
              AI
            </span>
            <span>
              <b>AL IRFAN</b>
              <small>INTERIORS</small>
            </span>
          </Link>
          <p>
            Quality wallpapers, wall paneling, decorative wall pictures, window
            blinds, wooden flooring, and artificial grass for homes and offices
            across Islamabad and Rawalpindi.
          </p>
          <a
            className="footer-social"
            href={businessInfo.tiktok}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on TikTok (@alirfaninterior) <ArrowUpRight size={15} />
          </a>
        </div>

        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/services">Our Services</Link>
            <Link href="/projects">Our Projects</Link>
            <Link href="/blog">Design Ideas</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>

        <div>
          <h4>Our Services</h4>
          <div className="footer-links">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4>Visit &amp; Contact</h4>
          <div className="footer-contact">
            <p>
              <MapPin size={16} aria-hidden="true" />
              <span>{businessInfo.locationFull}</span>
            </p>
            <p>
              <User size={16} aria-hidden="true" />
              <span>Owner: {businessInfo.owner}</span>
            </p>
            <a href={businessInfo.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              <span>{businessInfo.phoneDisplay}</span>
            </a>
            <WhatsAppLink
              label="footer-whatsapp"
              message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing designs and pricing."
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>
                Chat on WhatsApp <ArrowUpRight size={14} />
              </span>
            </WhatsAppLink>
            <p className="footer-areas">
              Service Areas: {businessInfo.serviceAreas.join(" & ")}
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom wrap">
        <span>
          &copy; {new Date().getFullYear()} {businessInfo.name}. All rights
          reserved.
        </span>
        <span>
          {businessInfo.locationShort} &middot; Serving Islamabad &amp; Rawalpindi
        </span>
      </div>
    </footer>
  );
}
