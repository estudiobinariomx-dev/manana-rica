/* ------------------------------------------------------------------ */
/* Políticas de compra y entrega                                       */
/* ------------------------------------------------------------------ */
// Fuente única de las políticas: la sección de la página, los recordatorios
// del personalizador (pasos 3 y 4) y el pie de página leen de aquí.
// Si cambia una política, edítala solo en este archivo.

import type { ReactNode } from "react";

// Hora límite para recibir pedidos (se muestra en varias partes)
export const ORDER_CUTOFF = "6:00 p.m.";

// Puntos que más dudas o problemas generan: van destacados arriba de la sección
export const policyHighlights = [
  {
    stat: ORDER_CUTOFF,
    title: "Hora límite de pedidos",
    description: "Recibimos pedidos hasta esa hora, siempre sujetos a disponibilidad de agenda.",
  },
  {
    stat: "Pago = fecha",
    title: "Sin pago no se aparta",
    description:
      "Tu pedido se confirma al recibir el pago y la foto o captura del comprobante.",
  },
  {
    stat: "Afuera",
    title: "Quien recibe sale por su sorpresa",
    description:
      "No ingresamos a casas, edificios, oficinas ni instituciones: la entrega es en la entrada principal.",
  },
  {
    stat: "15 min",
    title: "Tiempo máximo de espera",
    description:
      "Si nadie sale en ese tiempo, el pedido se retira y la entrega se considera no concretada.",
  },
] as const;

type PolicySection = {
  number: string;
  title: string;
  summary: string;
  items: ReactNode[];
  note?: ReactNode;
};

export const policySections: PolicySection[] = [
  {
    number: "01",
    title: "Pedidos y agendación",
    summary: `Pedidos hasta las ${ORDER_CUTOFF}; la fecha se aparta solo con pago.`,
    items: [
      <>
        Recibimos pedidos hasta las <b>{ORDER_CUTOFF}</b>
      </>,
      "Todos los pedidos están sujetos a disponibilidad de agenda.",
      <>
        Los pedidos quedan confirmados únicamente al recibir el pago correspondiente.{" "}
        <b>No se apartan fechas ni horarios sin previo pago.</b>
      </>,
      "Te recomendamos realizar tu pedido con anticipación para asegurar disponibilidad.",
    ],
  },
  {
    number: "02",
    title: "Métodos de pago",
    summary: "Solo transferencia o depósito, con comprobante.",
    items: [
      <>
        Únicamente aceptamos <b>transferencias bancarias y depósitos</b>.
      </>,
      "Es indispensable enviar una fotografía o captura del comprobante de pago para confirmar tu pedido.",
      "Una vez realizado el pago y confirmada la fecha, tu pedido queda agendado.",
    ],
  },
  {
    number: "03",
    title: "Envíos a domicilio",
    summary: "El envío se cotiza aparte según la zona.",
    items: [
      <>
        <b>Ningún paquete incluye costo de envío.</b> Este se cotiza por separado dependiendo de la
        zona de entrega.
      </>,
      "Es responsabilidad del cliente proporcionar una dirección completa y correcta, así como referencias que faciliten la ubicación.",
      "Cualquier cambio de domicilio debe notificarse con anticipación y estará sujeto a disponibilidad y posibles ajustes en el costo de envío.",
    ],
  },
  {
    number: "04",
    title: "Horarios de entrega",
    summary: "Entregamos por rangos de horario, no a una hora exacta.",
    items: [
      "Las entregas se realizan por rangos de horarios establecidos, no en horas exactas. Consulta los horarios disponibles al realizar tu pedido.",
      <>
        Contamos con una tolerancia aproximada de <b>10 a 15 minutos</b> por situaciones de tráfico o
        imprevistos durante la ruta.
      </>,
      "Te pedimos considerar estos rangos al momento de agendar y asegurarte de que la persona pueda recibir su sorpresa.",
    ],
  },
  {
    number: "05",
    title: "Importante sobre las entregas",
    summary: "Quien recibe debe estar pendiente y salir; esperamos máximo 15 min.",
    items: [
      "Es indispensable que la persona que recibirá el pedido esté disponible y pendiente durante el rango de entrega acordado.",
      <>
        En casas, edificios privados, condominios, fraccionamientos y departamentos, la persona
        deberá <b>salir a la entrada principal o a la acera</b> para recibir su pedido.
      </>,
      <>
        <b>No ingresamos</b> a domicilios, edificios, privadas, oficinas ni establecimientos.
      </>,
      "En escuelas, hospitales o instituciones, la entrega se realiza en el exterior, ya que no está permitido ingresar a las instalaciones.",
      "Si la entrega es mediante plataforma o servicio de transporte, se notificará cuando el repartidor esté cerca. La persona deberá estar pendiente y salir a recibirlo.",
      <>
        <b>Tiempo de espera:</b> una vez que llegamos al punto de entrega, esperamos un máximo de{" "}
        <b>15 minutos</b>.
      </>,
      "Si la persona no se presenta durante ese tiempo, el pedido se retirará y se considerará como entrega no concretada por ausencia del destinatario.",
      "En ese caso, el cliente deberá coordinar la recolección del pedido en el punto que se le indique o solicitar un nuevo envío mediante Uber u otra plataforma, cubriendo el costo correspondiente.",
      "No nos hacemos responsables por pedidos que no puedan entregarse debido a que el destinatario no se encuentre disponible.",
    ],
    note: "Asegúrate de que la persona esté enterada de que recibirá algo, sin revelar necesariamente la sorpresa. ❤️",
  },
  {
    number: "06",
    title: "Cambios y modificaciones",
    summary: "Cambio de fecha con 48 h; el horario no se modifica.",
    items: [
      <>
        Puedes solicitar un cambio de fecha de entrega con al menos <b>48 horas de anticipación</b>,
        sujeto a disponibilidad.
      </>,
      <>
        <b>No es posible modificar el horario</b> una vez confirmado el pedido.
      </>,
      "Los cambios de último momento no están garantizados y deberán consultarse directamente con nosotros.",
      "Cualquier modificación en la dirección o los detalles del pedido deberá notificarse con anticipación.",
    ],
  },
  {
    number: "07",
    title: "Cancelaciones",
    summary: "Un pedido confirmado y preparado no se cancela ni se devuelve.",
    items: [
      <>
        Una vez confirmado y preparado el pedido,{" "}
        <b>no se aceptan cancelaciones ni devoluciones</b>.
      </>,
      "Si necesitas cancelar, comunícate con nosotros lo antes posible. Cada caso se revisará dependiendo del avance de preparación y compra de insumos.",
    ],
  },
  {
    number: "08",
    title: "Personalización",
    summary: "Revisa nombres, frases y dedicatorias antes de autorizar.",
    items: [
      "Es responsabilidad del cliente verificar que los nombres, frases, dedicatorias y demás datos enviados estén escritos correctamente.",
      "Una vez autorizados los diseños o personalizaciones, no nos hacemos responsables por errores en la información proporcionada por el cliente.",
      "Los diseños y decoraciones pueden variar ligeramente dependiendo de la disponibilidad de materiales.",
      "Las fotografías que nos compartes se usan únicamente para personalizar el pedido y no se publican sin autorización.",
    ],
  },
  {
    number: "09",
    title: "Sobre nuestros productos",
    summary: "Avísanos de alergias antes de confirmar.",
    items: [
      "Nuestros desayunos se preparan con mucho cariño y cuidado para cada ocasión.",
      "Las fotografías son ilustrativas y la presentación puede tener pequeñas variaciones.",
      <>
        Si tienes alguna <b>alergia o restricción alimentaria</b>, es importante informarnos antes de
        confirmar tu pedido. Trabajamos en un espacio donde puede haber leche, huevo, gluten y nueces.
      </>,
    ],
  },
];

