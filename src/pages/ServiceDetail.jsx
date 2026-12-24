import { Navigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import SeoTags, { SITE_URL } from '../components/SeoTags';
import { services } from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { i18n } = useTranslation();
  const service = services.find((item) => item.slug === slug);
  const language = i18n.language || 'en';

  if (!service) return <Navigate to="/services" replace />;

  const enquiry = '/contact?service=' + service.slug;
  const serviceFaqs = [
    { q: service.question, a: service.answer },
    { q: 'What should I bring to the first discussion?', a: 'Share the site location and your objectives. Useful starting material includes ' + service.documents.join(', ') + '.' }
  ];

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title.en,
    name: `${service.title.en} in Pune`,
    description: service.description,
    areaServed: [{ '@type': 'City', name: 'Pune' }, { '@type': 'AdministrativeArea', name: 'Maharashtra' }],
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#organization`,
      name: 'Dreamspace Infrastructure & Liaisoning Pvt Ltd',
      url: SITE_URL
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title.en,
      itemListElement: service.what.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item } }))
    },
    ...(service.industriesServed?.length > 0 && { audience: service.industriesServed.map((name) => ({ '@type': 'Audience', audienceType: name })) })
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.title.en, item: `${SITE_URL}/services/${service.slug}` }
    ]
  };


  return (
    <>
      <SeoTags
        title={`${service.title.en} in Pune | Dreamspace`}
        description={`${service.short.en} Serving Pune, PCMC, PMC and PMRDA.`}
        path={`/services/${service.slug}`}
        image={service.image}
        keywords={[`${service.title.en} Pune`, `${service.title.en} Maharashtra`, 'Dreamspace services', ...(service.industriesServed || [])]}
        jsonLd={[serviceJsonLd, breadcrumbJsonLd]}
      />
      <PageHeader title={service.title[language] || service.title.en} subtitle={service.subtitle} image={service.image} />
      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="h-fit border border-dark/12 bg-white p-6 lg:sticky lg:top-28">
            <Link to="/services" className="link-underline inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
              <ArrowLeft size={16} /> Back to Services
            </Link>
            <div className="mt-8">
              <p className="eyebrow">Service</p>
              <h2 className="serif-heading mt-3 text-4xl">{service.title[language] || service.title.en}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{service.short[language] || service.short.en}</p>
            </div>
          </aside>
          <div className="grid gap-12">
            <div>
              <p className="eyebrow">Overview</p>
              <p className="mt-4 text-xl leading-10 text-muted">{service.description}</p>
            </div>
            <DetailList enquiry={enquiry} title="What we provide" items={service.what} />
            <DetailList title="Our process" items={service.scope} numbered />
            {service.industriesServed?.length > 0 && <DetailList title="Industries We Serve" items={service.industriesServed} />}
            {service.documents?.length > 0 && <DetailList title="Required documents" items={service.documents} />}
            <DetailList title="Benefits" items={service.benefits} />
            <div>
              <h2 className="eyebrow">Frequently asked questions</h2>
              <div className="mt-5 grid gap-4">
                {serviceFaqs.map((faq) => (
                  <details key={faq.q} className="group border border-dark/12 bg-white p-6">
                    <summary className="cursor-pointer list-none font-semibold">{faq.q}</summary>
                    <p className="mt-4 text-sm leading-7 text-muted">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <nav aria-label="Related services" className="container-page pb-12">
        <h2 className="serif-heading text-3xl">Related services</h2>
        <div className="mt-5 flex flex-wrap gap-6">
          {services.filter(item => item !== service && item.groupKey === service.groupKey).map(item => (
            <Link key={item.slug} className="focus-ring underline underline-offset-4" to={`/services/${item.slug}`}>{item.title.en}</Link>
          ))}
        </div>
      </nav>
      <CTASection to={enquiry} title={`Need support with ${service.title.en}?`} />
    </>
  );
}

function DetailList({ enquiry, title, items, numbered = false }) {
  return (
    <div>
      <h2 className="eyebrow">{title}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={item} className="flex gap-3 border border-dark/12 bg-white p-5">
            <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-xs text-white">
              {numbered ? index + 1 : <Check size={14} />}
            </span>
            <span className="text-sm font-semibold leading-7">{item}</span>
          </div>
        ))}
      </div>
      {!numbered && title === 'What we provide' && (
        <Link to={enquiry} className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
          Discuss this service <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}
