import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card">
      <div className="service-photo">
        <Image
          src={service.image}
          alt={service.imageAlt || `${service.title} by Al Irfan Interiors`}
          fill
          sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
        />
        <span className="photo-number">{service.number}</span>
        <span className="photo-arrow" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="service-card-copy">
        <span className="card-category">{service.category}</span>
        <h3>{service.title}</h3>
        <p>{service.shortDescription || service.description}</p>
        <span className="card-discover">
          Explore More <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}
