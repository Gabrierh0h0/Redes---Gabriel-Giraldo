export default function Slide04BitsBytes() {
  const bits = [1,0,1,1,0,0,1,0];
  return (
    <>
      <div className="label anim">Desarrollo — Fundamentos</div>
      <h2 className="title anim">
        <span className="hl-blue">Bits</span> y <span className="hl-blue">Bytes</span>
      </h2>
      <p className="subtitle anim">
        Antes de hablar de IPs, necesitamos entender cómo se representan los datos.
      </p>
      <div className="grid c3 anim">
        <div className="card">
          <div className="card-header blue">Bit</div>
          <h3>La unidad más pequeña</h3>
          <p>Solo tiene dos valores posibles: <strong>0</strong> o <strong>1</strong>.
          Es como un interruptor: apagado o encendido.</p>
        </div>
        <div className="card">
          <div className="card-header blue">Byte = 8 Bits</div>
          <h3>Un grupo de 8</h3>
          <p>Con 8 bits se pueden representar <strong>256 valores</strong> diferentes 
          (del 0 al 255). Cada sección de una IPv4 es un byte.</p>
        </div>
        <div className="card">
          <div className="card-header teal">Octeto</div>
          <h3>En redes = Byte</h3>
          <p>En el contexto de redes, se le llama <strong>octeto</strong> porque 
          son 8 bits. Cada punto en una IPv4 separa un octeto.</p>
        </div>
      </div>
      <div className="card anim" style={{maxWidth:'1050px',marginTop:'16px',textAlign:'center'}}>
        <p style={{marginBottom:'10px',fontSize:'0.82rem',color:'var(--text-light)'}}>
          Ejemplo práctico: ¿cómo se escribe 178 en binario?
        </p>
        <div className="bit-strip">
          {bits.map((b,i)=>(
            <div key={i} className={`bit ${b?'on':'off'}`}>{b}</div>
          ))}
        </div>
        <p style={{marginTop:'8px',fontSize:'0.85rem',color:'var(--text-mid)'}}>
          128 + 32 + 16 + 2 = <strong style={{color:'var(--blue)'}}>178</strong>
        </p>
      </div>
    </>
  );
}
