import type { Metadata } from 'next';

import { CtaBand } from '@/components/shared/CtaBand';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { photo } from '@/lib/media';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Life at JSS Ayurveda Hospital, Mysuru — our campus and infrastructure, green surroundings and herbal garden.',
};

/*
  The hospital asked for every gallery photo to come down while a new set is
  prepared. The albums are still on the WordPress Gallery page; restore the
  GalleryGrid from git history to bring them back.
*/
export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at JSS Ayurveda Hospital"
        crumbs={[{ label: 'Gallery' }]}
        image={photo.galleryBanner}
        intro="Our campus, wards and gardens."
      />

      <Section tone="cream">
        <div className="container-page text-center">
          <p className="mx-auto max-w-xl text-ink-500">
            New photographs of the hospital are on their way. Please check back soon.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Come and see it for yourself"
        intro="Visitors are welcome on our campus. Call ahead and we will arrange a walk-through of the therapy wing, the herbal garden and the wards."
        primary={{ label: 'Plan a visit', href: '/contact' }}
        secondary={{ label: 'Facilities & rooms', href: '/facilities' }}
      />
    </>
  );
}
