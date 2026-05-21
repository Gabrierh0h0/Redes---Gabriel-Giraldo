export default function Slide15Conclusion() {
  return (
    <>
      <div className="label anim">Cierre</div>
      <h2 className="title anim">
        <span className="hl-teal">Conclusiones</span>
      </h2>
      <div className="grid c2 anim" style={{maxWidth:'950px'}}>
        <div className="card">
          <div className="card-header teal">Lo que aprendimos</div>
          <ul>
            <li className="teal-dot">Las direcciones IP son la base de toda comunicación en redes</li>
            <li className="teal-dot">IPv4 usa 32 bits → 4,300 millones de direcciones (ya agotadas)</li>
            <li className="teal-dot">IPv6 usa 128 bits → espacio prácticamente ilimitado</li>
            <li className="teal-dot">El subnetting permite organizar redes de forma eficiente</li>
            <li className="teal-dot">IPv6 es más seguro, más rápido y más simple en su cabecera</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header blue">Lo que viene</div>
          <ul>
            <li>La adopción de IPv6 crece cada año (~45% del tráfico en 2024)</li>
            <li>IoT, 5G y la nube aceleran la migración a IPv6</li>
            <li>Mecanismos de transición: Dual Stack, Tunneling, NAT64</li>
            <li>IPv4 e IPv6 van a coexistir por varios años más</li>
            <li>Pero el futuro es definitivamente IPv6</li>
          </ul>
        </div>
      </div>
      <div className="anim" style={{
        maxWidth:'950px',width:'100%',marginTop:'20px',
        padding:'20px 28px',borderRadius:'var(--radius)',
        background:'var(--text)',color:'#fff',textAlign:'center'
      }}>
        <p style={{fontSize:'1rem',fontWeight:500,lineHeight:1.6}}>
          "Entender IPv4 e IPv6 no es solo un tema de clase — es la base para entender
          cómo funciona todo Internet."
        </p>
      </div>
    </>
  );
}
