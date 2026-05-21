export default function Slide03Objectives() {
  const items = [
    'Entender qué son bits, bytes y cómo se construyen las direcciones IP.',
    'Conocer la estructura de IPv4 (32 bits) e IPv6 (128 bits).',
    'Aprender a crear subredes y cuántas redes/hosts se pueden tener.',
    'Diferenciar entre asignación estática y dinámica (DHCP).',
    'Comparar IPv4 vs IPv6 en capacidad, seguridad y eficiencia.',
    'Entender cómo se abrevian las direcciones IPv6.',
  ];
  return (
    <>
      <div className="label anim">Sección 02</div>
      <h2 className="title anim">
        Objetivos de la <span className="hl-teal">Presentación</span>
      </h2>
      <div className="anim" style={{maxWidth:'700px',width:'100%'}}>
        {items.map((t,i)=>(
          <div key={i} style={{
            display:'flex',alignItems:'flex-start',gap:'14px',
            padding:'14px 0',borderBottom: i < items.length-1 ? '1px solid var(--border)' : 'none'
          }}>
            <span style={{
              minWidth:'28px',height:'28px',borderRadius:'50%',
              background:'var(--teal)',color:'#fff',
              display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:'0.78rem',fontWeight:700
            }}>{i+1}</span>
            <p style={{fontSize:'0.92rem',color:'var(--text-mid)',lineHeight:1.6}}>{t}</p>
          </div>
        ))}
      </div>
    </>
  );
}
