export default function Slide01Title() {
  return (
    <>
      <div className="label anim">Redes y Telecomunicaciones</div>
      <h1 className="title anim" style={{fontSize:'3.6rem'}}>
        Direccionamiento<br/>
        <span className="hl-blue">IPv4</span> e <span className="hl-violet">IPv6</span>
      </h1>
      <p className="subtitle anim">
        Estructura, subredes, capacidad y diferencias clave
        entre los dos protocolos que sostienen Internet.
      </p>
      <div className="anim" style={{display:'flex',gap:'10px',marginTop:'4px'}}>
        {['Bits & Bytes','Subnetting','Estática vs Dinámica','Comparación'].map((t,i)=>(
          <span key={i} style={{
            padding:'5px 14px',borderRadius:'20px',fontSize:'0.78rem',fontWeight:600,
            border:'1.5px solid var(--border)',color:'var(--text-mid)'
          }}>{t}</span>
        ))}
      </div>
      <p className="anim" style={{color:'var(--text-light)',fontSize:'0.82rem',marginTop:'44px'}}>
        Universidad — 2026
      </p>
    </>
  );
}
