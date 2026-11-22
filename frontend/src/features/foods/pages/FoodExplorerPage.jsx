import { useState } from 'react';
import { Search, Database, AlertCircle } from 'lucide-react';
import { apiGet } from '../../../lib/api.js';

export default function FoodExplorerPage() {
 const [term, setTerm] = useState('');
 const [state, setState] = useState({ status: 'idle', items: [], message: '' });
 async function search(e) {
   e.preventDefault();
   setState({status:'loading',items:[],message:''});
   try {
     const data = await apiGet('/foods?q='+encodeURIComponent(term.trim()));
     setState({status:'success',items:data.items||[],message:''});
   } catch (error) {
     setState({status:'error',items:[],message:error.message});
   }
 }
 return <>
   <div className="eyebrow">FOOD DATA / EXPLORER</div><h1>Food Explorer</h1><p className="intro">Search your MongoDB food catalog. No synthetic nutrition values are shown.</p>
   <form className="search-form" onSubmit={search}><Search size={19}/><input aria-label="Food name" value={term} onChange={e=>setTerm(e.target.value)} placeholder="Try: rice, mango, lentils…"/><button type="submit" disabled={state.status==='loading'}>{state.status==='loading'?'Searching…':'Search foods'}</button></form>
   {state.status==='error' && <div className="inline-alert"><AlertCircle size={19}/><div><strong>Unable to load foods</strong><p>{state.message}</p></div></div>}
   {state.status==='success' && <div className="results-panel"><h2>{state.items.length} result{state.items.length===1?'':'s'}</h2>{state.items.length ? state.items.map((f,i)=><div className="food-row" key={f.id||f.name||i}><span className="round-icon"><Database size={18}/></span><div><strong>{f.name||'Unnamed food'}</strong><small>{f.category||'Category unavailable'}</small></div></div>):<p>No matching foods yet. Import verified records into MongoDB to get started.</p>}</div>}
   {state.status==='idle' && <div className="panel empty-state"><span className="round-icon"><Database size={24}/></span><h2>Your food catalog starts here</h2><p>Connect MongoDB Atlas in backend/.env, then import licensed, cleaned food records to enable searching.</p></div>}
 </>;
}
