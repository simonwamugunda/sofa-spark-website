export const SERVICES = [
  {
    slug: 'sofa-cleaning',
    label: 'Sofa Cleaning',
    hero: '/IMAGES/sofa1.jpg',
    images: ['/IMAGES/sofa1.jpg', '/IMAGES/sofa2.jpg', '/IMAGES/sofa3.jpg', '/IMAGES/sofa4.jpg'],
    desc: 'Deep upholstery cleaning that lifts stains, removes odors, and leaves your seats fresh for family and guests.',
    pitch: 'Ideal for daily-use sofas, office couches, dining seats, and lounge sets that need a visible refresh.',
    highlights: ['Stain and odor treatment', 'Fabric-safe cleaning method', 'Fresh finish without harsh residue']
  },
  {
    slug: 'carpet-cleaning',
    label: 'Carpet Cleaning',
    hero: '/IMAGES/carpet1.jpg',
    images: ['/IMAGES/carpet1.jpg', '/IMAGES/carpet2.jpg', '/IMAGES/carpet3.jpg', '/IMAGES/carpet4.jpg'],
    desc: 'Professional carpet care for cleaner rooms, softer floors, and a healthier home or workplace.',
    pitch: 'We handle dust, muddy marks, spills, and trapped odors so your carpet looks brighter and feels better underfoot.',
    highlights: ['Deep dust extraction', 'Spot and spill attention', 'Fast, tidy service at your location']
  },
  {
    slug: 'post-construction-cleaning',
    label: 'Post Construction Cleaning',
    hero: '/IMAGES/postconstruction1.jpg',
    images: ['/IMAGES/postconstruction1.jpg', '/IMAGES/postconstruction2.jpg', '/IMAGES/postconstruction3.jpg', '/IMAGES/postconstruction4.jpg'],
    desc: 'Detailed after-build cleaning that removes dust, debris, and surface mess so the space is ready to use.',
    pitch: 'Perfect after renovations, painting, repairs, or new installations where normal sweeping is not enough.',
    highlights: ['Fine dust removal', 'Surface wipe-downs', 'Move-in ready presentation']
  },
  {
    slug: 'mattress-cleaning',
    label: 'Mattress Cleaning',
    hero: '/IMAGES/mattress1.jpg',
    images: ['/IMAGES/mattress1.jpg', '/IMAGES/mattress2.jpg', '/IMAGES/mattress3.jpg', '/IMAGES/mattress4.jpg'],
    desc: 'Mattress cleaning that targets sweat marks, dust, allergens, and odors for a fresher night of sleep.',
    pitch: 'A smart refresh for family beds, guest rooms, rental units, and mattresses that have not been cleaned in months.',
    highlights: ['Odor and stain care', 'Allergen-focused cleaning', 'Cleaner sleep surface']
  },
  {
    slug: 'laundry-cleaning',
    label: 'Laundry Cleaning',
    hero: '/IMAGES/LAUNDRY1.jpg',
    images: ['/IMAGES/LAUNDRY1.jpg', '/IMAGES/LAUNDRY2.jpg', '/IMAGES/LAUNDRY3.jpg', '/IMAGES/LAUNDRY4.jpg'],
    desc: 'Reliable laundry support for clean, neatly handled clothes, bedding, curtains, and household fabrics.',
    pitch: 'Save time while your items get careful washing, drying, folding, and practical fabric handling.',
    highlights: ['Neat washing and folding', 'Household fabric care', 'Convenient booking by WhatsApp']
  }
]

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug)
