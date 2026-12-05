import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { businessInfo } from "@/data/site";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Design Ideas", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <main id="main">
      <JsonLd data={buildArticleSchema(post)} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/blog">Design Ideas</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{post.category}</span>
          </nav>
          <span className="eyebrow eyebrow-light">
            {post.category} &middot; {post.readTime}
          </span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
        </div>
      </section>

      <article className="section wrap article-wrap">
        <div className="article-cover">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 820px) 100vw, 820px"
          />
        </div>

        <div className="article-body">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="article-cta-box">
          <span className="eyebrow">AL IRFAN INTERIORS · G-13/2 ISLAMABAD</span>
          <h3>Interested in this style for your home or office?</h3>
          <p>
            Visit our shop in {businessInfo.locationFull} or message us on
            WhatsApp to explore available options and request a quotation in
            Islamabad and Rawalpindi.
          </p>
          <div className="shop-actions">
            <WhatsAppLink
              className="btn btn-dark"
              label={`blog-article-${post.slug}`}
              message={post.whatsappMessage}
            >
              Enquire on WhatsApp <MessageCircle size={16} />
            </WhatsAppLink>
            <Link
              className="btn btn-outline-dark"
              href={`/services/${post.relatedServiceSlug}`}
            >
              {post.relatedServiceTitle} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div style={{ marginTop: "32px" }}>
          <Link className="text-link" href="/blog">
            <ArrowLeft size={15} /> Back to all design guides
          </Link>
        </div>
      </article>

      <section className="soft-section">
        <div className="wrap section">
          <span className="eyebrow">MORE DESIGN IDEAS</span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px, 3.5vw, 40px)",
              fontWeight: 500,
              margin: "12px 0 32px",
            }}
          >
            Continue reading
          </h2>
          <div className="blog-grid">
            {relatedPosts.map((related) => (
              <Link
                href={`/blog/${related.slug}`}
                className="blog-card"
                key={related.slug}
              >
                <div className="blog-card-image">
                  <Image
                    src={related.image}
                    alt={related.imageAlt}
                    fill
                    sizes="(max-width: 720px) 100vw, 33vw"
                  />
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{related.category}</span>
                    <span>&middot;</span>
                    <span>{related.readTime}</span>
                  </div>
                  <h3>{related.title}</h3>
                  <p>{related.excerpt}</p>
                  <span className="card-discover">
                    Read Guide <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
