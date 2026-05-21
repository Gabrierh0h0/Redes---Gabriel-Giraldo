export default function Slide08StaticDynamic() {
  return (
    <>
      <h2 className="title anim">
        <span className="hl-coral">Estática</span> vs <span className="hl-teal">Dinámica</span>
      </h2>
      <p className="subtitle anim">
        Hay dos formas de asignarle una dirección IP a un dispositivo.
      </p>
      <div className="grid c2 anim" style={{maxWidth:'950px'}}>
        <div className="card">
          <div className="card-header coral">IP Estática — Manual</div>
          <ul>
            <li className="coral-dot">El administrador escribe la IP directamente en el dispositivo</li>
            <li className="coral-dot">La IP <strong>nunca cambia</strong> (a menos que la cambien manualmente)</li>
            <li className="coral-dot">Se usa en: servidores, impresoras de red, routers, cámaras IP</li>
            <li className="coral-dot">Ventaja: siempre sabes dónde está cada equipo</li>
            <li className="coral-dot">Riesgo: si dos equipos tienen la misma IP → conflicto</li>
          </ul>
          <div style={{marginTop:'14px',padding:'12px',background:'var(--bg-alt)',borderRadius:'var(--radius)',textAlign:'center'}}>
            <p style={{fontFamily:'JetBrains Mono',fontSize:'0.82rem',color:'var(--text-mid)'}}>
              IP: 192.168.1.100<br/>
              Máscara: 255.255.255.0<br/>
              Gateway: 192.168.1.1
            </p>
          </div>
        </div>
        <div className="card">
          <div className="card-header teal">IP Dinámica — DHCP</div>
          <ul>
            <li className="teal-dot">Un servidor <strong>DHCP</strong> asigna la IP automáticamente</li>
            <li className="teal-dot">La IP puede cambiar cada vez que el equipo se conecta</li>
            <li className="teal-dot">Se usa en: computadores de oficina, celulares, portátiles</li>
            <li className="teal-dot">Ventaja: sin configuración manual, sin conflictos</li>
            <li className="teal-dot">El DHCP también entrega máscara, gateway y DNS</li>
          </ul>
          <div style={{marginTop:'14px'}}>
            <p style={{fontSize:'0.78rem',color:'var(--text-light)',marginBottom:'6px',textAlign:'center'}}>Proceso DHCP (4 pasos):</p>
            {['1. DISCOVER — Cliente busca un servidor DHCP',
              '2. OFFER — Servidor ofrece una IP disponible',
              '3. REQUEST — Cliente acepta la oferta',
              '4. ACK — Servidor confirma la asignación'].map((s,i)=>(
              <div key={i} style={{
                padding:'6px 12px',marginBottom:'4px',borderRadius:'4px',
                background:'var(--bg-alt)',fontSize:'0.8rem',color:'var(--text-mid)'
              }}>{s}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
