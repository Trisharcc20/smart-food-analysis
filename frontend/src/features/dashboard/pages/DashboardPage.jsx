import { Activity, Database, BrainCircuit, ShieldCheck, ArrowUpRight, ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const modules = [
  { title: 'Food Explorer', subtitle: 'Search from verified food records', url: '/foods', icon: Database },
  { title: 'Ayurveda Center', subtitle: 'Traditional properties and sources', url: '/ayurveda', icon: Leaf },
  { title: 'Compatibility Checker', subtitle: 'Review food-pairing rules', url: '/compatibility', icon: ShieldCheck },
  { title: 'ML Insights', subtitle: 'Model integration planned', url: '/ml', icon: BrainCircuit },
];

export default function DashboardPage() {
 return <>
   <div className="eyebrow">OVERVIEW / SMART FOOD INTELLIGENCE</div>
   <div className="page-header"><div><h1>Food intelligence,<br/><span>thoughtfully connected.</span></h1><p className="intro">A single workspace for food knowledge, traditional Ayurvedic insights and storage decisions.</p></div><span className="header-icon"><Activity size={26}/></span></div>
   <section className="hero"><div className="hero-content"><div className="hero-eyebrow"><span className="pulse-dot"/> PROJECT FOUNDATION</div><h2>Build a smarter relationship with food.</h2><p>Explore verified nutrition, track your inventory and add trusted intelligence as each module is developed.</p><Link className="light-button" to="/foods">Explore Foods <ArrowRight size={16}/></Link></div><div className="hero-art"><div className="hero-orbit outer"/><div className="hero-orbit inner"/><div className="hero-symbol"><Leaf size={54}/></div></div></section>
   <div className="section-header"><div><div className="eyebrow">MODULES</div><h2>Explore your workspace</h2></div><span className="muted-small">Starter modules · not yet implemented</span></div>
   <div className="module-grid">{modules.map(({title,subtitle,url,icon:Icon}) => <Link className="module-card" key={url} to={url}><div className="module-top"><span className="module-icon"><Icon size={20}/></span><ArrowUpRight size={17}/></div><h3>{title}</h3><p>{subtitle}</p><div className="module-status"><span className="status-dot"/> Build pending</div></Link>)}</div>
   <section className="notice"><div><strong>Architecture first. Real data next.</strong><p>MongoDB is the primary store. PostgreSQL and vector search are optional, separated connectors. ML and RAG stay disabled until evaluated.</p></div></section>
 </>;
}
