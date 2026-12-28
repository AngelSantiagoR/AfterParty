import { Link } from 'react-router';
import './Registro.css';
import imagenRegistro from '../assets/registro.webp.png';

function Registro() {
    return (
        <main className="registro container-fluid">
            <div className='row gx-lg-5 gy-4'>
            <section className="col-12 col-lg-7 registro-promocion">
                <h1>Una nueva historia empieza contigo.</h1>
                <p className='registro-descripcion'>
                    Encuentra ropa, accesorios y decoración
                    para tu próximo evento.
                </p>

                <img
                src={imagenRegistro}
                alt="Vestido de fiesta, copas y ramo de flores"
                className="img-fluid registro-imagen"/>
                <p className='registro-eslogan'>
                    Lo exclusivo, ahora a tu alcance.
                </p>
                </section>
                
                
                <section className="col-12 col-lg-5">
                    <div className='registro-tarjeta'>
                    <h2>Crea tu cuenta</h2>
                    <p className='registro-subtitulo'>
                        Únete a la comunidad AfterParty
                    </p>
 
                    <form className='registro-formulario'>

                        <div className='mb-3'>
                            <label htmlFor="nombre" className='form-label'>
                                Nombre completo
                            </label>

                        <input
                            type="text"
                            className='form-control'
                            id="nombre"
                            name="nombre"
                            autoComplete='name'
                            required
                        />

                        </div>

                        <div className="mb-3">
                            <label htmlFor="correo" className="form-label">
                                Correo electrónico
                                </label>
                        <input
                            type="email"
                            className="form-control"
                            id="correo"
                            name="correo"
                            autoComplete="email"
                            required
                        />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="contrasena" className="form-label">
                                Contraseña
                                </label>
                        <input
                            type="password"
                            className="form-control"
                            id="contrasena"
                            name="contrasena"
                            autoComplete="new-password"
                            minLength={8}
                            aria-describedby="requisitoContrasena"
                            required
                        />
                        <div id="requisitoContrasena" className="form-text">
                            Mínimo 8 caracteres
                            </div>
                        </div>

                        <div className='mb-3'>
                            <label htmlFor="confirmacion-contrasena" className='form-label'>
                                Confirmar contraseña
                            </label>
                        <input
                            type="password"
                            className='form-control'
                            id="confirmacion-contrasena"
                            name="confirmacion-contrasena"
                            autoComplete='new-password'
                            minLength={8}
                            required
                        />
                        
                        </div>

                        <div className="form-check mb-3">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="terminos"
                            name="terminos"
                            required
                        />
                        <label htmlFor="terminos" className="form-check-label">
                            Acepto los términos y condiciones y el aviso de privacidad
                        </label>
                        </div>

                        <div className="text-center">
                            <button type="button" className="btn registro-boton">
                                Crear cuenta
                            </button>
                        </div>

                        <p className="text-center mt-3 registro-inicio-sesion">
                            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                        </p>

                    </form>

                    </div>
                    </section>
            </div>

        </main>
    );
}

export default Registro;