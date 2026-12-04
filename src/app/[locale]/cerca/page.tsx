import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getNearbyPlace, nearbyLabel } from '@/lib/nearby';
import { TOPICS } from '@/lib/topics';
import { routing, type Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };
const base = 'https://balconsdemadrid.com';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();

  return {
    title: nearbyLabel[locale],
    alternates: {
      canonical: `${base}/${locale}/cerca`,
      languages: {
        es: `${base}/es/cerca`,
        gl: `${base}/gl/cerca`,
        en: `${base}/en/cerca`,
        'x-default': `${base}/es/cerca`,
      },
    },
  };
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();

  const cards = TOPICS.flatMap(({ slug }) => {
    const place = getNearbyPlace(slug, locale);
    return place ? [place] : [];
  });

  return (
    <>
      <Header solid />
      <main className="section-padding mt-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-8">{nearbyLabel[locale]}</h1>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((place) => (
              <li key={place.slug} className="rounded-xl border overflow-hidden border-[var(--border-color)] bg-[var(--bg-secondary)]">
                <a className="block group" href={`/${locale}/${place.slug}`}>
                  <img src={place.image} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover" />
                  <div className="p-4">
                    <h2 className="font-display text-xl font-semibold group-hover:underline">{place.name}</h2>
                    <p className="text-sm mt-1 text-[var(--text-secondary)]">{place.address}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
