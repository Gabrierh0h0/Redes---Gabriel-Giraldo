export default function Slide13AddressCapacity() {
  return (
    <>
      <h2 className="title anim">
        Capacidad de <span className="hl-coral">Direccionamiento</span>
      </h2>
      <p className="subtitle anim">
        La diferencia entre la cantidad de direcciones IPv4 e IPv6 es abismal.
      </p>
      <div className="grid c2 anim" style={{maxWidth:'900px'}}>
        <div className="card" style={{textAlign:'center'}}>
          <div className="card-header blue">IPv4 — 2³²</div>
          <div className="stat-value blue" style={{margin:'16px 0 8px',fontSize:'2.4rem'}}>4,294,967,296</div>
          <p style={{fontSize:'0.9rem'}}>Aproximadamente <strong>4,300 millones</strong> de direcciones.</p>
          <div style={{marginTop:'16px'}}>
            <div style={{height:'14px',borderRadius:'7px',background:'var(--bg-alt)',overflow:'hidden'}}>
              <div style={{height:'100%',width:'100%',background:'var(--coral)',borderRadius:'7px'}}/>
            </div>
            <p style={{fontSize:'0.75rem',color:'var(--coral)',marginTop:'4px',fontWeight:600}}>
              100% agotadas desde 2011 (IANA)
            </p>
          </div>
        </div>
        <div className="card" style={{textAlign:'center'}}>
          <div className="card-header violet">IPv6 — 2¹²⁸</div>
          <div className="stat-value violet" style={{margin:'16px 0 8px',fontSize:'1.8rem'}}>
            340,282,366,920,938,<br/>463,463,374,607,431,<br/>768,211,456
          </div>
          <p style={{fontSize:'0.9rem'}}>Más de <strong>340 sextillones</strong> de direcciones.</p>
          <div style={{marginTop:'16px'}}>
            <div style={{height:'14px',borderRadius:'7px',background:'var(--bg-alt)',overflow:'hidden'}}>
              <div style={{height:'100%',width:'2%',background:'var(--teal)',borderRadius:'7px'}}/>
            </div>
            <p style={{fontSize:'0.75rem',color:'var(--teal)',marginTop:'4px',fontWeight:600}}>
              Menos del 1% en uso actualmente
            </p>
          </div>
        </div>
      </div>
      <div className="callout anim" style={{marginTop:'14px'}}>
        <p>
          <strong>Para la exposición:</strong> "IPv4 es como tener un estacionamiento de 4,000 puestos 
          en una ciudad de 8,000 millones de personas. IPv6 es como tener un estacionamiento 
          más grande que todo el planeta."
        </p>
      </div>
    </>
  );
}
