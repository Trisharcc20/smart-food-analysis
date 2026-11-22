import { ArrowRight, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturePage({ title, description }) {
  return <div className="feature-page"><div className="eyebrow">WORKSPACE / MODULE</div><h1>{title}</h1><p className="intro">{description}</p>
    <section className="panel empty-state"><span className="round-icon"><Construction size={24}/></span><h2>Ready for implementation</h2>
      <p>The folder and feature boundaries exist. This page is intentionally a placeholder; no prediction or recommendation is being generated yet.</p>
      <Link className="primary-button" to="/dashboard">Return to Dashboard <ArrowRight size={16}/></Link>
    </section>
  </div>;
}
