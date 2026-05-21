export default function Slide05IPv4Structure() {
  return (
    <>
      <h2 className="title anim">
        Estructura de <span className="hl-blue">IPv4</span>
      </h2>
      <p className="subtitle anim">
        Una dirección IPv4 tiene <strong>32 bits</strong> divididos en 4 octetos, escritos en decimal y separados por puntos.
      </p>
      <div className="mono anim">
        <span className="v4">192</span><span className="sep">.</span>
        <span className="v4">168</span><span className="sep">.</span>
        <span className="v4">1</span><span className="sep">.</span>
        <span className="v4">10</span>
      </div>
      <div className="anim" style={{display:'flex',gap:'6px',justifyContent:'center',margin:'4px 0 20px'}}>
        {['Octeto 1 — 8 bits','Octeto 2 — 8 bits','Octeto 3 — 8 bits','Octeto 4 — 8 bits'].map((l,i)=>(
          <span key={i} style={{fontSize:'0.72rem',color:'var(--text-light)',width:'100px',textAlign:'center'}}>{l}</span>
        ))}
      </div>
      <div className="grid c2 anim" style={{maxWidth:'900px'}}>
        <div className="card">
          <div className="card-header blue">Porción de Red</div>
          <p>Identifica <strong>a qué red pertenece</strong> el dispositivo. 
          Todos los equipos de la misma red comparten esta parte. 
          Es como el código de área de un teléfono.</p>
        </div>
        <div className="card">
          <div className="card-header amber">Porción de Host</div>
          <p>Identifica al <strong>dispositivo específico</strong> dentro de esa red. 
          Debe ser único en la red local. 
          La <strong>máscara de subred</strong> define dónde termina la red y empieza el host.</p>
        </div>
      </div>
      <div className="callout anim" style={{marginTop:'14px'}}>
        <p>
          <strong>Para explicar:</strong> "Si la IP fuera una dirección postal, la parte de red es la ciudad
          y la parte de host es el número de casa."
        </p>
      </div>
    </>
  );
}
