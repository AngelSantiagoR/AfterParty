import "./about.css";
import ContactoForm from "./_components/Contacto.jsx"
const RUTA = "/images/img_der.jpg";

const equipo = [
  { id: 1, nombre: "Angel Santiago", correo: "angel.santiago@ejemplo.com" },
  { id: 2, nombre: "Daniela Yamilet Snatiago Garcia", correo: "daniela.santiago@ejemplo.com" },
  { id: 3, nombre: "Eduardo Lopez Carrillo", correo: "eduardo.lopez@ejemplo.com" },
  { id: 4, nombre: "Jorge Duarte", correo: "jorge.duarte@ejemplo.com" },
  { id: 5, nombre: "Juan José Guzmán", correo: "juan.guzman@ejemplo.com" },
  { id: 6, nombre: "Mauricio Salas Borys", correo: "mauricio.salas@ejemplo.com" },
  { id: 7, nombre: "Michelle Parga", correo: "michelle.parga@ejemplo.com" },
  { id: 8, nombre: "Victor Manuel Vilchis López", correo: "victor.vilchis@ejemplo.com" },
  { id: 9, nombre: "Viridiana Espinosa", correo: "viridiana.espinosa@ejemplo.com" },
];

export default function About() {
  return (
    <main className="body_about">
      <div className="contenedor text-center">
        <h2 className="h2_somos" style={{color:"#49110B"}}>¿Quiénes somos?</h2>
        <p className="subtitulo" style={{color:"#56483B"}}>
          Dale una segunda vida a lo que merece seguir brillando.
          <br />
          Porque toda celebración merece un AfterParty.
        </p>
      </div>

      <section className="mvv container">
        <div className="row g-5">
          <div className="col-12 col-md-6">
            <div className="cuerpo d-flex flex-column gap-5 text-start">
              <div className="bloque">
                <h2 className="text-center">Misión</h2>
                <p className="text-center">
                  Brindar a las personas la oportunidad de lucir increíble en cada celebración mientras cuidan su economia, ofreciendo un servicio de renta de ropa y productos para fiestas de segunda mano que combina estilo, accesibilidad y sostenibilidad. Facilitamos que cada evento sea especial mientras promovemos el consumo responsable y extendemos la vida útil de cada prenda y artículo.
                </p>
              </div>

              <div className="bloque">
                <h2 className="text-center">Visión</h2>
                <p className="text-center">
                  Ser la plataforma líder en renta de moda y artículos festivos de segunda mano, reconocida por transformar la manera en que las personas se preparan para sus celebraciones: accesible para todos, amigable con el medio ambiente y construyendo una comunidad donde el estilo no tiene que costar al planeta. En 5 años, aspiramos a tener presencia nacional, evitando miles de toneladas de residuos textiles y creando una nueva cultura de consumo circular en el sector de eventos.
                </p>
              </div>

              <div className="bloque">
                <h2 className="text-center">Valores</h2>
                <p className="text-center">
                  Responsabilidad: Cumplimos lo que prometemos: puntualidad en entregas, cuidado en cada detalle y respeto por nuestros clientes y el medio ambiente.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <img
              src={RUTA}
              className="img_tam w-100 h-100"
              alt="Productos de AfterParty"
            />
          </div>
        </div>
      </section>

        <ContactoForm />

      <h2 className="h2_equipo text-center">Equipo</h2>

      <div className="equipo container">
        <div className="row g-4">
          {equipo.map((persona) => (
            <div key={persona.id} className="col-12 col-sm-6 col-lg-4">
              <div className="col_fondo h-100 text-start">
                {persona.nombre}: {persona.correo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}