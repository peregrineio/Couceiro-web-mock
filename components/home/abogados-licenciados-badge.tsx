import { ChapterNo } from "./_sobremesa/chapter-no";
import { PhotoFrame } from "./_sobremesa/photo-frame";

export function AbogadosLicenciadosBadge() {
  return (
    <section className="bg-fcream py-24 lg:py-32 border-b border-rule">
      <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ChapterNo number="02" title="Aviso · Abogados Licenciados" />

            <p
              className="drop-cap mt-10 max-w-prose text-coffee"
              style={{
                fontFamily: "var(--font-hanken)",
                fontSize: "clamp(1.25rem, 1.7vw, 1.625rem)",
                lineHeight: 1.55,
                fontWeight: 400,
              }}
            >
              Somos abogados con cédula. No somos notarios. Todos nuestros
              abogados están licenciados y autorizados para ejercer la ley de
              inmigración. Verifique siempre la admisión de su abogado en el
              sitio del colegio de su estado.
            </p>

            <p className="mt-8 font-hanken text-xs uppercase tracking-[0.28em] font-semibold text-olive">
              Texas Bar &nbsp;·&nbsp; New York Bar &nbsp;·&nbsp; California State
              Bar &nbsp;·&nbsp; Cédula Profesional &nbsp;·&nbsp; Colegio de
              Abogados de España
            </p>
          </div>

          <div className="lg:col-span-5">
            <PhotoFrame
              aspect="4/5"
              tone="olive"
              caption="Un lugar seguro para empezar · Pacheco Couceiro, Brownsville"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
