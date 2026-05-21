export default function Slide10IPv6Abbreviation() {
  return (
    <>
      <h2 className="title anim">
        Cómo se <span className="hl-violet">Abrevia</span> una IPv6
      </h2>
      <p className="subtitle anim">
        Las direcciones IPv6 son muy largas, pero existen dos reglas para acortarlas.
      </p>
      <div className="grid c2 anim" style={{maxWidth:'950px'}}>
        <div className="card">
          <div className="card-header violet">Regla 1 — Quitar ceros a la izquierda</div>
          <p style={{marginBottom:'12px'}}>Dentro de cada grupo, se eliminan los ceros iniciales.</p>
          <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
            <div style={{padding:'10px',borderRadius:'6px',background:'var(--bg-alt)',fontFamily:'JetBrains Mono',fontSize:'0.82rem'}}>
              <span style={{color:'var(--text-light)'}}>Original: </span>
              2001:<strong style={{color:'var(--coral)'}}>0</strong>db8:<strong style={{color:'var(--coral)'}}>00</strong>a3:<strong style={{color:'var(--coral)'}}>0000</strong>:0000:8a2e:<strong style={{color:'var(--coral)'}}>0</strong>370:7334
            </div>
            <div style={{textAlign:'center',color:'var(--violet)',fontWeight:700}}>↓</div>
            <div style={{padding:'10px',borderRadius:'6px',background:'rgba(124,58,237,0.06)',fontFamily:'JetBrains Mono',fontSize:'0.82rem',border:'1px solid rgba(124,58,237,0.2)'}}>
              <span style={{color:'var(--text-light)'}}>Resultado: </span>
              <strong style={{color:'var(--violet)'}}>2001:db8:a3:0:0:8a2e:370:7334</strong>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header violet">Regla 2 — Reemplazar ceros consecutivos con ::</div>
          <p style={{marginBottom:'12px'}}>Grupos consecutivos de solo ceros se pueden reemplazar con <strong>::</strong> (una sola vez).</p>
          <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
            <div style={{padding:'10px',borderRadius:'6px',background:'var(--bg-alt)',fontFamily:'JetBrains Mono',fontSize:'0.82rem'}}>
              <span style={{color:'var(--text-light)'}}>Después de R1: </span>
              2001:db8:a3:<strong style={{color:'var(--coral)'}}>0:0</strong>:8a2e:370:7334
            </div>
            <div style={{textAlign:'center',color:'var(--violet)',fontWeight:700}}>↓</div>
            <div style={{padding:'10px',borderRadius:'6px',background:'rgba(124,58,237,0.06)',fontFamily:'JetBrains Mono',fontSize:'0.82rem',border:'1px solid rgba(124,58,237,0.2)'}}>
              <span style={{color:'var(--text-light)'}}>Final: </span>
              <strong style={{color:'var(--violet)'}}>2001:db8:a3::8a2e:370:7334</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="callout coral anim" style={{marginTop:'14px'}}>
        <p>
          <strong>Cuidado:</strong> El <strong>::</strong> solo se puede usar UNA VEZ por dirección. 
          Si se usara dos veces, no se sabría cuántos grupos de ceros corresponden a cada <strong>::</strong>
        </p>
      </div>
    </>
  );
}
