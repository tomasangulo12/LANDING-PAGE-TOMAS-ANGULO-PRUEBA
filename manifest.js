(function () {
  "use strict";
  window.__BRAND__ = {
    name: "Tomás Angulo",
    title: "Psicólogo Clínico",
    tagline: "Acompañamiento terapéutico con presencia real.",
    photo: "assets/img/tomas-angulo-foto.jpg",
    email: "contacto@tomasangulo.pe",
    phone: "+51 999 000 000",
    location: "Lima, Perú",
    social: {
      youtube:   "https://youtube.com/@tomasangulo",
      instagram: "https://instagram.com/tomasangulo",
      tiktok:    "https://tiktok.com/@tomasangulo"
    },
    // ── Pasarela de pagos ──────────────────────────────────
    // Reemplaza estas URLs con tus links reales de Stripe / PayPal / Hotmart
    payment: {
      stripe_base:  "https://buy.stripe.com/TU-LINK",   // cambia por tu link de Stripe
      paypal_base:  "https://paypal.me/tomasangulo",     // cambia por tu PayPal.me
      hotmart_base: "https://hotmart.com/tu-usuario",    // cambia por tu Hotmart
      method: "stripe"  // "stripe" | "paypal" | "hotmart"
    },
    services: [
      { name: "Terapia Online",                     desc: "Sesiones por videollamada para toda Latinoamérica. Misma calidad clínica, desde tu espacio.", price: "S/ 90",  img: "assets/img/servicio-online.png",         pos: "center center" },
      { name: "Terapia Individual",                  desc: "Espacio confidencial para explorar emociones, patrones y construir herramientas de bienestar.", price: "S/ 120", img: "assets/img/servicio-individual.png",     pos: "center 20%" },
      { name: "Terapia de Pareja",                   desc: "Mejora la comunicación, resuelve conflictos y fortalece el vínculo con tu pareja.",            price: "S/ 150", img: "assets/img/servicio-pareja.png",         pos: "center 20%" },
      { name: "Terapia para Familias Tradicionales", desc: "Acompañamiento en dinámicas familiares, roles, límites y comunicación intergeneracional.",    price: "S/ 160", img: "assets/img/servicio-familias-trad.png",  pos: "center 30%" },
      { name: "Terapia para Familias Ensambladas",   desc: "Apoyo para familias que integran nuevos miembros, adaptación de roles y vínculos afectivos.", price: "S/ 160", img: "assets/img/servicio-familias-ensam.png", pos: "center 25%" },
      { name: "Terapia Infantil",                    desc: "Atención especializada para niños con dificultades emocionales, conductuales o de adaptación.", price: "S/ 110", img: "assets/img/servicio-infantil.png",       pos: "center 30%" },
      { name: "Terapia para Padres Separados",       desc: "Orientación para manejar la co-parentalidad con respeto, claridad y bienestar para los hijos.", price: "S/ 130", img: "assets/img/servicio-padres-sep.png",    pos: "center 25%" },
      { name: "Terapia para Parejas LGBT+",          desc: "Acompañamiento afirmativo para parejas del mismo sexo. Espacio seguro, libre de juicios.",    price: "S/ 150", img: "assets/img/servicio-lgbt.png",           pos: "center 30%" }
    ],
    courses: [
      { name: "Inteligencia Emocional Aplicada",    desc: "8 semanas para entender y gestionar tus emociones con base científica.", duration: "8 semanas", price_pen: 297, price_usd: 79,  icon: "🧠" },
      { name: "Ansiedad: Comprenderla y Superarla", desc: "Un programa práctico para reducir la ansiedad y recuperar la calma.",      duration: "6 semanas", price_pen: 247, price_usd: 65,  icon: "😌" },
      { name: "Duelo y Transformación",             desc: "Acompañamiento para atravesar pérdidas y encontrar nuevo sentido.",         duration: "4 semanas", price_pen: 197, price_usd: 52,  icon: "🕊️" },
      { name: "Mindfulness Clínico",                desc: "Técnicas de atención plena para reducir el estrés y vivir con más presencia.", duration: "5 semanas", price_pen: 227, price_usd: 60, icon: "🌿" }
    ],
    books: [
      { name: "El Amor es Mucho Más que Decir Te Amo",          desc: "Descubre los verdaderos lenguajes del amor y cómo construir una relación que trascienda las palabras.",                     img: "assets/img/libro-amor-mas-que-te-amo.png",       price_pen: 39, price_usd: 10, tag: "Amor y Pareja"    },
      { name: "El Amor Presente en la Terapia de Parejas",      desc: "Reparar y reconectar: la clave de las parejas. Una guía clínica para quienes quieren salvar su vínculo.",                  img: "assets/img/libro-amor-terapia-parejas.png",      price_pen: 45, price_usd: 12, tag: "Terapia de Pareja" },
      { name: "El Viaje al Amor Propio",                        desc: "Herramientas y estrategias para construir un amor saludable contigo mismo antes de amar a otros.",                          img: "assets/img/libro-viaje-amor-propio.png",         price_pen: 39, price_usd: 10, tag: "Autoconocimiento"  },
      { name: "Hombres que Fueron Infieles",                    desc: "Historias reales de hombres que fueron infieles y ahora intentan no serlo. Un libro honesto y sin filtros.",                img: "assets/img/libro-hombres-infieles.png",          price_pen: 42, price_usd: 11, tag: "Infidelidad"       },
      { name: "La Infidelidad es Mucho Más que Decir Lo Siento",desc: "Todo empieza de nuevo luego de pedir disculpas. Una hoja de ruta para reconstruir la confianza.",                           img: "assets/img/libro-infidelidad-lo-siento.png",    price_pen: 42, price_usd: 11, tag: "Infidelidad"       },
      { name: "¿Piensas en Mí Cuando Estás con tu Esposa?",     desc: "Secretos y amores prohibidos de mujeres que fueron amantes. Una mirada clínica a los vínculos clandestinos.",              img: "assets/img/libro-piensas-en-mi.png",             price_pen: 45, price_usd: 12, tag: "Amor Prohibido"    },
      { name: "Sí Me Amas, Escúchame Más",                      desc: "La escucha como acto de amor. Un libro sobre comunicación profunda en la pareja.",                                          img: "assets/img/libro-si-me-amas.png",                price_pen: 39, price_usd: 10, tag: "Comunicación"      },
      { name: "Sin Apegos Destructivos",                        desc: "Aprende a amar sin perder tu identidad. Reconoce los patrones de apego que te hacen daño y libérate de ellos.",            img: "assets/img/libro-sin-apegos-destructivos.png",  price_pen: 45, price_usd: 12, tag: "Apego"             },
      { name: "Vuelve a Creer",                                  desc: "Afirmaciones positivas para encontrar el amor propio después de una infidelidad. Sana desde adentro.",                     img: "assets/img/libro-vuelve-a-creer.png",            price_pen: 35, price_usd:  9, tag: "Sanación"          }
    ],
    testimonials: [
      { name: "Valeria R.", initials: "VR", text: "Tomás me ayudó a entender patrones que cargaba hace años. Su acompañamiento fue preciso y genuino.", job: "Diseñadora, Lima" },
      { name: "Marco P.",   initials: "MP", text: "Las sesiones transformaron mi relación conmigo mismo. Llegué en crisis y salí con herramientas reales.", job: "Ingeniero, Arequipa" },
      { name: "Sofía M.",   initials: "SM", text: "Lo que más valoro es su presencia. No juzga, escucha de verdad y te guía con claridad.", job: "Docente, Trujillo" }
    ],
    posts: [
      { tag: "Ansiedad",      date: "Mayo 2025",  title: "¿Qué es realmente la ansiedad?",            excerpt: "La ansiedad no es un defecto. Es una señal. Aprendamos a leerla.",                emoji: "😰" },
      { tag: "Duelo",         date: "Abril 2025", title: "Duelo: las fases que nadie te cuenta",      excerpt: "Más allá de las 5 etapas de Kübler-Ross, la experiencia real del duelo.",        emoji: "🕊️" },
      { tag: "Autocompasión", date: "Marzo 2025", title: "Cómo la autocrítica destruye tu bienestar", excerpt: "Tu voz interior puede ser tu peor enemiga. Y también tu mayor aliada.",           emoji: "💛" }
    ]
  };
})();
