import { motion } from 'framer-motion';
import { Link2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import CTASection from '../components/CTASection';
import ImageReveal from '../components/ImageReveal';
import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import PropertyLifecycle from '../components/PropertyLifecycle';
import SeoTags, { SITE_URL } from '../components/SeoTags';
import { services } from '../data/services';
import { company } from '../data/company';
import { aboutSeoKeywords } from '../data/seo';

const values = ['Professional Excellence', 'Transparency', 'Practical Design', 'Compliance', 'Sustainable Development'];
const trustFacts = [
  { value: String(services.length), label: 'Integrated Service Divisions' },
  { value: String(company.authorities.length), label: 'Approval Authorities Covered' },
  { value: '02', label: 'Leadership Principals' },
  { value: company.region, label: 'Regional Focus' }
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` }
  ]
};

export default function About() {
  const { t } = useTranslation();

  return (
    <>
      <SeoTags
        title="About Dreamspace | Architecture & Liaisoning Firm in Pune"
        description={`${company.name}, led by ${company.founder} and ${company.coFounder.name}, is a Pune-based consultancy delivering integrated architecture, planning approvals, liaisoning and real estate solutions across PCMC, PMC and PMRDA.`}
        path="/about"
        pageType="AboutPage"
        keywords={aboutSeoKeywords}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: company.founder,
            jobTitle: company.founderTitle,
            image: `${SITE_URL}${company.founderProfile.image}`,
            url: `${SITE_URL}/about#${company.founderProfile.slug}`,
            worksFor: { '@id': `${SITE_URL}/#organization` }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: company.coFounder.name,
            jobTitle: company.coFounder.title,
            image: `${SITE_URL}${company.coFounder.image}`,
            url: `${SITE_URL}/about#${company.coFounder.slug}`,
            worksFor: { '@id': `${SITE_URL}/#organization` }
          },
          breadcrumbJsonLd
        ]}
      />
      <PageHeader
        title={t('about.title')}
        subtitle={t('about.subtitle')}
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <ImageReveal
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80"
            alt="Minimal residential architecture with refined interiors"
            className="aspect-[4/5]"
          />
          <div>
            <SectionTitle eyebrow="Company" title="Integrated architecture, approvals and property lifecycle intelligence." text={t('about.body')} />
            <div className="grid gap-6 border-t border-dark/12 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="serif-heading text-3xl">Mission</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{company.mission}</p>
              </div>
              <div>
                <h3 className="serif-heading text-3xl">Vision</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{company.vision}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-dark/10 bg-white py-10">
        <div className="container-page grid grid-cols-2 gap-6 sm:grid-cols-4">
          {trustFacts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <p className="serif-heading text-3xl text-gold sm:text-4xl">{fact.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.1em] text-muted">{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="border-y border-dark/10 bg-bg py-16 sm:py-24">
        <div className="container-page">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="eyebrow">Leadership</p>
            <h2 className="serif-heading mt-3 text-4xl font-semibold sm:text-5xl">Two disciplines. One integrated direction.</h2>
            <p className="mt-4 text-base leading-8 text-muted">Dreamspace combines built-environment expertise with technical leadership to deliver clear, coordinated and future-ready project support.</p>
          </div>
          <div className="grid gap-6 sm:gap-8">
            <LeadershipProfile label="Founder" profile={company.founderProfile} />
            <LeadershipProfile label="Co-founder" profile={company.coFounder} />
          </div>
        </div>
      </section>
      <PropertyLifecycle kicker="How We Work" title="The same disciplined lifecycle behind every Dreamspace engagement." variant="compact" />
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionTitle eyebrow="Values" title="A company culture built around professional clarity and long-term trust." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, index) => (
              <div key={value} className="border border-dark/12 bg-white p-6">
                <p className="serif-heading text-3xl text-gold">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="serif-heading mt-5 text-2xl">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}

function LeadershipProfile({ label, profile }) {
  return (
    <article id={profile.slug} aria-labelledby={`${profile.slug}-name`} className="scroll-mt-28 border border-dark/12 bg-white p-6 shadow-[0_16px_50px_rgba(17,17,17,0.05)] transition-colors target:border-gold/60 sm:p-8 lg:p-10">
      <div className="grid gap-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
        <div className="lg:border-r lg:border-dark/10 lg:pr-10">
          <div className="relative mb-7 aspect-square overflow-hidden border border-dark/12 bg-dark">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.imageAlt}
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_25%,rgba(180,138,90,0.28),transparent_35%),linear-gradient(145deg,#242424,#111111)] text-white">
                <div className="text-center">
                  <span className="serif-heading text-7xl text-gold sm:text-8xl">{profile.initials}</span>
                  <span className="mt-5 block text-sm font-semibold uppercase tracking-[0.22em] text-white/55">Dreamspace Leadership</span>
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow">{label}</p>
            <a href={`/about#${profile.slug}`} className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-gold" aria-label={`Open shareable profile link for ${profile.name}`}>
              <Link2 size={16} aria-hidden="true" /> Profile link
            </a>
          </div>
          <h3 id={`${profile.slug}-name`} className="serif-heading mt-3 text-4xl font-semibold sm:text-5xl">{profile.name}</h3>
          <p className="mt-2 text-sm font-bold uppercase leading-6 tracking-[0.16em] text-gold">{profile.title}</p>
          <p className="mt-6 text-base leading-8 text-muted">{profile.introduction}</p>
        </div>
        <div>
          <p className="eyebrow">Leadership Focus</p>
          <h4 className="serif-heading mt-3 text-3xl font-semibold">{profile.heading}</h4>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {profile.responsibilities.map((responsibility, index) => (
              <div key={responsibility} className="flex min-h-28 gap-4 border border-dark/12 bg-bg p-5">
                <span className="serif-heading shrink-0 text-xl text-gold">{String(index + 1).padStart(2, '0')}</span>
                <p className="text-sm leading-7 text-muted">{responsibility}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-l-2 border-gold pl-5 text-base leading-8 text-dark/75">{profile.focus}</p>
        </div>
      </div>
    </article>
  );
}
