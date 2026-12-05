import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";
import ProjectGallery from "@/components/ProjectGallery";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import { projectCategories, projects } from "@/data/site";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Projects & Interior Design Inspiration | Islamabad & Rawalpindi",
  description:
    "Browse interior design inspiration for living rooms, bedrooms, TV walls, and dining areas from Al Irfan Interiors in G-13/2, Islamabad.",
  path: "/projects",
  keywords: [
    "Al Irfan Interiors projects",
    "TV wall design ideas Islamabad",
    "living room interior inspiration Islamabad",
    "bedroom wallpaper and flooring ideas",
  ],
});

export default function Projects() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Our Projects", path: "/projects" },
  ];

  return (
    <main id="main">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Our Projects</span>
          </nav>
          <span className="eyebrow eyebrow-light">
            PORTFOLIO &amp; DESIGN INSPIRATION
          </span>
          <h1>
            Spaces &amp; <em>design inspiration.</em>
          </h1>
          <p>
            Explore room styling concepts for living rooms, bedrooms, TV wall
            designs, and dining areas. Click any photograph to view it up close.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="projects-notice">
          <strong>Note:</strong> The photographs below are presented as{" "}
          <strong>Design Inspiration</strong> to help you explore wallpaper,
          wall paneling, window blind, wall picture, and wooden flooring
          combinations. Message us on WhatsApp to discuss similar finishes for
          your home or office in Islamabad and Rawalpindi.
        </div>

        <ProjectGallery categories={projectCategories} items={projects} />
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <div>
            <span className="eyebrow">HAVE A SIMILAR LOOK IN MIND?</span>
            <h2>
              Let&rsquo;s help you plan <em>your space.</em>
            </h2>
          </div>
          <WhatsAppLink
            className="btn btn-dark"
            label="projects-bottom-whatsapp"
            message="Hello Al Irfan Interiors, I browsed your projects and design inspiration gallery and would like to enquire about options and pricing."
          >
            Enquire on WhatsApp <MessageCircle size={17} />
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
