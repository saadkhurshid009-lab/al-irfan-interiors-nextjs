import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import FaqSection from "@/components/FaqSection";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { businessInfo, getServiceBySlug, services } from "@/data/site";
import { getBlogPostBySlug } from "@/data/blog";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
    image: service.image,
  });
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs
    .map((relatedSlug) => getServiceBySlug(relatedSlug))
    .filter(Boolean);

  const relatedPosts = (service.relatedBlogSlugs || [])
    .map((postSlug) => getBlogPostBySlug(postSlug))
    .filter(Boolean);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <main id="main">
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      <section className="detail-hero">
        <div className="detail-hero-photo">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="detail-hero-shade" />
        <div className="wrap detail-hero-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/services">Services</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{service.title}</span>
          </nav>

          <span className="eyebrow eyebrow-light">
            {service.category} / {service.number} · ISLAMABAD &amp; RAWALPINDI
          </span>
          <h1>
            {service.heading}
            <em>.</em>
          </h1>
          <p>{service.detail}</p>
          <div className="hero-actions">
            <WhatsAppLink
              className="btn btn-gold"
              label={`service-hero-${service.slug}`}
              message={service.whatsappMessage}
            >
              Enquire about {service.title} <MessageCircle size={17} />
            </WhatsAppLink>
            <Link className="btn btn-outline-light" href="/contact">
              Visit Our G-13/2 Shop <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="soft-section">
        <div className="wrap section">
          <SectionHeading
            eyebrow="AVAILABLE STYLES"
            title={`Popular ${service.title.toLowerCase()}`}
            accent="options."
            copy={`Explore the ${service.title.toLowerCase()} styles customers across Islamabad and Rawalpindi enquire about at ${businessInfo.name}.`}
          />
          <div className="styles-grid">
            {service.designStyles.map((style) => (
              <article className="style-card" key={style.title}>
                <h3>{style.title}</h3>
                <p>{style.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap service-detail-layout">
        <div className="detail-intro">
          <span className="eyebrow">ROOM IDEAS &amp; GUIDANCE</span>
          <h2>
            Styling ideas for <em>your space.</em>
          </h2>
          {service.roomIdeas.map((idea) => (
            <div key={idea.room} style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "20px",
                  fontWeight: 500,
                  margin: "12px 0 6px",
                }}
              >
                {idea.room}
              </h3>
              <p style={{ margin: 0 }}>{idea.copy}</p>
            </div>
          ))}

          <h3
            style={{
              fontFamily: "var(--serif)",
              fontSize: "21px",
              fontWeight: 500,
              margin: "26px 0 6px",
            }}
          >
            {service.guidanceTitle}
          </h3>
          <ul className="detail-checks">
            {service.guidancePoints.map((point) => (
              <li key={point}>
                <Check size={16} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <WhatsAppLink
            className="text-link"
            label={`service-guidance-${service.slug}`}
            message={service.whatsappMessage}
          >
            Ask about {service.title.toLowerCase()} on WhatsApp{" "}
            <ArrowUpRight size={16} />
          </WhatsAppLink>
        </div>

        <div className="gallery-grid">
          {service.gallery.map((item, index) => (
            <div
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.src}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 720px) 100vw, 45vw"
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <FaqSection
        eyebrow={`${service.title.toUpperCase()} FAQS`}
        title={`Questions about`}
        accent={`${service.title.toLowerCase()}.`}
        copy={`Helpful answers before you visit our G-13/2 Islamabad shop or request a WhatsApp quotation.`}
        faqs={service.faqs}
      />

      {relatedPosts.length > 0 ? (
        <section className="soft-section">
          <div className="wrap section">
            <SectionHeading
              eyebrow="DESIGN GUIDES"
              title="Helpful articles &"
              accent="inspiration."
            />
            <div className="blog-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {relatedPosts.map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  className="blog-card"
                  key={post.slug}
                >
                  <div className="blog-card-image">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 720px) 100vw, 45vw"
                    />
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-meta">
                      <span>{post.category}</span>
                      <span>&middot;</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="card-discover">
                      Read Guide <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section wrap">
        <SectionHeading
          eyebrow="RELATED SERVICES"
          title="Explore other"
          accent="interior solutions."
        />
        <div className="related-grid">
          {relatedServices.map((related) => (
            <ServiceCard key={related.slug} service={related} />
          ))}
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <div>
            <span className="eyebrow">GET A QUOTATION</span>
            <h2>
              Let&rsquo;s discuss your{" "}
              <em>{service.title.toLowerCase()}.</em>
            </h2>
          </div>
          <WhatsAppLink
            className="btn btn-dark"
            label={`service-bottom-${service.slug}`}
            message={service.whatsappMessage}
          >
            WhatsApp for {service.title} Quote <MessageCircle size={17} />
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
