import type { Metadata } from 'next';

import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { CtaBand } from '@/components/shared/CtaBand';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { photo } from '@/lib/media';
import type { GalleryGroup } from '@/lib/wp/queries';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Life at JSS Ayurveda Hospital, Mysuru — our campus and infrastructure, green surroundings and herbal garden.',
};

/*
  The WordPress albums were taken down at the hospital's request; the gallery
  now shows only the photos below while a new set is prepared.
*/
const groups: GalleryGroup[] = [
  {
    title: 'Wards & Rooms',
    slug: 'wards-rooms',
    images: [
      { src: photo.galleryWard, alt: 'A clean, airy general ward with neatly made beds', width: 1448, height: 1086 },
      {
        src: photo.galleryPrivateRoom,
        alt: 'A private room with a double bed dressed with towel swans and hibiscus flowers',
        width: 2400,
        height: 1802,
      },
      { src: photo.galleryTwinRoom, alt: 'A bright twin-bed room on the hospital ward', width: 2400, height: 1802 },
      {
        src: photo.gallerySpaciousRoom,
        alt: 'A spacious room with a double bed, wardrobe and a sitting area',
        width: 2400,
        height: 1800,
      },
    ],
  },
  {
    title: 'Operation Theatre',
    slug: 'operation-theatre',
    images: [
      {
        src: photo.galleryOperationTheatre,
        alt: 'The hospital operation theatre with its operating table and anaesthesia workstation',
        width: 2400,
        height: 1802,
      },
    ],
  },
  {
    title: 'Herbal Garden',
    slug: 'herbal-garden',
    images: [
      {
        src: photo.galleryHerbalGarden,
        alt: 'The flowering archway at the entrance to the JSS herbal garden',
        width: 2400,
        height: 1600,
      },
    ],
  },
];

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
        <div className="container-page">
          <GalleryGrid groups={groups} />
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
