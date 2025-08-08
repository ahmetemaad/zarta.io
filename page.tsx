
import Link from 'next/link';
export default function AppHome(){
  return (
    <div>
      <h2 style={{fontSize:24, fontWeight:700}}>Zarta Dashboard</h2>
      <p>Get started by creating a new generation.</p>
      <Link href="/app/new" style={{background:'#fff', color:'#000', padding:'8px 12px', borderRadius:8}}>New Generation</Link>
    </div>
  );
}
