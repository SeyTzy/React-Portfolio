import type { Project } from '@/types'

export const projects: Project[] = [
  {
    title: 'Story World',
    description:
      'A modern web application for storytelling and creative writing reading donghua and manhwa.',
    image: '/projects/story_world.png',
    categories: ['Full Stack'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Tailwind CSS'],
    liveUrl: 'https://www.storyworld.space',
    githubUrl: 'https://github.com/SeyTzy/StoryWorld'
  },
  {
    title: 'Pizza Website',
    description:
      'A modern web application for a pizza restaurant, featuring menu browsing, online ordering, and a responsive design for an optimal user experience.',
    image: '/projects/pizza_web.png',
    categories: ['React'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    liveUrl: 'https://pizza-web-app-delta.vercel.app/',
    githubUrl: 'https://github.com/SeyTzy/pizza-web-app'
  },
   {
    title: 'E-commerce Platform',
    description:
      'A modern web application for e-commerce, featuring product browsing, shopping cart, and a seamless checkout experience.',
    image: '/projects/ecomerc.png',
    categories: ['React'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    liveUrl: 'https://e-commerce-platform-orpin-sigma.vercel.app',
    githubUrl: 'https://github.com/SeyTzy/E-commerce-Platform',
  },

  {
    title: 'MegaMart E-commerce',
    description:
      'A modern web application for a mega mart e-commerce platform, featuring product browsing, shopping cart, and a seamless checkout experience.',
    image: '/projects/mega_mart.png',
    categories: ['Angular'],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Rest API'],
    liveUrl: 'https://web-final2-zeta.vercel.app',
    githubUrl: 'https://github.com/SeyTzy/Web-Final2',
  },
  {
    title: 'Phone Shop',
    description:
      'A modern web application for a phone shop, featuring product browsing, shopping cart, and a seamless checkout experience.',
    image: '/projects/phon_shop.png',
    categories: ['Angular'],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    liveUrl: 'https://angular-mobile-shop.vercel.app',
    githubUrl: 'https://github.com/SeyTzy/Angular-mobile-shop',
    featured: true,
  },
  {
    title: 'ASP.NET Core REST API',
    description:
      'A production-style REST API with JWT authentication, role-based authorization, repository pattern and SQL Server persistence.',
    image: '/projects/web_api.png',
    categories: ['ASP.NET'],
    technologies: ['ASP.NET Core', 'Entity Framework', 'SQL Server', 'JWT'],
    liveUrl: 'https://seyhatfckboy.setec24.uk/swagger/index.html',
    githubUrl: 'https://github.com/SeyTzy/',
  },
 
  {
    title: 'Pizza Website UX/UI Design',
    description:
      'Designing a modern and visually appealing website for a pizza restaurant, focusing on user experience and interface design to enhance customer engagement and online ordering.',
    image: '/projects/pizaa_web_ui.png',
    categories: ['Figma'],
    technologies: ['Figma'],
    liveUrl: 'https://www.figma.com/proto/0zkNtG7aNfVB3H9YndVujM/Food-website?node-id=0-1&t=BhVHJ6yFd3AFtu5n-1',
    githubUrl: '',
  },
  {
    title: 'ABA Mobile App UX/UI Design',
    description:
      'Designing a mobile application for ABA therapy, focusing on user experience and interface design to enhance accessibility and usability for users.',
    image: '/projects/aba_app1.jpg',
    categories: ['Figma'],
    technologies: ['Figma'],
    liveUrl: 'https://www.figma.com/proto/jwToLuXKx6LrPpkP6BbiXX/Final-ABA-Project?node-id=259-1765&t=d6ngL1j1BopdqOly-1&starting-point-node-id=259%3A1765',
    githubUrl: '',
  },
  {
    title: 'Zendo App UX/UI Design',
    description:
      'Designing a mobile application for ABA therapy, focusing on user experience and interface design to enhance accessibility and usability for users.',
    image: '/projects/zendo_app.png',
    categories: ['Figma'],
    technologies: ['Figma'],
    liveUrl: 'https://www.figma.com/proto/cpGbCF408gXxQbF0wMUoed/Final_UX-UI?node-id=3375-217&t=jONEaff5W5ku6LxF-1&starting-point-node-id=3454%3A288',
    githubUrl: '',
  },
]

export const projectFilters = ['All', 'React', 'Angular', 'ASP.NET', 'Full Stack', 'Figma'] as const
