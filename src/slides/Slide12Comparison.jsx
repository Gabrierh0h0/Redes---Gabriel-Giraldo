export default function Slide12Comparison() {
  const rows = [
    ['Tamaño','32 bits (4 bytes)','128 bits (16 bytes)'],
    ['Formato','Decimal: 192.168.1.1','Hexadecimal: 2001:db8::1'],
    ['Direcciones totales','~4,300 millones','~340 sextillones'],
    ['Configuración','Manual o DHCP','SLAAC (automática) + DHCPv6'],
    ['Seguridad','IPsec es opcional','IPsec viene integrado'],
    ['Broadcast','Sí','No — usa Multicast'],
    ['Fragmentación','Routers y emisor','Solo el emisor'],
    ['Cabecera','Variable: 20–60 bytes','Fija: 40 bytes'],
    ['NAT','Necesario (pocas IPs)','Innecesario (sobran IPs)'],
    ['Checksum','Sí, en cabecera','No (lo hacen capas superiores)'],
  ];
  return (
    <>
      <h2 className="title anim">
        <span className="hl-blue">IPv4</span> vs <span className="hl-violet">IPv6</span>
      </h2>
      <p className="subtitle anim">Resumen de las diferencias más importantes entre ambos protocolos.</p>
      <div className="anim" style={{overflowY:'auto',maxHeight:'68vh',width:'100%',maxWidth:'1000px'}}>
        <table className="clean-table">
          <thead>
            <tr>
              <th>Característica</th>
              <th className="ipv4">IPv4</th>
              <th className="ipv6">IPv6</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
