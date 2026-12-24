// Configuración editable. Medidas visibles del museo y margen de impresión.
const contenido = {
  "museo": {
    "capacidad": 6,
    "margenMM": 1,
    "marcos": [
      {
        "id": "rect-p",
        "nombre": "Rectangular pequeño",
        "forma": "rect",
        "anchoMM": 19,
        "altoMM": 26
      },
      {
        "id": "rect-g",
        "nombre": "Rectangular grande",
        "forma": "rect",
        "anchoMM": 19,
        "altoMM": 28
      },
      {
        "id": "oval-1",
        "nombre": "Óvalo 1",
        "forma": "oval",
        "anchoMM": 28,
        "altoMM": 34
      },
      {
        "id": "oval-2",
        "nombre": "Óvalo 2",
        "forma": "oval",
        "anchoMM": 28,
        "altoMM": 34
      },
      {
        "id": "heart-1",
        "nombre": "Corazón 1",
        "forma": "heart",
        "anchoMM": 23,
        "altoMM": 23
      },
      {
        "id": "heart-2",
        "nombre": "Corazón 2",
        "forma": "heart",
        "anchoMM": 23,
        "altoMM": 23
      }
    ]
  },
  "whatsapp": "",
  "mensajeVale": "Mi amor, quiero canjear mi vale por una cena de aniversario ♡ ¿Cuándo vamos?",
  "comidas": [
    "Sorpréndeme",
    "Comida coreana",
    "Cortes de carne",
    "Comida italiana",
    "Comida mexicana",
    "Comida japonesa",
    "Mariscos",
    "Otra opción (la platicamos)"
  ],
  "ambientes": [
    "Sorpréndeme",
    "Elegante y romántico",
    "Casual y acogedor",
    "Terraza con bonita vista",
    "Íntimo y tranquilo",
    "Al aire libre"
  ],
  "carta": [
    "Mi amor, hoy cumplimos tres años juntos y me siento muy afortunado de que me hayas elegido para compartir tu vida conmigo. Quién diría que de aquel trabajo del que los dos salimos sin ganas de volver iba a salir algo tan bonito.",
    "Me encanta recordar aquellas tardes de paletas, crepas y café, y cómo poco a poco nos fuimos acercando hasta aquel beso que cambió nuestra historia. Desde entonces hemos vivido momentos que no cambiaría por nada.",
    "Te admiro muchísimo. Admiro tu inteligencia, tu disciplina, tus ganas de salir adelante y esa energía que tienes para cumplir con el trabajo, la escuela y el ejercicio. Me llena de orgullo todo lo que has conseguido y verte cada vez más cerca de titularte como ingeniera. Y después de tres años, tu sonrisa y tu cara bonita me siguen encantando.",
    "Gracias por tu paciencia, por todo el amor que me has demostrado y, sobre todo, por creer en mí. Incluso en los momentos difíciles, me has demostrado que confías en mí y en lo que puedo llegar a conseguir. Tu confianza me ha motivado a seguir adelante y a trabajar por un futuro mejor para los dos. Quiero corresponder a ese apoyo y compartir contigo una vida llena de tranquilidad, comodidades y experiencias bonitas, porque mereces eso y mucho más.",
    "Gracias por enseñarme a ser más paciente, a abrirme un poco más a los demás y a ser más generoso. Eres mi apoyo en los días pesados y una inspiración para seguir creciendo. Te amo, te admiro, te respeto y te sigo deseando.",
    "Me ilusiona pensar en nuestros viajes, en nuestros proyectos, en vernos cumplir nuestras metas profesionales, vivir juntos y algún día casarnos. Quiero seguir disfrutando contigo tanto de las grandes aventuras como de esas pequeñas salidas por un café.",
    "Feliz tercer aniversario y feliz Navidad, mi amor. Por todas las historias que todavía nos quedan por escribir. Te amo."
  ],
  "recuerdos": [],
  "fotos": [
    {
      "archivo": "fotos/foto-01.jpg",
      "titulo": "♡",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-02.jpg",
      "titulo": "♡",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-03.jpg",
      "titulo": "♡",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-04.jpg",
      "titulo": "Alimentando venados",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-05.jpg",
      "titulo": "Alimentando venados",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-06.jpg",
      "titulo": "Cada experiencia contigo es especial",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-07.jpg",
      "titulo": "Caminata en Tlaquepaque",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-08.jpg",
      "titulo": "Charros",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-09.jpg",
      "titulo": "Cine lounge",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-10.jpg",
      "titulo": "Cita en el zoológico",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-11.jpg",
      "titulo": "Dia de picnic",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-12.jpg",
      "titulo": "Nuestra primer clase de cocina juntos",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-13.jpg",
      "titulo": "Hicimos orejitas",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-14.jpg",
      "titulo": "Nuestro primer viaje juntos",
      "texto": "Arandas, nuestro primer viaje juntos. Fue corto, pero nos la pasamos muy a gusto.",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-15.jpg",
      "titulo": "Pareja fitness en carreras",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-16.jpg",
      "titulo": "Pareja fitness en el nevado",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-17.jpg",
      "titulo": "Pareja fitness en la barranca",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-18.jpg",
      "titulo": "Pareja fitness en otra carrera",
      "texto": "",
      "grupo": "Citas"
    },
    {
      "archivo": "fotos/foto-19.jpg",
      "titulo": "Amo tu sonrisa",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-20.jpg",
      "titulo": "Aunque me veas feo te quiero",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-21.jpg",
      "titulo": "Pero a veces también me ves bonito ♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-22.jpg",
      "titulo": "Barbie electrónica",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-23.jpg",
      "titulo": "Barbie tornera",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-24.jpg",
      "titulo": "Eres increíble ♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-25.jpg",
      "titulo": "Esta es la primer foto de tí que me mandaste y, como siempre, te veías hermosa",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-26.jpg",
      "titulo": "Hasta con esa camisa fea logras verte hermosa",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-27.jpg",
      "titulo": "Hermosa ♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-28.jpg",
      "titulo": "Inge concentrada 🤔",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-29.jpg",
      "titulo": "Me encantan las fotos que me envías",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-30.jpg",
      "titulo": "Te amo con todo y tus vicios",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-31.jpg",
      "titulo": "Te queda muy bien esa playera ♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-32.jpg",
      "titulo": "Esta relación es increíble",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-33.jpg",
      "titulo": "Para mí eres como un sueño hecho realidad",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-34.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-35.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-36.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-37.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-38.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-39.jpg",
      "titulo": "♡",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-40.jpg",
      "titulo": "Eres la mejor en todo lo que haces",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-41.jpg",
      "titulo": "La más nerd de la relación",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-42.jpg",
      "titulo": "Me siento afortunado por estar contigo",
      "texto": ""
    },
    {
      "archivo": "fotos/foto-43.jpg",
      "titulo": "♡",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-44.jpg",
      "titulo": "Cena patriota con mi tio Frangie",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-45.jpg",
      "titulo": "Eres un peligro al volante",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-46.jpg",
      "titulo": "Inge preciosa siendo explotada",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-47.jpg",
      "titulo": "Junto a tí el arte parece tan ordinario",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-48.jpg",
      "titulo": "Nuestra primera cita en el fogón",
      "texto": "Llegamos alrededor de las siete y comimos tanto que fuimos de los últimos en salir. Las mesas ya estaban recogidas, Rodolfo esperaba a nuestro lado y nosotros seguíamos comiendo. Hasta su nombre seguimos recordando.",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-49.jpg",
      "titulo": "Regalo de la navidad pasada 2025",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-50.jpg",
      "titulo": "Tu manera de quererme conquistar",
      "texto": "",
      "grupo": "Recuerdos"
    },
    {
      "archivo": "fotos/foto-51.jpg",
      "titulo": "Twins navideños",
      "texto": "",
      "grupo": "Recuerdos"
    }
  ],
  "admiro": [
    {
      "titulo": "Tu inteligencia",
      "texto": "El primer lugar de tu generación en el TSU y tu camino hacia la titulación de ingeniería son motivos de enorme orgullo para mí.",
      "archivo": "fotos/foto-41.jpg"
    },
    {
      "titulo": "Tu disciplina",
      "texto": "Admiro cómo encuentras la energía para cumplir con tu trabajo, tus estudios y el ejercicio, y cómo te esfuerzas por hacer bien las cosas."
    },
    {
      "titulo": "Tu sonrisa",
      "texto": "Tu cara bonita, tu sonrisa y tu feminidad me siguen encantando.",
      "archivo": "fotos/foto-19.jpg"
    },
    {
      "titulo": "Tus ganas de crecer",
      "texto": "Me inspira verte salir adelante y perseguir tus metas con tanta determinación.",
      "archivo": "fotos/foto-40.jpg"
    }
  ],
  "futuro": [
    {
      "titulo": "Conocer el mundo",
      "texto": "Alemania, Colombia, Inglaterra, muchas playas y montañas. Quiero descubrir nuevos lugares contigo.",
      "archivo": "fotos/futuro-viajar.jpg"
    },
    {
      "titulo": "El Chepe",
      "texto": "Recorrer Chihuahua en tren y disfrutar juntos del camino.",
      "archivo": "fotos/futuro-chepe.jpg"
    },
    {
      "titulo": "Nuestro triatlón",
      "texto": "Tú nadando, yo en bicicleta y los dos corriendo. Una aventura en equipo.",
      "archivo": "fotos/futuro-triatlon.jpg"
    },
    {
      "titulo": "Una vida juntos",
      "texto": "Titularnos, crecer profesionalmente, tener nuestro propio negocio, construir un hogar, casarnos y seguir haciendo planes juntos.",
      "archivo": "fotos/futuro-vida-juntos.webp"
    }
  ]
};
