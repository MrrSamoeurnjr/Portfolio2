// export interface Project {
//     title: string;
//     image: string;
//     category: string;
// }
// export const projects: Project[] = [
//   { title: 'Rookie UP', image: '/images/rookie-up.jpg', category: 'Digital Design' },
//   { title: 'Lettery', image: '/images/lettery.jpg', category: 'Digital Design' },
//   { title: 'QuickDraw', image: '/images/quickdraw.jpg', category: 'Illustration' },
//   { title: 'Perka Web Design', image: '/images/perka-web.jpg', category: 'Digital Design' },
//   { title: 'Greensbury Market', image: '/images/greensbury.jpg', category: 'Print Design' },
//   { title: 'Perka Print Design', image: '/images/perka-print.jpg', category: 'Print Design' },
//   { title: 'National Academy Gala', image: '/images/national-academy.jpg', category: 'Print Design' },
//   { title: 'Perka Swag', image: '/images/perka-swag.jpg', category: 'Print Design' },
//   // Add more if needed
// ];

// export const categories = ['All', 'Digital Design', 'Illustration', 'Print Design'];

// src/data/projects.ts

export interface Project {
  id: string;
  title: string;
  thumbnail: string;
  images: string[];
  category: string;
  description: string;
  role: string;
  tools: string[];
  year: string;
}