// Lo que conviene tener listo antes de abrir el personalizador
export const preOrderChecklist = [
  {
    title: "Dirección completa",
    description: "Calle, número, colonia, CP y referencias. Si puedes, el enlace de Google Maps.",
  },
  {
    title: "Teléfono de quien recibe",
    description: "Lo usamos solo si hace falta para ubicarle el día de la entrega.",
  },
  {
    title: "Un rango en que esté disponible",
    description: "Elige un horario en que la persona pueda estar pendiente y salir a recibir.",
  },
  {
    title: "Dedicatoria bien escrita",
    description: "Nombres, acentos y frases se imprimen tal cual; revísalos antes de enviar.",
  },
  {
    title: "Fotos (si tu paquete las lleva)",
    description: "Tenlas a la mano para mandarlas por WhatsApp junto con tu solicitud.",
  },
  {
    title: "Alergias o restricciones",
    description: "Avísanos antes de confirmar para preparar todo con cuidado.",
  },
] as const;

// Tipo de lugar de entrega: cada uno muestra lo que aplica según las políticas
export const placeOptions = {
  casa: {
    label: "Casa",
    tip: "La persona deberá salir a la puerta o a la acera para recibir su sorpresa.",
  },
  edificio: {
    label: "Edificio, condominio o fraccionamiento",
    tip: "No ingresamos a privadas ni edificios: la persona deberá salir a la entrada principal o caseta. Anota torre, departamento o número interior en la dirección.",
  },
  oficina: {
    label: "Oficina o negocio",
    tip: "No ingresamos a oficinas ni establecimientos: la persona deberá salir a la entrada principal.",
  },
  institucion: {
    label: "Escuela, hospital o institución",
    tip: "No está permitido ingresar a las instalaciones: la entrega se hace en el exterior. Indica qué puerta o acceso conviene.",
  },
} as const;

export type PlaceType = "" | keyof typeof placeOptions;

