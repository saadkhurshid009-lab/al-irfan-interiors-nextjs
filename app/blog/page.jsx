import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { blogPosts } from "@/data/blog";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Interior Design Ideas & Guides | Islamabad & Rawalpindi",
  description:
    "Read practical interior decoration guides on wallpapers, wall paneling, window blinds, wooden flooring, TV wall designs, and artificial grass by Al Irfan Interiors.",
  path: "/blog",
  keywords: [
    "interior design ideas Islamabad",
    "wallpaper ideas Pakistan",
    "modern TV wall design ideas",
    "balcony artificial grass ideas",
    "window blinds buying guide",
  ],
});

export default function BlogIndex() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Design Ideas", path: "/blog" },
  ];

  return (
    <main id="main">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Design Ideas</span>
          </nav>
          <span className="eyebrow eyebrow-light">
            BLOG &amp; DESIGN INSPIRATION
          </span>
          <h1>
            Interior design <em>ideas &amp; guides.</em>
          </h1>
          <p>
            Practical tips on choosing wallpapers, wall paneling, window blinds,
            wooden flooring, and artificial grass for homes and offices in
            Islamabad and Rawalpindi.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading
          eyebrow="ARTICLES"
          title="Thoughtful advice for"
          accent="every room."
          copy="Explore our guides to compare styles, plan room proportions, and choose finishes that suit your space."
        />

        <div className="blog-grid">
          {blogPosts.map((post) => (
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
                  sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw"
                />
              </div>
              <div className="blog-card-body">
                <div className="blog-meta">
                  <span>{post.category}</span>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span className="card-discover">
                  Read Full Guide <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <div>
            <span className="eyebrow">NEED PERSONALISED ADVICE?</span>
            <h2>
              Ask our team about <em>your room on WhatsApp.</em>
            </h2>
          </div>
          <WhatsAppLink
            className="btn btn-dark"
            label="blog-index-whatsapp"
            message="Hello Al Irfan Interiors, I was reading your interior design guides and would like to enquire about options and pricing."
          >
            Message on WhatsApp <MessageCircle size={17} />
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
