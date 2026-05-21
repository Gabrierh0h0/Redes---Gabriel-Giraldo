export default function Slide07Subnetting() {
  return (
    <>
      <h2 className="title anim">
        <span className="hl-teal">Subnetting</span> — Crear Subredes
      </h2>
      <p className="subtitle anim">
        El subnetting divide una red grande en partes más pequeñas. Se "toman prestados" bits de host para crear más redes.
      </p>
      <div className="grid c2 anim" style={{maxWidth:'950px'}}>
        <div className="card">
          <div className="card-header teal">Cómo funciona</div>
          <p style={{marginBottom:'10px'}}>
            De los bits de host, tomamos algunos y los convertimos en bits de subred.
            Más bits prestados = más subredes, pero menos hosts en cada una.
          </p>
          <div className="mask-bar">
            {Array.from({length:32}).map((_,i)=>(
              <div key={i} className={`mask-cell ${i<26?'net':'host'}`}/>
            ))}
          </div>
          <p style={{fontSize:'0.75rem',textAlign:'center',color:'var(--text-light)',marginTop:'4px'}}>
            <span style={{color:'var(--blue)'}}>■</span> Red (26 bits) &nbsp;
            <span style={{color:'var(--amber)'}}>■</span> Host (6 bits) — Máscara /26
          </p>
        </div>
        <div className="card">
          <div className="card-header blue">Fórmulas</div>
          <ul>
            <li><strong>Subredes =</strong> 2<sup>n</sup> donde n = bits prestados</li>
            <li><strong>Hosts por subred =</strong> 2<sup>h</sup> − 2 donde h = bits de host</li>
            <li className="amber-dot">El <strong>−2</strong> es porque se restan la dirección de red y la de broadcast</li>
          </ul>
          <div style={{marginTop:'14px',padding:'12px',background:'var(--bg-alt)',borderRadius:'var(--radius)'}}>
            <p style={{fontSize:'0.85rem',fontFamily:'JetBrains Mono',textAlign:'center'}}>
              /26 → 2² = <strong>4 subredes</strong>, 2⁶−2 = <strong>62 hosts</strong> c/u
            </p>
          </div>
        </div>
      </div>
      <div className="card anim" style={{maxWidth:'950px',marginTop:'14px'}}>
        <div className="card-header teal">Ejemplo paso a paso: 192.168.1.0/26</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'8px',marginTop:'8px',textAlign:'center'}}>
          {[
            {sub:'Subred 1',range:'.0 – .63',usable:'.1 – .62'},
            {sub:'Subred 2',range:'.64 – .127',usable:'.65 – .126'},
            {sub:'Subred 3',range:'.128 – .191',usable:'.129 – .190'},
            {sub:'Subred 4',range:'.192 – .255',usable:'.193 – .254'},
          ].map((s,i)=>(
            <div key={i} style={{padding:'10px',borderRadius:'6px',background:'var(--bg-alt)',border:'1px solid var(--border)'}}>
              <strong style={{fontSize:'0.82rem',color:'var(--teal)'}}>{s.sub}</strong>
              <p style={{fontSize:'0.75rem',fontFamily:'JetBrains Mono',marginTop:'4px'}}>Rango: {s.range}</p>
              <p style={{fontSize:'0.72rem',color:'var(--text-light)'}}>Usables: {s.usable}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
