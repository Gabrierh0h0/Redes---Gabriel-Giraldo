export default function Slide06IPv4Classes() {
  const classes = [
    { cls:'A', range:'1.0.0.0 – 126.x.x.x', mask:'/8 (255.0.0.0)', nets:'128', hosts:'16,777,214', color:'var(--blue)' },
    { cls:'B', range:'128.0.0.0 – 191.x.x.x', mask:'/16 (255.255.0.0)', nets:'16,384', hosts:'65,534', color:'var(--teal)' },
    { cls:'C', range:'192.0.0.0 – 223.x.x.x', mask:'/24 (255.255.255.0)', nets:'2,097,152', hosts:'254', color:'var(--violet)' },
    { cls:'D', range:'224.0.0.0 – 239.x.x.x', mask:'—', nets:'Multicast', hosts:'—', color:'var(--amber)' },
    { cls:'E', range:'240.0.0.0 – 255.x.x.x', mask:'—', nets:'Reservada', hosts:'—', color:'var(--coral)' },
  ];
  return (
    <>
      <h2 className="title anim">
        Clases de <span className="hl-blue">IPv4</span>
      </h2>
      <p className="subtitle anim">
        Las direcciones IPv4 se clasifican en 5 clases. Las clases A, B y C son las que se usan para asignar a dispositivos.
      </p>
      <div className="anim" style={{overflowX:'auto',width:'100%',maxWidth:'1050px'}}>
        <table className="clean-table">
          <thead>
            <tr>
              <th>Clase</th><th>Rango</th><th>Máscara</th><th>Redes</th><th>Hosts por red</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c,i)=>(
              <tr key={i}>
                <td><span style={{color:c.color,fontWeight:800}}>Clase {c.cls}</span></td>
                <td style={{fontFamily:'JetBrains Mono',fontSize:'0.8rem'}}>{c.range}</td>
                <td style={{fontSize:'0.82rem'}}>{c.mask}</td>
                <td>{c.nets}</td>
                <td>{c.hosts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="callout amber anim" style={{marginTop:'14px'}}>
        <p>
          <strong>Clave:</strong> A mayor cantidad de hosts por red, menor cantidad de redes posibles (y viceversa). 
          Clase A = pocas redes enormes. Clase C = muchas redes pequeñas.
        </p>
      </div>
    </>
  );
}
