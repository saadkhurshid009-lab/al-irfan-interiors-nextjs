import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound(){return <main id="main" className="not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page seems to<br/><em>have moved.</em></h1><p>The page you’re looking for may no longer be here. Let’s get you back to exploring.</p><Link className="btn btn-dark" href="/"><ArrowLeft size={16}/> Back to home</Link></main>}
