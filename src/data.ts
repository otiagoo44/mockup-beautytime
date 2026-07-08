// ==== CONFIG ====
// Número de WhatsApp a confirmar por el negocio.
export const NUMERO_A_CONFIRMAR = "595000000000"; // reemplazar por el real
export const INSTAGRAM_HANDLE = "@beautytime_py";
export const INSTAGRAM_URL = "https://instagram.com/beautytime_py";

export function waLink(mensaje: string) {
  const base = `https://wa.me/${NUMERO_A_CONFIRMAR}`;
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}

export const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "HIFU", href: "#hifu" },
  { label: "Precios", href: "#precios" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Proceso", href: "#proceso" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const benefitBar = [
  "Efecto lifting sin cirugía",
  "Mejora apariencia de flacidez",
  "Zonas faciales y corporales",
  "Sin agujas",
  "Consulta rápida por WhatsApp",
];

export const zonas = [
  {
    nombre: "Rostro",
    precio: "700.000 Gs.",
    desc: "Tratamiento facial orientado a mejorar la apariencia de firmeza y líneas de expresión.",
  },
  {
    nombre: "Cuello",
    precio: "550.000 Gs.",
    desc: "Zona orientada a acompañar la apariencia de firmeza del cuello.",
  },
  {
    nombre: "Marcación mandibular",
    precio: "600.000 Gs.",
    desc: "Opción para acompañar la definición del contorno mandibular.",
  },
  {
    nombre: "Papada",
    precio: "550.000 Gs.",
    desc: "Opción para trabajar la zona submentoniana y acompañar la definición del contorno facial.",
  },
  {
    nombre: "Escote",
    precio: "650.000 Gs.",
    desc: "Zona orientada a la apariencia de firmeza del escote.",
  },
  {
    nombre: "Manos",
    precio: "450.000 Gs.",
    desc: "Tratamiento orientado a la apariencia de la piel de las manos.",
  },
  {
    nombre: "Brazos",
    precio: "950.000 Gs.",
    desc: "Tratamiento corporal orientado a zonas de los brazos con flacidez localizada.",
  },
  {
    nombre: "Abdomen",
    precio: "900.000 Gs.",
    desc: "Tratamiento corporal orientado a zonas con flacidez localizada.",
  },
  {
    nombre: "Aletas dorsales + flancos",
    precio: "1.200.000 Gs.",
    desc: "Zona corporal amplia orientada a la apariencia de firmeza.",
  },
  {
    nombre: "Piernas",
    precio: "1.000.000 Gs.",
    desc: "Tratamiento corporal orientado a zonas de las piernas.",
  },
  {
    nombre: "Glúteos",
    precio: "900.000 Gs.",
    desc: "Zona corporal orientada a la apariencia de firmeza.",
  },
  {
    nombre: "Ceja + párpados",
    precio: "600.000 Gs.",
    desc: "Zona específica para trabajar la apariencia de la mirada.",
  },
];

export const precios = [
  { zona: "Rostro", precio: "700.000 Gs." },
  { zona: "Cuello", precio: "550.000 Gs." },
  { zona: "Marcación mandibular", precio: "600.000 Gs." },
  { zona: "Papada", precio: "550.000 Gs." },
  { zona: "Escote", precio: "650.000 Gs." },
  { zona: "Manos", precio: "450.000 Gs." },
  { zona: "Zona brazos", precio: "950.000 Gs." },
  { zona: "Zona abdomen", precio: "900.000 Gs." },
  { zona: "Zona aletas dorsales + flancos", precio: "1.200.000 Gs." },
  { zona: "Zona piernas", precio: "1.000.000 Gs." },
  { zona: "Zona glúteos", precio: "900.000 Gs." },
];

