export const SERVICES = [
  {
    slug: 'sofa-cleaning',
    label: 'Sofa cleaning',
    hero: '/IMAGES/sofa1.jpg',
    images: ['/IMAGES/sofa1.jpg', '/IMAGES/sofa2.jpg', '/IMAGES/sofa3.jpg', '/IMAGES/sofa4.jpg'],
    desc: 'Deep cleaning for sofas, removing stains and odors.'
  },
  {
    slug: 'carpet-cleaning',
    label: 'Carpet cleaning',
    hero: '/IMAGES/carpet1.jpg',
    images: ['/IMAGES/carpet1.jpg', '/IMAGES/carpet2.jpg', '/IMAGES/carpet3.jpg', '/IMAGES/carpet4.jpg'],
    desc: 'Steam and dry cleaning for all carpet types.'
  },
  {
    slug: 'post-construction-cleaning',
    label: 'Post construction cleaning',
    hero: '/IMAGES/postconstruction1.jpg',
    images: ['/IMAGES/postconstruction1.jpg', '/IMAGES/postconstruction2.jpg', '/IMAGES/postconstruction3.jpg', '/IMAGES/postconstruction4.jpg'],
    desc: 'Remove dust and debris after construction.'
  },
  {
    slug: 'mattress-cleaning',
    label: 'Mattress cleaning',
    hero: '/IMAGES/mattress1.jpg',
    images: ['/IMAGES/mattress1.jpg', '/IMAGES/mattress2.jpg', '/IMAGES/mattress3.jpg', '/IMAGES/mattress4.jpg'],
    desc: 'Sanitize and deep-clean mattresses to remove allergens.'
  },
  {
    slug: 'laundry-cleaning',
    label: 'Laundry cleaning',
    hero: '/IMAGES/LAUNDRY1.jpg',
    images: ['/IMAGES/LAUNDRY1.jpg', '/IMAGES/LAUNDRY2.jpg', '/IMAGES/LAUNDRY3.jpg', '/IMAGES/LAUNDRY4.jpg'],
    desc: 'Professional laundry and dry-cleaning services.'
  }
]

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug)

