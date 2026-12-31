// All the words on the site live here.
// To update your portfolio, edit this file. You rarely need to touch the components.
import type { ImageMetadata } from 'astro';
import vhackImage from '../assets/vhack-teaser.png';
import todoImage from '../assets/todo-app.png';
import performanceImage from '../assets/student-performance.png';

export const profile = {
  name: 'Ethan Lim Jerico',
  intro:
    'I’m a Computer Science student at Universiti Sains Malaysia, specialising in Intelligent Computing. I learn by building things, from C++ programs to websites.',
  email: 'jericolms050918@gmail.com',
  github: 'https://github.com/Sleepy606',
  linkedin: 'https://www.linkedin.com/in/ethan-lim-7ab41143b/',
};

export const bio = [
  'I like exploring new things and adapting to challenges. My first web project was a to-do list in plain JavaScript. A month later I built and deployed a multi-page site with Astro.',
  'Away from the keyboard, I have taught as a 1-to-1 tutor and organised a leadership camp for my secondary school. I speak English, Malay and Chinese.',
];

export const skills = [
  { group: 'Languages', items: ['C++', 'HTML', 'CSS', 'JavaScript'] },
  { group: 'Framework and hosting', items: ['Astro', 'Cloudflare Pages', 'GitHub Pages'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Dev-C++'] },
  { group: 'Design and documents', items: ['Canva', 'CapCut', 'PowerPoint', 'Word', 'Google Docs'] },
];

export const background = [
  { title: 'Universiti Sains Malaysia', detail: 'Bachelor of Computer Science (Intelligent Computing)' },
  { title: 'Melaka Matriculation College', detail: 'CGPA 4.0, 2025/2026' },
  { title: 'INNOSTEM', detail: 'Gold award' },
  { title: 'Red Crescent Society', detail: 'Vice-president at secondary school' },
  { title: 'Prefect board', detail: 'Secretary at secondary school' },
];

export interface Project {
  name: string;
  description: string;
  tags: string[];
  repo: string;
  demo: string;
  image: ImageMetadata;
  alt: string;
}

export const projects: Project[] = [
  {
    name: 'VHACK event teaser',
    description:
      'A “coming soon” site for Varsity Hackathon, made for the CS Society USM November task. It has a landing page, an about page and a custom 404, all sharing one layout.',
    tags: ['Astro', 'CSS', 'Cloudflare Pages'],
    repo: 'https://github.com/Sleepy606/Monthly-Task-Nov-2026',
    demo: 'https://vhack-2027-teaser.pages.dev/',
    image: vhackImage,
    alt: 'VHACK teaser landing page with a Coming Soon badge',
  },
  {
    name: 'To-do list',
    description:
      'My first project. Add, tick off, delete and filter tasks, with a counter for what is left. Tasks are saved in the browser, so they are still there after a refresh.',
    tags: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    repo: 'https://github.com/Sleepy606/To-do-List-app',
    demo: 'https://sleepy606.github.io/To-do-List-app/',
    image: todoImage,
    alt: 'To-do list app with an input box and filter buttons',
  },
  {
    name: 'Student performance system',
    description:
      'A menu-driven C++ program made in a pair for CCA101 Programming Fundamentals. It reads coursework marks from a file, flags students at risk of failing, works out the final exam mark needed for each grade, and writes a report for every student.',
    tags: ['C++', 'Dev-C++', 'Arrays', 'File handling'],
    // Paste a link here and its button appears.
    repo: '',
    demo: '',
    image: performanceImage,
    alt: 'Program output listing sample students with their coursework mark, standing and risk level',
  },
];