export const paquetes = [
  {
    nombre: "Full Face",
    detalle: "Rostro + papada",
    precio: "1.300.000 Gs.",
    desc: "Opción para trabajar rostro y papada en una misma propuesta.",
    destacado: false,
  },
  {
    nombre: "Full Face",
    detalle: "Rostro + ceja + párpados",
    precio: "1.600.000 Gs.",
    desc: "Pensado para quienes buscan trabajar zonas superiores del rostro junto al rostro completo.",
    destacado: false,
  },
  {
    nombre: "Full Face",
    detalle: "Rostro + marcación mandibular + papada",
    precio: "2.200.000 Gs.",
    desc: "Opción más completa para definición facial y papada.",
    destacado: true,
  },
  {
    nombre: "Contorno completo",
    detalle: "Marcación mandibular + papada + cuello + escote",
    precio: "2.200.000 Gs.",
    desc: "Paquete orientado a contorno facial, cuello y escote.",
    destacado: false,
  },
  {
    nombre: "Mirada",
    detalle: "Ceja + párpados",
    precio: "600.000 Gs.",
    desc: "Zona específica para trabajar la apariencia de la mirada.",
    destacado: false,
  },
];

export const proceso = [
  {
    n: "01",
    titulo: "Escribís por WhatsApp",
    desc: "Indicá qué zona te interesa tratar o enviá una captura del precio que querés consultar.",
  },
  {
    n: "02",
    titulo: "Contás tu objetivo",
    desc: "Por ejemplo: flacidez, papada, marcación mandibular, abdomen, brazos o rostro.",
  },
  {
    n: "03",
    titulo: "Te orientan antes de reservar",
    desc: "Se confirma si el tratamiento corresponde y qué precio aplica.",
  },
  {
    n: "04",
    titulo: "Coordinás tu turno",
    desc: "Se agenda el día y horario según disponibilidad.",
  },
  {
    n: "05",
    titulo: "Asistís al tratamiento",
    desc: "Recibís atención profesional y recomendaciones posteriores.",
  },
];

export const porque = [
  {
    titulo: "Tecnología HIFU 22HD",
    desc: "Tratamiento destacado con Ultramed HIFU 22HD.",
    icon: "sparkle",
  },
  {
    titulo: "Precios visibles",
    desc: "Las zonas y paquetes están comunicados de forma clara.",
    icon: "tag",
  },
  {
    titulo: "Enfoque no invasivo",
    desc: "Propuesta sin cirugía y sin agujas.",
    icon: "shield",
  },
  {
    titulo: "Consulta simple",
    desc: "La clienta puede preguntar directo por WhatsApp.",
    icon: "chat",
  },
  {
    titulo: "Estética premium",
    desc: "Marca visual elegante y profesional.",
    icon: "diamond",
  },
  {
    titulo: "Tratamientos por zona",
    desc: "Facial y corporal según necesidad.",
    icon: "target",
  },
];

export const faqs = [
  {
    q: "¿Qué es HIFU?",
    a: "Es una tecnología estética no invasiva usada para trabajar la apariencia de firmeza y flacidez en zonas específicas.",
  },
  {
    q: "¿Es cirugía?",
    a: "No. Según la comunicación del negocio, es un tratamiento sin cirugía.",
  },
  {
    q: "¿Usa agujas?",
    a: "No. Según la información visible, es sin agujas.",
  },
  {
    q: "¿Tiene tiempo de recuperación?",
    a: "La comunicación indica que no requiere tiempo de recuperación, aunque las indicaciones pueden variar según cada caso.",
  },
  {
    q: "¿Qué zonas se pueden tratar?",
    a: "Rostro, cuello, papada, marcación mandibular, escote, manos, brazos, abdomen, aletas dorsales y flancos, piernas, glúteos, ceja y párpados.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de la zona o paquete. Los precios promocionales visibles van desde 450.000 Gs. hasta 2.200.000 Gs., sujetos a confirmación por WhatsApp.",
  },
  {
    q: "¿Los resultados son iguales para todos?",
    a: "No. Los resultados pueden variar según cada persona, zona tratada y evaluación previa.",
  },
  {
    q: "¿Cómo reservo?",
    a: "Escribiendo por WhatsApp para consultar zona, precio y disponibilidad.",
  },
  {
    q: "¿Dónde está ubicado Beauty Time?",
    a: "La ubicación exacta no fue proporcionada en la información disponible. Debe confirmarse por WhatsApp.",
  },
  {
    q: "¿Puedo pedir asesoría antes de elegir zona?",
    a: "Sí. Podés consultar por WhatsApp qué zona o paquete conviene según tu objetivo.",
  },
];
