import {projects} from './projects';
import type {BrandKey} from './brands';

export const galleryOrder=['aftercare','cerialearn','taskflow'].map(id=>projects.find(p=>p.id===id)!);
export type Memory={id:string;image:string;title:string;description:string;style:string;project?:string};
export const memories:Memory[]=[
 {id:'ceria',image:'cerialearn',title:'CeriaLearn',description:'University team project',style:'digital',project:'cerialearn'},
 {id:'vhack',image:'vhack-photo',title:'V HACK 2026',description:'Event photograph',style:'black-frame'},
 {id:'pixel',image:'pixel-team',title:'PIXEL 2026',description:'Team photograph',style:'print'},
 {id:'task',image:'taskflow',title:'TaskFlow',description:'Personal project',style:'digital',project:'taskflow'},
 {id:'aftercare',image:'aftercare',title:'Aftercare',description:'My first project',style:'plain',project:'aftercare'},
 {id:'outdoor',image:'outdoor',title:'CS Society Bonding Trip 2026',description:'Group photograph',style:'black-frame'},
];
export const memoryDimensions:Record<string,[number,number]>={cerialearn:[1908,857],'vhack-photo':[1200,1600],'pixel-team':[1600,1066],taskflow:[1908,861],aftercare:[1890,861],outdoor:[1080,810],'pixel-site':[1600,725],'vhack-site':[1600,726]};
export const eventSites:Memory[]=[
 {id:'pixel-site',image:'pixel-site',title:'PIXEL 2026 website',description:'Event website',style:'plain'},
 {id:'vhack-site',image:'vhack-site',title:'V HACK 2026 website',description:'Event website',style:'plain'},
];
export const tools:{label:string;key:BrandKey}[]=[{label:'TypeScript',key:'Typescript'},{label:'JavaScript',key:'Javascript'},{label:'React',key:'React'},{label:'Next.js',key:'Nextdotjs'},{label:'Tailwind CSS',key:'Tailwindcss'},{label:'Express',key:'Express'},{label:'Node.js',key:'Nodedotjs'},{label:'PostgreSQL',key:'Postgresql'},{label:'SQLite',key:'Sqlite'},{label:'Supabase',key:'Supabase'},{label:'Git',key:'Git'},{label:'GitHub',key:'Github'}];
export const journey=[{title:'SMK Bukit Pasir',stage:'2019–2024',detail:'SPM · 10As',image:null},{title:'Kolej Matrikulasi Johor',stage:'2024–2025',detail:'Matriculation in Life Sciences · CGPA 4.00 / 4.00',image:'kmj'},{title:'Universiti Sains Malaysia',stage:'2025–Present',detail:'Bachelor of Software Engineering · CGPA 3.95 / 4.00 · Dean’s List',image:'usm'}];
export const skillGroups=[{title:'Languages & web',items:['TypeScript','JavaScript','SQL','HTML','CSS']},{title:'Frameworks & runtime',items:['React','Next.js','Astro','Tailwind CSS','Express','Node.js']},{title:'Data & backend',items:['PostgreSQL','SQLite','Oracle Database','Supabase','Drizzle ORM','IndexedDB']},{title:'Development & deployment',items:['Git','GitHub','Vite','Vercel','Render']},{title:'Testing',items:['Vitest','Playwright']},{title:'Creative & productivity',items:['Canva','CapCut','Microsoft Office']}];
export const awards=[{name:'Matrix Extra Quiz Challenge (MeX-Q)',meta:'2024 · National Level',detail:'Silver Award · Biology'},{name:'Innovation Project Competition',meta:'2023 · School Level',detail:'First Place'}];
export const activities=[{name:'UM Datathon',meta:'2026',detail:'Participant'},{name:'MaTechFest 2025',meta:'2025 · National Level',detail:'Participant & Volunteer'},{name:'Flood Clean-Up Mission',meta:'2023',detail:'Volunteer'}];
export const contacts=[{label:'GitHub',handle:'@Yhtee678',url:'https://github.com/Yhtee678',icon:'Github'},{label:'LinkedIn',handle:null,url:'https://www.linkedin.com/in/tee-yu-heng-4079ab397',icon:'linkedin'},{label:'Instagram',handle:'@yuheng.0708',url:'https://www.instagram.com/yuheng.0708/',icon:'Instagram'},{label:'Email',handle:'yhtee060708@gmail.com',url:'mailto:yhtee060708@gmail.com',icon:'mail'}];
export const projectExtras:Record<string,{image:string;title:string}[]> = {cerialearn:[{image:'ceria-guided',title:'Guided learning'},{image:'ceria-completion',title:'Completion and rewards'}],taskflow:[{image:'task-calendar',title:'Calendar'}],aftercare:[{image:'aftercare-record',title:'Daily care report (student record removed)'}]};