export const projects: Project[] = [
  {
    id: 'rookieup',
    title: 'Rookie UP',
    thumbnail: 'https://quickdraw.withgoogle.com/static/shareimg.png', // Iconic doodle-style thumbnail (fun & illustrative vibe)
    images: [
      'https://quickdraw.withgoogle.com/static/shareimg.png',
      'https://indiegamesplus.com/wp-content/uploads/2019/03/Quick-Draw.jpg',
      'https://www.cnet.com/a/img/resize/3fdb7e826720eadebd06a65b8a9f8e30338b474b/hub/2016/11/16/4d43d9aa-c5cc-4edb-9bc1-109f36c1cfcf/quickdraw.jpg?auto=webp&fit=crop&height=675&width=1200',
      'https://miro.medium.com/v2/resize:fit:1024/0*ndlusyEKhSTgrVIe'
    ],
    category: 'Digital Design',
    description: 'Branding and UI design for a mentorship platform connecting aspiring designers with professionals. Created the fun, approachable visual identity including doodle-inspired elements and interactive campaigns.',
    role: 'Brand Designer & Illustrator',
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    year: '2022',
  },
  {
    id: 'lettery',
    title: 'Lettery',
    thumbnail: 'https://cdn.dribbble.com/userupload/39864836/file/original-46d351ad76683c1f2b519e71f314836d.jpg',
    images: [
      'https://cdn.dribbble.com/userupload/39864836/file/original-46d351ad76683c1f2b519e71f314836d.jpg',
      'https://cdn.dribbble.com/userupload/43550518/file/original-58f3ea475e226e305acb57ef6410a7b2.png',
      'https://cdn.dribbble.com/userupload/4258117/file/still-e9a9eeb1c8bc7f0d9580ee0e598e5db9.png',
      'https://mir-s3-cdn-cf.behance.net/projects/max_808/254f30108169487.619741eb8c940.png'
    ],
    category: 'Digital Design',
    description: 'Mobile app for handwriting practice and custom lettering. Designed intuitive interface, onboarding flow, and playful UI elements to make learning lettering engaging.',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Adobe XD'],
    year: '2023',
  },
  {
    id: 'quickdraw',
    title: 'QuickDraw',
    thumbnail: 'https://indiegamesplus.com/wp-content/uploads/2019/03/Quick-Draw.jpg',
    images: [
      'https://indiegamesplus.com/wp-content/uploads/2019/03/Quick-Draw.jpg',
      'https://quickdraw.withgoogle.com/static/shareimg.png',
      'https://www.cnet.com/a/img/resize/3fdb7e826720eadebd06a65b8a9f8e30338b474b/hub/2016/11/16/4d43d9aa-c5cc-4edb-9bc1-109f36c1cfcf/quickdraw.jpg?auto=webp&fit=crop&height=675&width=1200',
      'https://miro.medium.com/v2/resize:fit:1024/0*ndlusyEKhSTgrVIe'
    ],
    category: 'Illustration',
    description: 'Interactive drawing game where users sketch prompts quickly. Contributed illustration style guides and UI enhancements for the doodle recognition experience.',
    role: 'Illustrator & UI Designer',
    tools: ['Illustrator', 'Figma'],
    year: '2023',
  },
  {
    id: 'perka-web',
    title: 'Perka Web Design',
    thumbnail: 'https://images.squarespace-cdn.com/content/v1/511003f0e4b0b75977472270/1455083181167-VDG4Z9LTK9KQCXWT2W2C/image-asset.png',
    images: [
      'https://images.squarespace-cdn.com/content/v1/511003f0e4b0b75977472270/1455083181167-VDG4Z9LTK9KQCXWT2W2C/image-asset.png',
      'https://checkredi.com/images/app-market-page-images/perka-05.png',
      'https://checkredi.com/images/app-market-page-images/perka-08.png',
      'https://checkredi.com/images/app-market-page-images/perka-03.png'
    ],
    category: 'Digital Design',
    description: 'Web and mobile design for Perka, a digital loyalty punch card app. Focused on clean, user-friendly interfaces for merchants and customers.',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Photoshop'],
    year: '2021',
  },
  {
    id: 'greensbury',
    title: 'Greensbury Market',
    thumbnail: 'https://i0.wp.com/dpcreativestudio.com/wp-content/uploads/2023/11/gb_thmb_v2.jpg?fit=1600%2C933&ssl=1',
    images: [
      'https://i0.wp.com/dpcreativestudio.com/wp-content/uploads/2023/11/gb_thmb_v2.jpg?fit=1600%2C933&ssl=1',
      'https://i0.wp.com/dpcreativestudio.com/wp-content/uploads/2023/11/greensbury_trifold_brochure_v1.jpg?fit=1800%2C1059&ssl=1',
      'https://i0.wp.com/dpcreativestudio.com/wp-content/uploads/2018/01/greensbury_chef_scott_video_scene_02.jpg?fit=2500%2C1400&ssl=1'
    ],
    category: 'Print Design',
    description: 'Branding and print collateral for Greensbury Market, an organic meat delivery service. Designed logos, brochures, and marketing materials emphasizing quality and sustainability.',
    role: 'Brand & Print Designer',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    year: '2020',
  },
  {
    id: 'perka-print',
    title: 'Perka Print Design',
    thumbnail: 'https://checkredi.com/images/app-market-page-images/perka-08.png',
    images: [
      'https://checkredi.com/images/app-market-page-images/perka-08.png',
      'https://checkredi.com/images/app-market-page-images/perka-05.png',
      'https://checkredi.com/images/app-market-page-images/perka-03.png'
    ],
    category: 'Print Design',
    description: 'Print materials and marketing collateral for Perka loyalty program, including flyers, posters, and in-store signage.',
    role: 'Graphic Designer',
    tools: ['Illustrator', 'InDesign'],
    year: '2021',
  },
  {
    id: 'national-academy-gala',
    title: 'National Academy Gala',
    thumbnail: 'https://d2y9d0ry7vx6k5.cloudfront.net/events/9860/images/block_f_519039.jpg',
    images: [
      'https://d2y9d0ry7vx6k5.cloudfront.net/events/9860/images/block_f_519039.jpg',
      'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3765263513628509923',
      'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3750841754716032565'
    ],
    category: 'Print Design',
    description: 'Event branding and poster design for the National Academy of Television Arts & Sciences Gala. Created elegant invitations, programs, and promotional materials.',
    role: 'Event Designer',
    tools: ['InDesign', 'Photoshop', 'Illustrator'],
    year: '2024',
  },
  {
    id: 'perka-swag',
    title: 'Perka Swag',
    thumbnail: 'https://swag-prod.s3.us-east-2.amazonaws.com/images/64301c3f093aa80008864801.jpg',
    images: [
      'https://swag-prod.s3.us-east-2.amazonaws.com/images/64301c3f093aa80008864801.jpg',
      'https://www.moo.com/dam/jcr:7ef7276b-48ed-443c-a2c9-4595983d4f8f/blog-water-bottle-designs0.jpg',
      'https://designshack.net/wp-content/uploads/bottle-mockups-6-1024x683-1-368x245.webp'
    ],
    category: 'Print Design',
    description: 'Branded merchandise and swag design for Perka, including custom water bottles, stickers, and promotional items for events and partners.',
    role: 'Product & Print Designer',
    tools: ['Illustrator', 'Photoshop'],
    year: '2021',
  },
];

export const categories = ['All', 'Digital Design', 'Illustration', 'Print Design'];