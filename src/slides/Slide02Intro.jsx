export default function Slide02Intro() {
  return (
    <>
      <div className="label anim">Sección 01</div>
      <h2 className="title anim">Introducción</h2>
      <p className="subtitle anim">
        Cada dispositivo que se conecta a una red necesita un identificador único
        para poder comunicarse. Ese identificador es la <strong>dirección IP</strong>.
      </p>
      <div className="grid c2 anim">
        <div className="card">
          <div className="card-header blue">¿Qué es una dirección IP?</div>
          <p>
            Es un número único que se asigna a cada dispositivo en una red.
            Funciona como una "dirección postal" digital: le dice a la red
            <strong> de dónde viene</strong> y <strong>hacia dónde va</strong> cada paquete de datos.
          </p>
        </div>
        <div className="card">
          <div className="card-header violet">¿Por qué existen dos versiones?</div>
          <p>
            IPv4 se creó en 1981 con capacidad para ~4,300 millones de direcciones.
            Parecía mucho, pero con la explosión de Internet y dispositivos móviles,
            <strong> se agotaron</strong>. IPv6 nació para solucionar eso con un espacio
            prácticamente infinito.
          </p>
        </div>
      </div>
      <div className="callout anim" style={{marginTop:'16px'}}>
        <p>
          <strong>Dato para la exposición:</strong> Piensen en IPv4 como un sistema de teléfonos fijos
          con números de 7 dígitos — funcionó bien por años, pero cuando todos quisieron un celular,
          se quedó corto. IPv6 es como pasar a números de 30 dígitos.
        </p>
      </div>
    </>
  );
}
