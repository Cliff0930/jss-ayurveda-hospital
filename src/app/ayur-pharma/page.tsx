import Image from 'next/image';
import type { Metadata } from 'next';

import { CtaBand } from '@/components/shared/CtaBand';
import { AiImage } from '@/components/ui/AiImage';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ayurPharma } from '@/content/misc';
import { photo } from '@/lib/media';

export const metadata: Metadata = {
  title: 'JSS Ayur Pharma',
  description:
    'JSS Ayur Pharma, the GMP-certified Ayurvedic Medicine Manufacturing Unit of JSS Ayurveda Hospital, Mysuru. More than 53 classical preparations: Guggulus, Tailas, Churnas, Ghritas and Lehyas.',
};

export default function AyurPharmaPage() {
  return (
    <>
      <PageHero
        eyebrow="JSS Ayur Pharma"
        title={ayurPharma.title}
        crumbs={[{ label: 'About', href: '/about' }, { label: 'JSS Ayur Pharma' }]}
        image={photo.ayurPharmaBanner}
        imagePosition="85% center"
        intro={ayurPharma.intro}
      >
        <ButtonLink href="/products" variant="secondary" arrow>
          See our products
        </ButtonLink>
      </PageHero>

      <Section tone="white">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] shadow-lift">
                <AiImage slot="pharmacy-unit" className="h-full w-full" sizes="(min-width: 1024px) 34rem, 90vw" showPrompt={false} />
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="About the unit"
                title="Classical medicines, made to GMP standards"
                intro={ayurPharma.about.map((paragraph) => (
                  <p key={paragraph} className="mt-4 first:mt-0">
                    {paragraph}
                  </p>
                ))}
              />

              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {ayurPharma.stats.map((stat, index) => (
                  <Reveal key={stat.label} delay={index * 80}>
                    <div className="rounded-card border border-sand-200 bg-sand-50 px-6 py-5">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="font-display text-3xl text-jade-900">{stat.value}</dd>
                      <dd className="mt-1 text-[0.875rem] text-ink-500">{stat.label}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we prepare"
            title="Range of Ayurvedic Formulations"
            intro="The manufacturing unit offers a diverse range of classical Ayurvedic dosage forms, including:"
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ayurPharma.formulations.map((formulation, index) => {
              const Glyph = Icon[formulation.icon];
              return (
                <Reveal key={formulation.name} delay={index * 80}>
                  <article className="h-full rounded-card border border-sand-200 bg-white p-7 transition-all duration-400 hover:-translate-y-1 hover:shadow-soft">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-jade-800 text-sand-50">
                      <Glyph className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-[1.0625rem] leading-snug">{formulation.name}</h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-500">{formulation.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <Section tone="cream" compact>
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { src: photo.ingredients1, alt: 'Turmeric, ginger and dried herbs used in classical formulations' },
              { src: photo.ingredients2, alt: 'A prepared herbal formulation alongside its raw ingredients' },
              { src: photo.ingredients3, alt: 'Jars of churna powders and herbs from the campus garden' },
            ].map((image, index) => (
              <Reveal key={image.src} delay={index * 90}>
                <div className="relative aspect-4/3 overflow-hidden rounded-card border border-sand-200">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 24rem, 90vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="Commitment to Quality and Patient Care"
        intro={ayurPharma.commitment}
        primary={{ label: 'Explore our products', href: '/products' }}
        secondary={{ label: 'Our treatments', href: '/wellness-packages#treatments' }}
      />
    </>
  );
}
