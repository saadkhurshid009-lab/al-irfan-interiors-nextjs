"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function ProjectGallery({ categories, items }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <>
      <div className="filter-tabs" role="tablist" aria-label="Filter by space">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-tab ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => {
              setActiveCategory(category);
              setSelectedIndex(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-cards-grid">
        {filteredItems.map((item, index) => (
          <article className="gallery-card" key={item.id}>
            <button
              type="button"
              className="gallery-card-media"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View larger image of ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 720px) 100vw, 50vw"
              />
              <span className="gallery-badge">
                {item.type === "completed"
                  ? "Completed Project"
                  : "Design Inspiration"}
              </span>
              <span className="gallery-zoom-hint" aria-hidden="true">
                <Expand size={16} />
              </span>
            </button>

            <div className="gallery-card-body">
              <span className="card-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="gallery-card-links">
                <Link href={`/services/${item.relatedServiceSlug}`}>
                  Explore {item.relatedServiceLabel}{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <WhatsAppLink
                  label={`project-${item.id}`}
                  message={`Hello Al Irfan Interiors, I liked the "${item.title}" (${item.category}) design inspiration on your website. Please share similar options and pricing.`}
                >
                  <MessageCircle size={14} aria-hidden="true" /> Enquire on
                  WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeItem ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox-image-wrap">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="90vw"
              />
            </div>

            <div className="lightbox-footer">
              <div>
                <span className="card-category">
                  {activeItem.category} &middot;{" "}
                  {activeItem.type === "completed"
                    ? "Completed Project"
                    : "Design Inspiration"}
                </span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.description}</p>
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                  }
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
