export type FaqQuestion = { q: string; a: string };

export type FaqSection = {
  id: string;
  title: string;
  /** Nombre corto para los chips de navegación. */
  short: string;
  questions: FaqQuestion[];
};

export const faqSections: FaqSection[] = [
  {
    id: "compras",
    title: "Compras y pedidos",
    short: "Compras",
    questions: [
      {
        q: "¿Cómo compro en FENI?",
        a: 'Elegí los productos que te gusten, agregalos al carrito y hacé clic en "Pedir por WhatsApp". Te redirigimos a un chat con el detalle de tu pedido para que coordinemos pago y envío.',
      },
      {
        q: "¿Puedo reservar un producto?",
        a: "Sí, pero la reserva dura máximo 24 horas. Como cada prenda es única, no podemos garantizar disponibilidad si no se confirma el pago en ese plazo.",
      },
      {
        q: "¿Qué métodos de pago aceptan?",
        a: "Transferencia bancaria, Mercado Pago (link de pago) y efectivo en caso de retiro en persona.",
      },
      {
        q: "¿Los precios incluyen IVA?",
        a: "Sí, todos los precios publicados son finales.",
      },
    ],
  },
  {
    id: "envios",
    title: "Envíos y entregas",
    short: "Envíos",
    questions: [
      {
        q: "¿Hacen envíos a todo el país?",
        a: "Sí, enviamos a todo Argentina a través de Correo Argentino, Andreani u OCA. El costo de envío se calcula según destino y peso.",
      },
      {
        q: "¿Cuánto tarda en llegar mi pedido?",
        a: "CABA y GBA: 2-4 días hábiles. Interior: 4-7 días hábiles. Te enviamos el código de seguimiento por WhatsApp.",
      },
      {
        q: "¿Puedo retirar en persona?",
        a: "Sí, podés acercarte con cita previa a Villa Domínico, Avellaneda.",
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: "Depende del destino y la cantidad de prendas. Te lo informamos antes de confirmar la compra por WhatsApp.",
      },
    ],
  },
  {
    id: "prendas",
    title: "Estado de las prendas",
    short: "Prendas",
    questions: [
      {
        q: "¿Cómo garantizan la calidad?",
        a: "Cada prenda pasa por una inspección detallada de 6 pasos: revisamos manchas, roturas, olores, funcionalidad de cierres, y las higienizamos profesionalmente. Rechazamos más del 40% de lo que recibimos.",
      },
      {
        q: "¿Qué significan los estados (Excelente, Como nuevo, Muy bueno)?",
        a: '"Como nuevo" = 1-2 usos, sin marcas visibles. "Excelente" = poco uso, perfecto estado. "Muy bueno" = uso normal sin defectos, puede tener mínimo desgaste en etiquetas.',
      },
      {
        q: "¿Las medidas son exactas?",
        a: "Sí, medimos cada prenda con cinta métrica sobre una superficie plana. Publicamos largo, ancho, manga y entrepierna (cuando aplica) en centímetros reales. Los talles de etiqueta son orientativos, las medidas no mienten.",
      },
      {
        q: "¿Las fotos son reales?",
        a: "100%. Fotografiamos cada prenda que vendemos, sin filtros ni retoques. Si tiene algún detalle menor, lo mostramos y lo describimos.",
      },
    ],
  },
  {
    id: "cambios",
    title: "Cambios y devoluciones",
    short: "Cambios",
    questions: [
      {
        q: "¿Puedo devolver un producto?",
        a: "Sí, podés realizar el cambio por cualquier producto dentro de los 5 días de realizada la compra. Si la prenda es de Promoción, no tiene cambio ni devolución.",
      },
    ],
  },
  {
    id: "vender",
    title: "Vender con FENI",
    short: "Vender",
    questions: [
      {
        q: "¿Puedo vender ropa de mis hijos?",
        a: '¡Sí! Aceptamos ropa infantil de marcas reconocidas en buen estado. Completá el formulario en nuestra sección "Vendé con nosotros" y te contactamos.',
      },
      {
        q: "¿Cómo funciona la consignación?",
        a: "Recibimos tus prendas, las evaluamos, fotografiamos y publicamos. Cuando se venden, te transferimos tu porcentaje. Todo coordinado por WhatsApp.",
      },
      {
        q: "¿Qué marcas aceptan?",
        a: "Marcas nacionales e internacionales de buena calidad: Mimo & Co, Cheeky, Zara Kids, H&M, Carters, Gap, entre otras. Consultanos si tenés dudas sobre una marca.",
      },
    ],
  },
];
