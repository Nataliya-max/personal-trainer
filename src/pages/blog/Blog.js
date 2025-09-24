import './Blog.css';

export default function Blog() {
  const fotos = [
    {
      src: "/mujerdeportista.jpg",
      text: "A partir de los 40 años, muchas mujeres comienzan a experimentar cambios físicos y hormonales que marcan una nueva etapa en su vida. El deporte se convierte en un aliado fundamental para atravesar este proceso con mayor bienestar, ya que contribuye no solo a mantener la salud física, sino también a fortalecer la autoestima y la calidad de vida. La llegada de la menopausia implica una disminución en la producción de estrógenos y progesterona, lo que puede desencadenar síntomas como sofocos, cambios de humor, aumento de peso y pérdida de masa ósea. La práctica regular de actividad física ayuda a mitigar estos efectos, regulando el metabolismo y favoreciendo un mejor equilibrio hormonal."
    },
    {
      src: "/weight.jpg",
      text: "El deporte es clave en la prevención de la osteoporosis, un problema frecuente en mujeres después de los 40 años debido a la disminución de estrógenos. Ejercicios de resistencia como caminar, correr suavemente, hacer pesas o practicar yoga fortalecen los huesos y reducen el riesgo de fracturas. Además, la actividad física regular favorece la salud cardiovascular. Durante la menopausia, aumenta el riesgo de hipertensión y enfermedades cardíacas. Realizar ejercicios aeróbicos, como nadar o montar en bicicleta, mejora la circulación sanguínea, regula la presión arterial y fortalece el corazón. El deporte también es una herramienta poderosa para controlar el peso corporal. Los cambios hormonales suelen ralentizar el metabolismo y favorecer la acumulación de grasa, sobre todo en la zona abdominal. Una combinación de entrenamiento cardiovascular y de fuerza contribuye a mantener un peso saludable y a conservar la masa muscular."
    },
    {
      src: "/run.jpg",
      text: "En el plano psicológico, la actividad física libera endorfinas, conocidas como las “hormonas de la felicidad”. Esto ayuda a combatir la ansiedad, la irritabilidad y los episodios depresivos que muchas mujeres experimentan durante la menopausia, mejorando así el estado de ánimo y la estabilidad emocional. El sueño también puede verse afectado en esta etapa de la vida. El insomnio y los despertares nocturnos son comunes. La práctica de deportes como pilates, estiramientos o ejercicios de respiración mejora la calidad del sueño y favorece la relajación del sistema nervioso. Otro aspecto relevante es la salud sexual. El deporte mejora la circulación sanguínea, incluyendo la zona pélvica, lo que ayuda a reducir la sequedad vaginal y a mantener una vida íntima más satisfactoria. Asimismo, fortalece el suelo pélvico, previniendo problemas como la incontinencia urinaria."
    },
    {
      src: "/jump.jpg",
      text: "El deporte no solo impacta en la salud individual, también en el ámbito social. Participar en actividades grupales como clases de baile, gimnasia o caminatas organizadas permite compartir experiencias, fortalecer vínculos sociales y sentirse acompañada en esta etapa de cambios. En conclusión, para la mujer mayor de 40 años el deporte es mucho más que una actividad física: es una estrategia integral de bienestar. Ayuda a equilibrar las hormonas, a prevenir enfermedades crónicas, a cuidar la salud mental y a disfrutar de una vida plena y activa durante la menopausia y más allá."
    },
  ];

  return (
    <div className="main-container">
      {fotos.map((foto, id) => (
        <div
          key={id}
          className={`content-container ${id % 2 === 0 ? "reverse" : ""}`}
        >
          <div className="text-container">
            <p>{foto.text}</p>
          </div>
          <div className="image-container">
            <img src={foto.src} alt={foto.text} />
          </div>
        </div>
      ))}
    </div>
  );
}