// Recordatorios cortos que se muestran en el paso 3 (Entrega) del personalizador
export const deliveryReminders: ReactNode[] = [
  <>
    El horario es un <b>rango de entrega</b>, con tolerancia aproximada de 10 a 15 min por tráfico.
  </>,
  <>
    Quien recibe debe estar pendiente y <b>salir a la entrada principal o a la acera</b>. No
    ingresamos a casas, edificios, oficinas, escuelas ni hospitales.
  </>,
  <>
    Esperamos <b>máximo 15 minutos</b>; si nadie sale, la entrega se considera no concretada.
  </>,
  <>
    El envío se cotiza según la dirección: incluye <b>referencias</b> para ubicarte fácilmente.
  </>,
];

// Resumen para el paso 4 (antes de aceptar las políticas)
export const checkoutPolicySummary: ReactNode[] = [
  <>
    Tu fecha se aparta <b>solo con el pago</b> (transferencia o depósito) y su comprobante.
  </>,
  "El envío no está incluido; se cotiza según la zona.",
  "Quien recibe sale a la entrada; esperamos máximo 15 min.",
  "Cambio de fecha con 48 h de anticipación; el horario no se modifica.",
  "Un pedido confirmado y preparado no admite cancelaciones ni devoluciones.",
  "Revisa que nombres y dedicatorias estén bien escritos.",
];

/* ------------------------------------------------------------------ */
/* Sección de la página                                                */
/* ------------------------------------------------------------------ */

function PlusIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-edge/20 text-lg font-light text-brand-ink transition duration-300 group-open:rotate-45 group-open:border-brand-ink group-open:bg-brand group-open:text-on-brand"
    >
      +
    </span>
  );
}

export function PoliciesSection({ whatsappUrl }: { whatsappUrl: string | null }) {
  return (
    <section id="politicas" className="scroll-mt-24 bg-bg px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        {/* Encabezado */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">Antes de realizar tu pedido</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-heading md:text-5xl">
            Políticas de compra y entrega
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-muted md:text-base">
            Para que cada sorpresa llegue de la mejor manera, te pedimos leerlas antes de ordenar.
            Primero lo esencial; abajo encuentras el detalle completo.
          </p>
        </div>

        {/* Lo esencial */}
        <div className="mt-12 grid gap-px overflow-hidden border border-brand-ink/40 bg-on-brand/15 sm:grid-cols-2 lg:grid-cols-4">
          {policyHighlights.map((item) => (
            <div key={item.title} className="bg-brand p-6 text-on-brand md:p-7">
              <p className="font-serif text-3xl leading-none text-gold md:text-4xl">{item.stat}</p>
              <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.12em]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-on-brand/80">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Antes de pedir */}
        <div className="mt-14 border border-edge/15 bg-surface p-6 md:p-10">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Para que tu pedido salga perfecto</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight text-heading md:text-4xl">
                Antes de pedir, ten a la mano…
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">
              Con esto listo, armar tu sorpresa te toma unos minutos y evitamos contratiempos el
              día de la entrega.
            </p>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {preOrderChecklist.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold text-on-gold"
                >
                  ✓
                </span>
                <span>
                  <b className="block text-sm font-bold text-heading">{item.title}</b>
                  <span className="mt-1 block text-sm leading-6 text-muted">{item.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Detalle completo */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">El detalle completo</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-heading md:text-4xl">
              Todo lo que conviene saber.
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Toca cada tema para ver la política completa. Si algo no te queda claro, escríbenos
              antes de pagar y con gusto te ayudamos.
            </p>

            <div className="mt-7 max-w-sm border-l-2 border-gold bg-surface-3 p-4 text-sm leading-6 text-ink">
              <b className="text-heading">Un consejo:</b> avísale a la persona que recibirá algo
              (sin revelar la sorpresa) para que esté pendiente y salga a recibirlo. ❤️
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-ink underline underline-offset-4 transition hover:text-accent"
              >
                ¿Dudas? Escríbenos por WhatsApp →
              </a>
            )}
          </div>

          <div className="divide-y divide-edge/15 border-y border-edge/15">
            {policySections.map((section) => (
              <details key={section.number} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="w-7 shrink-0 text-xs font-bold tracking-[0.15em] text-accent">
                    {section.number}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-xl leading-tight text-heading md:text-2xl">
                      {section.title}
                    </span>
                    <span className="mt-1 block text-sm leading-5 text-muted group-open:hidden">
                      {section.summary}
                    </span>
                  </span>
                  <PlusIcon />
                </summary>

                <div className="pb-6 pl-11 pr-2 md:pr-12">
                  <ul className="space-y-3">
                    {section.items.map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-6 text-muted">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span className="[&_b]:font-bold [&_b]:text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                  {section.note && (
                    <p className="mt-5 border-l-2 border-accent bg-surface-3 p-4 text-sm leading-6 text-ink">
                      {section.note}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-5 text-muted">
          Al enviar tu solicitud confirmas que leíste y aceptas estas políticas. Gracias por elegir
          Mañana Rica y permitirnos ser parte de tus momentos especiales. ☀️
        </p>
      </div>
    </section>
  );
}
