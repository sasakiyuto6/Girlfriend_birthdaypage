/* ============================================================
   CONFIGURACIÓN — edita todo desde aquí
   ------------------------------------------------------------
   Cambia el nombre, las fechas, los textos, las fotos y la carta
   sin tocar el HTML.
   ============================================================ */

window.SITE_CONFIG = {
  /* Su nombre (aparece en la portada y en el cumpleaños) */
  nombre: "Amanda",

  /* El día especial: 15 de diciembre a las 00:00 */
  fechaEspecial: "2026-12-15T00:00:00",

  /* Desde cuándo están juntos (para el contador de días): 15 de junio de 2025 */
  inicioRelacion: "2025-06-15",

  /* Firma de la carta */
  firma: "Tuyo, siempre.",

  /* Línea de tiempo de la página "Aniversario" */
  historia: [
    {
      fecha: "15 de junio de 2025",
      titulo: "El día en que empezó todo",
      texto:
        "No sé si fue tu risa, tu forma de mirar o la casualidad, pero desde ese día todo tuvo otro color. Empezamos sin saber todo lo que íbamos a construir."
    },
    {
      fecha: "Nuestro primer viaje",
      titulo: "Perdidos y felices",
      texto:
        "Una maleta a medias, un mapa que no usamos y un montón de fotos que todavía guardo. Descubrí que contigo cualquier lugar se siente como casa."
    },
    {
      fecha: "Las tardes de siempre",
      titulo: "Lo cotidiano contigo",
      texto:
        "Las películas repetidas, el café que siempre pides igual, las conversaciones a las dos de la mañana. Los días normales se volvieron mis favoritos."
    },
    {
      fecha: "Los días difíciles",
      titulo: "Seguir eligiéndonos",
      texto:
        "No todo ha sido perfecto, y aun así aquí seguimos. Aprendimos que quererse también es quedarse, escuchar y volver a intentarlo."
    },
    {
      fecha: "15 de junio de 2026",
      titulo: "Un año, y los que vengan",
      texto:
        "Nuestro primer año como nosotros. El aniversario tiene su propia fecha, en junio, y desde entonces no hemos parado de sumar días. Sigo con las mismas ganas de recordarte que te elijo, otra vez y siempre."
    }
  ],

  /* Collage de fotos de la página "Aniversario".
     Deja la foto en la carpeta images/aniversario/ y pon aquí su ruta.
     Sale en el orden de esta lista; "nota" es el texto a mano bajo la foto (opcional). */
  aniversarioFotos: [
    { src: "images/aniversario/00000PORTRAIT_00000_BURST20260615070423934.jpg", nota: "" },
    { src: "images/aniversario/20260111_160611.jpg", nota: "" },
    { src: "images/aniversario/20260118_104138.jpg", nota: "" },
    { src: "images/aniversario/20260307_222441.jpg", nota: "" },
    { src: "images/aniversario/20260415_114048.jpg", nota: "" },
    { src: "images/aniversario/20260415_120006.jpg", nota: "" },
    { src: "images/aniversario/20260415_120709.jpg", nota: "" },
    { src: "images/aniversario/20260526_143338.jpg", nota: "" },
    { src: "images/aniversario/20260621_174001.jpg", nota: "" },
    { src: "images/aniversario/20261103_210416.jpg", nota: "" },
    { src: "images/aniversario/IMG_20260616_163510.jpg", nota: "" },
    { src: "images/aniversario/IMG_20260616_170217.jpg", nota: "" },
    { src: "images/aniversario/IMG_20261126_170728.jpg", nota: "" },
    { src: "images/aniversario/IMG_20261126_195117.jpg", nota: "" },
    { src: "images/aniversario/IMG_20261126_195147.jpg", nota: "" }
  ],

  /* Regalos simbólicos de la página "Cumpleaños" */
  regalos: [
    {
      titulo: "Un deseo",
      texto:
        "Que este año te sobren motivos para sonreír y que, cuando mires atrás, todas las cosas buenas te encuentren."
    },
    {
      titulo: "Una promesa",
      texto:
        "Estar en los días bonitos y, sobre todo, en los que no lo son tanto. Sin condiciones y sin prisa."
    },
    {
      titulo: "Un plan",
      texto:
        "Una escapada, hamburguesas y leche condensada con pan a media noche. No lo sé solo piénsalo xd"
    }
  ],

  /* Fotos de la galería.
     Cambia "src" por la ruta de vuestras fotos (por ejemplo images/nosotros-1.jpg).
     Si una imagen no existe, la página muestra un marco bonito con el texto. */
  galeria: [
    {
      src: "images/hamburguesas.jpg",
      titulo: "Nuestras tardes de hamburguesas",
      nota: "Hamburguesas y tardes que no queremos que acaben"
    },
    {
      src: "images/atardecer.jpg",
      titulo: "Aquel atardecer",
      nota: "El cielo se puso de tu color favorito"
    },
    {
      src: "images/flores.jpg",
      titulo: "Flores sin motivo",
      nota: "Porque contigo cualquier martes es especial"
    }
  ],

  /* Carta de la página "Carta" */
  carta: [
    "Si estás leyendo esto, es porque o soy muy valiente, o porque no encontraba mejor forma de decirte todo lo que me pasa contigo.",
    "Hay personas que llegan a tu vida y la ordenan sin hacer ruido. Tú eres una de ellas. Llegaste un 15 de junio de 2025 y, sin darte cuenta, te quedaste con todos mis días.",
    "Hoy es tu cumpleaños, y aunque el aniversario lo celebremos en junio, me gusta que el calendario nos haya dado dos fechas para lo mismo: recordarte que eres lo mejor que me ha pasado.",
    "Ojalá este año te devuelva todo lo bueno que repartes: tu paciencia, tu risa, las veces que me cuidas sin pedir nada. Y ojalá yo sepa estar a la altura.",
    "Gracias por elegirme en los días fáciles y en los que no lo son tanto. Feliz cumpleaños, mi amor. Y feliz nosotros."
  ]
};
