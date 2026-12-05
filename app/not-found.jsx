import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>
        This page seems to
        <br />
        <em>have moved.</em>
      </h1>
      <p>
        The page you&rsquo;re looking for may no longer be here. Explore our
        homepage or interior furnishing services below.
      </p>
      <div className="shop-actions">
        <Link className="btn btn-dark" href="/">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <Link className="btn btn-outline-dark" href="/services">
          View Services <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  );
}
