export default function Slide09IPv6Structure() {
  const groups = ['2001','0db8','85a3','0000','0000','8a2e','0370','7334'];
  return (
    <>
      <h2 className="title anim">
        Estructura de <span className="hl-violet">IPv6</span>
      </h2>
      <p className="subtitle anim">
        IPv6 tiene <strong>128 bits</strong> organizados en 8 grupos de 4 dígitos hexadecimales, separados por dos puntos.
      </p>
      <div className="mono anim" style={{fontSize:'1.1rem'}}>
        {groups.map((g,i)=>(
          <span key={i}>
            <span className="v6">{g}</span>
            {i<7 && <span className="sep">:</span>}
          </span>
        ))}
      </div>
      <div className="anim" style={{display:'flex',gap:'4px',justifyContent:'center',flexWrap:'wrap',margin:'6px 0 18px'}}>
        {groups.map((_,i)=>(
          <span key={i} style={{fontSize:'0.68rem',color:'var(--text-light)',width:'68px',textAlign:'center'}}>
            Grupo {i+1} — 16 bits
          </span>
        ))}
      </div>
      <div className="grid c3 anim" style={{maxWidth:'900px'}}>
        <div className="card stat">
          <div className="stat-value violet">128</div>
          <div className="stat-label">bits por dirección</div>
        </div>
        <div className="card stat">
          <div className="stat-value violet">8</div>
          <div className="stat-label">grupos (hextets)</div>
        </div>
        <div className="card stat">
          <div className="stat-value violet" style={{fontSize:'1.6rem'}}>3.4 × 10³⁸</div>
          <div className="stat-label">direcciones posibles</div>
        </div>
      </div>
      <div className="callout anim" style={{marginTop:'14px',borderColor:'var(--violet)',background:'rgba(124,58,237,0.04)'}}>
        <p>
          <strong>Para dimensionar:</strong> si repartiéramos todas las direcciones IPv6 entre los 8,000 millones 
          de personas del planeta, cada uno recibiría más de 4 × 10²⁸ direcciones.
        </p>
      </div>
    </>
  );
}
