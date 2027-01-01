import "./contacto.css";

export default function ContactoProveedores() {
  return (
    <section className="contacto container">
      <div className="contacto-tarjeta">
        <h2 className="contacto-titulo text-center">Contacto para proveedores</h2>
        <p className="contacto-subtitulo text-center">
          ¿Tienes ropa o productos de fiesta que quieras rentar con nosotros?
          Déjanos tus datos y te contactamos.
        </p>

        <form>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="empresa">Empresa o negocio</label>
              <input id="empresa" name="empresa" type="text" className="form-control" required />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="nombre">Nombre completo</label>
              <input id="nombre" name="nombre" type="text" className="form-control" autoComplete="name" required />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="correo">Correo electrónico</label>
              <input id="correo" name="correo" type="email" className="form-control" autoComplete="email" required />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="telefono">Teléfono</label>
              <input id="telefono" name="telefono" type="tel" className="form-control" autoComplete="tel" required />
            </div>
            
            {/* Campo sobre producto, nose si incluirlo o no XD
            <div className="col-12">
              <label className="form-label" htmlFor="producto">¿Qué quieres rentar?</label>
              <select id="producto" name="producto" className="form-select" required defaultValue="">
                <option value="" disabled>Selecciona una opción</option>
                <option>Ropa de fiesta</option>
                <option>Accesorios</option>
                <option>Mobiliario y decoración</option>
                <option>Audio e iluminación</option>
                <option>Otro</option>
              </select>
            </div>*/}
            
            <div className="col-12">
              <label className="form-label" htmlFor="mensaje">Cuéntanos de tu producto</label>
              <textarea id="mensaje" name="mensaje" className="form-control" rows="4" required />
            </div>
            <div className="col-12 text-center">
              <button type="submit" className="btn contacto-boton">Enviar</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
