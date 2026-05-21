export default function Slide14Headers() {
  return (
    <>
      <h2 className="title anim">
        <span className="hl-teal">Cabeceras</span> y Eficiencia
      </h2>
      <p className="subtitle anim">
        IPv6 simplificó su cabecera para que los routers procesen los paquetes más rápido.
      </p>
      <div className="grid c2 anim" style={{maxWidth:'950px'}}>
        <div className="card">
          <div className="card-header blue">Cabecera IPv4 — Variable</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'3px',marginTop:'12px'}}>
            {['Versión','IHL','ToS','Longitud','ID','Flags','Frag Offset','TTL','Protocolo','Checksum','IP Origen','IP Destino'].map((f,i)=>(
              <div key={i} style={{
                padding:'5px 3px',borderRadius:'3px',textAlign:'center',
                fontSize:'0.65rem',fontWeight:600,
                background:i<8?'rgba(45,70,185,0.08)':'rgba(217,119,6,0.08)',
                color:i<8?'var(--blue)':'var(--amber)',
                gridColumn:i>=10?'span 2':'span 1'
              }}>{f}</div>
            ))}
          </div>
          <ul style={{marginTop:'12px'}}>
            <li><strong>20 a 60 bytes</strong> — tamaño variable</li>
            <li>Incluye checksum (el router lo recalcula en cada salto)</li>
            <li>Maneja fragmentación → más lento</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header violet">Cabecera IPv6 — Fija</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'3px',marginTop:'12px'}}>
            {['Versión','Traffic Class','Flow Label','','Payload Len','Next Header','Hop Limit','','IP Origen (128 bits)','','IP Destino (128 bits)',''].map((f,i)=>(
              <div key={i} style={{
                padding:'5px 3px',borderRadius:'3px',textAlign:'center',
                fontSize:'0.65rem',fontWeight:600,
                background:f?'rgba(124,58,237,0.08)':'transparent',
                color:'var(--violet)',
                gridColumn:i===2||i===3?'span 2':i>=8?'span 2':'span 1',
                visibility:f?'visible':'hidden'
              }}>{f||'—'}</div>
            ))}
          </div>
          <ul style={{marginTop:'12px'}}>
            <li className="violet-dot">Siempre <strong>40 bytes</strong> — tamaño fijo</li>
            <li className="violet-dot">Sin checksum → menos trabajo para el router</li>
            <li className="violet-dot">Sin fragmentación en cabecera base → más eficiente</li>
          </ul>
        </div>
      </div>
    </>
  );
}
