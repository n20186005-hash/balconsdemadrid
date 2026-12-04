import { getVisitFacts } from '@/lib/visit-facts';
import { getNearbyPlace } from '@/lib/nearby';
import RichInline from './RichInline';
import type { TopicContent, TopicLocale } from '@/lib/topic-types';
import { INDEPENDENT_NOTE } from '@/lib/topic-types';

type Props = {
  content: TopicContent;
  locale: TopicLocale;
  slug: string;
  related: { slug: string; title: string }[];
  baseUrl: string;
  entityName: string;
};

const UPDATED_LABEL: Record<TopicLocale, string> = {
  es: 'Información actualizada',
  gl: 'Información actualizada',
  en: 'Information updated',
};

export default function TopicPage({
  content,
  locale,
  slug,
  related,
  baseUrl,
  entityName,
}: Props) {
  const selfUrl = `${baseUrl}/${locale}/${slug}`;

  const place = getNearbyPlace(slug, locale);
  const localHome = { es: 'Inicio', gl: 'Inicio', en: 'Home' }[locale];

  const words = {
    es: { explore: 'Explora', highlights: 'Qué ver', hours: 'Horario de visita', price: 'Entradas y precios', discover: 'Historia, paisaje y cultura', rules: 'Antes de la visita', guide: 'Dirección y mapa', name: 'Nombre del lugar', kind: 'Tipo de visita', coordinates: 'Coordenadas', more: 'Más lugares cercanos', plan: '¿Qué debo preparar antes de salir?', pairing: '¿Qué otra visita puedo combinar el mismo día?', next: 'Desde aquí puedes seguir a', all: 'Ver todas las guías de los alrededores' },
    gl: { explore: 'Explora', highlights: 'Que ver', hours: 'Horario de visita', price: 'Entradas e prezos', discover: 'Historia, paisaxe e cultura', rules: 'Antes da visita', guide: 'Enderezo e mapa', name: 'Nome do lugar', kind: 'Tipo de visita', coordinates: 'Coordenadas', more: 'Máis lugares próximos', plan: 'Que debo preparar antes de saír?', pairing: 'Que outra visita podo combinar no mesmo día?', next: 'Desde aquí podes seguir a', all: 'Ver todas as guías da contorna' },
    en: { explore: 'Explore', highlights: 'What to see', hours: 'Visiting hours', price: 'Admission and tickets', discover: 'History, landscape and culture', rules: 'Before you visit', guide: 'Address and map', name: 'Place name', kind: 'Type of visit', coordinates: 'Coordinates', more: 'More places nearby', plan: 'What should I arrange before leaving?', pairing: 'What could I visit on the same day?', next: 'From here, continue to', all: 'See all nearby guides' },
  }[locale];
  const visit = place && getVisitFacts(slug, place.kind, place.free, locale);
  const faq = [...content.faq];
  if (place && visit) {
    if (place.existing) faq.push(
      { question: place.details.questions[3], answer: place.tips },
      { question: place.details.questions[4], answer: place.labels.reviews },
    );
    faq.push({ question: words.plan, answer: `${visit.hours} ${visit.price}` });
    if (related[0]) faq.push({ question: words.pairing, answer: `${words.next} ${related[0].title}.` });
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: localHome, item: `${baseUrl}/${locale}` },
      { '@type': 'ListItem', position: 2, name: content.h1, item: selfUrl },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: content.h1,
    description: content.description,
    url: selfUrl,
    inLanguage: locale,
    about: place ? {
      '@type': 'TouristAttraction',
      '@id': `${selfUrl}#place`,
      name: place.name,
      address: place.address,
      image: place.image,
      geo: { '@type': 'GeoCoordinates', latitude: place.geo[0], longitude: place.geo[1] },
      hasMap: place.maps,
      sameAs: place.source,
    } : { '@type': 'TouristAttraction', name: entityName },
    isPartOf: { '@type': 'WebSite', name: entityName, url: baseUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <article className="section-padding text-[var(--text-primary)]" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-3xl mx-auto">
          <a
            href={`/${locale}`}
            className="text-sm hover:underline mb-6 inline-block"
            style={{ color: 'var(--text-muted)' }}
          >
            ← {localHome}
          </a>

          <h1
            className="font-display text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {content.h1}
          </h1>

          {place && visit ? (
            <>
              <p className="text-xl leading-relaxed mb-4 text-[var(--text-secondary)]">{place.category} · {place.origin}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5 text-sm">
                <a className="underline" href={place.maps}>{place.name} · Google Maps</a>
                <a className="underline" href={place.reviews}>{place.labels.reviews}</a>
                <span>{visit.hours}</span>
              </div>
              <img src={place.image} alt={place.name} className="w-full aspect-[16/9] object-cover rounded-xl mb-10" fetchPriority="high" />

              <div className="space-y-8 text-[var(--text-secondary)]">
                <GuideSection title={`${words.explore} ${place.name}`}><RichInline text={content.intro} /></GuideSection>
                <GuideSection title={place.labels.tips}>{place.tips}</GuideSection>
                <GuideSection title={words.highlights}>{place.background}</GuideSection>

                <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 sm:p-6">
                  <h2 className="font-display text-2xl font-semibold mb-3">{place.aboutTitle}</h2>
                  {place.management && (
                    <p className="mb-2 font-semibold">
                      {place.managementLabel} · <a className="underline" href={place.managementSource}>{place.management}</a>
                    </p>
                  )}
                  <p className="leading-relaxed">{place.management ? place[locale] : place.background}</p>
                  <a className="inline-block mt-3 underline text-sm" href={place.source}>{place.labels.contact}</a>
                </section>

                <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
                  <h2 className="font-display text-2xl font-semibold mb-3">{place.labels.info}</h2>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div><dt className="font-semibold">{words.name}</dt><dd>{place.name}</dd></div>
                    <div><dt className="font-semibold">{words.kind}</dt><dd>{place.category}</dd></div>
                    <div><dt className="font-semibold">{place.labels.area}</dt><dd>{place.address}</dd></div>
                    <div><dt className="font-semibold">{words.coordinates}</dt><dd>{place.geo.join(', ')}</dd></div>
                    <div><dt className="font-semibold">{words.hours}</dt><dd>{visit.hours}</dd></div>
                    <div><dt className="font-semibold">{words.price}</dt><dd>{visit.price}</dd></div>
                    <div><dt className="font-semibold">{place.managementLabel}</dt><dd><a className="underline" href={place.managementSource}>{place.management ?? place.labels.contact}</a></dd></div>
                    <div><dt className="font-semibold">{place.labels.transport}</dt><dd>{place.details.transport}</dd></div>
                  </dl>
                </section>

                <GuideSection title={words.hours}>{visit.hours} <a className="underline" href={place.source}>{place.labels.contact}</a></GuideSection>
                <GuideSection title={words.price}>{visit.price}</GuideSection>
                <GuideSection title={place.labels.transport}>{place.details.transport}</GuideSection>
                <section>
                  <h2 className="font-display text-2xl font-semibold mb-3">{words.discover}</h2>
                  <p className="leading-relaxed">{place[locale]}</p>
                  {content.sections.map((section) => (
                    <div key={section.id ?? section.title} className="mt-4">
                      <h3 className="font-semibold mb-1" id={section.id}>{section.title}</h3>
                      <p><RichInline text={section.body} /></p>
                    </div>
                  ))}
                </section>
                <section>
                  <h2 className="font-display text-2xl font-semibold mb-3">{place.labels.route}</h2>
                  <ol className="list-decimal pl-6 space-y-2">
                    {place.details.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </section>
                <GuideSection title={words.rules}>{place.access}</GuideSection>
                <GuideSection title={place.labels.photos}>{place.photo}</GuideSection>
                <GuideSection title={place.labels.stay}>{place.details.stay}</GuideSection>
                <GuideSection title={place.labels.reviews}><a href={place.reviews} className="underline">{place.name} · Google Maps</a></GuideSection>
                <GuideSection title={words.guide}>
                  {place.address} <a href={place.directions} className="underline">{place.labels.map} · {place.name}</a>
                </GuideSection>
              </div>
            </>
          ) : (
            <>
              <p className="text-lg leading-relaxed mb-10 text-[var(--text-secondary)]"><RichInline text={content.intro} /></p>
              <div className="space-y-10 text-[var(--text-secondary)]">
                {content.sections.map((section) => (
                  <section key={section.id ?? section.title}>
                    <h2 className="font-display text-2xl font-semibold mb-3" id={section.id}>{section.title}</h2>
                    <p><RichInline text={section.body} /></p>
                  </section>
                ))}
              </div>
            </>
          )}

          {faq.length > 0 && (
            <section className="mt-12">
              <h2
                className="font-display text-2xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {locale === 'gl' ? 'Preguntas frecuentes' : locale === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}
              </h2>
              <div className="space-y-3">
                {faq.map((f, i) => (
                  <details
                    key={i}
                    className="rounded-lg border p-4"
                    style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}
                  >
                    <summary className="font-medium cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                      {f.question}
                    </summary>
                    <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {f.answer}{place && f.question === place.details.questions[4] && (
                      <> · <a className="underline" href={place.reviews}>{place.name}</a></>
                    )}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-12">
              <h2
                className="font-display text-xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {words.more}
              </h2>
              <ul className="flex flex-col gap-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <a
                      href={`/${locale}/${r.slug}`}
                      className="block px-4 py-3 rounded-lg border transition-colors hover:underline"
                      style={{
                        background: 'var(--bg-secondary)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {r.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <a className="inline-block mt-10 underline" href={`/${locale}/cerca`}>{words.all}</a>

          {!place && <p className="mt-12 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {INDEPENDENT_NOTE[locale]}
          </p>}
          {!place && <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            {UPDATED_LABEL[locale]}: {content.updated}.
          </p>}
        </div>
      </article>
    </>
  );
}

function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold mb-3 text-[var(--text-primary)]">{title}</h2>
      <p className="leading-relaxed">{children}</p>
    </section>
  );
}
