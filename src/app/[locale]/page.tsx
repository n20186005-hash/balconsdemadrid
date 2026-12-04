import { getMessages, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import AmenitiesSection from '@/components/AmenitiesSection';
import HotelsSection from '@/components/HotelsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import TopicLinks from '@/components/TopicLinks';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const entity = (messages as any).entity;
  const selfUrl = `https://${entity.domain}/${locale}`;
  const faqItems = (messages as any).faq.items;
  const baseUrl = `https://${entity.domain}`;
  const heroImage = `${baseUrl}/gallery/balcons-de-madrid-viewpoint.jpg`;

  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${baseUrl}/#attraction`,
    name: entity.fullName,
    alternateName: [
      entity.shortName,
      `${entity.city} ${entity.fullName}`,
    ],
    description: (messages as any).meta.description,
    url: baseUrl,
    image: [
      heroImage,
    ],
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: entity.fullName,
      addressLocality: entity.city,
      addressRegion: entity.province,
      postalCode: entity.postalCode,
      addressCountry: entity.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: entity.latitude,
      longitude: entity.longitude,
    },
    hasMap: entity.mapsShareUrl,
    sameAs: [
      entity.mapsShareUrl,
      entity.govtTourismUrl,
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item: any) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: selfUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: entity.fullName,
        item: selfUrl,
      },
    ],
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: entity.fullName,
    url: baseUrl,
    inLanguage: locale,
  };

  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(touristAttractionSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema),
          }}
        />
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <AmenitiesSection />
        <Gallery />
        <HotelsSection />
        <Reviews />
        <FAQSection />
        <SourcesSection />
        <MapEmbed />
        <TopicLinks locale={locale as any} />
      </main>
      <Footer />
    </>
  );
}
