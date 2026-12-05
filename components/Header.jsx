"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Design Ideas", "/blog"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="nav-wrap">
        <Link
          className="brand"
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Al Irfan Interiors home"
        >
          <span className="brand-mark" aria-hidden="true">
            AI
          </span>
          <span>
            <b>AL IRFAN</b>
            <small>INTERIORS</small>
          </span>
        </Link>

        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={isActive(href) ? "active" : ""}
            >
              {label}
            </Link>
          ))}
          <WhatsAppLink
            className="nav-mobile-cta"
            label="header-mobile"
            message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing options and pricing."
          >
            <MessageCircle size={15} /> WhatsApp Enquiry
          </WhatsAppLink>
        </nav>

        <WhatsAppLink
          className="nav-cta"
          label="header-desktop"
          message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing options and pricing."
        >
          WhatsApp Enquiry <ArrowUpRight size={16} />
        </WhatsAppLink>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
