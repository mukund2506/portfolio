import mukundPortrait from '../assets/images/mukund_portrait_1792673960721.jpg';
import amazonCloneImg from '../assets/images/project_amazon_clone_1792673961765.jpg';
import netflixCloneImg from '../assets/images/netflix_clone_preview_1792731218412.jpg';
import qrGeneratorImg from '../assets/images/project_qr_generator_1792731199561.jpg';

export interface SkillProgress {
  name: string;
  level: number; // percentage
  category: 'Salesforce' | 'Web Development';
}

export interface OriginalProject {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

export const PERSONAL_INFO = {
  name: 'Mukund Jagani',
  tagline: 'Salesforce Developer & Administrator | Web Developer',
  company: 'Mahardhi Techlabs LLP',
  period: 'Dec 2024 – Present',
  email: 'mukundjagani@gmail.com',
  github: 'https://github.com/mukund2506',
  linkedin: 'https://linkedin.com/in/mukund-jagani',
  location: 'Surat, Gujarat, India',
  avatar: mukundPortrait,
  aboutParagraphs: [
    'Salesforce Developer at Mahardhi Techlabs LLP since March 2025 (joined as a trainee in December 2024), with skills in Apex, Lightning Web Components, Aura, SOQL, Flows and user access management, working on Life Sciences projects.',
    'Seeking a Salesforce Developer role where I can build reliable, user-friendly solutions that solve business problems.'
  ]
};

export const EXPERIENCES = [
  {
    role: 'Salesforce Developer',
    company: 'Mahardhi Techlabs LLP',
    period: 'Dec 2024 – Present',
    type: 'Full-time',
    isCurrent: true,
    location: 'Surat, Gujarat, India',
    description: 'Working on Salesforce projects in the Life Sciences domain for global pharmaceutical and biotechnology clients.',
    responsibilities: [
      'Working on Salesforce projects in the Life Sciences domain for global pharmaceutical and biotechnology clients.',
      'Developed Lightning (Aura) components with Apex controllers, including a query builder, Kanban board and filterable record catalog.',
      'Built CSV data upload and import features with batch processing, import history and batch revert.',
      'Wrote Apex test classes for import controllers and batch processors.',
      'Generated Excel upload templates with ExcelJS, including instructions and lookup lists.',
      'Joined as Salesforce Trainee (Dec 2024 – Feb 2025), learning Lightning Web Components (LWC) events and user access management with Profiles, Permission Sets and Public Groups.'
    ],
    technologies: ['Apex', 'Apex Triggers', 'Batch Apex', 'LWC', 'LWC Events', 'Aura Components', 'Claudeforce', 'Salesforce MCP Servers', 'SOQL', 'Flows', 'Experience Cloud', 'ExcelJS']
  }
];

export const SKILL_ITEMS: SkillProgress[] = [
  // Salesforce
  { name: 'Apex & Apex Trigger', level: 85, category: 'Salesforce' },
  { name: 'Lightning Web Components (LWC)', level: 85, category: 'Salesforce' },
  { name: 'Salesforce Admin & Security', level: 90, category: 'Salesforce' },
  { name: 'Approval Process & Flows', level: 85, category: 'Salesforce' },
  { name: 'Aura Components', level: 80, category: 'Salesforce' },
  { name: 'Claudeforce (Salesforce + Claude)', level: 85, category: 'Salesforce' },
  { name: 'Salesforce MCP Servers', level: 80, category: 'Salesforce' },
  { name: 'Experience Cloud', level: 80, category: 'Salesforce' },
  { name: 'Visualforce', level: 80, category: 'Salesforce' },

  // Web Development
  { name: 'HTML5', level: 95, category: 'Web Development' },
  { name: 'CSS3 / Bootstrap', level: 90, category: 'Web Development' },
  { name: 'JavaScript (ES6+)', level: 85, category: 'Web Development' },
  { name: 'Python', level: 80, category: 'Web Development' },
  { name: 'PHP', level: 80, category: 'Web Development' },
  { name: 'AJAX, jQuery & JSON', level: 85, category: 'Web Development' },
  { name: 'SQL & MongoDB', level: 80, category: 'Web Development' },
];

export const PROJECTS: OriginalProject[] = [
  {
    id: 'amazon-clone',
    title: 'Amazon Clone',
    description: 'A full-featured responsive Amazon e-commerce clone featuring product catalog browsing, dynamic shopping cart management, customer reviews, and a simulated checkout flow.',
    image: amazonCloneImg,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/mukund2506',
    liveUrl: 'https://mukund2506.github.io/portfolio/'
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    description: 'An interactive video streaming UI clone inspired by Netflix. Features a prominent hero billboard, horizontally scrollable movie categories, dynamic poster previews, and media modal.',
    image: netflixCloneImg,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Video API'],
    githubUrl: 'https://github.com/mukund2506',
    liveUrl: 'https://mukund2506.github.io/portfolio/'
  },
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    description: 'A fast, responsive web application that generates instant, customizable QR codes from user-provided URLs or plain text, with instant download support in multiple formats.',
    image: qrGeneratorImg,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    githubUrl: 'https://github.com/mukund2506',
    liveUrl: 'https://mukund2506.github.io/portfolio/'
  }
];
