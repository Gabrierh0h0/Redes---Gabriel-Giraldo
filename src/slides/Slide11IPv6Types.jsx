export default function Slide11IPv6Types() {
  return (
    <>
      <h2 className="title anim">
        Tipos de Direcciones <span className="hl-violet">IPv6</span>
      </h2>
      <p className="subtitle anim">
        IPv6 elimina el broadcast y define tres tipos de direcciones.
      </p>
      <div className="grid c3 anim" style={{maxWidth:'1000px'}}>
        <div className="card">
          <div className="card-header violet">Unicast</div>
          <h3>Un solo destino</h3>
          <p>El paquete va a una única interfaz de red.</p>
          <ul style={{marginTop:'8px'}}>
            <li className="violet-dot"><strong>Global (2000::/3):</strong> equivalente a una IP pública</li>
            <li className="violet-dot"><strong>Link-local (fe80::/10):</strong> solo funciona dentro del mismo enlace</li>
            <li className="violet-dot"><strong>Loopback (::1):</strong> igual que 127.0.0.1 en IPv4</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header teal">Multicast</div>
          <h3>Grupo de destinos</h3>
          <p>El paquete llega a todos los dispositivos que estén suscritos a ese grupo (ff00::/8).</p>
          <ul style={{marginTop:'8px'}}>
            <li className="teal-dot">Reemplaza al broadcast de IPv4</li>
            <li className="teal-dot">Solo reciben los que están en el grupo</li>
            <li className="teal-dot">ff02::1 = todos los nodos del enlace</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header blue">Anycast</div>
          <h3>El más cercano</h3>
          <p>Varias interfaces tienen la misma dirección, pero el paquete llega solo a la más cercana.</p>
          <ul style={{marginTop:'8px'}}>
            <li>Usa el mismo formato que unicast</li>
            <li>El router elige la ruta más corta</li>
            <li>Se usa en CDNs y DNS para balanceo</li>
          </ul>
        </div>
      </div>
      <div className="callout teal anim" style={{marginTop:'14px'}}>
        <p>
          <strong>Diferencia clave con IPv4:</strong> en IPv4 existe broadcast (enviar a TODOS). En IPv6 no existe — 
          se usa multicast, que es más eficiente porque solo lo reciben los interesados.
        </p>
      </div>
    </>
  );
}
