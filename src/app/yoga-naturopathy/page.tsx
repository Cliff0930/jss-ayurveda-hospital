import Image from 'next/image';
import type { Metadata } from 'next';

import { DoctorCard } from '@/components/doctors/DoctorCard';
import { CtaBand } from '@/components/shared/CtaBand';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icons';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { yogaNaturopathy } from '@/content/misc';
import { archive, photo } from '@/lib/media';
import { getDoctors } from '@/lib/wp/queries';

export const metadata: Metadata = {
  title: 'Yoga & Naturopathy',
  description:
    'Yoga and naturopathy at JSS Ayurveda Hospital, Mysuru — daily yoga open to the public, pranayama, yogic kriya, hydrotherapy, mud and fasting therapy, naturopathic diet and acupuncture.',
};

const YOGA_DEPARTMENT = 'yoga';

export default async function YogaNaturopathyPage() {
  const { about, naturopathy, practices, diet, acupuncture } = yogaNaturopathy;
  const { doctors } = await getDoctors();
  const team = doctors.filter((doctor) => doctor.departments.some((d) => d.slug === YOGA_DEPARTMENT));

  return (
    <>
      <PageHero
        eyebrow="Yoga & Naturopathy"
        title="Breath, movement and nature — part of every cure"
        crumbs={[{ label: 'Yoga & Naturopathy' }]}
        image={photo.pranayamaHero}
        imagePosition="71% 15%"
        intro={yogaNaturopathy.intro}
      >
        <ButtonLink href="/contact" variant="secondary" arrow>
          Ask about yoga sessions
        </ButtonLink>
      </PageHero>

      {/* About */}
      <Section tone="white" compact>
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="About the department" title={about.title} />
          <div className="space-y-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 80}>
                <p
                  className={
                    index === 0
                      ? 'font-display text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-relaxed text-jade-900'
                      : 'text-[1rem] leading-[1.8] text-ink-500'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Daily rhythm */}
      <Section tone="cream">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Every day on campus"
                title="Yoga every day, in the hall and the garden"
                intro="Every Day Yoga for Body and Mind is open to the general public each morning. In-patients also join group sessions in our yoga hall and yoga garden, led by trained teachers, and individual sessions are planned around your therapy schedule."
              />

              <ol className="mt-10 overflow-hidden rounded-card border border-sand-200 bg-white">
                {yogaNaturopathy.schedule.map((slot, index) => (
                  <Reveal as="li" key={slot.time + slot.label} delay={index * 90}>
                    <div className="flex items-center gap-5 border-b border-sand-200 px-6 py-5 last:border-0">
                      <span className="w-28 shrink-0 font-display text-[1.375rem] leading-none text-jade-800">
                        {slot.time}
                      </span>
                      <span>
                        <span className="block text-[0.9375rem] font-semibold text-jade-900">{slot.label}</span>
                        <span className="block text-[0.8125rem] text-ink-500">{slot.note}</span>
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            <Reveal delay={140}>
              <figure className="relative">
                <div className="relative aspect-3/2 overflow-hidden rounded-[2rem] shadow-lift">
                  <Image
                    src={archive.yogaDay}
                    alt="A mass yoga session on the JSS campus on International Day of Yoga"
                    fill
                    sizes="(min-width: 1024px) 34rem, 90vw"
                    quality={90}
                    className="object-cover"
                  />
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Offerings */}
      <Section tone="white">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we offer"
            title="Yoga and natural therapies that support your treatment"
            align="center"
          />

          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-3">
            {yogaNaturopathy.offerings.map((offering, index) => {
              const Glyph = Icon[offering.icon];
              return (
                <Reveal key={offering.title} delay={(index % 3) * 80}>
                  <article className="group h-full bg-white p-7 transition-colors duration-400 hover:bg-sand-50 md:p-8">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-jade-50 text-jade-700 transition-colors duration-400 group-hover:bg-turmeric-100 group-hover:text-turmeric-800">
                      <Glyph className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-[1.0625rem] leading-snug">{offering.title}</h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-500">{offering.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Naturopathy */}
      <Section tone="sand" id="naturopathy">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="Naturopathy" title="Healing with and through nature" />
            <div className="space-y-5">
              {naturopathy.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1rem] leading-[1.8] text-ink-500">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {naturopathy.therapies.map((therapy, index) => {
              const Glyph = Icon[therapy.icon];
              return (
                <Reveal as="li" key={therapy.title} delay={(index % 2) * 80}>
                  <div className="h-full rounded-card border border-sand-200 bg-white p-7 md:p-8">
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-jade-50 text-jade-700">
                        <Glyph className="h-6 w-6" aria-hidden />
                      </span>
                      <h3 className="text-[1.1875rem] leading-snug">{therapy.title}</h3>
                    </div>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-500">{therapy.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {therapy.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-sand-200 bg-sand-50 px-3.5 py-1.5 text-[0.8125rem] leading-snug text-ink-700"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* Yoga practices */}
      <Section tone="white" id="yoga">
        <div className="container-page">
          <SectionHeading
            eyebrow="Yoga therapy"
            title="Professional yoga treatment in Mysuru"
            intro="Good health is body and mind working in harmony. Our teachers use yoga as a therapeutic tool within your treatment, through four kinds of practice."
          />
          <ul className="mt-12 grid gap-x-14 lg:grid-cols-2">
            {practices.map((practice, index) => (
              <Reveal as="li" key={practice.title} delay={(index % 2) * 90}>
                <div className="border-t border-sand-200 py-8">
                  <h3 className="text-[1.375rem] leading-snug">{practice.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-500">{practice.body}</p>
                  <ul className="mt-5 space-y-2.5">
                    {practice.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-700">
                        <Icon.check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-jade-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Diet */}
      <Section tone="cream" id="diet">
        <div className="container-page">
          <SectionHeading eyebrow="Diet" title="Food that helps the body heal" intro={diet.intro} />
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-[1.1875rem]">What we aim for</h3>
              <ul className="mt-5 space-y-3">
                {diet.principles.map((principle) => (
                  <li key={principle} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-700">
                    <Icon.check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-jade-600" />
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.1875rem]">Typical naturopathic foods</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {diet.foods.map((food) => (
                  <li
                    key={food}
                    className="rounded-full border border-sand-200 bg-white px-4 py-2 text-[0.875rem] leading-snug text-ink-700"
                  >
                    {food}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Reveal>
            <blockquote className="mx-auto mt-14 max-w-3xl text-center font-display text-[clamp(1.25rem,1rem+1vw,1.75rem)] italic leading-snug text-jade-900">
              “{diet.quote}”
            </blockquote>
          </Reveal>
        </div>
      </Section>

      {/* Acupuncture */}
      <Section tone="jade-deep" id="acupuncture">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="Acupuncture" title="Fine needles, precise points" tone="light" />
            <div className="space-y-5">
              {acupuncture.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1rem] leading-[1.8] text-sand-300">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <h3 className="mt-14 text-[1.375rem] text-sand-50">Where acupuncture may help</h3>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-sand-300">
            Our doctors will advise whether it suits you, alongside your regular treatment.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {acupuncture.conditions.map((group, index) => (
              <Reveal as="li" key={group.title} delay={(index % 3) * 80}>
                <div className="h-full rounded-[1.75rem] border border-sand-50/10 bg-jade-900/60 p-7">
                  <h4 className="text-[1.0625rem] text-sand-50">{group.title}</h4>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-sand-50/15 px-3.5 py-1.5 text-[0.8125rem] text-sand-100"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {team.length > 0 ? (
        <Section tone="cream" compact>
          <div className="container-page">
            <SectionHeading eyebrow="Our team" title="Yoga & naturopathy physicians" align="center" />
            <div className="mx-auto mt-12 grid max-w-4xl justify-center gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((doctor, index) => (
                <Reveal key={doctor.id} delay={index * 80}>
                  <DoctorCard doctor={doctor} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <CtaBand
        title="Add yoga and naturopathy to your healing plan"
        intro="Tell us about your condition and our doctors will build daily yoga, breathwork and natural therapies into your program."
        primary={{ label: 'Book a consultation', href: '/contact' }}
        secondary={{ label: 'See packages', href: '/wellness-packages' }}
      />
    </>
  );
}
