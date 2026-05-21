export default function Slide16References() {
  const refs = [
    { author:'Tanenbaum, A. & Wetherall, D.', title:'Computer Networks, 5th Ed.', year:'2011', pub:'Pearson' },
    { author:'Kurose, J. & Ross, K.', title:'Computer Networking: A Top-Down Approach, 8th Ed.', year:'2021', pub:'Pearson' },
    { author:'IETF — RFC 791', title:'Internet Protocol (IPv4) Specification', year:'1981', pub:'Internet Engineering Task Force' },
    { author:'IETF — RFC 8200', title:'Internet Protocol, Version 6 (IPv6) Specification', year:'2017', pub:'Internet Engineering Task Force' },
    { author:'Cisco Networking Academy', title:'Introduction to Networks — CCNA', year:'2023', pub:'Cisco Press' },
    { author:'IANA', title:'IPv4 Address Space Registry', year:'2011', pub:'Internet Assigned Numbers Authority' },
    { author:'Google', title:'IPv6 Adoption Statistics', year:'2024', pub:'google.com/ipv6/statistics' },
  ];
  return (
    <>
      <div className="label anim">Bibliografía</div>
      <h2 className="title anim">Referencias</h2>
      <div className="anim" style={{maxWidth:'800px',width:'100%'}}>
        {refs.map((r,i)=>(
          <div key={i} style={{
            padding:'12px 0',
            borderBottom:i<refs.length-1?'1px solid var(--border)':'none',
            display:'flex',gap:'12px',alignItems:'flex-start'
          }}>
            <span style={{
              minWidth:'26px',height:'26px',borderRadius:'4px',
              background:'var(--bg-alt)',color:'var(--text-light)',
              display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:'0.75rem',fontWeight:700
            }}>{i+1}</span>
            <p style={{fontSize:'0.85rem',color:'var(--text-mid)',lineHeight:1.6}}>
              <strong style={{color:'var(--text)'}}>{r.author}</strong> ({r.year}). 
              <em> {r.title}</em>. {r.pub}.
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
